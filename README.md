# Oral DGFiP — révision active

**En ligne :** https://ironworkout.github.io/oral-dgfip/

Site statique de préparation à l'**entretien d'admission** du concours externe d'agent administratif principal des Finances publiques (catégorie C, branche administrative, concours commun DGFiP / DGDDI).

160 questions dans la banque complète, avec un questionnaire essentiel séparé de 24 questions, une réponse courte en tirets d'idées simples, trois niveaux de maîtrise, une importance par question (rédhibitoire, importante, moins importante), classement d'une question, corbeille récupérable et vidable définitivement, surlignage couleur de la réponse, copie de la réponse pour une IA, répétition espacée, séances intelligentes avec cartes à retourner (recto question, verso réponse), discours de 2 minutes avec chrono et sauvegarde de la progression.

## Lancer le site

Aucune installation, aucune compilation. Ouvrir `index.html` dans un navigateur, ou servir le dossier :

```bash
python3 -m http.server 8000
# puis http://localhost:8000
```

Le site fonctionne aussi bien depuis GitHub Pages (fichiers statiques, chemins relatifs).

## Structure

```
index.html                 écrans Accueil · Séance · Bilan · Banque · Discours · Docs
assets/style.css           thème « parcours » : émeraude/menthe, fond animé, chemin coloré
assets/app.js              état, répétition espacée, séances, sauvegarde, Drive, bibliothèque
data/1-parcours.js         12 questions
data/2-motivations.js      16 questions
data/3-dgfip.js            25 questions (dont 6 sur la Douane)
data/4-savoir-etre.js      19 questions
data/5-situations.js       25 mises en situation
data/6-pieges.js           15 questions pièges
data/7-actualite.js       17 questions de culture et d'actualité
data/9-technique.js        31 questions de technique interne (catégorie 8)
data/10-essentiel.js       sélection des 24 questions du questionnaire essentiel
data/11-discours.js        trame et texte du discours de 2 minutes, version SG DGFiP
data/8-documents.js        catalogue des 19 documents photographiés
documents/                 pages classées : guide/, fiches/, memoires/, officiels/
manifest.json              installation sur mobile (PWA)
assets/icone-*.png         icônes
```

## Format d'une question

```js
{
  id: "d-sip",              // clé de sauvegarde, ne pas modifier
  cat: 3,                    // 1 à 8
  theme: "Le SIP",
  statut: "probable",        // officiel | probable | piege | methode
  importance: "importante",  // redhibitoire | importante | secondaire
  question: "…",
  duree: 75,                 // secondes conseillées
  enjeu: "…",                // pourquoi le jury pose la question
  reponse: ["…", "…"],       // 2 ou 3 tirets d'idées simples ; **gras**
  attentes: ["…"],
  eviter: ["…"],
  relances: ["…"],
  motsCles: ["…"],
  source: "…"
}
```

Seul `reponse` est affiché dans l'application. `attentes`, `eviter`, `relances` et `source` restent des notes internes, volontairement masquées pour ne garder que la réponse à apprendre.

## Moteur de révision

La planification reprend celle du site de référence : facilité propre à chaque question (2,5 au départ), séries, rechutes, questions fragiles, intervalles de 1, 2, 7, 14, 30, 60 et 120 jours, avec une butée pour que la dernière revue tombe avant l'oral.

L'objectif quotidien part de 5 questions et s'adapte à la date de l'oral : il couvre chaque jour la part de questions non maîtrisées et de révisions dues pour que tout soit traité avant le jour J. La séance intelligente priorise les questions dues (retard, niveau, fragilité), ouvre plus ou moins de nouveautés selon le taux de réussite récent et limite à deux questions par catégorie. Les révisions ciblées sortent les questions les plus en retard en premier.

Le pourcentage de maîtrise affiché sur l'accueil est un **score à jour** : la note déclarée de chaque question est pondérée par son retard de révision (100 % à jour, puis 80, 60, 40 et 20 % au-delà d'une semaine, deux semaines, un mois et deux mois de retard). Le score brut déclaré reste affiché sous l'anneau, et le badge de niveau de l'en-tête suit le score à jour.

## Importance des questions

Chaque question porte une importance pour l'oral : **rédhibitoire** (question éliminatoire : valeurs, déontologie, motivation, métier, pitch), **importante** (question attendue) ou **moins importante** (question de complément). Les catégories ont aussi leur importance par défaut : Parcours, Motivations et Savoir-être sont rédhibitoires ; DGFiP, Mises en situation, Pièges et Technique interne sont importantes ; Culture et actualité est moins importante.

La banque affiche un filtre et des compteurs par importance, et classe les questions des plus importantes aux moins importantes. Un bouton **Rédhibitoires** sur l'accueil lance une séance sur ces seules questions, en commençant par celles qui ne sont pas encore prêtes. La séance intelligente leur donne aussi la priorité.

## Progression et sauvegarde

- Progression locale : `localStorage`, clé `oral-dgfip-v1`.
- Sauvegarde fichier : export / import JSON.
- Google Drive : la progression est enregistrée dans `oral-dgfip-revision.json` et gardée en cache dans le navigateur (`localStorage`, clé `oral-dgfip-drive-cache-v1`). Le cache reste disponible après un rafraîchissement, même sans connexion ; si Drive n'a pas changé, rien n'est redemandé.
- La corbeille sort des compteurs : une question mise à la poubelle n'est plus comptée dans le total, les importances, le score ni les questions restantes.
- Suppression définitive : « Vider la corbeille » ou la croix d'une question de la corbeille l'efface pour de bon. Elle ne revient ni après un rechargement, ni après une synchronisation Drive, ni en rechargeant une sauvegarde plus ancienne.
- Le cache Drive n'écrase jamais une progression locale, même si aucune question n'a encore été travaillée (question à la poubelle, réponse, date d'oral, etc.).

## Discours de 2 minutes

L'onglet **Discours** ouvre une feuille séparée qui reprend la trame manuscrite : parcours, première expérience au SDIF, alternance à la DISI Nord, formation, missions au secrétariat général du SDIF et motivation. Le bouton **Modifier** rend les cadres éditables ; les corrections et les annotations sont sauvegardées dans le navigateur et dans la sauvegarde. Le chrono intégré permet de tenir les deux minutes ; le texte suivi est disponible en bas de page.

## Documents

L'onglet **Docs** rassemble les pages photographiées, dédoublonnées et redressées : les douze pages
retrouvées du carnet d'oral imprimé, cinq fiches manuscrites, le tableau des principes et valeurs,
et le dépliant officiel des taxes d'urbanisme. Chaque fiche porte un résumé et trois points clés.

Le classement, les pages manquantes et ce qui a été écarté sont détaillés dans `documents/README.md`.

## Sources

- Page officielle du concours externe C, `economie.gouv.fr` (mise à jour du 6 novembre 2026) : épreuves, coefficients, calendrier.
- Guide ENFiP, *Préparation à l'épreuve orale d'admission*, juillet 2026.
- Carnet d'oral personnel (17 pages, photographié le 11 novembre 2026) et fiches manuscrites.
- Arrêté du 12 avril 2016 modifié par l'arrêté du 23 mars 2026.
- Site officiel DGFiP / « Rejoindre les Finances publiques » : missions, organisation, réseau.
- Bilan du cadre d'objectifs et de moyens 2023-2027, septembre 2026 (facturation électronique, NRP).
- Site officiel de la Douane (DGDDI).

Les données d'actualité sont arrêtées au **16 novembre 2026**. Les réponses sont des modèles de préparation : elles ne remplacent ni les textes officiels ni les conseils du jury.
