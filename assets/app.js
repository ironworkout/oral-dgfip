/* ============================================================
   Oral DGFiP — logique de l'application
   - banque : data/*.js (window.BANQUE)
   - sauvegarde : localStorage + fichier JSON (export / Google Drive)
   - répétition espacée : intervalles adaptatifs par niveau
   ============================================================ */

(function () {
  "use strict";

  var BANQUE = window.BANQUE || [];
  var QUESTIONNAIRE_ESSENTIEL = window.QUESTIONNAIRE_ESSENTIEL || { titre: "Les essentiels", sousTitre: "", ids: [] };
  var BANQUE_ESSENTIELLE = null;
  var CLE = "oral-dgfip-v1";
  var CLE_DRIVE = "oral-dgfip-drive-v1";
  var CLE_DRIVE_CACHE = "oral-dgfip-drive-cache-v1";
  var GOOGLE_CLIENT_ID = "731283926358-viam3ulpgna14flfdeb9m92l8s620hoi.apps.googleusercontent.com";
  var DRIVE_SCOPE = "https://www.googleapis.com/auth/drive.file";
  var DRIVE_FICHIER = "oral-dgfip-revision.json";
  var CONCOURS_DEFAUT = "2027-01-04";

  var CATEGORIES = {
    1: { nom: "Parcours & présentation", court: "Parcours", importance: "redhibitoire" },
    2: { nom: "Motivations", court: "Motivations", importance: "redhibitoire" },
    3: { nom: "DGFiP & DGDDI", court: "DGFiP", importance: "importante" },
    4: { nom: "Savoir-être & déontologie", court: "Savoir-être", importance: "redhibitoire" },
    5: { nom: "Mises en situation", court: "Situations", importance: "importante" },
    6: { nom: "Questions pièges", court: "Pièges", importance: "importante" },
    7: { nom: "Culture & actualité", court: "Actualité", importance: "secondaire" },
    8: { nom: "Technique interne DGFiP", court: "Technique", importance: "importante" }
  };

  var MARQUEURS = {
    1: { signe: "▲", nom: "Parcours et motivation" },
    2: { signe: "▲", nom: "Motivation" },
    3: { signe: "■", nom: "Connaissance de la DGFiP" },
    4: { signe: "●", nom: "Savoir-être" },
    5: { signe: "●", nom: "Mise en situation" },
    6: { signe: "—", nom: "Question piège" },
    7: { signe: "—", nom: "Actualité et vigilance" },
    8: { signe: "■", nom: "Technique DGFiP" }
  };

  function marqueurQuestion(q) {
    var m = MARQUEURS[q.cat];
    if (!m) return "";
    return '<span class="marqueur marqueur--' + q.cat + '" role="img" title="' + m.nom + '" aria-label="' + m.nom + '">' + m.signe + "</span> ";
  }

  var NIVEAU = {
    encours: { label: "À travailler", aide: "Je ne maîtrise pas encore", classe: "vert", poids: 0 },
    presque: { label: "Presque", aide: "L'essentiel est là, il manque des précisions", classe: "orange", poids: 0.5 },
    pret: { label: "Prêt", aide: "Je peux le dire à l'oral", classe: "bleu", poids: 1 }
  };

  var INTERVALLES_PRET = [7, 14, 30, 60, 120];
  var MODES = { aleatoire: "Aléatoire", intelligente: "Intelligente", ciblee: "Révision ciblée", categorie: "Par catégorie", ratees: "Questions ratées", essentiels: "Essentiels", redhibitoires: "Rédhibitoires" };
  var STATUTS = { officiel: "Officiel", probable: "Probable", piege: "Piège", methode: "Méthode" };

  /* Importance d'une question pour l'oral : une rédhibitoire est une question
     éliminatoire (valeurs, déontologie, motivation, métier), une importante
     est une question attendue, une secondaire est une question de complément. */
  var IMPORTANCES = {
    redhibitoire: { label: "Rédhibitoire", aide: "Question éliminatoire : une réponse fausse ou absente coûte cher le jour J.", rang: 0 },
    importante: { label: "Importante", aide: "Question attendue : il faut savoir l'expliquer avec des exemples.", rang: 1 },
    secondaire: { label: "Moins importante", aide: "Question de complément, utile pour la culture générale.", rang: 2 }
  };
  var RANGS_IMPORTANCE = ["redhibitoire", "importante", "secondaire"];

  /* L'importance d'une question est déclarée dans data/ ; à défaut, elle
     reprend celle de sa catégorie. */
  function importanceQuestion(q) {
    if (q && IMPORTANCES[q.importance]) return q.importance;
    return (q && CATEGORIES[q.cat] && CATEGORIES[q.cat].importance) || "importante";
  }

  function libelleImportance(q) {
    return IMPORTANCES[importanceQuestion(q)].label;
  }

  function puceImportance(q) {
    var imp = importanceQuestion(q);
    return '<span class="puce puce--' + imp + '" title="' + echapper(IMPORTANCES[imp].aide) + '">' + IMPORTANCES[imp].label + "</span>";
  }

  var longueur = 5;
  var revele = false;
  var filtrePartie = 0;
  var filtreStatut = "tous";
  var filtreImportance = "toutes";
  var filtreNiveau = "tous";
  var recherche = "";
  var questionnaire = "complet";
  var editId = null;
  var modaleId = null;

  var chrono = { id: null, restant: 0, interval: null };
  var discoursChrono = { interval: null, ecoule: 0 };
  var editionDiscours = false;

  /* ---------------- utilitaires ---------------- */

  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  function echapper(t) {
    return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function texteRiche(t) {
    return echapper(t)
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*]+)\*/g, "<em>$1</em>");
  }

  function normaliser(t) {
    return String(t == null ? "" : t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function pluriel(n, mot) {
    return n + " " + mot + (n > 1 ? "s" : "");
  }

  function formatSecondes(s) {
    s = Math.max(0, Math.round(s));
    if (s < 60) return s + " s";
    return Math.floor(s / 60) + " min " + String(s % 60).padStart(2, "0") + " s";
  }

  /* ---------------- dates ---------------- */

  function jourISO(d) {
    var an = d.getFullYear();
    var mois = String(d.getMonth() + 1).padStart(2, "0");
    var jour = String(d.getDate()).padStart(2, "0");
    return an + "-" + mois + "-" + jour;
  }

  function aujourdhui() { return jourISO(new Date()); }

  function dansNJours(n) {
    var d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + n);
    return jourISO(d);
  }

  function ecartJours(depuis, jusqu) {
    var a = new Date(depuis + "T12:00:00");
    var b = new Date(jusqu + "T12:00:00");
    return Math.round((b - a) / 86400000);
  }

  var MOIS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];

  function dateCourte(iso) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return "";
    var p = iso.split("-");
    return Number(p[2]) + " " + MOIS[Number(p[1]) - 1] + " " + p[0];
  }

  function joursRestants() {
    var c = new Date(etat.concours + "T12:00:00");
    if (isNaN(c.getTime())) return null;
    var t = new Date();
    t.setHours(12, 0, 0, 0);
    return Math.round((c - t) / 86400000);
  }

  /* ---------------- état ---------------- */

  function etatVide() {
    return {
      version: 1,
      questions: {},
      seance: null,
      derniereSeance: null,
      evaluations: 0,
      jours: [],
      parJour: {},
      preferences: {},
      reponses: {},
      surlignages: {},
      objectifCelebre: {},
      discours: { textes: {}, notes: "", apprentissages: null, points: null, maj: null },
      concours: CONCOURS_DEFAUT,
      derniereSauvegarde: null
    };
  }

  function charger() {
    try {
      var brut = localStorage.getItem(CLE);
      if (!brut) return etatVide();
      var objet = JSON.parse(brut);
      if (!objet || typeof objet !== "object") return etatVide();
      return normaliserEtat(objet);
    } catch (e) {
      return etatVide();
    }
  }

  function normaliserEtat(objet) {
    var base = etatVide();
    var o = objet || {};
    for (var k in base) if (!(k in o)) o[k] = base[k];
    if (!o.questions || typeof o.questions !== "object" || Array.isArray(o.questions)) o.questions = {};
    if (!o.parJour || typeof o.parJour !== "object" || Array.isArray(o.parJour)) o.parJour = {};
    if (!o.preferences || typeof o.preferences !== "object" || Array.isArray(o.preferences)) o.preferences = {};
    if ("trous" in o.preferences) delete o.preferences.trous;
    if (!o.reponses || typeof o.reponses !== "object" || Array.isArray(o.reponses)) o.reponses = {};
    if (!o.surlignages || typeof o.surlignages !== "object" || Array.isArray(o.surlignages)) o.surlignages = {};
    if (!o.objectifCelebre || typeof o.objectifCelebre !== "object") o.objectifCelebre = {};
    if (!o.discours || typeof o.discours !== "object" || Array.isArray(o.discours)) o.discours = base.discours;
    if (!o.discours.textes || typeof o.discours.textes !== "object" || Array.isArray(o.discours.textes)) o.discours.textes = {};
    if (typeof o.discours.notes !== "string") o.discours.notes = "";
    if (!Array.isArray(o.discours.apprentissages)) o.discours.apprentissages = null;
    if (!Array.isArray(o.discours.points)) o.discours.points = null;
    if (!o.jours || !Array.isArray(o.jours)) o.jours = [];
    if (!/^\d{4}-\d{2}-\d{2}$/.test(o.concours || "")) o.concours = CONCOURS_DEFAUT;
    if ("pitch" in o) delete o.pitch;
    if (!o.version) o.version = 1;
    return o;
  }

  var etat = charger();

  function sauverLocal() {
    try {
      localStorage.setItem(CLE, JSON.stringify(etat));
      return true;
    } catch (e) {
      toast("Sauvegarde impossible : le stockage du navigateur est plein.");
      return false;
    }
  }

  function sauver() {
    var ok = sauverLocal();
    if (ok) {
      versionLocale++;
      programmerDrive();
    }
    return ok;
  }

  function remplacerEtat(nouveau) {
    var propre = normaliserEtat(nouveau);
    for (var k in etat) if (Object.prototype.hasOwnProperty.call(etat, k)) delete etat[k];
    for (var j in propre) if (Object.prototype.hasOwnProperty.call(propre, j)) etat[j] = propre[j];
  }

  /* Une question supprimée définitivement sur cet appareil ne revient pas
     quand une progression plus ancienne arrive de Drive ou d'un fichier. */
  function conserverSuppressions(prog) {
    var propre = normaliserEtat(prog);
    Object.keys(etat.questions || {}).forEach(function (id) {
      var locale = etat.questions[id];
      if (locale && locale.supprimee) {
        propre.questions[id] = { supprimee: true, supprimeeLe: locale.supprimeeLe || aujourdhui() };
        if (propre.reponses) delete propre.reponses[id];
        if (propre.surlignages) delete propre.surlignages[id];
      }
    });
    return propre;
  }

  function noterSauvegarde() {
    etat.derniereSauvegarde = aujourdhui();
    sauver();
    rendreAccueil();
  }

  /* ---------------- bilan ---------------- */

  /* Une note déclarée ne vaut que si elle est récente : plus une question
     dépasse sa date de révision, moins elle pèse dans le score à jour. */
  function coefficientAJour(f, jour) {
    if (!f || !f.niveau || !f.prochaineRevision) return 1;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(f.prochaineRevision)) return 1;
    var retard = ecartJours(f.prochaineRevision, jour);
    if (!isFinite(retard) || retard < 7) return 1;
    if (retard < 14) return 0.8;
    if (retard < 30) return 0.6;
    if (retard < 60) return 0.4;
    return 0.2;
  }

  function mesurerQuestions(liste) {
    var compte = { encours: 0, presque: 0, pret: 0 };
    var somme = 0;
    var sommeAJour = 0;
    var enRetard = 0;
    var travaillees = 0;
    var aRevoir = 0;
    var jour = aujourdhui();
    var actives = liste.filter(function (q) {
      var f = etat.questions[q.id];
      return !estMasquee(f);
    });
    actives.forEach(function (q) {
      var f = etat.questions[q.id];
      if (!f || !f.niveau || !NIVEAU[f.niveau]) return;
      var poids = NIVEAU[f.niveau].poids;
      var coefficient = coefficientAJour(f, jour);
      compte[f.niveau]++;
      somme += poids;
      sommeAJour += poids * coefficient;
      if (coefficient < 1) enRetard++;
      travaillees++;
      if (f.prochaineRevision && f.prochaineRevision <= jour) aRevoir++;
    });
    return {
      total: actives.length,
      compte: compte,
      travaillees: travaillees,
      aRevoir: aRevoir,
      enRetard: enRetard,
      pct: actives.length ? Math.round((somme / actives.length) * 100) : 0,
      pctAJour: actives.length ? Math.round((sommeAJour / actives.length) * 100) : 0
    };
  }

  function bilanGlobal() { return mesurerQuestions(BANQUE); }

  function bilanCategorie(cat) {
    var b = mesurerQuestions(BANQUE.filter(function (q) { return q.cat === cat; }));
    return { total: b.total, pct: b.pct, pctAJour: b.pctAJour, travaillees: b.travaillees };
  }

  function serieJours() {
    var jours = etat.jours || [];
    if (!jours.length) return 0;
    var set = {};
    jours.forEach(function (j) { set[j] = true; });
    var n = 0;
    var d = new Date();
    d.setHours(12, 0, 0, 0);
    if (!set[jourISO(d)]) {
      d.setDate(d.getDate() - 1);
      if (!set[jourISO(d)]) return 0;
    }
    while (set[jourISO(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  function fiche(id) {
    if (!etat.questions[id]) {
      etat.questions[id] = {
        niveau: null, derniereRevision: null, prochaineRevision: null,
        nbTravaux: 0, serie: 0, intervalle: null, historique: [], classee: false, corbeille: false
      };
    }
    var f = etat.questions[id];
    if (!f.historique) f.historique = [];
    return f;
  }

  function estSupprimee(f) {
    return !!(f && f.supprimee);
  }

  function estMasquee(f) {
    return !!(f && (f.classee || f.corbeille || f.supprimee));
  }

  function estReportee(f) {
    return !!(f && f.reportJusquA === aujourdhui());
  }

  function enregistrerJour() {
    var j = aujourdhui();
    if (etat.jours.indexOf(j) === -1) { etat.jours.push(j); etat.jours.sort(); }
  }

  /* ---------------- répétition espacée ---------------- */

  function planifier(f, niveau) {
    var avant = f.niveau;
    var jour = aujourdhui();
    var base;

    if (!f.facilite) f.facilite = 2.5;
    if (!f.presqueSerie) f.presqueSerie = 0;
    if (!f.rechutes) f.rechutes = 0;
    if (!f.parfaitsSuite) f.parfaitsSuite = 0;

    if (niveau === "encours") {
      if (avant && avant !== "encours") f.rechutes += 1;
      f.serie = 0;
      f.presqueSerie = 0;
      f.parfaitsSuite = 0;
      f.facilite = Math.max(1.3, f.facilite - 0.25);
      base = 1;
    } else if (niveau === "presque") {
      f.presqueSerie = Math.min(f.presqueSerie + 1, 3);
      f.serie = Math.max(0, (f.serie || 0) - 1);
      f.parfaitsSuite = 0;
      f.facilite = Math.max(1.3, f.facilite - 0.15);
      base = 2 + 2 * (f.presqueSerie - 1);
    } else {
      f.serie = avant === "pret" ? Math.min((f.serie || 0) + 1, INTERVALLES_PRET.length - 1) : 0;
      f.presqueSerie = 0;
      f.parfaitsSuite += 1;
      f.facilite = Math.min(3, f.facilite + 0.1);
      base = INTERVALLES_PRET[f.serie];
      if (f.parfaitsSuite >= 2) { f.fragile = false; f.rechutes = 0; }
    }

    if (f.rechutes >= 3) f.fragile = true;

    var intervalle = Math.round(base * (f.facilite / 2.5));
    intervalle = Math.max(1, Math.min(180, intervalle));
    if (f.fragile && intervalle > 7) intervalle = 7;

    /* Rien ne doit tomber après l'oral : dernière revue la veille au plus tard. */
    var joursAvant = joursRestants();
    if (joursAvant !== null && joursAvant > 0) {
      var limite = Math.max(1, joursAvant - 1);
      if (intervalle > limite) intervalle = limite;
    }

    f.niveau = niveau;
    f.nbTravaux = (f.nbTravaux || 0) + 1;
    f.derniereRevision = jour;
    f.intervalle = intervalle;
    f.prochaineRevision = dansNJours(intervalle);
    f.historique.push({ jour: jour, avant: avant, apres: niveau });
    if (f.historique.length > 60) f.historique = f.historique.slice(-60);
  }

  /* Taux de réussite des douze dernières questions travaillées : la dernière
     note de chaque question, pour que les répétitions ne pèsent pas douze fois. */
  function reussiteRecente() {
    var notes = [];
    BANQUE.forEach(function (q) {
      var f = etat.questions[q.id];
      if (f && !estMasquee(f) && f.historique && f.historique.length) {
        notes.push(f.historique[f.historique.length - 1]);
      }
    });
    if (!notes.length) return null;
    notes.sort(function (a, b) { return (a.jour || "").localeCompare(b.jour || ""); });
    var poids = { pret: 1, presque: 0.6, encours: 0 };
    var derniers = notes.slice(-12);
    var somme = 0;
    derniers.forEach(function (h) { somme += poids[h.apres] || 0; });
    return somme / derniers.length;
  }

  function parId(id) {
    for (var i = 0; i < BANQUE.length; i++) if (BANQUE[i].id === id) return BANQUE[i];
    return null;
  }

  function listeEssentielle() {
    if (!BANQUE_ESSENTIELLE) {
      BANQUE_ESSENTIELLE = (QUESTIONNAIRE_ESSENTIEL.ids || []).map(function (id) { return parId(id); }).filter(Boolean);
    }
    return BANQUE_ESSENTIELLE;
  }

  function banqueActive() {
    var base = questionnaire === "essentiel" ? listeEssentielle() : BANQUE;
    return base.filter(function (q) { return !estSupprimee(etat.questions[q.id]); });
  }

  function melanger(liste) {
    var a = liste.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function questionsActives() {
    return BANQUE.filter(function (q) {
      var f = etat.questions[q.id];
      return !estMasquee(f);
    });
  }

  function questionsDisponibles() {
    return questionsActives().filter(function (q) { return !estReportee(etat.questions[q.id]); });
  }

  function questionsARevoir() {
    var j = aujourdhui();
    return BANQUE.filter(function (q) {
      var f = etat.questions[q.id];
      return f && !estMasquee(f) && f.niveau && f.prochaineRevision && f.prochaineRevision <= j;
    });
  }

  /* Charge restante : une question compte une fois si elle n'est pas encore
     maîtrisée ou si sa révision est due. C'est la base du rythme quotidien. */
  function chargeRestante() {
    var jour = aujourdhui();
    var restant = 0;
    questionsActives().forEach(function (q) {
      var f = etat.questions[q.id];
      var aMaitriser = !f || f.niveau !== "pret";
      var aRevoir = f && f.niveau && f.prochaineRevision && f.prochaineRevision <= jour;
      if (aMaitriser || aRevoir) restant++;
    });
    return restant;
  }

  /* Objectif du jour : la charge restante répartie sur les jours qui restent
     avant l'oral, avec un plancher de 5 questions pour garder le rythme. */
  function objectifJour() {
    var base = 5;
    var jours = joursRestants();
    if (jours === null || jours < 0) return base;
    var joursUtiles = Math.max(1, jours);
    return Math.max(base, Math.ceil(chargeRestante() / joursUtiles));
  }

  /* Phrase qui explique comment l'objectif du jour est calé sur la date. */
  function noteObjectif(objectif, charge, jours, total) {
    if (jours === null) return "Renseigne la date de l'oral pour caler l'objectif sur le temps restant.";
    if (jours < 0) return "L'oral est passé : garde le rythme avec " + objectif + " questions par jour.";
    if (!charge) {
      if (!total) return "Aucune question active : restaure une question pour reprendre.";
      return "Tout est marqué prêt : " + objectif + " questions d'entretien par jour pour garder le rythme.";
    }
    if (jours === 0) return "C'est le jour J : " + charge + " questions restent à traiter.";
    return "Objectif calé sur l'oral : " + objectif + " questions par jour · " + charge +
      " à traiter pour tout maîtriser avant le " + dateCourte(etat.concours) + ".";
  }

  function aleatoire(n) {
    return melanger(questionsDisponibles()).slice(0, n);
  }

  /* Séance « Rédhibitoires » : uniquement les questions éliminatoires, en
     commençant par celles qui ne sont pas encore prêtes. */
  function redhibitoires(n) {
    var liste = questionsDisponibles().filter(function (q) {
      return importanceQuestion(q) === "redhibitoire";
    });
    function rang(q) {
      var f = etat.questions[q.id] || {};
      if (f.niveau === "encours") return 0;
      if (f.niveau === "presque") return 1;
      if (!f.niveau) return 2;
      return 3;
    }
    return melanger(liste).sort(function (a, b) {
      return rang(a) - rang(b) || IMPORTANCES[importanceQuestion(a)].rang - IMPORTANCES[importanceQuestion(b)].rang;
    }).slice(0, n);
  }

  /* Séance intelligente : priorité aux questions dues, découverte progressive,
     deux questions maximum par catégorie et jamais deux fragiles de suite. */
  function intelligente(n) {
    var j = aujourdhui();
    var infos = questionsDisponibles().map(function (q) {
      return { q: q, f: etat.questions[q.id] || {} };
    });

    var dues = infos.filter(function (x) { return x.f.niveau && x.f.prochaineRevision && x.f.prochaineRevision <= j; });
    var nouvelles = infos.filter(function (x) { return !x.f.niveau; });
    var plusTard = infos.filter(function (x) { return x.f.niveau && (!x.f.prochaineRevision || x.f.prochaineRevision > j); });

    var base = { encours: 120, presque: 55, pret: 12 };
    dues.forEach(function (x) {
      var retard = Math.max(0, ecartJours(x.f.prochaineRevision, j));
      x.score = (base[x.f.niveau] || 0) + Math.min(retard, 14) * 7
        + (x.f.niveau === "encours" ? 15 : 0) + (x.f.fragile ? 30 : 0)
        + (importanceQuestion(x.q) === "redhibitoire" ? 35 : 0) + Math.random() * 8;
    });
    dues.sort(function (a, b) { return b.score - a.score; });

    /* La découverte suit les résultats : plus de réussites ouvrent plus de
       places aux nouveautés ; les échecs les referment. Une séance garde
       toujours au moins une nouveauté tant que la banque n'est pas couverte. */
    var taux = reussiteRecente();
    var partNouvelles = taux === null ? 0.4 : (taux >= 0.85 ? 0.6 : (taux >= 0.65 ? 0.4 : (taux >= 0.45 ? 0.2 : 0)));
    var restantes = questionsActives().length - bilanGlobal().travaillees;
    var plancher = restantes > 0 ? (n >= 10 ? 2 : 1) : 0;
    var maxNouvelles = Math.min(nouvelles.length, Math.max(Math.round(n * partNouvelles), plancher));

    plusTard.sort(function (a, b) {
      return (a.f.prochaineRevision || "9999").localeCompare(b.f.prochaineRevision || "9999");
    });

    var pool = dues.concat(plusTard, melanger(nouvelles).sort(function (a, b) {
      return IMPORTANCES[importanceQuestion(a.q)].rang - IMPORTANCES[importanceQuestion(b.q)].rang;
    }));
    var choix = [];
    var deja = {};
    var parPartie = {};
    var fragileSuite = false;
    var nbNouvelles = 0;

    function prendre(x, souple, seulementNouvelle) {
      if (!x || deja[x.q.id]) return false;
      var estNouvelle = !x.f.niveau;
      if (seulementNouvelle === true && !estNouvelle) return false;
      if (seulementNouvelle === false && estNouvelle) return false;
      if (estNouvelle && nbNouvelles >= maxNouvelles) return false;
      if (!souple) {
        if ((parPartie[x.q.cat] || 0) >= 2) return false;
        if (x.f.fragile && fragileSuite) return false;
      }
      choix.push(x.q);
      deja[x.q.id] = true;
      parPartie[x.q.cat] = (parPartie[x.q.cat] || 0) + 1;
      fragileSuite = !!x.f.fragile;
      if (estNouvelle) nbNouvelles++;
      return true;
    }

    /* échauffement : une question prête due, non fragile */
    for (var w = 0; w < dues.length && choix.length === 0; w++) {
      if (dues[w].f.niveau === "pret" && !dues[w].f.fragile) prendre(dues[w], false);
    }

    var plafondNonNouvelles = Math.max(0, n - maxNouvelles);
    for (var i = 0; i < pool.length && choix.length < plafondNonNouvelles; i++) prendre(pool[i], false, false);
    for (var i2 = 0; i2 < pool.length && choix.length < n && nbNouvelles < maxNouvelles; i2++) prendre(pool[i2], false, true);
    for (var i3 = 0; i3 < pool.length && choix.length < n; i3++) prendre(pool[i3], false, null);
    for (var k = 0; k < pool.length && choix.length < n; k++) prendre(pool[k], true, null);

    var secours = melanger(questionsDisponibles());
    for (var f2 = 0; f2 < secours.length && choix.length < n; f2++) {
      if (!deja[secours[f2].id] && !estReportee(etat.questions[secours[f2].id])) {
        choix.push(secours[f2]);
        deja[secours[f2].id] = true;
      }
    }

    /* placer les nouvelles questions au milieu de la séance */
    var nouvellesChoisies = choix.filter(function (q) { return !etat.questions[q.id] || !etat.questions[q.id].niveau; });
    if (nouvellesChoisies.length && choix.length > 2) {
      var autres = choix.filter(function (q) { return nouvellesChoisies.indexOf(q) === -1; });
      var milieu = Math.max(1, Math.floor(autres.length / 2));
      for (var m = 0; m < nouvellesChoisies.length; m++) autres.splice(milieu + m, 0, nouvellesChoisies[m]);
      choix = autres;
    }

    return choix.slice(0, n);
  }

  function ciblee(niveau, n) {
    var liste = questionsDisponibles().filter(function (q) {
      var f = etat.questions[q.id];
      return f && f.niveau === niveau;
    });
    liste.sort(function (a, b) {
      var fa = etat.questions[a.id], fb = etat.questions[b.id];
      return (fa.prochaineRevision || "").localeCompare(fb.prochaineRevision || "");
    });
    return liste.slice(0, n);
  }

  function parCategorie(cat, n) {
    var liste = questionsDisponibles().filter(function (q) { return q.cat === cat; });
    return melanger(liste).slice(0, n);
  }

  /* ---------------- séance ---------------- */

  function lancerSeance(mode, questions) {
    questions = (questions || []).filter(function (q) {
      var f = etat.questions[q.id];
      return !estMasquee(f) && !estReportee(f);
    });
    if (!questions.length) {
      toast("Aucune question disponible pour ce mode.");
      return;
    }
    etat.seance = {
      mode: mode,
      ids: questions.map(function (q) { return q.id; }),
      index: 0,
      evaluations: {},
      debut: new Date().toISOString(),
      finie: false
    };
    revele = false;
    sauver();
    afficher("seance");
  }

  function evaluer(id, niveau) {
    var s = etat.seance;
    if (!s || !NIVEAU[niveau]) return;
    var f = fiche(id);
    var deja = s.evaluations[id];
    if (deja && deja.snapshot) {
      try { Object.assign(f, JSON.parse(deja.snapshot)); } catch (e) {}
    }
    var snapshot = JSON.stringify(f);
    var avant = f.niveau;
    planifier(f, niveau);
    s.evaluations[id] = { avant: avant, apres: niveau, snapshot: snapshot, jour: aujourdhui() };

    var jour = aujourdhui();
    if (!deja) {
      etat.evaluations = (etat.evaluations || 0) + 1;
      etat.parJour[jour] = (etat.parJour[jour] || 0) + 1;
      etat.objectifCelebre = etat.objectifCelebre || {};
      if (etat.parJour[jour] >= objectifJour() && !etat.objectifCelebre[jour]) {
        etat.objectifCelebre[jour] = true;
        toast("Objectif du jour atteint : " + etat.parJour[jour] + " questions. Bien joué.");
      }
    }
    enregistrerJour();
    sauver();
    majEntete();
    rendreSeance();
  }

  function reporterQuestion(id) {
    if (!id) return;
    var s = etat.seance;
    fiche(id).reportJusquA = aujourdhui();

    if (s) {
      var i = s.ids.indexOf(id);
      if (i !== -1) s.ids.splice(i, 1);
      if (!s.ids.length) {
        etat.seance = null;
        sauver();
        toast("Séance reportée : les questions reviendront demain.");
        afficher("accueil");
        return;
      }
      if (s.index >= s.ids.length) s.index = s.ids.length - 1;
    }

    sauver();
    revele = false;
    if (s) rendreSeance();
    toast("Question reportée à demain.");
  }

  function suivante() {
    var s = etat.seance;
    if (!s) return;
    if (!s.evaluations[s.ids[s.index]]) {
      toast("Choisis ton niveau avant de passer à la suite.");
      return;
    }
    s.index++;
    revele = false;
    if (s.index >= s.ids.length) { terminerSeance(); return; }
    sauver();
    rendreSeance();
  }

  function terminerSeance() {
    var s = etat.seance;
    if (!s) return;
    if (!s.finie) {
      s.finie = true;
      s.fin = new Date().toISOString();
      etat.derniereSeance = JSON.parse(JSON.stringify(s));
      sauver();
    }
    afficher("bilan");
  }

  /* ---------------- rendu : blocs réponse ---------------- */

  /* Réponse personnelle : elle remplace la réponse modèle dès qu'elle existe.
     Les anciennes sauvegardes stockaient un seul bloc de texte : on le découpe. */
  var ICONE_PARTAGE =
    '<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true" fill="none" stroke="currentColor" ' +
    'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M12 15V3.5"/><path d="M8.5 7L12 3.5 15.5 7"/>' +
    '<path d="M5.5 13.5v6a1.5 1.5 0 0 0 1.5 1.5h10a1.5 1.5 0 0 0 1.5-1.5v-6"/></svg>';

  var ICONE_POUBELLE =
    '<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true" fill="none" stroke="currentColor" ' +
    'stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M4 7h16"/><path d="M9 7V4.5h6V7"/><path d="M6.5 7l.8 12.5h9.4L17.5 7"/>' +
    '<path d="M10 11v5"/><path d="M14 11v5"/></svg>';

  function reponsePerso(q) {
    var r = etat.reponses && etat.reponses[q.id];
    if (!r) return null;
    if (r.blocs && r.blocs.length) return r.blocs;
    if (r.texte) {
      var blocs = decouperParagraphes(r.texte);
      if (blocs.length) return blocs;
    }
    return null;
  }

  /* Découpe le texte collé : une ligne vide sépare deux paragraphes. Les lignes
     qui ne portent qu'un intitulé (Introduction, 2., Conclusion) sont retirées. */
  function decouperParagraphes(texte) {
    return String(texte)
      .replace(/\r\n?/g, "\n")
      .split(/\n\s*\n/)
      .map(function (bloc) {
        return bloc
          .split("\n")
          .filter(function (ligne) {
            return !/^\s*(\*\*)?(introduction|conclusion|\d{1,2}\s*[.)]?)(\*\*)?\s*:?\s*$/i.test(ligne);
          })
          .join(" ")
          .replace(/\s+/g, " ")
          .trim();
      })
      .filter(function (b) { return b.length > 0; });
  }

  /* Chaque paragraphe est une idée simple, affichée comme un tiret. */
  function blocsReponse(q) {
    return (reponsePerso(q) || q.reponse || []).map(function (p) {
      return { texte: p };
    });
  }

  function rendreReponse(q, options) {
    var opts = options || {};
    var edition = !!opts.edition;
    var perso = reponsePerso(q);
    var blocs = blocsReponse(q);
    var html = "";

    html += '<div class="reponse__barre">' +
      '<span class="reponse__legende">' + (edition ? "Modifier la réponse" : (perso ? "Ma réponse · annotée" : "Réponse modèle")) + "</span>" +
      '<div class="reponse__outils">' +
        (edition ? "" :
          '<button type="button" class="mini-btn" data-action="editer" data-id="' + q.id + '">Modifier</button>' +
          '<button type="button" class="mini-btn mini-btn--ia" data-action="partager" data-id="' + q.id + '" aria-label="Copier la question et la réponse pour une IA" title="Copier la question et la réponse pour une IA">' + ICONE_PARTAGE + " Copier pour l'IA</button>" +
          (perso ? '<button type="button" class="mini-btn" data-action="reinitialiser-reponse" data-id="' + q.id + '">Origine</button>' : "")) +
      "</div>" +
    "</div>";

    if (edition) {
      html += '<p class="bloc__aide" style="margin-bottom:8px">La réponse est chargée dans le cadre : remplace-la par ta version. Une ligne vide sépare deux paragraphes, les **mots entre astérisques** restent en gras, et « Origine » rétablit la réponse fournie.</p>' +
        '<textarea id="editeur-reponse" class="editeur" style="width:100%;min-height:260px;border:1px solid var(--trait);border-radius:13px;padding:12px 14px;font-size:14.5px;line-height:1.55;resize:vertical" aria-label="Texte de la réponse">' +
          echapper(blocs.map(function (b) { return b.texte; }).join("\n\n")) +
        "</textarea>" +
        '<div class="sauvegarde__actions" style="margin-top:10px">' +
          '<button type="button" class="btn btn--primaire" data-action="enregistrer-reponse" data-id="' + q.id + '">Enregistrer</button>' +
          '<button type="button" class="btn btn--fantome" data-action="annuler-edition">Annuler</button>' +
          (perso ? '<button type="button" class="btn btn--fantome" data-action="reinitialiser-reponse" data-id="' + q.id + '">Origine</button>' : "") +
        "</div>";
      return html;
    }

    html += '<div class="surlignage__barre">' +
      '<span class="surlignage__label">Surligner</span>' +
      '<span class="surlignage__stylos">' +
        ["jaune", "vert", "rose", "bleu"].map(function (c) {
          return '<button type="button" class="stylo stylo--' + c + '" data-action="surligner" data-id="' + q.id + '" data-couleur="' + c + '" title="Surligner en ' + c + '" aria-label="Surligner en ' + c + '"><span class="stylo__trait"></span></button>';
        }).join("") +
        '<button type="button" class="stylo stylo--gomme" data-action="effacer-surlignage" data-id="' + q.id + '" title="Gomme : effacer le surlignage sélectionné" aria-label="Effacer le surlignage sélectionné">Gomme</button>' +
      "</span>" +
      '<span class="surlignage__aide">Sélectionne un passage, puis un stylo.</span>' +
    "</div>";

    html += '<div class="reponse__contenu" data-reponse="' + q.id + '">';
    html += '<ul class="reponse__points">' + blocs.map(function (b, i) {
      return '<li><p data-bloc="' + i + '">' + texteRiche(b.texte).replace(/\n+/g, "<br>") + "</p></li>";
    }).join("") + "</ul>";
    html += "</div>";

    return html;
  }

  /* ---------------- surlignage de la réponse ---------------- */

  var COULEURS_SURLIGNAGE = { jaune: true, vert: true, rose: true, bleu: true };
  var selectionMemorisee = null;

  function surlignagesDe(id) {
    var liste = etat.surlignages && etat.surlignages[id];
    if (!Array.isArray(liste)) return [];
    return liste.filter(function (s) {
      return s && typeof s.bloc === "number" && typeof s.debut === "number" &&
        typeof s.fin === "number" && s.fin > s.debut && COULEURS_SURLIGNAGE[s.couleur];
    });
  }

  function enregistrerSurlignages(id, liste) {
    if (!etat.surlignages) etat.surlignages = {};
    if (liste.length) etat.surlignages[id] = liste;
    else delete etat.surlignages[id];
    sauver();
  }

  function ajouterSurlignage(id, bloc, debut, fin, couleur) {
    var propre = [];
    surlignagesDe(id).forEach(function (s) {
      if (s.bloc !== bloc || s.fin <= debut || s.debut >= fin) { propre.push(s); return; }
      if (s.debut < debut) propre.push({ bloc: bloc, debut: s.debut, fin: debut, couleur: s.couleur });
      if (s.fin > fin) propre.push({ bloc: bloc, debut: fin, fin: s.fin, couleur: s.couleur });
    });
    propre.push({ bloc: bloc, debut: debut, fin: fin, couleur: couleur });
    propre.sort(function (a, b) { return a.bloc - b.bloc || a.debut - b.debut; });
    enregistrerSurlignages(id, propre);
  }

  function retirerSurlignage(id, bloc, debut, fin) {
    var propre = [];
    surlignagesDe(id).forEach(function (s) {
      if (s.bloc !== bloc || s.fin <= debut || s.debut >= fin) { propre.push(s); return; }
      if (s.debut < debut) propre.push({ bloc: bloc, debut: s.debut, fin: debut, couleur: s.couleur });
      if (s.fin > fin) propre.push({ bloc: bloc, debut: fin, fin: s.fin, couleur: s.couleur });
    });
    enregistrerSurlignages(id, propre);
  }

  function plageDepuisRange(p, range) {
    var pre = document.createRange();
    pre.selectNodeContents(p);
    pre.setEnd(range.startContainer, range.startOffset);
    var debut = pre.toString().length;
    var preFin = document.createRange();
    preFin.selectNodeContents(p);
    preFin.setEnd(range.endContainer, range.endOffset);
    var fin = preFin.toString().length;
    if (debut > fin) { var tampon = debut; debut = fin; fin = tampon; }
    var texte = p.textContent.slice(debut, fin);
    var gauche = (texte.match(/^\s+/) || [""])[0].length;
    var droite = (texte.match(/\s+$/) || [""])[0].length;
    debut += gauche;
    fin -= droite;
    if (fin <= debut) return null;
    return { bloc: Number(p.getAttribute("data-bloc")), debut: debut, fin: fin };
  }

  function plageSelection(id) {
    var sel = window.getSelection ? window.getSelection() : null;
    if (!sel || !sel.rangeCount || sel.isCollapsed) return null;
    var range = sel.getRangeAt(0);
    var debutEl = range.startContainer.nodeType === 1 ? range.startContainer : range.startContainer.parentNode;
    var finEl = range.endContainer.nodeType === 1 ? range.endContainer : range.endContainer.parentNode;
    var pDebut = debutEl && debutEl.closest ? debutEl.closest("p[data-bloc]") : null;
    var pFin = finEl && finEl.closest ? finEl.closest("p[data-bloc]") : null;
    if (!pDebut || pDebut !== pFin) return null;
    var conteneur = pDebut.closest("[data-reponse]");
    if (!conteneur || conteneur.getAttribute("data-reponse") !== id) return null;
    return plageDepuisRange(pDebut, range);
  }

  function envelopperPlage(p, debut, fin, couleur) {
    var promeneur = document.createTreeWalker(p, NodeFilter.SHOW_TEXT, null, false);
    var noeuds = [];
    var noeud;
    while ((noeud = promeneur.nextNode())) noeuds.push(noeud);
    var position = 0;
    noeuds.forEach(function (texteNoeud) {
      var longueur = texteNoeud.nodeValue.length;
      var debutNoeud = position;
      var finNoeud = position + longueur;
      position = finNoeud;
      var a = Math.max(debut, debutNoeud);
      var b = Math.min(fin, finNoeud);
      if (a >= b) return;
      var cible = texteNoeud;
      var localDebut = a - debutNoeud;
      var localFin = b - debutNoeud;
      if (localDebut > 0) {
        cible = cible.splitText(localDebut);
        localFin -= localDebut;
      }
      if (localFin < cible.nodeValue.length) cible.splitText(localFin);
      var marque = document.createElement("mark");
      marque.className = "surlignage surlignage--" + couleur;
      cible.parentNode.insertBefore(marque, cible);
      marque.appendChild(cible);
    });
  }

  function appliquerSurlignages(id, racine) {
    if (!racine) return;
    var conteneur = racine.matches && racine.matches("[data-reponse]")
      ? racine
      : racine.querySelector('[data-reponse="' + id + '"]');
    if (!conteneur) return;
    surlignagesDe(id).forEach(function (s) {
      var p = conteneur.querySelector('p[data-bloc="' + s.bloc + '"]');
      if (p) envelopperPlage(p, s.debut, s.fin, s.couleur);
    });
  }

  function retirerSurlignagesDOM(racine) {
    if (!racine) return;
    Array.prototype.slice.call(racine.querySelectorAll("mark.surlignage")).forEach(function (marque) {
      var parent = marque.parentNode;
      while (marque.firstChild) parent.insertBefore(marque.firstChild, marque);
      parent.removeChild(marque);
      parent.normalize();
    });
  }

  function majSurlignagesDOM(id) {
    var conteneur = document.querySelector('[data-reponse="' + id + '"]');
    if (!conteneur) return;
    retirerSurlignagesDOM(conteneur);
    appliquerSurlignages(id, conteneur);
  }

  function surlignerSelection(id, couleur) {
    if (!COULEURS_SURLIGNAGE[couleur]) return;
    var plage = selectionMemorisee && selectionMemorisee.id === id
      ? selectionMemorisee.plage
      : plageSelection(id);
    selectionMemorisee = null;
    if (!plage) { toast("Sélectionne un passage dans un seul paragraphe, puis clique un stylo."); return; }
    ajouterSurlignage(id, plage.bloc, plage.debut, plage.fin, couleur);
    majSurlignagesDOM(id);
    toast("Surlignage enregistré.");
  }

  function effacerSurlignageSelection(id) {
    var plage = selectionMemorisee && selectionMemorisee.id === id
      ? selectionMemorisee.plage
      : plageSelection(id);
    selectionMemorisee = null;
    if (!plage) { toast("Sélectionne le passage surligné à effacer."); return; }
    retirerSurlignage(id, plage.bloc, plage.debut, plage.fin);
    majSurlignagesDOM(id);
    toast("Surlignage effacé.");
  }

  /* ---------------- rendu : accueil ---------------- */

  function blocDrive() {
    var boutons = jetonDrive
      ? '<button type="button" class="btn btn--fantome" data-action="drive-sauver">Sauvegarder dans Drive</button>' +
        '<button type="button" class="btn btn--fantome" data-action="drive-charger">Charger depuis Drive</button>'
      : '<button type="button" class="btn btn--fantome" data-action="drive-connecter">Connecter Google Drive</button>';

    return '<div class="drive">' +
      '<div class="drive__tete">' +
        '<span class="drive__nom">Google Drive</span>' +
        '<span class="drive__etat drive__etat--' + driveEtat + '">' + libelleDrive() + "</span>" +
      "</div>" +
      '<p class="bloc__aide" style="margin:8px 0 10px">La progression est enregistrée dans un fichier <code>' + DRIVE_FICHIER +
        "</code> de ton Drive et gardée en cache dans ce navigateur. Le cache reste disponible après un rafraîchissement, même sans connexion.</p>" +
      '<div class="sauvegarde__actions">' + boutons + "</div>" +
    "</div>";
  }

  function rendreAccueil() {
    var zone = $("#ecran-accueil");
    if (!zone) return;
    var b = bilanGlobal();
    var titreScore = "Une question non revue depuis longtemps pèse moins dans ce score." +
      (b.enRetard ? " " + b.enRetard + (b.enRetard > 1 ? " questions ne sont plus à jour." : " question n'est plus à jour.") : "");
    var s = etat.seance;
    var jours = joursRestants();
    var faitAujourdhui = (etat.parJour && etat.parJour[aujourdhui()]) || 0;
    var serie = serieJours();
    var objectif = objectifJour();
    var charge = chargeRestante();
    var objectifNote = noteObjectif(objectif, charge, jours, b.total);
    var dateTxt = jours === null ? "" : (jours > 0 ? "J−" + jours + " avant l'oral" : (jours === 0 ? "C'est le jour J" : "Oral passé"));
    var pctObjectif = Math.min(100, Math.round((faitAujourdhui / objectif) * 100));
    var nbRedhib = questionsActives().filter(function (q) { return importanceQuestion(q) === "redhibitoire"; }).length;

    var reprise = "";
    if (s && !s.finie && s.index < s.ids.length) {
      reprise = `<button type="button" class="duo-resume" data-action="reprendre">
        <span class="duo-resume__ico">▶</span>
        <span class="duo-resume__txt"><strong>Reprendre la séance</strong><small>Question ${s.index + 1} sur ${s.ids.length}</small></span>
        <span class="duo-resume__go">Go</span>
      </button>`;
    }

    var segments = [5, 10, 15].map(function (n) {
      return `<button type="button" class="segment${longueur === n ? " actif" : ""}" data-action="longueur" data-n="${n}">${n}</button>`;
    }).join("");

    var couleurs = { 1: "#1cb0f6", 2: "#ff4b4b", 3: "#ce82ff", 4: "#58cc02", 5: "#ff9600", 6: "#ffc800", 7: "#2ec4b6", 8: "#e84393" };
    var emojis = { 1: "🧭", 2: "❤️", 3: "🏛️", 4: "🤝", 5: "💬", 6: "🎯", 7: "📰", 8: "🧾" };
    var path = Object.keys(CATEGORIES).map(function (cat) {
      var c = bilanCategorie(Number(cat));
      var impCat = CATEGORIES[cat].importance || "importante";
      return `<button type="button" class="duo-node" data-action="categorie" data-cat="${cat}" data-n="5" style="--c:${couleurs[cat]}" aria-label="${echapper(CATEGORIES[cat].nom)} : ${c.travaillees} questions sur ${c.total}, importance ${IMPORTANCES[impCat].label}">
        <span class="duo-node__circle" style="--pct:${c.pctAJour}"><span>${emojis[cat]}</span></span>
        <span class="duo-node__label">${CATEGORIES[cat].court}</span>
        <span class="duo-node__sub">${c.travaillees}/${c.total}</span>
        <span class="duo-node__imp duo-node__imp--${impCat}">${IMPORTANCES[impCat].label}</span>
      </button>`;
    }).join("");

    zone.innerHTML = `<div class="page page--duo">
      <div class="duo-hero">
        <div>
          <p class="duo-kicker">Agent administratif principal · DGFiP</p>
          <h1 class="duo-titre">Salut,<br>prêt pour l'oral ?</h1>
          <p class="duo-sub">${b.total} questions, ${Object.keys(CATEGORIES).length} catégories, dont ${nbRedhib} rédhibitoires, pour arriver à l'aise le jour J.</p>
        </div>
        <div class="duo-score">
          <div class="duo-ring" style="--pct:${b.pctAJour}" role="img" aria-label="Maîtrise à jour : ${b.pctAJour} pour cent. Score déclaré : ${b.pct} pour cent." title="${titreScore}">
            <div class="duo-ring__in"><strong>${b.pctAJour}%</strong><span>à jour</span></div>
          </div>
          <span class="duo-score__brut" title="Ta note déclarée, sans tenir compte des révisions en retard.">${b.pct} % déclaré</span>
        </div>
      </div>

      <div class="duo-daily">
        <div class="duo-daily__bloc"><span class="duo-flame">🔥</span><div><strong>${serie}</strong><span>jour${serie > 1 ? "s" : ""} de série</span></div></div>
        <div class="duo-daily__bloc duo-daily__bloc--right"><div><strong>${faitAujourdhui}/${objectif}</strong><span>objectif du jour</span></div></div>
      </div>
      <div class="duo-progress" role="progressbar" aria-valuenow="${faitAujourdhui}" aria-valuemin="0" aria-valuemax="${objectif}"><span style="width:${pctObjectif}%"></span></div>
      <p class="duo-objectif"><span aria-hidden="true">🎯</span><span>${objectifNote}</span></p>

      <div class="duo-date">
        <label for="date-concours">📅 Mon oral</label>
        <input class="champ-date" type="date" id="date-concours" value="${etat.concours}" aria-label="Date de mon oral">
        ${dateTxt ? `<span>${dateTxt}</span>` : ""}
      </div>

      ${reprise}

      <button type="button" class="duo-cta" data-action="intelligente" data-n="${longueur}">
        <span class="duo-cta__ico">⚡</span>
        <span class="duo-cta__txt"><strong>Séance intelligente</strong><small>Les révisions dues, puis les nouveautés</small></span>
        <span class="duo-cta__go">GO</span>
      </button>

      <div class="duo-quick">
        <button type="button" data-action="redhibitoires" data-n="${longueur}">🎯 Rédhibitoires</button>
        <button type="button" data-action="aleatoire" data-n="${longueur}">🎲 Aléatoire</button>
        <button type="button" data-action="ciblee" data-niveau="encours" data-n="${longueur}" ${b.compte.encours ? "" : "disabled"}>🌱 Mes erreurs</button>
        <button type="button" data-action="ciblee" data-niveau="presque" data-n="${longueur}" ${b.compte.presque ? "" : "disabled"}>🌤 Presque</button>
      </div>

      <div class="duo-length"><span>Questions par séance</span><div class="segments">${segments}</div></div>

      <div class="duo-stats">
        <div class="duo-stat duo-stat--vert"><span>🌱</span><strong>${b.compte.encours}</strong><small>à travailler</small></div>
        <div class="duo-stat duo-stat--orange"><span>🌤</span><strong>${b.compte.presque}</strong><small>presque</small></div>
        <div class="duo-stat duo-stat--bleu"><span>⭐</span><strong>${b.compte.pret}</strong><small>prêt</small></div>
      </div>

      <div class="duo-section-tete"><h2>Ton parcours</h2><span>${b.travaillees}/${b.total}</span></div>
      <div class="duo-path">${path}</div>

      ${etat.derniereSeance ? `<button type="button" class="duo-last" data-action="voir-bilan">↺ Dernière séance · ${MODES[etat.derniereSeance.mode] || "révision"}</button>` : ""}

      <details class="duo-backup">
        <summary><span>💾</span> Sauvegarde et synchronisation</summary>
        <div class="duo-backup__corps">
          <p class="bloc__aide">La progression est enregistrée dans ce navigateur. « Sauvegarder » crée un fichier de secours JSON à déposer dans Drive ou Fichiers.</p>
          <div class="sauvegarde__actions">
            <button type="button" class="btn btn--fantome" data-action="exporter">Sauvegarder</button>
            <button type="button" class="btn btn--fantome" data-action="importer">Restaurer</button>
          </div>
          <p class="bloc__aide" style="margin-top:9px">${etat.derniereSauvegarde ? "Dernière sauvegarde le " + dateCourte(etat.derniereSauvegarde) + "." : "Aucune sauvegarde exportée pour l'instant."}</p>
          ${blocDrive()}
        </div>
      </details>
    </div>`;

    var champ = $("#date-concours");
    if (champ) {
      champ.addEventListener("change", function () {
        var v = champ.value;
        if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) { toast("Date invalide."); rendreAccueil(); return; }
        etat.concours = v;
        sauver();
        rendreAccueil();
        toast("Date de l'oral enregistrée : " + dateCourte(v) + ".");
      });
    }
  }

  /* ---------------- rendu : séance ---------------- */

  function rendreSeance() {
    var zone = $("#ecran-seance");
    if (!zone) return;
    var s = etat.seance;
    if (!s) {
      zone.innerHTML = '<div class="page"><p class="vide">Aucune séance en cours.</p>' +
        '<div style="text-align:center;margin-top:16px"><button type="button" class="btn btn--primaire" data-action="accueil">Retour à l\'accueil</button></div></div>';
      return;
    }
    if (s.index >= s.ids.length) { terminerSeance(); return; }

    var q = parId(s.ids[s.index]);
    if (!q) {
      s.index++;
      if (s.index >= s.ids.length) { terminerSeance(); return; }
      sauver();
      rendreSeance();
      return;
    }

    if (chrono.id !== q.id) {
      if (chrono.interval) { clearInterval(chrono.interval); chrono.interval = null; }
      chrono.id = q.id;
      chrono.restant = q.duree || 90;
    }

    var deja = s.evaluations[q.id];
    var montre = revele || !!deja;
    var parfaits = 0;
    Object.keys(s.evaluations).forEach(function (id) {
      if (s.evaluations[id].apres === "pret") parfaits++;
    });

    var segments = s.ids.map(function (id, i) {
      var etatSeg = s.evaluations[id] ? " fait" : (i === s.index ? " courant" : "");
      return '<span class="progres-segments__seg' + etatSeg + '"></span>';
    }).join("");

    var html = '<div class="seance">' +
      '<div class="seance__tete">' +
        '<button type="button" class="lien-sortie" data-action="quitter">Quitter</button>' +
        '<div class="seance__progres">' +
          '<div class="progres-segments">' + segments + "</div>" +
          '<p class="seance__compte">Question ' + (s.index + 1) + " sur " + s.ids.length +
            (parfaits ? " · " + parfaits + " prêt" + (parfaits > 1 ? "s" : "") : "") + "</p>" +
        "</div>" +
      "</div>" +

      '<div class="seance__corps">' +
      '<div class="carte-flip' + (montre ? " retournee" : "") + '" id="carte-flip">' +
        '<div class="carte-flip__inner">' +
          '<div class="carte-flip__face carte-flip__face--recto"' + (montre ? ' aria-hidden="true" inert' : "") + '>' +
            '<div class="carte carte--question">' +
              '<div class="question__meta">' +
                puceImportance(q) +
                '<span class="puce puce--cat">' + CATEGORIES[q.cat].court + "</span>" +
                '<span class="puce">' + echapper(q.theme) + "</span>" +
                (q.statut !== "probable" ? '<span class="puce puce--' + q.statut + '">' + (STATUTS[q.statut] || q.statut) + "</span>" : "") +
              "</div>" +
              '<h2 class="question__texte">' + marqueurQuestion(q) + echapper(q.question) + "</h2>" +
              (q.enjeu ? '<p class="question__enjeu">' + echapper(q.enjeu) + "</p>" : "") +
              '<div class="question__pied">' +
                '<button type="button" id="chrono-btn" class="chrono' + (chrono.restant <= 0 ? " fini" : "") + '" data-action="chrono" aria-label="Chronomètre conseillé : ' + (q.duree || 90) + ' secondes">' +
                  '<span aria-hidden="true">⏱</span><span class="chrono__valeur" id="chrono-valeur">' + formatSecondes(chrono.restant) + "</span>" +
                "</button>" +
                '<button type="button" class="btn btn--primaire" data-action="reveler">' + (deja ? "Revoir la réponse" : "Voir la réponse") + "</button>" +
              "</div>" +
              '<p class="carte-flip__indice" aria-hidden="true">↻ Clique sur la carte pour la retourner</p>' +
            "</div>" +
          "</div>" +
          '<div class="carte-flip__face carte-flip__face--verso"' + (montre ? "" : ' aria-hidden="true" inert') + '>' +
            '<div class="carte carte--reponse">' +
              '<div class="carte-flip__rappel">' +
                '<span class="reponse__legende">Question</span>' +
                '<p>' + marqueurQuestion(q) + echapper(q.question) + "</p>" +
              "</div>" +
              rendreReponse(q, {}) +
            "</div>" +
            '<div class="pied-reponse">' +
              '<span class="pied-reponse__info">' + (deja ? "Revu le " + dateCourte(etat.questions[q.id].prochaineRevision) : "Choisis ton niveau") + "</span>" +
              '<div class="pied-reponse__niveaux">' +
                ["encours", "presque", "pret"].map(function (n) {
                  var info = NIVEAU[n];
                  var choisi = deja && deja.apres === n;
                  return '<button type="button" class="niveau-mini niveau-mini--' + info.classe + (choisi ? " choisi" : "") +
                    '" data-action="evaluer" data-niveau="' + n + '" aria-pressed="' + (choisi ? "true" : "false") +
                    '" title="' + echapper(info.aide) + '">' + info.label + "</button>";
                }).join("") +
              "</div>" +
              '<button type="button" class="btn btn--primaire" data-action="suivante"' + (deja ? "" : " disabled") + ">" +
                (s.index + 1 >= s.ids.length ? "Terminer" : "Suivant") + " →</button>" +
            "</div>" +
            '<button type="button" class="mini-btn carte-flip__retour" data-action="retourner">↺ Revoir la question</button>' +
          "</div>" +
        "</div>" +
      "</div>" +
      '<div class="seance__actions-secondaires">' +
        '<button type="button" class="mini-btn" data-action="reporter" data-id="' + q.id + '">Passer cette question à demain</button>' +
        '<button type="button" class="mini-btn" data-action="classer" data-id="' + q.id + '">Classer · ne plus la demander</button>' +
        '<button type="button" class="mini-btn mini-btn--poubelle" data-action="corbeille" data-id="' + q.id + '">' + ICONE_POUBELLE + ' Mettre à la poubelle</button>' +
      "</div>";

    html += "</div></div>";
    zone.innerHTML = html;
    appliquerSurlignages(q.id, zone);
    afficherChrono();
  }

  /* Retourne la carte à apprendre : recto = question, verso = réponse.
     Le changement de face se fait sans re-rendu pour garder l'animation 3D. */
  function retournerCarte(versVerso) {
    var carte = document.querySelector("#ecran-seance .carte-flip");
    if (!carte) return;
    var montre = versVerso !== false;
    revele = montre;
    carte.classList.toggle("retournee", montre);
    var recto = carte.querySelector(".carte-flip__face--recto");
    var verso = carte.querySelector(".carte-flip__face--verso");
    [[recto, !montre], [verso, montre]].forEach(function (paire) {
      var face = paire[0];
      var visible = paire[1];
      if (!face) return;
      if (visible) {
        face.removeAttribute("inert");
        face.removeAttribute("aria-hidden");
      } else {
        if (face.contains(document.activeElement) && document.activeElement.blur) document.activeElement.blur();
        face.setAttribute("inert", "");
        face.setAttribute("aria-hidden", "true");
      }
    });
  }

  function afficherChrono() {
    var el = document.getElementById("chrono-valeur");
    var btn = document.getElementById("chrono-btn");
    if (el) el.textContent = formatSecondes(chrono.restant);
    if (btn) btn.classList.toggle("fini", chrono.restant <= 0);
  }

  function basculerChrono() {
    if (chrono.interval) {
      clearInterval(chrono.interval);
      chrono.interval = null;
      return;
    }
    if (chrono.restant <= 0) {
      var q = parId(chrono.id);
      chrono.restant = (q && q.duree) || 90;
    }
    chrono.interval = setInterval(function () {
      chrono.restant--;
      if (chrono.restant <= 0) {
        chrono.restant = 0;
        clearInterval(chrono.interval);
        chrono.interval = null;
      }
      afficherChrono();
    }, 1000);
    afficherChrono();
  }

  /* ---------------- rendu : bilan ---------------- */

  function rendreBilan() {
    var zone = $("#ecran-bilan");
    if (!zone) return;
    var s = etat.derniereSeance;
    if (!s) {
      zone.innerHTML = '<div class="page"><p class="vide">Aucun bilan disponible.</p></div>';
      return;
    }

    var compte = { encours: 0, presque: 0, pret: 0 };
    Object.keys(s.evaluations).forEach(function (id) {
      var n = s.evaluations[id].apres;
      if (compte[n] !== undefined) compte[n]++;
    });

    var ratees = Object.keys(s.evaluations).filter(function (id) { return s.evaluations[id].apres === "encours"; });
    var parCat = {};
    s.ids.forEach(function (id) {
      var q = parId(id);
      if (!q) return;
      if (!parCat[q.cat]) parCat[q.cat] = { total: 0, ok: 0 };
      parCat[q.cat].total++;
      var ev = s.evaluations[id];
      if (ev && (ev.apres === "pret" || ev.apres === "presque")) parCat[q.cat].ok++;
    });

    var conseil;
    if (ratees.length) conseil = "Reprends " + pluriel(ratees.length, "question") + " à retravailler dès demain.";
    else if (compte.presque) conseil = "Les " + compte.presque + " questions « presque » sont à consolider à la prochaine séance.";
    else conseil = "Reviens demain pour garder ta série et ancrer ces acquis.";

    var html = '<div class="page">' +
      '<span class="etiquette">Bilan de séance</span>' +
      '<h1 class="titre-page">' + (compte.pret + compte.presque) + " acquis, " + compte.encours + " à revoir.</h1>" +
      '<p class="sous-titre">' + (MODES[s.mode] || "Séance") + " · " + pluriel(s.ids.length, "question") + " travaillée" + (s.ids.length > 1 ? "s" : "") + ".</p>" +

      '<div class="bilan__grille">' +
        '<div class="bilan__chiffre bilan__chiffre--vert"><p class="bilan__val">' + compte.encours + '</p><p class="bilan__lab">À travailler</p></div>' +
        '<div class="bilan__chiffre bilan__chiffre--orange"><p class="bilan__val">' + compte.presque + '</p><p class="bilan__lab">Presque</p></div>' +
        '<div class="bilan__chiffre bilan__chiffre--bleu"><p class="bilan__val">' + compte.pret + '</p><p class="bilan__lab">Prêt</p></div>' +
      "</div>" +

      '<section class="bloc">' +
        '<h2 class="bloc__titre">Par catégorie</h2>' +
        '<div class="themes">' +
          Object.keys(parCat).map(function (cat) {
            var c = parCat[cat];
            var pct = Math.round((c.ok / c.total) * 100);
            return '<div class="theme-ligne"><span class="theme-ligne__nom">' + CATEGORIES[cat].nom + "</span>" +
              '<span class="theme-ligne__pct">' + c.ok + "/" + c.total + "</span>" +
              '<div class="barre barre--fine"><div class="barre__remplissage" style="width:' + pct + '%"></div></div></div>';
          }).join("") +
        "</div>" +
      "</section>" +

      (ratees.length
        ? '<section class="bloc"><h2 class="bloc__titre">À retravailler</h2><div class="bilan__liste">' +
            ratees.map(function (id) {
              var q = parId(id);
              if (!q) return "";
              return '<button type="button" class="bilan__ligne" data-question="' + id + '">' +
                '<span class="point point--vert"></span><span>' + marqueurQuestion(q) + echapper(q.question) + "</span><span>voir</span></button>";
            }).join("") +
          "</div></section>"
        : "") +

      '<div class="sauvegarde__actions" style="margin-top:24px">' +
        (ratees.length ? '<button type="button" class="btn btn--primaire" data-action="refaire-ratees">Refaire les ratées</button>' : "") +
        '<button type="button" class="btn btn--primaire" data-action="intelligente" data-n="' + longueur + '">Nouvelle séance</button>' +
        '<button type="button" class="btn btn--fantome" data-action="accueil">Retour à l\'accueil</button>' +
      "</div>" +
      '<div class="bilan__conseil"><span aria-hidden="true">🌱</span><p><strong>Prochaine étape</strong>' + conseil + "</p></div>" +
    "</div>";

    zone.innerHTML = html;
  }

  /* ---------------- rendu : banque ---------------- */

  function niveauBadge(f) {
    if (f && f.corbeille) return '<span class="badge badge--corbeille">Corbeille</span>';
    if (f && f.classee) return '<span class="badge badge--classee">Classée</span>';
    if (!f || !f.niveau) return '<span class="badge">Nouvelle</span>';
    var info = NIVEAU[f.niveau];
    return '<span class="badge badge--' + info.classe + '">' + info.label + "</span>";
  }

  function boutonCorbeille(nbCorbeilleTotal) {
    if (!nbCorbeilleTotal) return "";
    if (filtreNiveau === "corbeille") {
      return '<button type="button" class="mini-btn mini-btn--poubelle" data-action="vider-corbeille">' + ICONE_POUBELLE + ' Vider la corbeille · ' + nbCorbeilleTotal + '</button>';
    }
    return '<button type="button" class="mini-btn mini-btn--poubelle" data-action="voir-corbeille">' + ICONE_POUBELLE + ' Corbeille · ' + nbCorbeilleTotal + '</button>';
  }

  function rendreBanque() {
    var zone = $("#ecran-banque");
    if (!zone) return;
    var base = banqueActive();
    var estEssentiel = questionnaire === "essentiel";
    var nbCorbeille = base.filter(function (q) {
      var f = etat.questions[q.id];
      return f && f.corbeille && !f.supprimee;
    }).length;
    var nbActifs = base.length - nbCorbeille;
    var nbActifsComplet = BANQUE.filter(function (q) {
      var f = etat.questions[q.id];
      return !(f && (f.corbeille || f.supprimee));
    }).length;
    var nbActifsEssentiel = listeEssentielle().filter(function (q) {
      var f = etat.questions[q.id];
      return !(f && (f.corbeille || f.supprimee));
    }).length;
    var nbCorbeilleTotal = BANQUE.filter(function (q) {
      var f = etat.questions[q.id];
      return f && f.corbeille && !f.supprimee;
    }).length;

    var optionsCat = '<option value="0">Toutes les catégories</option>' +
      Object.keys(CATEGORIES).map(function (c) {
        return '<option value="' + c + '"' + (Number(c) === filtrePartie ? " selected" : "") + ">" + CATEGORIES[c].nom + " · " + IMPORTANCES[CATEGORIES[c].importance || "importante"].label + "</option>";
      }).join("");

    var optionsStatut = '<option value="tous">Tous les statuts</option>' +
      Object.keys(STATUTS).map(function (s) {
        return '<option value="' + s + '"' + (s === filtreStatut ? " selected" : "") + ">" + STATUTS[s] + "</option>";
      }).join("");

    var optionsImportance = '<option value="toutes">Toutes les importances</option>' +
      RANGS_IMPORTANCE.map(function (i) {
        return '<option value="' + i + '"' + (i === filtreImportance ? " selected" : "") + ">" + IMPORTANCES[i].label + "</option>";
      }).join("");

    var optionsNiveau = '<option value="tous">Tous les niveaux</option>' +
      '<option value="nouvelle"' + (filtreNiveau === "nouvelle" ? " selected" : "") + ">Non travaillées</option>" +
      ["encours", "presque", "pret"].map(function (n) {
        return '<option value="' + n + '"' + (n === filtreNiveau ? " selected" : "") + ">" + NIVEAU[n].label + "</option>";
      }).join("") +
      '<option value="classee"' + (filtreNiveau === "classee" ? " selected" : "") + ">Classées</option>" +
      '<option value="corbeille"' + (filtreNiveau === "corbeille" ? " selected" : "") + ">Corbeille" + (nbCorbeilleTotal ? " (" + nbCorbeilleTotal + ")" : "") + "</option>";

    var choixQuestionnaires = '<div class="questionnaires" role="tablist" aria-label="Choix du questionnaire">' +
      '<button type="button" class="questionnaire' + (!estEssentiel ? " actif" : "") + '" data-questionnaire="complet" role="tab" aria-selected="' + (!estEssentiel) + '">' +
        '<strong>Questionnaire complet</strong><small>' + nbActifsComplet + " questions · tout le programme</small></button>" +
      '<button type="button" class="questionnaire' + (estEssentiel ? " actif" : "") + '" data-questionnaire="essentiel" role="tab" aria-selected="' + estEssentiel + '">' +
        "<strong>Questionnaire essentiel</strong><small>" + nbActifsEssentiel + " questions · le socle</small></button>" +
    "</div>";
    var sousTitreBanque = estEssentiel
      ? QUESTIONNAIRE_ESSENTIEL.sousTitre + " Les questions mises à la poubelle sortent de ce questionnaire. « Vider la corbeille » les supprime définitivement."
      : "Cherche un thème, un mot-clé ou une formulation. Les questions sont classées par importance : les rédhibitoires d'abord. Ouvre une fiche pour lire la réponse modèle, noter ton niveau et écrire ta propre réponse. Les questions classées restent visibles, barrées ; celles mises à la poubelle sortent de la banque et des séances. « Vider la corbeille » les supprime définitivement.";
    var actionSeance = estEssentiel ? '<div class="questionnaire__actions"><button type="button" class="btn btn--primaire" data-action="seance-essentiels">Lancer une séance sur les essentiels</button></div>' : "";
    var compteImportances = { redhibitoire: 0, importante: 0, secondaire: 0 };
    base.forEach(function (q) {
      var f = etat.questions[q.id];
      if (f && (f.corbeille || f.supprimee)) return;
      compteImportances[importanceQuestion(q)]++;
    });
    var legendeImportances = '<div class="legende-importances" aria-label="Importance des questions">' +
      RANGS_IMPORTANCE.map(function (i) {
        return '<span class="legende-importance" title="' + echapper(IMPORTANCES[i].aide) + '">' +
          '<span class="puce puce--' + i + '">' + IMPORTANCES[i].label + '</span>' +
          '<span class="legende-importance__n">' + compteImportances[i] + '</span>' +
        '</span>';
      }).join("") +
    "</div>" +
    '<p class="legende-importances__aide">Rédhibitoire : question éliminatoire, à maîtriser en premier. Importante : question attendue. Moins importante : question de complément.</p>';

    zone.innerHTML = '<div class="page">' +
      '<span class="etiquette">' + (estEssentiel ? "Questionnaire essentiel" : "Questionnaire complet") + '</span>' +
      '<h1 class="titre-page">' + (estEssentiel ? "Les essentiels." : "Les " + nbActifs + " questions.") + '</h1>' +
      '<p class="sous-titre">' + sousTitreBanque + '</p>' +
      choixQuestionnaires +
      actionSeance +
      '<div class="legende-marqueurs" aria-label="Légende des types de questions">' +
        '<span><span class="marqueur marqueur--3">■</span>Connaissance</span>' +
        '<span><span class="marqueur marqueur--1">▲</span>Motivation</span>' +
        '<span><span class="marqueur marqueur--4">●</span>Situation</span>' +
        '<span><span class="marqueur marqueur--6">—</span>Piège / actualité</span>' +
      "</div>" +
      legendeImportances +
      '<div style="margin-top:20px">' +
        '<label class="sr-only" for="recherche">Rechercher une question</label>' +
        '<input class="recherche" id="recherche" type="search" placeholder="Rechercher un thème, un mot-clé…" value="' + echapper(recherche) + '">' +
        '<div class="filtres">' +
          '<label class="sr-only" for="filtre-cat">Catégorie</label>' +
          '<select class="champ" id="filtre-cat">' + optionsCat + "</select>" +
          '<label class="sr-only" for="filtre-importance">Importance</label>' +
          '<select class="champ" id="filtre-importance">' + optionsImportance + "</select>" +
          '<label class="sr-only" for="filtre-statut">Statut</label>' +
          '<select class="champ" id="filtre-statut">' + optionsStatut + "</select>" +
          '<label class="sr-only" for="filtre-niveau">Niveau</label>' +
          '<select class="champ" id="filtre-niveau">' + optionsNiveau + "</select>" +
        "</div>" +
        '<div class="banque__compte"><span id="compte-banque"></span>' +
          '<span id="actions-corbeille">' + boutonCorbeille(nbCorbeilleTotal) + '</span>' +
          '<button type="button" class="mini-btn" data-action="reset-filtres">Réinitialiser</button></div>' +
        '<div class="liste-questions" id="liste-banque"></div>' +
      "</div>" +
    "</div>";

    var champ = $("#recherche");
    champ.addEventListener("input", function () { recherche = champ.value; filtrerBanque(); });
    $("#filtre-cat").addEventListener("change", function (e) { filtrePartie = Number(e.target.value); filtrerBanque(); });
    $("#filtre-importance").addEventListener("change", function (e) { filtreImportance = e.target.value; filtrerBanque(); });
    $("#filtre-statut").addEventListener("change", function (e) { filtreStatut = e.target.value; filtrerBanque(); });
    $("#filtre-niveau").addEventListener("change", function (e) { filtreNiveau = e.target.value; filtrerBanque(); });

    filtrerBanque();
  }

  function filtrerBanque() {
    var liste = $("#liste-banque");
    var compte = $("#compte-banque");
    if (!liste || !compte) return;
    var base = banqueActive();
    var enCorbeilleVue = filtreNiveau === "corbeille";
    var source = enCorbeilleVue
      ? BANQUE.filter(function (q) { return !estSupprimee(etat.questions[q.id]); })
      : base;

    var r = normaliser(recherche);
    var resultats = source.filter(function (q) {
      if (filtrePartie && q.cat !== filtrePartie) return false;
      if (filtreStatut !== "tous" && q.statut !== filtreStatut) return false;
      if (filtreImportance !== "toutes" && importanceQuestion(q) !== filtreImportance) return false;
      var f = etat.questions[q.id];
      if (estSupprimee(f)) return false;
      if (filtreNiveau === "corbeille") {
        if (!(f && f.corbeille)) return false;
      } else {
        if (f && f.corbeille) return false;
        if (filtreNiveau === "classee") {
          if (!(f && f.classee)) return false;
        } else if (filtreNiveau === "nouvelle") {
          if (f && (f.niveau || f.classee)) return false;
        } else if (filtreNiveau !== "tous") {
          if (!f || f.niveau !== filtreNiveau || f.classee) return false;
        }
      }
      if (!r) return true;
      var texte = normaliser([
        q.question, q.theme, (q.motsCles || []).join(" "), CATEGORIES[q.cat].nom, (q.reponse || []).join(" ")
      ].join(" "));
      return texte.indexOf(r) !== -1;
    });

    /* Classement par importance : les rédhibitoires d'abord, puis les
       importantes, puis les moins importantes ; à importance égale, par catégorie. */
    resultats.sort(function (a, b) {
      return IMPORTANCES[importanceQuestion(a)].rang - IMPORTANCES[importanceQuestion(b)].rang ||
        a.cat - b.cat;
    });

    var classees = base.filter(function (q) {
      var f = etat.questions[q.id];
      return f && f.classee && !f.corbeille && !f.supprimee;
    }).length;
    var corbeilleesBase = base.filter(function (q) {
      var f = etat.questions[q.id];
      return f && f.corbeille && !f.supprimee;
    }).length;
    var nbCorbeilleTotal = BANQUE.filter(function (q) {
      var f = etat.questions[q.id];
      return f && f.corbeille && !f.supprimee;
    }).length;
    var zoneActionsCorbeille = document.getElementById("actions-corbeille");
    if (zoneActionsCorbeille) zoneActionsCorbeille.innerHTML = boutonCorbeille(nbCorbeilleTotal);
    var nbRedhibResultats = resultats.filter(function (q) { return importanceQuestion(q) === "redhibitoire"; }).length;
    var nbActifsBase = base.length - corbeilleesBase;
    if (enCorbeilleVue) {
      compte.textContent = pluriel(resultats.length, "question") + " dans la corbeille" +
        (nbRedhibResultats ? " · " + nbRedhibResultats + " rédhibitoire" + (nbRedhibResultats > 1 ? "s" : "") : "");
    } else {
      compte.textContent = pluriel(resultats.length, "question") + " sur " + nbActifsBase +
        (nbRedhibResultats ? " · " + nbRedhibResultats + " rédhibitoire" + (nbRedhibResultats > 1 ? "s" : "") : "") +
        (classees ? " · " + classees + " classée" + (classees > 1 ? "s" : "") : "") +
        (nbCorbeilleTotal ? " · " + nbCorbeilleTotal + " dans la corbeille" : "");
    }

    if (!resultats.length) {
      var messageVide = enCorbeilleVue
        ? (nbCorbeilleTotal ? "Aucune question ne correspond à cette recherche." : "La corbeille est vide.")
        : "Aucune question ne correspond à cette recherche.";
      liste.innerHTML = '<p class="vide">' + messageVide + '</p>';
      return;
    }

    liste.innerHTML = resultats.map(function (q) {
      var f = etat.questions[q.id];
      var enCorbeille = !!(f && f.corbeille && !f.supprimee);
      var classee = !!(f && f.classee && !enCorbeille);
      var revue = f && f.prochaineRevision && !classee && !enCorbeille ? " · revue " + dateCourte(f.prochaineRevision) : "";
      var classes = "ligne-question" + (classee ? " classee" : "") + (enCorbeille ? " corbeille" : "");
      var action = enCorbeille
        ? '<span class="ligne-question__actions">' +
            '<button type="button" class="ligne-question__poubelle ligne-question__poubelle--restaurer" data-action="restaurer" data-id="' + q.id + '" title="Restaurer cette question" aria-label="Restaurer cette question">↩</button>' +
            '<button type="button" class="ligne-question__poubelle ligne-question__poubelle--supprimer" data-action="supprimer-definitivement" data-id="' + q.id + '" title="Supprimer définitivement" aria-label="Supprimer définitivement cette question">✕</button>' +
          '</span>'
        : '<button type="button" class="ligne-question__poubelle" data-action="corbeille" data-id="' + q.id + '" title="Mettre cette question à la poubelle" aria-label="Mettre cette question à la poubelle">' + ICONE_POUBELLE + '</button>';
      return '<div class="' + classes + '" data-cat="' + q.cat + '">' +
        '<button type="button" class="ligne-question__ouvrir" data-question="' + q.id + '">' +
          '<span class="ligne-question__corps">' +
            '<span class="ligne-question__q">' + marqueurQuestion(q) + echapper(q.question) + "</span>" +
            '<span class="ligne-question__m">' + puceImportance(q) +
              '<span class="ligne-question__cat">' + CATEGORIES[q.cat].court + "</span><span>" + echapper(q.theme) + "</span>" +
              (q.statut !== "probable" ? "<span>·</span><span>" + (STATUTS[q.statut] || q.statut) + "</span>" : "") +
              "<span>" + revue + "</span></span>" +
          "</span>" +
          niveauBadge(f) +
        "</button>" +
        action +
      "</div>";
    }).join("");
  }

  /* ---------------- rendu : documents ---------------- */

  var filtreDoc = "toutes";
  var rechercheDoc = "";
  var docOuvert = null;

  function docsCollections() {
    var liste = [];
    (window.DOCUMENTS || []).forEach(function (d) {
      if (liste.indexOf(d.collection) === -1) liste.push(d.collection);
    });
    return liste;
  }

  function rendreDocs() {
    var zone = $("#ecran-docs");
    if (!zone) return;
    var docs = window.DOCUMENTS || [];
    if (!docs.length) {
      zone.innerHTML = '<div class="page"><span class="etiquette">Bibliothèque</span>' +
        '<h1 class="titre-page">Aucun document.</h1>' +
        '<p class="sous-titre">Le catalogue n\'a pas chargé : vérifie le fichier <code>data/8-documents.js</code>.</p></div>';
      return;
    }

    var puces = [{ cle: "toutes", nom: "Tout", n: docs.length }].concat(docsCollections().map(function (c) {
      return { cle: c, nom: c, n: docs.filter(function (d) { return d.collection === c; }).length };
    }));

    zone.innerHTML = '<div class="page">' +
      '<span class="etiquette">Bibliothèque</span>' +
      '<h1 class="titre-page">Mes documents.</h1>' +
      '<p class="sous-titre">' + docs.length + ' pages classées : le carnet d\'oral, tes fiches manuscrites, le mémo des valeurs et le dépliant des taxes d\'urbanisme. Ouvre une page pour la lire en grand.</p>' +
      '<div class="docs-recherche">' +
        '<label class="sr-only" for="recherche-doc">Rechercher un document</label>' +
        '<input class="recherche" id="recherche-doc" type="search" placeholder="Rechercher un thème, un sigle…" value="' + echapper(rechercheDoc) + '">' +
      '</div>' +
      '<div class="docs-filtres">' + puces.map(function (p) {
        return '<button type="button" class="puce-filtre' + (filtreDoc === p.cle ? " actif" : "") + '" data-doc-action="filtre" data-doc-filtre="' + echapper(p.cle) + '">' +
          echapper(p.nom) + '<span>' + p.n + "</span></button>";
      }).join("") + "</div>" +
      '<div class="docs-grille" id="docs-grille"></div>' +
    "</div>";

    var champ = $("#recherche-doc");
    if (champ) champ.addEventListener("input", function () { rechercheDoc = champ.value; filtrerDocs(); });
    filtrerDocs();
  }

  function filtrerDocs() {
    var grille = $("#docs-grille");
    if (!grille) return;
    var r = normaliser(rechercheDoc);
    var liste = (window.DOCUMENTS || []).filter(function (d) {
      if (filtreDoc !== "toutes" && d.collection !== filtreDoc) return false;
      if (!r) return true;
      var texte = normaliser([d.titre, d.sousTitre, d.resume, d.page, d.collection,
        (d.mots || []).join(" "), (d.points || []).join(" ")].join(" "));
      return texte.indexOf(r) !== -1;
    });

    if (!liste.length) {
      grille.innerHTML = '<p class="vide" style="grid-column:1/-1">Aucun document ne correspond à cette recherche.</p>';
      return;
    }

    grille.innerHTML = liste.map(function (d) {
      return '<button type="button" class="doc-carte" data-doc="' + d.id + '">' +
        '<span class="doc-carte__img"><img src="' + d.vignette + '" alt="" loading="lazy" decoding="async">' +
          '<span class="doc-carte__page">' + echapper(d.page) + "</span></span>" +
        '<span class="doc-carte__txt"><strong>' + echapper(d.titre) + '</strong><small>' + echapper(d.sousTitre) + "</small></span>" +
      "</button>";
    }).join("");
  }

  function ouvrirDoc(id) {
    var docs = window.DOCUMENTS || [];
    var d = docs.filter(function (x) { return x.id === id; })[0];
    if (!d) return;
    docOuvert = id;
    $("#lecteur-etiquette").textContent = d.collection + " · " + d.page;
    $("#lecteur-titre").textContent = d.titre;
    var img = $("#lecteur-img");
    img.src = d.image;
    img.alt = d.titre + " — " + d.sousTitre;
    $("#lecteur-points").innerHTML = d.points.map(function (p) { return "<li>" + echapper(p) + "</li>"; }).join("");
    $("#lecteur-lien").href = d.image;
    var lecteur = $("#lecteur");
    if (lecteur && !lecteur.open) lecteur.showModal();
    var corps = lecteur && lecteur.querySelector(".lecteur__corps");
    if (corps) corps.scrollTop = 0;
    majBoutonsDoc();
  }

  function majBoutonsDoc() {
    var docs = window.DOCUMENTS || [];
    var i = docs.map(function (d) { return d.id; }).indexOf(docOuvert);
    var prec = document.querySelector('[data-doc-action="precedent"]');
    var suiv = document.querySelector('[data-doc-action="suivant"]');
    if (prec) prec.disabled = i <= 0;
    if (suiv) suiv.disabled = i === -1 || i >= docs.length - 1;
  }

  function docSuivant(pas) {
    var docs = window.DOCUMENTS || [];
    var i = docs.map(function (d) { return d.id; }).indexOf(docOuvert);
    var j = i + pas;
    if (j < 0 || j >= docs.length) return;
    ouvrirDoc(docs[j].id);
  }

  function fermerDoc() {
    var lecteur = $("#lecteur");
    if (lecteur && lecteur.open) lecteur.close();
    docOuvert = null;
  }

  function compterMots(t) {
    var s = String(t || "").trim();
    return s ? s.split(/\s+/).length : 0;
  }

  var minuterieSauvegarde = null;
  function programmerSauvegarde() {
    clearTimeout(minuterieSauvegarde);
    minuterieSauvegarde = setTimeout(function () { sauver(); }, 500);
  }

  /* ---------------- rendu : discours 2 minutes ---------------- */

  var DISCOURS_PHASES = [
    { nom: "Accroche", duree: 15 },
    { nom: "Parcours", duree: 65 },
    { nom: "Aujourd'hui", duree: 25 },
    { nom: "Projection", duree: 15 }
  ];

  /* Remplace quelques expressions par un surlignage, sans mélanger le HTML
     de mise en page avec le texte du discours. */
  function enrichirDiscours(texte, regles) {
    var html = texteRiche(texte || "");
    (regles || []).forEach(function (regle) {
      html = html.replace(regle[0], regle[1]);
    });
    return html;
  }

  function discoursEtat() {
    if (!etat.discours || typeof etat.discours !== "object") {
      etat.discours = { textes: {}, notes: "", apprentissages: null, points: null, maj: null };
    }
    if (!etat.discours.textes || typeof etat.discours.textes !== "object") etat.discours.textes = {};
    return etat.discours;
  }

  function texteDiscours(cle, defaut, regles) {
    var textes = discoursEtat().textes;
    if (Object.prototype.hasOwnProperty.call(textes, cle)) {
      return echapper(textes[cle]).replace(/\n/g, "<br>");
    }
    if (!String(defaut || "").trim()) return "";
    return enrichirDiscours(defaut, regles);
  }

  function listeDiscours(cle, defaut) {
    var valeur = discoursEtat()[cle];
    return Array.isArray(valeur) ? valeur : (defaut || []);
  }

  var CHAMPS_DISCOURS = ["ouverture", "premiereExperience", "alternance", "formation", "aujourdhui", "projet", "conclusion"];

  function texteCompletDiscours() {
    var d = window.DISCOURS_2MIN || {};
    var textes = discoursEtat().textes;
    var lignes = CHAMPS_DISCOURS.map(function (cle) {
      return Object.prototype.hasOwnProperty.call(textes, cle) ? textes[cle] : (d[cle] || "");
    }).filter(function (t) { return String(t || "").trim(); });
    if (!Object.prototype.hasOwnProperty.call(textes, "ouverture") && lignes.length && !/^\s*bonjour/i.test(lignes[0])) {
      lignes[0] = "Bonjour. " + lignes[0];
    }
    return lignes.join("\n\n");
  }

  function attrEditionDiscours() {
    return editionDiscours ? ' contenteditable="true" spellcheck="true" role="textbox" aria-multiline="true"' : "";
  }

  function majCompteurDiscours() {
    var mots = compterMots(texteCompletDiscours());
    var estimation = Math.round((mots / 140) * 60);
    var compte = document.getElementById("discours-mots");
    var duree = document.getElementById("discours-duree");
    if (compte) compte.textContent = pluriel(mots, "mot");
    if (duree) duree.textContent = "≈ " + formatSecondes(estimation) + " à 140 mots/min";
  }

  function rendreDiscours() {
    var zone = $("#ecran-discours");
    if (!zone) return;
    var d = window.DISCOURS_2MIN;
    if (!d || !d.texte) {
      zone.innerHTML = '<div class="page"><p class="vide">Le discours n\'a pas chargé.</p></div>';
      return;
    }

    var mots = compterMots(texteCompletDiscours());
    var estimation = Math.round((mots / 140) * 60);
    var ouverture = texteDiscours("ouverture", d.ouverture, [
      ["2 environnements differents", '<span class="feuille__surligne">2 environnements differents</span>'],
      ["parcours", '<span class="feuille__souligne feuille__souligne--orange">parcours</span>']
    ]);
    var premiere = texteDiscours("premiereExperience", d.premiereExperience, []);
    var alternance = texteDiscours("alternance", d.alternance, [
      ["RIE V2", '<span class="feuille__surligne">RIE V2</span>'],
      ["TOIP", '<span class="feuille__souligne feuille__souligne--rose">TOIP</span>']
    ]);
    var formation = texteDiscours("formation", d.formation, [
      ["BTS et licence AIS", '<span class="feuille__surligne">BTS et licence AIS</span>'],
      ["former par moi-même", '<span class="feuille__souligne feuille__souligne--bleu">former par moi-même</span>']
    ]);
    var aujourdhui = texteDiscours("aujourdhui", d.aujourdhui, [
      ["EC / courrier / courriel", '<span class="feuille__surligne">EC / courrier / courriel</span>'],
      ["services compétents", '<span class="feuille__souligne feuille__souligne--violet">services compétents</span>']
    ]);
    var projet = texteDiscours("projet", d.projet, [
      ["contact collègues", '<span class="feuille__surligne">contact collègues</span>']
    ]);
    var conclusion = texteDiscours("conclusion", d.conclusion, [
      ["intégrer pleinement la DGFiP", '<span class="feuille__surligne">intégrer pleinement la DGFiP</span>']
    ]);
    var notes = discoursEtat().notes || "";

    var apprentissages = listeDiscours("apprentissages", d.apprentissages);
    var pointsCles = listeDiscours("points", d.points);
    var liste = apprentissages.map(function (x, i) {
      return '<li data-discours-apprentissage="' + i + '"' + attrEditionDiscours() + '>' + echapper(x) + "</li>";
    }).join("");
    var points = pointsCles.map(function (x, i) {
      return '<span class="feuille__point"><b aria-hidden="true">▲</b> <span data-discours-point="' + i + '"' + attrEditionDiscours() + '>' + echapper(x) + "</span></span>";
    }).join("");

    zone.innerHTML = '<div class="page page--discours">' +
      '<div class="discours__barre">' +
        '<span class="discours__kicker">Ma présentation · version agent</span>' +
        '<div class="discours__chrono">' +
          '<button type="button" class="mini-btn" data-action="discours-editer">' + (editionDiscours ? "Terminer" : "Modifier") + '</button>' +
          '<span class="discours__phase" id="discours-phase">Prêt</span>' +
          '<strong class="discours__temps" id="discours-temps">2:00</strong>' +
          '<button type="button" class="mini-btn" data-action="discours-start" id="discours-bouton">Lancer</button>' +
          '<button type="button" class="mini-btn" data-action="discours-reset">Reset</button>' +
        "</div>" +
      "</div>" +
      '<div class="discours__meta"><span>2 minutes</span><span id="discours-mots">' + pluriel(mots, "mot") + '</span><span id="discours-duree">≈ ' + formatSecondes(estimation) + " à 140 mots/min</span></div>" +
      (editionDiscours ? '<p class="discours__edition">✎ Mode édition : clique dans un cadre pour corriger le texte, ou dans « Mes annotations ». Tout est sauvegardé automatiquement.</p>' : "") +

      '<article class="feuille" aria-label="Trame manuscrite du discours de présentation">' +
        '<span class="feuille__scotch feuille__scotch--g" aria-hidden="true"></span>' +
        '<span class="feuille__scotch feuille__scotch--d" aria-hidden="true"></span>' +
        '<h1 class="feuille__titre">' + echapper(d.titre) + "</h1>" +
        '<p class="feuille__legende">' + echapper(d.legende) + "</p>" +

        (ouverture ? '<div class="feuille__bloc feuille__bloc--rose">' +
          '<span class="feuille__annotation feuille__annotation--rose">Mon parcours</span>' +
          '<p class="feuille__texte" data-discours-champ="ouverture"' + attrEditionDiscours() + ">" + ouverture + "</p>" +
        "</div>" : "") +

        (premiere ? '<div class="feuille__bloc feuille__bloc--orange">' +
          '<span class="feuille__annotation feuille__annotation--orange">1re expérience · 2025</span>' +
          '<p class="feuille__texte" data-discours-champ="premiereExperience"' + attrEditionDiscours() + ">" + premiere + "</p>" +
        "</div>" : "") +

        (alternance ? '<div class="feuille__bloc feuille__bloc--violet">' +
          '<span class="feuille__annotation feuille__annotation--violet">RIE V2 · ToIP</span>' +
          '<p class="feuille__texte" data-discours-champ="alternance"' + attrEditionDiscours() + ">" + alternance + "</p>" +
        "</div>" : "") +

        (apprentissages.length ? '<div class="feuille__bloc feuille__bloc--vert">' +
          '<p class="feuille__sous-titre">Missions m\'ont appris à :</p>' +
          '<ul class="feuille__liste">' + liste + "</ul>" +
        "</div>" : "") +

        (formation ? '<div class="feuille__bloc feuille__bloc--bleu">' +
          '<p class="feuille__sous-titre">Formation</p>' +
          '<p class="feuille__texte" data-discours-champ="formation"' + attrEditionDiscours() + ">" + formation + "</p>" +
        "</div>" : "") +

        '<div class="feuille__aujourdhui">' +
          '<div class="feuille__aujourdhui-tete"><span class="feuille__fleche" aria-hidden="true">↘</span><strong>AUJOURD\'HUI</strong><span>au SG du SDIF</span></div>' +
          (aujourdhui ? '<p class="feuille__texte" data-discours-champ="aujourdhui"' + attrEditionDiscours() + ">" + aujourdhui + "</p>" : "") +
          (projet ? '<p class="feuille__texte" data-discours-champ="projet"' + attrEditionDiscours() + ">" + projet + "</p>" : "") +
          (points ? '<div class="feuille__points">' + points + "</div>" : "") +
          (conclusion ? '<p class="feuille__signature" data-discours-champ="conclusion"' + attrEditionDiscours() + ">" + conclusion + "</p>" : "") +
        "</div>" +
      "</article>" +

      '<details class="discours__notes"' + (notes ? " open" : "") + ">" +
        '<summary>Mes annotations</summary>' +
        '<textarea id="discours-notes" placeholder="Tes remarques, les points à ralentir, les mots à ne pas oublier…" aria-label="Mes annotations sur le discours">' + echapper(notes) + "</textarea>" +
        '<p class="discours__notes-aide">Sauvegardé automatiquement avec ta progression.</p>' +
      "</details>" +
      '<details class="discours__transcription">' +
        '<summary>Texte suivi · ' + pluriel(mots, "mot") + "</summary>" +
        '<div class="discours__transcription-corps"><p>' + echapper(texteCompletDiscours()).replace(/\n\n/g, "</p><p>") + "</p></div>" +
      "</details>" +
    "</div>";

    afficherDiscoursChrono();
  }

  function afficherDiscoursChrono() {
    var temps = document.getElementById("discours-temps");
    var label = document.getElementById("discours-phase");
    var bouton = document.getElementById("discours-bouton");
    if (!temps || !label) return;
    var restant = Math.max(0, 120 - discoursChrono.ecoule);
    temps.textContent = Math.floor(restant / 60) + ":" + String(restant % 60).padStart(2, "0");

    var cumul = 0;
    var active = -1;
    DISCOURS_PHASES.forEach(function (ph, i) {
      cumul += ph.duree;
      if (discoursChrono.ecoule < cumul && active === -1) active = i;
    });
    label.textContent = restant <= 0 ? "Temps écoulé" : (active === -1 ? "Prêt" : DISCOURS_PHASES[active].nom);
    if (bouton) bouton.textContent = discoursChrono.interval ? "Pause" : "Lancer";
  }

  function basculerDiscoursChrono() {
    if (discoursChrono.interval) {
      clearInterval(discoursChrono.interval);
      discoursChrono.interval = null;
      afficherDiscoursChrono();
      return;
    }
    if (discoursChrono.ecoule >= 120) discoursChrono.ecoule = 0;
    discoursChrono.interval = setInterval(function () {
      discoursChrono.ecoule++;
      if (discoursChrono.ecoule >= 120) {
        discoursChrono.ecoule = 120;
        clearInterval(discoursChrono.interval);
        discoursChrono.interval = null;
      }
      afficherDiscoursChrono();
    }, 1000);
    afficherDiscoursChrono();
  }

  function reinitialiserDiscoursChrono() {
    if (discoursChrono.interval) {
      clearInterval(discoursChrono.interval);
      discoursChrono.interval = null;
    }
    discoursChrono.ecoule = 0;
    afficherDiscoursChrono();
  }

  /* ---------------- modale ---------------- */

  function ouvrirModale(id) {
    var q = parId(id);
    if (!q) return;
    modaleId = id;
    editId = null;
    var d = $("#modale");
    $("#modale-etiquette").textContent = CATEGORIES[q.cat].nom + " · " + q.theme + " · " + libelleImportance(q);
    $("#modale-question").innerHTML = marqueurQuestion(q) + echapper(q.question);
    rafraichirModale();
    if (!d.hasAttribute("open")) d.showModal();
  }

  function rafraichirModale() {
    var q = parId(modaleId);
    if (!q) return;
    $("#modale-reponse").innerHTML = rendreReponse(q, { edition: editId === q.id });
    appliquerSurlignages(q.id, $("#modale-reponse"));
    $("#modale-niveaux").innerHTML = editId === q.id ? "" : rendreNiveauxBanque(q);
    if (editId === q.id) {
      var ta = $("#editeur-reponse");
      if (ta) ta.focus();
    }
  }

  function rendreNiveauxBanque(q) {
    var f = etat.questions[q.id] || {};
    if (f.corbeille && !f.supprimee) {
      return '<p class="niveaux__titre">Dans la corbeille</p>' +
        '<p class="bloc__aide">Elle ne figure plus dans la banque ni dans les séances. Tu peux la restaurer ou la supprimer définitivement.</p>' +
        '<button type="button" class="mini-btn classeur-btn" data-action="restaurer" data-id="' + q.id + '">↩ Restaurer cette question</button>' +
        '<button type="button" class="mini-btn mini-btn--poubelle classeur-btn" data-action="supprimer-definitivement" data-id="' + q.id + '">Supprimer définitivement</button>';
    }
    if (f.classee) {
      return '<p class="niveaux__titre">Question classée</p>' +
        '<p class="bloc__aide">Elle reste dans la banque, barrée, et ne sera plus proposée dans les séances.</p>' +
        '<button type="button" class="mini-btn classeur-btn" data-action="reclasser" data-id="' + q.id + '">Réactiver cette question</button>' +
        '<button type="button" class="mini-btn mini-btn--poubelle classeur-btn" data-action="corbeille" data-id="' + q.id + '">' + ICONE_POUBELLE + ' Mettre à la poubelle</button>';
    }
    var actuel = f.niveau || null;
    return '<p class="niveaux__titre">Ton niveau</p><div class="niveaux__grille">' +
      ["encours", "presque", "pret"].map(function (n) {
        var info = NIVEAU[n];
        var choisi = actuel === n;
        return '<button type="button" class="niveau niveau--' + info.classe + (choisi ? " choisi" : "") +
          '" data-action="niveau-banque" data-id="' + q.id + '" data-niveau="' + n + '" aria-pressed="' + (choisi ? "true" : "false") + '">' +
          '<span class="niveau__t">' + info.label + "</span>" +
          '<span class="niveau__s">' + info.aide + "</span></button>";
      }).join("") +
    "</div>" +
    (f.prochaineRevision ? '<p class="pied-reponse__info" style="margin-top:10px">Prochaine revue : ' + dateCourte(f.prochaineRevision) + " · " + f.intervalle + " jour" + (f.intervalle > 1 ? "s" : "") + "</p>" : "") +
    '<button type="button" class="mini-btn classeur-btn" data-action="classer" data-id="' + q.id + '">Classer · ne plus la demander</button>' +
    '<button type="button" class="mini-btn mini-btn--poubelle classeur-btn" data-action="corbeille" data-id="' + q.id + '">' + ICONE_POUBELLE + ' Mettre à la poubelle</button>';
  }

  function fermerModale() {
    var d = $("#modale");
    if (d.hasAttribute("open")) d.close();
    modaleId = null;
    editId = null;
  }

  function definirNiveau(id, niveau) {
    var q = parId(id);
    if (!q || !NIVEAU[niveau]) return;
    var f = fiche(id);
    planifier(f, niveau);
    enregistrerJour();
    sauver();
    majEntete();
    rafraichirModale();
    filtrerBanque();
    toast("Niveau enregistré : " + NIVEAU[niveau].label + " · revue le " + dateCourte(f.prochaineRevision));
  }

  function retirerDeLaSeance(id) {
    var s = etat.seance;
    if (!s || s.finie) return false;
    var i = s.ids.indexOf(id);
    if (i === -1) return false;
    s.ids.splice(i, 1);
    if (s.evaluations) delete s.evaluations[id];
    if (!s.ids.length) { etat.seance = null; return true; }
    if (i < s.index) s.index--;
    else if (i === s.index && s.index >= s.ids.length) s.index = s.ids.length - 1;
    return false;
  }

  function classerQuestion(id) {
    var q = parId(id);
    if (!q) return;
    var ecran = document.body.dataset.ecran;
    var f = fiche(id);
    f.classee = true;
    f.classeeLe = aujourdhui();
    var seanceTerminee = retirerDeLaSeance(id);
    sauver();
    fermerModale();
    if (seanceTerminee) {
      if (ecran === "seance") afficher("accueil");
      else if (ecran === "banque") rendreBanque();
      else rendreAccueil();
      majEntete();
      toast("Question classée. La séance est terminée.");
      return;
    }
    if (ecran === "seance") rendreSeance();
    else if (ecran === "banque") rendreBanque();
    else if (ecran === "accueil") rendreAccueil();
    majEntete();
    toast("Question classée : elle ne sera plus proposée.");
  }

  function mettreALaCorbeille(id) {
    var q = parId(id);
    if (!q || estSupprimee(etat.questions[id])) return;
    var ecran = document.body.dataset.ecran;
    var f = fiche(id);
    f.corbeille = true;
    f.corbeilleLe = aujourdhui();
    delete f.classee;
    delete f.classeeLe;
    var seanceTerminee = retirerDeLaSeance(id);
    sauver();
    fermerModale();
    revele = false;
    if (seanceTerminee) {
      if (ecran === "seance") afficher("accueil");
      else if (ecran === "banque") rendreBanque();
      else rendreAccueil();
      majEntete();
      toast("Question mise à la poubelle. La séance est terminée.");
      return;
    }
    if (ecran === "seance") rendreSeance();
    else if (ecran === "banque") rendreBanque();
    else if (ecran === "accueil") rendreAccueil();
    majEntete();
    toast("Question mise à la poubelle. Restaure-la ou supprime-la depuis la corbeille.");
  }

  function restaurerQuestion(id) {
    var f = etat.questions[id];
    if (!f || !f.corbeille) return;
    delete f.corbeille;
    delete f.corbeilleLe;
    sauver();
    if (modaleId === id) rafraichirModale();
    if (document.body.dataset.ecran === "banque") rendreBanque();
    else if (document.body.dataset.ecran === "accueil") rendreAccueil();
    majEntete();
    toast("Question restaurée : elle revient dans la banque et les séances.");
  }

  /* Suppression définitive : la question reste marquée « supprimée » pour ne
     jamais revenir, y compris après un rechargement ou une synchro Drive. */
  function effacerDefinitivement(id) {
    etat.questions[id] = { supprimee: true, supprimeeLe: aujourdhui() };
    if (etat.reponses) delete etat.reponses[id];
    if (etat.surlignages) delete etat.surlignages[id];
    if (etat.seance && etat.seance.ids && etat.seance.ids.indexOf(id) !== -1) retirerDeLaSeance(id);
  }

  function supprimerDefinitivement(id) {
    var q = parId(id);
    var f = etat.questions[id];
    if (!q || !f || !f.corbeille || f.supprimee) return;
    if (!window.confirm("Supprimer définitivement cette question ? Elle ne pourra plus être restaurée.")) return;
    effacerDefinitivement(id);
    var enregistre = sauver();
    fermerModale();
    if (document.body.dataset.ecran === "banque") rendreBanque();
    else if (document.body.dataset.ecran === "accueil") rendreAccueil();
    majEntete();
    if (enregistre) toast("Question supprimée définitivement.");
  }

  function viderCorbeille() {
    var ids = BANQUE.filter(function (q) {
      var f = etat.questions[q.id];
      return f && f.corbeille && !f.supprimee;
    }).map(function (q) { return q.id; });
    if (!ids.length) { toast("La corbeille est déjà vide."); return; }
    if (!window.confirm("Vider la corbeille : supprimer définitivement " + pluriel(ids.length, "question") +
      " ?\n\nCette action est irréversible.")) return;
    ids.forEach(effacerDefinitivement);
    var enregistre = sauver();
    fermerModale();
    if (document.body.dataset.ecran === "banque") rendreBanque();
    else if (document.body.dataset.ecran === "accueil") rendreAccueil();
    majEntete();
    if (enregistre) toast(pluriel(ids.length, "question") + " supprimée" + (ids.length > 1 ? "s" : "") + " définitivement.");
  }

  function reclasserQuestion(id) {
    var f = etat.questions[id];
    if (!f) return;
    delete f.classee;
    delete f.classeeLe;
    sauver();
    majEntete();
    if (modaleId === id) rafraichirModale();
    if (document.body.dataset.ecran === "banque") filtrerBanque();
    else if (document.body.dataset.ecran === "accueil") rendreAccueil();
    toast("Question réactivée : elle revient dans les séances.");
  }

  function enregistrerReponse(id) {
    var zone = $("#editeur-reponse");
    if (!zone) return;
    var blocs = decouperParagraphes(zone.value);
    if (!blocs.length) { toast("Le texte est vide : écris une réponse ou annule."); return; }
    var q = parId(id);
    var avant = q ? (reponsePerso(q) || []).join("\n\n") : "";
    if (!etat.reponses) etat.reponses = {};
    etat.reponses[id] = { blocs: blocs, maj: new Date().toISOString() };
    if (avant !== blocs.join("\n\n") && etat.surlignages) delete etat.surlignages[id];
    editId = null;
    sauver();
    rafraichirModale();
    if (etat.seance) rendreSeance();
    toast("Réponse enregistrée · " + blocs.length + " paragraphe" + (blocs.length > 1 ? "s" : ""));
  }

  /* Prépare un texte prêt à coller dans une IA : contexte, question, réponse
     actuelle et notions attendues, puis la demande de reformulation. */
  function textePourIA(q) {
    var corps = blocsReponse(q).map(function (b) { return "- " + b.texte; }).join("\n");
    return "Contexte : je prépare l'oral d'admission d'agent administratif principal des Finances publiques (DGFiP). " +
      "C'est un entretien avec un jury : présentation, motivations, connaissances de la DGFiP et mises en situation. " +
      "Je veux des réponses simples, directes et concrètes, en français courant, sans jargon inutile.\n\n" +
      "Catégorie : " + CATEGORIES[q.cat].nom + " · " + q.theme + "\n\n" +
      "Question : " + q.question + "\n\n" +
      "Réponse type à retravailler :\n\n" + corps + "\n\n" +
      (q.motsCles && q.motsCles.length ? "Notions attendues : " + q.motsCles.join(" · ") + "\n\n" : "") +
      "Peux-tu m'en proposer une version plus simple et une version plus complète, en gardant les mêmes idées et à peu près la même longueur ? " +
      "Termine par les points que le jury attend le plus.";
  }

  function copieSecours(texte, retour) {
    var zone = document.createElement("textarea");
    zone.value = texte;
    zone.setAttribute("readonly", "");
    zone.style.position = "fixed";
    zone.style.top = "-2000px";
    document.body.appendChild(zone);
    zone.select();
    zone.setSelectionRange(0, texte.length);
    var reussi = false;
    try { reussi = document.execCommand("copy"); } catch (e) { reussi = false; }
    zone.remove();
    retour(reussi);
  }

  function partagerReponse(id) {
    var q = parId(id);
    if (!q) return;
    var texte = textePourIA(q);
    var fini = function (ok) {
      if (ok) toast("Question et réponse copiées. Colle-les dans ton IA, puis demande une version plus simple ou plus complète.");
      else toast("Copie automatique impossible : sélectionne le texte et copie-le à la main.");
    };
    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
      navigator.clipboard.writeText(texte).then(function () { fini(true); }, function () { copieSecours(texte, fini); });
    } else {
      copieSecours(texte, fini);
    }
  }

  /* ---------------- sauvegarde fichier ---------------- */

  function paquetSauvegarde() {
    return {
      application: "oral-dgfip",
      version: 1,
      exporteLe: new Date().toISOString(),
      progression: etat
    };
  }

  function telechargerFichier(blob, nom) {
    var url = URL.createObjectURL(blob);
    var lien = document.createElement("a");
    lien.href = url;
    lien.download = nom;
    document.body.appendChild(lien);
    lien.click();
    lien.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    noterSauvegarde();
    toast("Sauvegarde téléchargée : " + nom);
  }

  function exporter() {
    var paquet = paquetSauvegarde();
    var nom = "oral-dgfip-sauvegarde-" + aujourdhui() + ".json";
    var blob = new Blob([JSON.stringify(paquet, null, 2)], { type: "application/json" });
    var fichier = null;
    try { fichier = new File([blob], nom, { type: "application/json" }); } catch (e) { fichier = null; }

    if (fichier && navigator.share && navigator.canShare && navigator.canShare({ files: [fichier] })) {
      navigator.share({
        files: [fichier],
        title: "Sauvegarde révision oral DGFiP",
        text: "Progression de révision, à conserver dans Drive ou Fichiers."
      }).then(function () {
        noterSauvegarde();
        toast("Sauvegarde envoyée : choisis Drive dans la feuille de partage.");
      }, function (err) {
        if (err && err.name === "AbortError") { toast("Sauvegarde annulée."); return; }
        telechargerFichier(blob, nom);
      });
      return;
    }
    telechargerFichier(blob, nom);
  }

  function traiterSauvegarde(fichier) {
    if (!fichier) return;
    var lecteur = new FileReader();
    lecteur.onload = function () {
      var paquet;
      try { paquet = JSON.parse(String(lecteur.result)); } catch (e) { paquet = null; }
      var prog = paquet && paquet.progression ? paquet.progression : paquet;
      if (!prog || typeof prog !== "object" || !prog.questions || typeof prog.questions !== "object") {
        toast("Ce fichier n'est pas une sauvegarde de l'application.");
        return;
      }
      var nb = Object.keys(prog.questions).length;
      if (!window.confirm("Remplacer la progression actuelle par cette sauvegarde (" + pluriel(nb, "question") + ") ?")) return;
      remplacerEtat(conserverSuppressions(prog));
      sauver();
      afficher("accueil");
      toast("Sauvegarde restaurée : " + pluriel(nb, "question") + ".");
    };
    lecteur.readAsText(fichier);
  }

  function importer() {
    var input = $("#fichier-sauvegarde");
    if (!input) return;
    input.value = "";
    input.click();
  }

  /* ---------------- Google Drive ---------------- */

  var jetonDrive = null;
  var clientDrive = null;
  var driveEtat = "hors-ligne";
  var dernierDrive = null;
  var synchroEnCours = false;
  var minuterieDrive = null;
  var tentativesGis = 0;
  var versionLocale = 0;
  var driveRelance = false;
  var cacheDrive = lireCacheDrive();

  try {
    var memoInitial = JSON.parse(localStorage.getItem(CLE_DRIVE) || "{}") || {};
    dernierDrive = memoInitial.derniereSynchro || null;
  } catch (e) { dernierDrive = null; }

  function memoDrive() {
    try { return JSON.parse(localStorage.getItem(CLE_DRIVE) || "{}") || {}; } catch (e) { return {}; }
  }

  function ecrireMemoDrive(m) {
    try { localStorage.setItem(CLE_DRIVE, JSON.stringify(m)); } catch (e) {}
  }

  /* Le fichier Drive est gardé en cache local : la progression et l'état
     « synchronisé » restent disponibles après un rafraîchissement, même
     sans réseau ni nouvelle connexion Google. */
  function lireCacheDrive() {
    try {
      var c = JSON.parse(localStorage.getItem(CLE_DRIVE_CACHE) || "null");
      if (c && typeof c === "object" && typeof c.contenu === "string") return c;
    } catch (e) {}
    return null;
  }

  function ecrireCacheDrive(contenu) {
    cacheDrive = { contenu: contenu, jour: new Date().toISOString() };
    try { localStorage.setItem(CLE_DRIVE_CACHE, JSON.stringify(cacheDrive)); } catch (e) {}
  }

  function progressionDepuisTexte(texte) {
    try {
      var paquet = JSON.parse(texte);
      var prog = paquet && paquet.progression ? paquet.progression : null;
      return prog && prog.questions && typeof prog.questions === "object" ? prog : null;
    } catch (e) { return null; }
  }

  function progressionEnCache() {
    return cacheDrive && cacheDrive.contenu ? progressionDepuisTexte(cacheDrive.contenu) : null;
  }

  function trierCles(v) {
    if (Array.isArray(v)) return v.map(trierCles);
    if (v && typeof v === "object") {
      var o = {};
      Object.keys(v).sort().forEach(function (k) { o[k] = trierCles(v[k]); });
      return o;
    }
    return v;
  }

  /* Signature stable d'une progression : sert à comparer le local, le cache
     et le fichier Drive sans dépendre de l'ordre des clés. */
  function signatureProgression(prog) {
    if (!prog || !prog.questions) return "";
    try { return JSON.stringify(trierCles(prog)); } catch (e) { return ""; }
  }

  /* Vrai seulement si l'état local est exactement l'état de départ :
     une question à la poubelle, une réponse ou une date d'oral suffisent
     à protéger la progression locale du cache et de Drive. */
  function progressionLocaleVide() {
    try {
      return JSON.stringify(trierCles(etat)) === JSON.stringify(trierCles(etatVide()));
    } catch (e) { return false; }
  }

  function dateHeure(iso) {
    var d = new Date(iso);
    return d.toLocaleDateString("fr-FR", { day: "numeric", month: "short" }) + " à " +
      d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
  }

  function libelleDrive() {
    if (driveEtat === "synchro") return "Synchronisation…";
    if (driveEtat === "connecte") return dernierDrive ? "Synchronisé le " + dateHeure(dernierDrive) : "Connecté";
    if (driveEtat === "erreur") return "Connexion à refaire";
    if (driveEtat === "indisponible") return "Service Google indisponible";
    if (cacheDrive && cacheDrive.jour) return "Cache du " + dateHeure(cacheDrive.jour);
    return "Non connecté";
  }

  function initDrive() {
    if (typeof google === "undefined" || !google.accounts || !google.accounts.oauth2) {
      if (tentativesGis++ < 50) { setTimeout(initDrive, 120); }
      else { driveEtat = "indisponible"; rendreAccueil(); }
      return;
    }
    if (clientDrive) return;

    try {
      clientDrive = google.accounts.oauth2.initTokenClient({
        client_id: GOOGLE_CLIENT_ID,
        scope: DRIVE_SCOPE,
        callback: function (reponse) {
          if (reponse && reponse.access_token) {
            jetonDrive = reponse.access_token;
            var m = memoDrive();
            m.connecte = true;
            ecrireMemoDrive(m);
            driveEtat = "connecte";
            rendreAccueil();
            apresConnexionDrive();
          } else {
            driveEtat = "hors-ligne";
            rendreAccueil();
          }
        },
        error_callback: function () {
          driveEtat = "hors-ligne";
          rendreAccueil();
        }
      });

      if (driveEtat !== "connecte") { driveEtat = "pret"; rendreAccueil(); }
      var memo = memoDrive();
      if (!jetonDrive && memo.connecte) clientDrive.requestAccessToken({ prompt: "" });
    } catch (e) {
      driveEtat = "indisponible";
      rendreAccueil();
    }
  }

  function connecterDrive() {
    if (!clientDrive) {
      initDrive();
      toast("Connexion Google en préparation, réessaie dans un instant.");
      return;
    }
    clientDrive.requestAccessToken({ prompt: "" });
  }

  function apiDrive(url, options) {
    var opt = options || {};
    opt.headers = Object.assign({}, opt.headers || {}, { Authorization: "Bearer " + jetonDrive });
    return fetch(url, opt).then(function (r) {
      if (r.status === 401 || r.status === 403) {
        jetonDrive = null;
        driveEtat = "erreur";
        var m = memoDrive();
        m.connecte = false;
        ecrireMemoDrive(m);
        rendreAccueil();
        throw new Error("Session Google expirée, reconnecte le Drive.");
      }
      return r;
    });
  }

  async function chercherFichierDrive() {
    var requete = encodeURIComponent("name='" + DRIVE_FICHIER + "' and trashed=false");
    var r = await apiDrive("https://www.googleapis.com/drive/v3/files?q=" + requete +
      "&spaces=drive&fields=files(id,name,modifiedTime)&pageSize=10");
    if (!r.ok) throw new Error("Recherche dans Drive impossible.");
    var d = await r.json();
    return d.files && d.files.length ? d.files[0] : null;
  }

  async function ecrireFichierDrive(id, contenu) {
    var r = await apiDrive("https://www.googleapis.com/upload/drive/v3/files/" + id + "?uploadType=media", {
      method: "PATCH",
      headers: { "Content-Type": "application/json; charset=UTF-8" },
      body: contenu
    });
    if (!r.ok) throw new Error("Écriture dans Drive impossible (" + r.status + ").");
  }

  async function creerFichierDrive(contenu) {
    var frontiere = "oral" + Date.now();
    var corps = "--" + frontiere + "\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n" +
      JSON.stringify({ name: DRIVE_FICHIER, mimeType: "application/json" }) +
      "\r\n--" + frontiere + "\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n" +
      contenu + "\r\n--" + frontiere + "--\r\n";

    var r = await apiDrive("https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id", {
      method: "POST",
      headers: { "Content-Type": "multipart/related; boundary=" + frontiere },
      body: corps
    });
    if (!r.ok) throw new Error("Création du fichier Drive impossible (" + r.status + ").");
    var d = await r.json();
    return d.id;
  }

  async function lireFichierDrive(id) {
    var r = await apiDrive("https://www.googleapis.com/drive/v3/files/" + id + "?alt=media");
    if (!r.ok) throw new Error("Lecture du fichier Drive impossible.");
    return r.text();
  }

  async function sauvegarderDansDrive(silencieux) {
    if (!jetonDrive) {
      if (!silencieux) { toast("Connecte Google Drive pour enregistrer en ligne."); connecterDrive(); }
      return false;
    }
    if (synchroEnCours) return false;

    synchroEnCours = true;
    var version = versionLocale;
    driveEtat = "synchro";
    rendreAccueil();

    try {
      var memo = memoDrive();
      var contenu = JSON.stringify(paquetSauvegarde(), null, 2);

      if (!memo.fileId) {
        var fichier = await chercherFichierDrive();
        memo.fileId = fichier ? fichier.id : await creerFichierDrive(contenu);
        if (fichier) await ecrireFichierDrive(memo.fileId, contenu);
      } else {
        await ecrireFichierDrive(memo.fileId, contenu);
      }

      memo.derniereSynchro = new Date().toISOString();
      memo.connecte = true;
      ecrireMemoDrive(memo);
      ecrireCacheDrive(contenu);
      dernierDrive = memo.derniereSynchro;
      driveEtat = "connecte";
      if (versionLocale !== version) driveRelance = true;
      if (!silencieux) toast("Progression enregistrée dans Drive.");
      return true;
    } catch (e) {
      driveEtat = "erreur";
      if (!silencieux) toast(String(e.message || e));
      return false;
    } finally {
      synchroEnCours = false;
      rendreAccueil();
      if (driveRelance) {
        driveRelance = false;
        programmerDrive();
      }
    }
  }

  function programmerDrive() {
    if (!jetonDrive) return;
    if (synchroEnCours) { driveRelance = true; return; }
    clearTimeout(minuterieDrive);
    minuterieDrive = setTimeout(function () { sauvegarderDansDrive(true); }, 4000);
  }

  function appliquerProgressionDrive(texte, prog, id) {
    var memo = memoDrive();
    if (id) memo.fileId = id;
    ecrireMemoDrive(memo);
    ecrireCacheDrive(texte);
    var fusion = conserverSuppressions(prog);
    var suppressionsConservees = signatureProgression(fusion) !== signatureProgression(prog);
    remplacerEtat(fusion);
    sauverLocal();
    if (suppressionsConservees && jetonDrive) programmerDrive();
    afficher("accueil");
    toast("Progression chargée depuis Drive.");
  }

  async function apresConnexionDrive() {
    try {
      var memo = memoDrive();
      var id = memo.fileId;
      if (!id) {
        var trouve = await chercherFichierDrive();
        id = trouve && trouve.id;
      }
      if (!id) { await sauvegarderDansDrive(false); return; }

      memo.fileId = id;
      ecrireMemoDrive(memo);

      var texte = await lireFichierDrive(id);
      var distant = progressionDepuisTexte(texte);
      if (!distant) { await sauvegarderDansDrive(false); return; }

      var progCache = progressionEnCache();
      var localVide = progressionLocaleVide();
      var sigDistant = signatureProgression(distant);
      var sigLocal = signatureProgression(etat);
      var sigCache = progCache ? signatureProgression(progCache) : "";

      // Même progression des deux côtés : on garde le cache et on s'arrête.
      if (!localVide && sigLocal === sigDistant) { ecrireCacheDrive(texte); return; }

      // Drive inchangé depuis le dernier passage : rien à télécharger,
      // on envoie seulement les modifications faites sur cet appareil.
      if (sigCache && sigDistant === sigCache) {
        if (!localVide && sigLocal !== sigCache) await sauvegarderDansDrive(true);
        return;
      }

      // Drive modifié ailleurs : si cet appareil n'a rien de plus récent que
      // le cache (ou s'il est vide), on reprend la version Drive sans demander.
      if (localVide || (sigCache && sigLocal === sigCache)) {
        appliquerProgressionDrive(texte, distant, id);
        return;
      }

      var charger = window.confirm("Une sauvegarde existe dans Drive (" + Object.keys(distant.questions).length +
        " questions suivies). La charger et remplacer la progression de cet appareil ?\n\n" +
        "Annuler garde cet appareil et l'envoie dans Drive.");
      if (charger) {
        appliquerProgressionDrive(texte, distant, id);
      } else {
        await sauvegarderDansDrive(false);
      }
    } catch (e) {
      toast(String(e.message || e));
    }
  }

  async function chargerDepuisDrive() {
    if (!jetonDrive) {
      var progCache = progressionEnCache();
      if (progCache) {
        if (window.confirm("Charger la dernière progression Drive enregistrée dans ce navigateur ?")) {
          appliquerProgressionDrive(cacheDrive.contenu, progCache);
        }
        return;
      }
      connecterDrive(); return;
    }
    try {
      var memo = memoDrive();
      var id = memo.fileId;
      if (!id) {
        var trouve = await chercherFichierDrive();
        id = trouve && trouve.id;
      }
      if (!id) { toast("Aucune sauvegarde dans Drive pour l'instant."); return; }

      var texte = await lireFichierDrive(id);
      var prog = progressionDepuisTexte(texte);
      if (!prog) { toast("Le fichier Drive n'est pas une sauvegarde lisible."); return; }

      if (!window.confirm("Remplacer la progression de cet appareil par celle de Drive ?")) return;

      appliquerProgressionDrive(texte, prog, id);
    } catch (e) {
      toast(String(e.message || e));
    }
  }

  /* ---------------- navigation ---------------- */

  function majEntete() {
    var el = document.getElementById("serie-entete");
    if (el) el.textContent = serieJours();
    var niv = document.getElementById("niveau-entete");
    if (niv) {
      var b = bilanGlobal();
      niv.textContent = b.pctAJour >= 80 ? "Prêt" : b.pctAJour >= 50 ? "Confirmé" : b.pctAJour >= 20 ? "Apprenti" : "Débutant";
      niv.title = "Maîtrise à jour : " + b.pctAJour + " % · score déclaré : " + b.pct + " %";
    }
  }

  function afficher(ecran) {
    if (document.body.dataset.ecran === "discours" && ecran !== "discours") {
      sauver();
      editionDiscours = false;
    }
    document.body.dataset.ecran = ecran;
    $$(".ecran").forEach(function (el) { el.classList.remove("actif"); });
    var cible = document.getElementById("ecran-" + ecran);
    if (cible) cible.classList.add("actif");
    $$(".nav__lien").forEach(function (b) {
      var actif = b.getAttribute("data-nav") === ecran;
      b.classList.toggle("actif", actif);
      b.setAttribute("aria-current", actif ? "page" : "false");
    });
    if (ecran === "accueil") rendreAccueil();
    else if (ecran === "seance") rendreSeance();
    else if (ecran === "bilan") rendreBilan();
    else if (ecran === "banque") rendreBanque();
    else if (ecran === "discours") rendreDiscours();
    else if (ecran === "docs") rendreDocs();
    majEntete();
    if (ecran !== "seance" && chrono.interval) { clearInterval(chrono.interval); chrono.interval = null; }
    if (ecran !== "discours" && discoursChrono.interval) { clearInterval(discoursChrono.interval); discoursChrono.interval = null; }
    window.scrollTo(0, 0);
  }

  /* ---------------- toast ---------------- */

  var minuterieToast = null;
  function toast(message) {
    var el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("visible");
    clearTimeout(minuterieToast);
    minuterieToast = setTimeout(function () { el.classList.remove("visible"); }, 3200);
  }

  /* ---------------- événements ---------------- */

  document.addEventListener("input", function (e) {
    if (document.body.dataset.ecran !== "discours") return;
    var cible = e.target;
    if (!cible || !cible.closest) return;

    var champ = cible.closest("[data-discours-champ]");
    if (champ) {
      var cle = champ.getAttribute("data-discours-champ");
      discoursEtat().textes[cle] = champ.innerText.replace(/\n+$/, "");
      discoursEtat().maj = new Date().toISOString();
      majCompteurDiscours();
      programmerSauvegarde();
      return;
    }

    var apprentissage = cible.closest("[data-discours-apprentissage]");
    if (apprentissage) {
      var i = Number(apprentissage.getAttribute("data-discours-apprentissage"));
      var liste = listeDiscours("apprentissages", (window.DISCOURS_2MIN || {}).apprentissages).slice();
      liste[i] = apprentissage.innerText.replace(/\n+$/, "");
      discoursEtat().apprentissages = liste;
      discoursEtat().maj = new Date().toISOString();
      programmerSauvegarde();
      return;
    }

    var point = cible.closest("[data-discours-point]");
    if (point) {
      var j = Number(point.getAttribute("data-discours-point"));
      var points = listeDiscours("points", (window.DISCOURS_2MIN || {}).points).slice();
      points[j] = point.innerText.replace(/\n+$/, "");
      discoursEtat().points = points;
      discoursEtat().maj = new Date().toISOString();
      programmerSauvegarde();
      return;
    }

    if (cible.id === "discours-notes") {
      discoursEtat().notes = cible.value;
      discoursEtat().maj = new Date().toISOString();
      programmerSauvegarde();
    }
  });

  document.addEventListener("selectionchange", function () {
    var sel = window.getSelection ? window.getSelection() : null;
    if (!sel || !sel.rangeCount || sel.isCollapsed) return;
    var range = sel.getRangeAt(0);
    var debutEl = range.startContainer.nodeType === 1 ? range.startContainer : range.startContainer.parentNode;
    var p = debutEl && debutEl.closest ? debutEl.closest("p[data-bloc]") : null;
    var conteneur = p ? p.closest("[data-reponse]") : null;
    if (!p || !conteneur) return;
    var plage = plageDepuisRange(p, range);
    if (plage) selectionMemorisee = { id: conteneur.getAttribute("data-reponse"), plage: plage };
  });

  document.addEventListener("mousedown", function (e) {
    var bouton = e.target.closest ? e.target.closest('[data-action="surligner"], [data-action="effacer-surlignage"]') : null;
    if (!bouton) { selectionMemorisee = null; return; }
    e.preventDefault();
  });

  document.addEventListener("click", function (e) {
    var nav = e.target.closest("[data-nav]");
    if (nav) {
      e.preventDefault();
      afficher(nav.getAttribute("data-nav"));
      return;
    }

    var choixQuestionnaire = e.target.closest("[data-questionnaire]");
    if (choixQuestionnaire) {
      questionnaire = choixQuestionnaire.getAttribute("data-questionnaire");
      recherche = "";
      filtrePartie = 0;
      filtreStatut = "tous";
      filtreImportance = "toutes";
      filtreNiveau = "tous";
      rendreBanque();
      return;
    }

    var docAction = e.target.closest("[data-doc-action]");
    if (docAction) {
      var da = docAction.getAttribute("data-doc-action");
      if (da === "fermer") fermerDoc();
      else if (da === "suivant") docSuivant(1);
      else if (da === "precedent") docSuivant(-1);
      else if (da === "filtre") { filtreDoc = docAction.getAttribute("data-doc-filtre"); rendreDocs(); }
      return;
    }

    var docCarte = e.target.closest("[data-doc]");
    if (docCarte) { ouvrirDoc(docCarte.getAttribute("data-doc")); return; }

    var question = e.target.closest("[data-question]");
    if (question) {
      ouvrirModale(question.getAttribute("data-question"));
      return;
    }

    /* Un clic sur la carte (hors bouton) la retourne pour révéler la réponse. */
    var rectoCarte = e.target.closest(".carte-flip__face--recto");
    if (rectoCarte && !e.target.closest("button, a")) {
      retournerCarte(true);
      return;
    }

    var cible = e.target.closest("[data-action]");
    if (!cible) return;
    var action = cible.getAttribute("data-action");
    var id = cible.getAttribute("data-id");
    var n = Number(cible.getAttribute("data-n") || longueur);

    if (action === "longueur") {
      longueur = n;
      rendreAccueil();
    } else if (action === "aleatoire") {
      lancerSeance("aleatoire", aleatoire(n));
    } else if (action === "redhibitoires") {
      lancerSeance("redhibitoires", redhibitoires(n));
    } else if (action === "intelligente") {
      lancerSeance("intelligente", intelligente(n));
    } else if (action === "ciblee") {
      var niveauCible = cible.getAttribute("data-niveau");
      lancerSeance("ciblee", ciblee(niveauCible, n));
    } else if (action === "seance-essentiels") {
      lancerSeance("essentiels", listeEssentielle());
    } else if (action === "categorie") {
      lancerSeance("categorie", parCategorie(Number(cible.getAttribute("data-cat")), n));
    } else if (action === "reprendre") {
      revele = false;
      afficher("seance");
    } else if (action === "quitter") {
      sauver();
      toast("Séance mise de côté : tu la reprendras où tu t'es arrêté.");
      afficher("accueil");
    } else if (action === "reveler") {
      retournerCarte(true);
    } else if (action === "retourner") {
      retournerCarte(false);
    } else if (action === "chrono") {
      basculerChrono();
    } else if (action === "evaluer") {
      evaluer(etat.seance && etat.seance.ids[etat.seance.index], cible.getAttribute("data-niveau"));
    } else if (action === "suivante") {
      suivante();
    } else if (action === "reporter") {
      reporterQuestion(id);
    } else if (action === "accueil") {
      afficher("accueil");
    } else if (action === "voir-bilan") {
      if (etat.derniereSeance) afficher("bilan");
    } else if (action === "refaire-ratees") {
      var s = etat.derniereSeance;
      var ids = s ? Object.keys(s.evaluations).filter(function (k) { return s.evaluations[k].apres === "encours"; }) : [];
      lancerSeance("ratees", ids.map(parId).filter(Boolean));
    } else if (action === "exporter") {
      exporter();
    } else if (action === "importer") {
      importer();
    } else if (action === "drive-connecter") {
      connecterDrive();
    } else if (action === "drive-sauver") {
      sauvegarderDansDrive(false);
    } else if (action === "drive-charger") {
      chargerDepuisDrive();
    } else if (action === "partager") {
      partagerReponse(id);
    } else if (action === "editer") {
      var cibleId = cible.getAttribute("data-id") || modaleId;
      if (!modaleId && cibleId) ouvrirModale(cibleId);
      editId = cibleId;
      rafraichirModale();
    } else if (action === "annuler-edition") {
      editId = null;
      rafraichirModale();
    } else if (action === "enregistrer-reponse") {
      enregistrerReponse(id || modaleId);
    } else if (action === "reinitialiser-reponse") {
      if (etat.reponses) delete etat.reponses[id || modaleId];
      if (etat.surlignages) delete etat.surlignages[id || modaleId];
      editId = null;
      sauver();
      rafraichirModale();
      if (etat.seance) rendreSeance();
      toast("Réponse d'origine rétablie.");
    } else if (action === "niveau-banque") {
      definirNiveau(cible.getAttribute("data-id"), cible.getAttribute("data-niveau"));
    } else if (action === "classer") {
      classerQuestion(id);
    } else if (action === "reclasser") {
      reclasserQuestion(id);
    } else if (action === "corbeille") {
      mettreALaCorbeille(id || modaleId);
    } else if (action === "restaurer") {
      restaurerQuestion(id || modaleId);
    } else if (action === "supprimer-definitivement") {
      supprimerDefinitivement(id || modaleId);
    } else if (action === "vider-corbeille") {
      viderCorbeille();
    } else if (action === "voir-corbeille") {
      filtreNiveau = "corbeille";
      rendreBanque();
    } else if (action === "surligner") {
      surlignerSelection(id || modaleId, cible.getAttribute("data-couleur"));
    } else if (action === "effacer-surlignage") {
      effacerSurlignageSelection(id || modaleId);
    } else if (action === "reset-filtres") {
      recherche = ""; filtrePartie = 0; filtreStatut = "tous"; filtreImportance = "toutes"; filtreNiveau = "tous";
      rendreBanque();
    } else if (action === "discours-editer") {
      editionDiscours = !editionDiscours;
      sauver();
      rendreDiscours();
    } else if (action === "discours-start") {
      basculerDiscoursChrono();
    } else if (action === "discours-reset") {
      reinitialiserDiscoursChrono();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    if (editId || (e.target && e.target.isContentEditable)) return;

    if (docOuvert) {
      if (e.key === "Escape") { fermerDoc(); return; }
      if (e.key === "ArrowRight") { e.preventDefault(); docSuivant(1); return; }
      if (e.key === "ArrowLeft") { e.preventDefault(); docSuivant(-1); return; }
    }

    if (e.key === "Escape" && modaleId) { fermerModale(); return; }
    if (modaleId) return;
    var ecranSeance = $("#ecran-seance");
    if (!ecranSeance || !ecranSeance.classList.contains("actif")) return;

    if (e.key === "r" || e.key === "R") {
      if (!revele) retournerCarte(true);
    } else if (e.key === "1") {
      var q1 = etat.seance && etat.seance.ids[etat.seance.index];
      if (q1 && (revele || (etat.seance.evaluations && etat.seance.evaluations[q1]))) evaluer(q1, "encours");
    } else if (e.key === "2") {
      var q2 = etat.seance && etat.seance.ids[etat.seance.index];
      if (q2 && (revele || (etat.seance.evaluations && etat.seance.evaluations[q2]))) evaluer(q2, "presque");
    } else if (e.key === "3") {
      var q3 = etat.seance && etat.seance.ids[etat.seance.index];
      if (q3 && (revele || (etat.seance.evaluations && etat.seance.evaluations[q3]))) evaluer(q3, "pret");
    } else if (e.key === "n" || e.key === "N") {
      var s = etat.seance;
      if (s && s.evaluations && s.evaluations[s.ids[s.index]]) { e.preventDefault(); suivante(); }
    }
  });

  var champSauvegarde = document.getElementById("fichier-sauvegarde");
  if (champSauvegarde) {
    champSauvegarde.addEventListener("change", function () {
      traiterSauvegarde(champSauvegarde.files && champSauvegarde.files[0]);
    });
  }

  var boutonFermer = document.getElementById("modale-fermer");
  if (boutonFermer) boutonFermer.addEventListener("click", fermerModale);

  var lecteurDoc = document.getElementById("lecteur");
  if (lecteurDoc) {
    lecteurDoc.addEventListener("click", function (e) { if (e.target === this) fermerDoc(); });
    lecteurDoc.addEventListener("close", function () { docOuvert = null; });
  }

  var modale = document.getElementById("modale");
  if (modale) {
    modale.addEventListener("click", function (e) {
      if (e.target === this) fermerModale();
    });
    modale.addEventListener("close", function () { modaleId = null; editId = null; });
  }

  /* ---------------- démarrage ---------------- */

  if (!BANQUE.length) {
    document.getElementById("ecran-accueil").innerHTML =
      '<div class="page"><h1 class="titre-page">La banque de questions n\'a pas chargé.</h1>' +
      '<p class="sous-titre">Vérifie que les fichiers du dossier <code>data/</code> sont présents, puis recharge la page.</p></div>';
    return;
  }

  /* Au démarrage, si la progression locale est vide, on reprend le cache Drive
     pour que les données restent disponibles avant toute connexion. */
  (function restaurerCacheDrive() {
    var prog = progressionEnCache();
    if (!prog) return;
    if (!progressionLocaleVide()) return;
    remplacerEtat(prog);
    sauverLocal();
  })();

  afficher("accueil");
  initDrive();

  /* Expose un utilitaire de diagnostic discret. */
  window.oralDgfip = {
    bilan: bilanGlobal,
    objectif: objectifJour,
    charge: chargeRestante,
    jours: joursRestants,
    questions: function () { return BANQUE.length; },
    categories: function () {
      return Object.keys(CATEGORIES).map(function (c) {
        return { cat: Number(c), nom: CATEGORIES[c].nom, total: BANQUE.filter(function (q) { return q.cat === Number(c); }).length };
      });
    }
  };
})();
