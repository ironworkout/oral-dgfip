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
      "Je dispose de **deux minutes au plus**. Je découpe donc ma présentation en quatre temps : accroche, parcours, motivations, projet.",
      "Je commence par une **accroche** courte : mon nom, ma situation actuelle et une phrase qui résume ma trajectoire. Je présente ensuite deux ou trois étapes de mon parcours, dont mon expérience à la DGFiP, avec pour chacune une compétence utile au poste : sens du service, rigueur, discrétion. Je termine par ma motivation et mon projet.",
      "Je parle avec des **phrases courtes**, sans réciter, et je m'entraîne au chronomètre pour rester sous les deux minutes."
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
      "Je ne récite pas mon bulletin. Je retiens **deux éléments** : une méthode qui m'a appris à travailler et un projet collectif qui m'a appris à m'organiser.",
      "Les mathématiques m'ont appris la **rigueur** : vérifier un exercice, accepter la correction et recommencer. Un projet en groupe m'a appris à répartir les tâches et à tenir un délai. Ces qualités servent au poste : saisir sans erreur et rendre compte.",
      "Si une matière a été difficile, je le dis simplement : j'ai changé de méthode et demandé de l'aide. **L'échec scolaire n'est pas disqualifiant.**"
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
      "Je choisis un échec **réel mais réparable**. Je raconte le contexte, ce que j'avais prévu, ce qui n'a pas fonctionné et ce que j'ai changé ensuite.",
      "J'ai raté un examen parce que j'avais commencé mes révisions trop tard, sans me tester. La cause n'était pas un manque de capacité, mais une **méthode inadaptée**. J'ai révisé par séances courtes avec des tests réguliers, et j'ai réussi la session suivante.",
      "Ce que j'en garde : je vérifie ma méthode avant de m'engager et je signale une difficulté avant l'échéance. **Un agent qui reconnaît une erreur à temps protège le service.**"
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
      "Je choisis une expérience avec **une difficulté et une décision à prendre** : un usager mécontent, un délai serré ou une erreur à rattraper. Je la raconte en une minute.",
      "Lors d'un stage, une personne s'est présentée sans rendez-vous avec un dossier incomplet. Je l'ai écoutée, j'ai vérifié les pièces manquantes et je lui ai expliqué ce qu'il fallait fournir. Le dossier a été traité.",
      "J'ai appris à **écouter avant d'expliquer**, à ne pas promettre ce que je ne peux pas tenir et à alerter assez tôt. C'est ce que demande un poste d'accueil aux Finances publiques."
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
      "Je réponds **factuellement et brièvement** : formation, recherche d'emploi, période familiale ou reconversion. Je donne la raison principale, sans détails inutiles.",
      "Je dis ce que j'ai fait pendant cette période : une formation, des démarches, du bénévolat ou un travail saisonnier. Si je n'ai rien pu faire, je le dis simplement : reconnaître une période difficile est plus crédible qu'inventer une activité.",
      "Je termine par ce que cette période m'a appris."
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
      "J'ai découvert la DGFiP en alternance à la DISI Nord, puis en tant que contractuel au secrétariat général du SDIF. **Ce concours est l'étape logique** : je veux devenir titulaire du métier que j'exerce déjà.",
      "Ma candidature est préparée : je connais les missions et l'organisation de la DGFiP, j'ai échangé avec des agents et je m'entraîne à l'oral. Je peux expliquer le métier : accueil, traitement de dossiers, rigueur et confidentialité.",
      "Je ne candidate pas par défaut. **Mon choix est réfléchi et daté** : je veux m'engager durablement dans ce service public."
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
      "**À court terme**, je veux réussir la scolarité à l'ENFiP, découvrir mon service et devenir rapidement autonome : accueil, saisie, traitement de dossiers et relations avec les usagers.",
      "**À moyen terme**, je veux approfondir un domaine, comme la fiscalité des particuliers ou la gestion comptable locale, et prendre des responsabilités dans l'équipe. La DGFiP propose des formations internes et des mobilités.",
      "**À long terme**, je sais que je pourrai évoluer par concours interne ou examen professionnel, notamment vers le grade de contrôleur. Mon premier objectif reste de bien faire mon travail, avec fiabilité et discrétion."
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
      "Deux réponses sont acceptables : **avoir une question utile** ou **ne pas en avoir** et le dire simplement. Je ne meuble pas avec une question dont la réponse figure dans l'avis de concours.",
      "Une bonne question porte sur le début de carrière : l'organisation de la scolarité à l'ENFiP, les conditions d'affectation ou l'accompagnement d'un nouvel agent. Par exemple : « Comment se passe l'accompagnement d'un agent qui arrive dans un SIP ? »",
      "Je ne pose **jamais** de question sur les congés, les primes ou les mutations. Je remercie le jury et je conclus calmement."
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
      "**L'informatique** m'a apporté la rigueur technique et le sens du diagnostic. En alternance à la DISI Nord, je vérifiais des prises, testais des équipements et traçais chaque intervention. Une erreur se voit tout de suite.",
      "**Les services fonciers** m'ont apporté le rapport à l'usager et la gestion de dossiers dans un cadre réglementé. Au secrétariat général du SDIF, je qualifie et j'oriente les demandes. J'y ai appris la confidentialité et la précision.",
      "Ces deux expériences se rejoignent dans le métier d'agent administratif : **traiter une demande avec méthode et la rendre compréhensible pour l'usager**."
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
      "Ce n'est pas un renoncement à l'informatique, mais un **choix de métier**. L'alternance m'a montré ce que j'aimais : la méthode, le dépannage et le contact. Ce qui me manquait : un lien direct avec le service à l'usager.",
      "Les services fonciers m'attirent parce qu'on y traite **des dossiers concrets**, avec une conséquence réelle pour les propriétaires : une déclaration, une valeur locative, une taxe foncière.",
      "Mon expérience à la DISI Nord me sert au SDIF, notamment pour comprendre le réseau et la sécurité des données. **Je cherche un parcours cohérent**, pas une collection d'expériences."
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
      "Mes études m'ont donné **des bases techniques et une méthode de travail** : analyser une demande, chercher l'information, tester et rédiger un compte rendu. En licence, j'ai appris l'autonomie.",
      "Le diplôme ne remplace pas l'expérience : à la DISI comme au SDIF, il faut s'adapter au service. La catégorie C n'est pas un poste au rabais : c'est **un niveau d'entrée avec des responsabilités réelles** d'accueil, de saisie et de confidentialité.",
      "Je veux réussir ce concours et faire mes preuves sur le terrain. Plus tard, je préparerai le concours interne de contrôleur, après avoir appris le métier."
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
      "Je commence par **observer et lire** : la notice, la documentation ou la procédure interne. Je note les étapes que je ne comprends pas.",
      "Je m'entraîne ensuite sur un cas réel ou un environnement de test, en refaisant l'opération deux ou trois fois. Je vérifie le résultat et je demande confirmation à un collègue pour une opération sensible. **Je préfère poser une question plutôt que de deviner.**",
      "Une fois l'outil compris, je garde une trace écrite, par exemple un mémo à transmettre. Cela m'a servi à la DISI et m'aidera à la DGFiP."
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
