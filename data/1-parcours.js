/*
  BANQUE — catégorie 1 : Parcours et présentation (12 questions)
  Champs : id, cat, theme, statut, importance (redhibitoire | importante |
  secondaire), question, duree (secondes conseillées), enjeu, reponse
  (paragraphes, **gras** = terme clé masquable), attentes, eviter, relances,
  motsCles, source.
*/
window.BANQUE = (window.BANQUE || []).concat([

  {
    id: "p-pitch",
    cat: 1,
    theme: "La présentation",
    statut: "officiel",
    importance: "redhibitoire",
    question: "Présentez votre parcours en deux minutes.",
    duree: 120,
    enjeu: "C'est l'ouverture de l'entretien et la seule partie que vous maîtrisez à 100 %. Le jury y cherche une trajectoire lisible, pas un CV récité.",
    reponse: [
      "**Deux minutes au plus** : accroche, parcours, motivations, projet. Je parle sans réciter, avec des phrases courtes.",
      "Accroche : mon nom, ma situation et une phrase qui résume ma trajectoire. Puis deux ou trois étapes de mon parcours, dont mon expérience à la DGFiP. Pour chacune, une compétence utile au poste.",
      "Je termine par ma motivation, mon projet et une phrase ouverte."
    ],
    attentes: [
      "Une trajectoire compréhensible en une écoute, avec des étapes choisies et non subies.",
      "Un lien explicite entre les expériences racontées et les qualités attendues d'un agent C."
    ],
    eviter: [
      "Dérouler son CV du brevet à aujourd'hui, sans hiérarchie ni exemple.",
      "Réciter un texte appris par cœur d'un ton monocorde, ou dépasser les deux minutes."
    ],
    relances: [
      "Pourquoi la DGFiP plutôt qu'une autre administration ?",
      "Quel a été le déclencheur de votre choix ?",
      "Que retenez-vous de votre dernière expérience ?"
    ],
    motsCles: ["pitch", "deux minutes", "parcours", "accroche", "projet"],
    source: "Guide ENFiP, Préparation à l'épreuve orale d'admission, juillet 2026"
  },

  {
    id: "p-scolaire",
    cat: 1,
    theme: "Le parcours scolaire",
    statut: "probable",
    importance: "importante",
    question: "Revenez sur votre parcours scolaire : qu'en retenez-vous ?",
    duree: 75,
    enjeu: "Le jury ne veut pas un bulletin commenté, mais voir si vous savez tirer une compétence d'une scolarité ordinaire, y compris d'une matière où vous étiez en difficulté.",
    reponse: [
      "Mon **BTS et ma licence AIS**, suivis en alternance, m'ont appris une méthode de travail. J'analyse une demande, je cherche l'information et je rédige un compte rendu.",
      "Les projets en groupe m'ont appris à répartir les tâches, tenir un délai et écouter les autres.",
      "Ces qualités servent directement au poste : saisir sans erreur, vérifier et rendre compte."
    ],
    attentes: [
      "Deux exemples choisis plutôt qu'une énumération de notes.",
      "Une compétence transférable au poste, nommée clairement."
    ],
    eviter: [
      "Dire « j'étais moyen partout » sans en tirer aucune conséquence.",
      "Blâmer un professeur ou un établissement."
    ],
    relances: [
      "Quelle matière vous a le plus servi ?",
      "Comment expliquiez-vous vos difficultés à l'époque ?"
    ],
    motsCles: ["scolarité", "brevet", "méthode", "rigueur", "progression"],
    source: "Question classique d'entretien d'admission, catégorie C"
  },

  {
    id: "p-echec",
    cat: 1,
    theme: "L'échec",
    statut: "probable",
    importance: "importante",
    question: "Parlez-nous d'un échec et de ce que vous en avez tiré.",
    duree: 90,
    enjeu: "Le jury teste votre lucidité et votre capacité à corriger sans vous effondrer ni vous justifier. Un échec bien raconté vaut mieux qu'une réussite abstraite.",
    reponse: [
      "J'ai échoué à un examen : j'avais commencé mes révisions trop tard, sans me tester.",
      "La cause était une **méthode inadaptée**, pas un manque de capacité. J'ai révisé par séances courtes avec des tests réguliers et j'ai réussi la session suivante.",
      "Depuis, je vérifie ma méthode avant de m'engager et je signale une difficulté avant l'échéance."
    ],
    attentes: [
      "Un échec assumé, avec une cause analysée et une correction vérifiable.",
      "La capacité à en parler sans victimisation ni fausse modestie."
    ],
    eviter: [
      "Choisir un faux échec flatteur du type « j'étais trop perfectionniste ».",
      "Raconter un échec trop lourd ou trop récent, qui laisse planer un doute."
    ],
    relances: [
      "Qu'est-ce que vous feriez différemment aujourd'hui ?",
      "Comment avez-vous vécu le regard des autres ?"
    ],
    motsCles: ["échec", "méthode", "lucidité", "correction", "responsabilité"],
    source: "Question classique d'entretien d'admission, catégorie C"
  },

  {
    id: "p-experience",
    cat: 1,
    theme: "L'expérience marquante",
    statut: "probable",
    importance: "importante",
    question: "Quelle expérience vous a le plus appris sur vous-même ?",
    duree: 90,
    enjeu: "Le jury cherche une preuve de savoir-être, pas une liste de fonctions. Une scène précise vaut mieux qu'un poste décrit en entier.",
    reponse: [
      "À la DISI Nord, je vérifiais les prises réseau d'un site avant le déploiement de la ToIP.",
      "Quand une prise était hors service, je la signalais à l'entreprise. Je la contrôlais après réparation.",
      "J'ai appris à **travailler avec méthode**, à rendre compte et à ne rien laisser sans trace."
    ],
    attentes: [
      "Une situation concrète avec un rôle personnel clairement identifié.",
      "Un apprentissage relié au métier visé."
    ],
    eviter: [
      "Rester au niveau général (« j'ai appris le travail en équipe ») sans exemple.",
      "S'attribuer seul un résultat collectif."
    ],
    relances: [
      "Qu'auriez-vous fait si l'usager avait refusé votre solution ?",
      "Quel a été le retour de votre responsable ?"
    ],
    motsCles: ["expérience", "usager", "écoute", "initiative", "alerte"],
    source: "Question classique d'entretien d'admission, catégorie C"
  },

  {
    id: "p-trou",
    cat: 1,
    theme: "Les ruptures de parcours",
    statut: "probable",
    importance: "importante",
    question: "Vous avez une période sans activité ou un changement de voie : comment l'expliquez-vous ?",
    duree: 75,
    enjeu: "Le jury vérifie la cohérence du parcours et votre capacité à en parler simplement. Le silence ou la justification excessive attirent plus l'attention que la période elle-même.",
    reponse: [
      "J'explique la **raison principale** en une phrase : formation, recherche d'emploi, période familiale ou reconversion.",
      "J'indique ce que j'ai fait pendant cette période : formation, démarches, bénévolat ou travail saisonnier.",
      "Si je n'ai rien pu faire, je le dis sans détour. Je termine par ce que cette période m'a appris."
    ],
    attentes: [
      "Une explication courte, stable et cohérente avec le dossier.",
      "Une continuité d'activité ou une remise en route identifiée."
    ],
    eviter: [
      "S'excuser longuement ou dramatiser.",
      "Donner une version différente de celle du dossier administratif."
    ],
    relances: [
      "Qu'avez-vous fait pendant cette période ?",
      "En quoi cette rupture a-t-elle changé votre façon de travailler ?"
    ],
    motsCles: ["reconversion", "période sans activité", "cohérence", "parcours"],
    source: "Question classique d'entretien d'admission, catégorie C"
  },

  {
    id: "p-maintenant",
    cat: 1,
    theme: "Le moment du choix",
    statut: "probable",
    importance: "redhibitoire",
    question: "Pourquoi passer ce concours maintenant, et pas plus tôt ?",
    duree: 75,
    enjeu: "Le jury vérifie que votre candidature est réfléchie et préparée, pas une inscription par défaut.",
    reponse: [
      "J'ai découvert la DGFiP en alternance à la DISI Nord, puis comme contractuel au secrétariat général du SDIF. **Ce concours est l'étape logique** pour devenir titulaire.",
      "Je connais les missions et l'organisation de la DGFiP. Je m'entraîne à l'oral et je prépare le métier : accueil, dossiers, rigueur, confidentialité.",
      "Mon choix est réfléchi : je veux m'engager durablement dans ce service public."
    ],
    attentes: [
      "Un déclencheur personnel, pas seulement un argument de stabilité.",
      "Des démarches concrètes de préparation et de connaissance du métier."
    ],
    eviter: [
      "« Parce que c'est la sécurité de l'emploi » comme seule réponse.",
      "Expliquer qu'on s'inscrit à plusieurs concours « au cas où » sans lien avec la DGFiP."
    ],
    relances: [
      "Qu'avez-vous fait pour vous renseigner ?",
      "Qu'est-ce qui vous a fait hésiter ?"
    ],
    motsCles: ["déclencheur", "préparation", "maturation", "projet"],
    source: "Question classique d'entretien d'admission, catégorie C"
  },

  {
    id: "p-projet",
    cat: 1,
    theme: "Le projet professionnel",
    statut: "probable",
    importance: "importante",
    question: "Quel est votre projet professionnel après le concours ?",
    duree: 75,
    enjeu: "Le jury veut savoir si vous vous projetez dans le poste sans être ni dans le fantasme ni dans l'immobilisme.",
    reponse: [
      "**À court terme** : réussir la scolarité à l'ENFiP, découvrir mon service et devenir autonome.",
      "**À moyen terme** : approfondir la fiscalité des particuliers ou la gestion comptable locale. Je veux aussi prendre des responsabilités dans l'équipe.",
      "**À long terme** : évoluer par concours interne ou examen professionnel, notamment vers le grade de contrôleur."
    ],
    attentes: [
      "Une progression réaliste, du premier poste aux évolutions possibles.",
      "La connaissance des voies internes de progression, sans excès d'ambition."
    ],
    eviter: [
      "Dire qu'on veut devenir inspecteur dans les deux ans sans connaître les étapes.",
      "Répondre « je ne sais pas encore » sans aucune projection."
    ],
    relances: [
      "Quel service vous attirerait le plus ?",
      "Comment envisagez-vous une mobilité géographique ?"
    ],
    motsCles: ["projet", "ENFiP", "concours interne", "évolution", "mobilité"],
    source: "Guide ENFiP 2026 et questions classiques d'admission"
  },

  {
    id: "p-questions",
    cat: 1,
    theme: "Les questions au jury",
    statut: "probable",
    importance: "importante",
    question: "Avez-vous des questions à nous poser ?",
    duree: 60,
    enjeu: "La question laisse au jury le dernier mot, et à vous une occasion de montrer que vous vous projetez dans la scolarité et le poste.",
    reponse: [
      "Oui. Je poserais une question sur le **début de carrière** : « Comment accompagne-t-on un nouvel agent dans un service ? »",
      "Sinon, je dis simplement que je n'ai pas de question. Je ne pose pas une question dont la réponse figure déjà dans l'avis de concours.",
      "Je ne pose jamais de question sur les congés, les primes ou les mutations. Je remercie le jury et je termine."
    ],
    attentes: [
      "Une question liée au poste ou à la prise de fonction.",
      "Une capacité à conclure l'entretien sans se disperser."
    ],
    eviter: [
      "Poser une question dont la réponse est évidente ou déjà donnée pendant l'entretien.",
      "Interroger le jury sur les avantages statutaires ou les possibilités de mutation immédiate."
    ],
    relances: [
      "Comment se déroule la scolarité à l'ENFiP ?",
      "Quel profil de candidat recherchez-vous ?"
    ],
    motsCles: ["questions", "ENFiP", "prise de poste", "clôture"],
    source: "Question de clôture fréquente, entretien catégorie C"
  },

  {
    id: "p-deux-environnements",
    cat: 1,
    theme: "Deux environnements",
    statut: "probable",
    importance: "importante",
    question: "Vous avez connu deux environnements très différents, l'informatique puis les services fonciers : que vous a apporté chacun ?",
    duree: 75,
    enjeu: "Le jury creuse votre présentation pour voir si vous tirez une compétence de chaque expérience et si votre parcours est cohérent.",
    reponse: [
      "**L'informatique** m'a apporté la rigueur technique. À la DISI Nord, je vérifiais des prises, testais des équipements et traçais chaque intervention.",
      "**Les services fonciers** m'ont apporté le sens de l'usager. Au secrétariat général du SDIF, je qualifie et j'oriente les demandes avec confidentialité.",
      "Les deux se rejoignent dans le métier d'agent administratif : traiter une demande avec méthode et l'expliquer simplement."
    ],
    attentes: [
      "Une compétence concrète tirée de chaque expérience.",
      "Un lien explicite avec le poste d'agent C."
    ],
    eviter: [
      "Opposer les deux mondes ou dire que l'un était un détour.",
      "Rester vague (« j'ai appris plein de choses »)."
    ],
    relances: [
      "Qu'est-ce qui vous a donné envie de changer d'environnement ?",
      "Quelle compétence informatique vous servira dans un service fiscal ?"
    ],
    motsCles: ["DISI", "SDIF", "informatique", "foncier", "transversalité"],
    source: "Parcours personnel ; présentation de l'oral version agent"
  },

  {
    id: "p-quitter-info",
    cat: 1,
    theme: "Le choix du foncier",
    statut: "probable",
    importance: "importante",
    question: "Pourquoi avoir quitté l'informatique pour les services fonciers ?",
    duree: 60,
    enjeu: "Le jury vérifie que ce changement est un choix réfléchi et non une fuite ou un échec.",
    reponse: [
      "C'est un **choix de métier**, pas un abandon de l'informatique. L'alternance m'a plu pour la méthode et le dépannage.",
      "Ce qui me manquait : un lien direct avec l'usager et un cadre réglementaire. Les services fonciers traitent des dossiers concrets, avec un effet réel pour les propriétaires.",
      "Mon expérience à la DISI reste un atout pour le SDIF : réseau, outils et sécurité des données."
    ],
    attentes: [
      "Un choix expliqué par un désir (contact, service, cadre), pas par une critique de l'ancien milieu.",
      "Une continuité : l'informatique reste un atout."
    ],
    eviter: [
      "« L'informatique ne me plaisait pas » sans explication.",
      "Donner l'impression d'un abandon ou d'un échec scolaire."
    ],
    relances: [
      "Qu'aimiez-vous précisément dans l'informatique ?",
      "Si vous le pouviez, retourneriez-vous dans une DISI ?"
    ],
    motsCles: ["choix", "informatique", "foncier", "service", "cohérence"],
    source: "Parcours personnel"
  },

  {
    id: "p-diplome-licence",
    cat: 1,
    theme: "BTS et licence AIS",
    statut: "probable",
    importance: "importante",
    question: "Vous êtes titulaire d'un BTS et d'une licence AIS : en quoi cela vous sert-il pour un poste de catégorie C ?",
    duree: 75,
    enjeu: "Le jury teste la cohérence entre un diplôme de niveau supérieur et un concours de catégorie C : la réponse doit être humble et concrète.",
    reponse: [
      "Mon **BTS et ma licence AIS** m'ont donné des bases techniques. Ils m'ont aussi appris une méthode : analyser une demande, chercher l'information, rédiger un compte rendu.",
      "En licence, j'ai appris l'autonomie. À la DISI comme au SDIF, le diplôme ne remplace pas l'expérience du terrain.",
      "La catégorie C n'est pas un poste au rabais : c'est un niveau d'entrée avec des responsabilités réelles. Je veux faire mes preuves, puis préparer le concours interne de contrôleur."
    ],
    attentes: [
      "Des compétences transférables nommées (méthode, autonomie, rédaction).",
      "Une acceptation positive du niveau de recrutement et un projet d'évolution."
    ],
    eviter: [
      "Se dire « trop diplômé » ou supérieur aux tâches.",
      "Nier l'intérêt du diplôme ou le cacher."
    ],
    relances: [
      "Pourquoi ne pas passer directement le concours de contrôleur ?",
      "Quelle matière vous a le plus servi ?"
    ],
    motsCles: ["BTS", "licence AIS", "catégorie C", "compétences", "concours interne"],
    source: "Page officielle du concours externe C, 2026 ; parcours personnel"
  },

  {
    id: "p-apprendre-seul",
    cat: 1,
    theme: "Apprendre par soi-même",
    statut: "probable",
    importance: "importante",
    question: "Vous dites avoir appris par vous-même : comment faites-vous pour apprendre un nouvel outil ?",
    duree: 60,
    enjeu: "Le jury évalue votre autonomie et votre fiabilité : savoir apprendre seul ne veut pas dire improviser.",
    reponse: [
      "Je lis la notice ou la procédure interne, puis je note les étapes que je ne comprends pas.",
      "Je m'entraîne sur un cas réel ou un environnement de test. Je vérifie le résultat et je demande confirmation pour une opération sensible.",
      "Je garde une trace écrite, par exemple un mémo. **Je préfère poser une question plutôt que de deviner.**"
    ],
    attentes: [
      "Une méthode structurée : lire, s'entraîner, vérifier, demander.",
      "La conscience des limites : on ne s'entraîne pas sur des données réelles sensibles."
    ],
    eviter: [
      "« Je me débrouille » sans méthode.",
      "Laisser croire qu'on apprend seul sans jamais demander."
    ],
    relances: [
      "Donnez un exemple d'outil appris seul.",
      "Et si la documentation est incomplète ?"
    ],
    motsCles: ["autonomie", "formation", "méthode", "outils", "tracer"],
    source: "Parcours personnel ; présentation de l'oral"
  }

]);
