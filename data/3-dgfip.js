/*
  BANQUE — catégorie 3 : Connaissance de la DGFiP et de la DGDDI (25 questions)
  Faits vérifiés sur les pages officielles DGFiP / economie.gouv.fr (2025-2026).
*/
window.BANQUE = (window.BANQUE || []).concat([

  {
    id: "d-missions",
    cat: 3,
    theme: "Les missions",
    statut: "probable",
    importance: "redhibitoire",
    question: "Quelles sont les missions de la DGFiP ?",
    duree: 90,
    enjeu: "Question de base : le jury attend deux domaines distincts, la fiscalité et la gestion publique, avec des exemples.",
    reponse: [
      "La DGFiP assure une mission **fiscale** : elle établit l'assiette des impôts, droits et taxes, en assure le recouvrement et le contrôle, et traite les réclamations et le contentieux.",
      "Elle assure aussi la **gestion publique** : comptabilité de l'État et des collectivités, paiement des dépenses de l'État, gestion du Domaine.",
      "Elle exerce enfin des missions **foncières et cadastrales** (plan cadastral, publicité foncière) et gère les **retraites de l'État**. Un agent C peut donc travailler en SIP, en SIE, en SGC, en trésorerie ou en SDIF."
    ],
    attentes: [
      "Les deux blocs : fiscalité et gestion publique.",
      "Un ou deux exemples concrets de missions."
    ],
    eviter: [
      "Réduire la DGFiP au calcul de l'impôt sur le revenu.",
      "Confondre la DGFiP avec la Douane ou avec France Services."
    ],
    relances: [
      "Quelle mission vous semble la plus utile aux usagers ?",
      "Que fait la DGFiP pour les collectivités ?"
    ],
    motsCles: ["mission fiscale", "gestion publique", "cadastre", "retraites", "Domaine"],
    source: "Site officiel DGFiP, « Nos missions » ; Rejoindre les Finances publiques, 2026"
  },

  {
    id: "d-defis",
    cat: 3,
    theme: "Les enjeux actuels",
    statut: "probable",
    importance: "importante",
    question: "Quels sont les principaux enjeux de la DGFiP aujourd'hui ?",
    duree: 90,
    enjeu: "Question de synthèse : le jury attend des enjeux reliés aux missions, pas un catalogue de sigles.",
    reponse: [
      "La DGFiP doit concilier **qualité du service rendu à l'usager** et **efficacité de la gestion publique**. Les démarches sont dématérialisées et l'accueil se fait davantage sur rendez-vous : il faut aussi accompagner les publics éloignés du numérique.",
      "Elle renforce la **lutte contre la fraude** et la **sécurité des données**, face aux croisements de fichiers et aux cyberattaques. La facturation électronique et l'intelligence artificielle transforment les outils, sans remplacer le contrôle humain.",
      "Enfin, elle doit rester **attractive** et transmettre ses savoir-faire. Pour un agent C, cela veut dire se former, s'adapter aux procédures et travailler en équipe."
    ],
    attentes: [
      "Deux ou trois enjeux reliés aux missions.",
      "Une traduction concrète pour un agent C."
    ],
    eviter: [
      "Réciter une liste de réformes sans expliquer les enjeux.",
      "Prendre position sur une politique fiscale."
    ],
    relances: [
      "Quel enjeu vous semble le plus difficile à relever ?",
      "Comment l'IA change-t-elle le travail d'un agent ?"
    ],
    motsCles: ["enjeux", "dématérialisation", "fraude", "cybersécurité", "attractivité"],
    source: "Guide ENFiP 2026 ; bilan DGFiP 2023-2027 ; actualité 2026"
  },


  {
    id: "d-organisation",
    cat: 3,
    theme: "L'organisation",
    statut: "probable",
    importance: "importante",
    question: "Comment la DGFiP est-elle organisée ?",
    duree: 90,
    enjeu: "Le jury ne demande pas l'organigramme complet, mais une logique à trois niveaux : central, national, territorial.",
    reponse: [
      "La DGFiP s'organise à **trois niveaux** : des services centraux qui définissent les politiques publiques, des directions et services à compétence nationale (Direction des grandes entreprises, SRE, service du cadastre…) et un réseau territorial.",
      "Au niveau **territorial**, une centaine de directions régionales ou départementales pilotent les services de proximité : SIP, SIE, SGC, SDIF, trésoreries, services de publicité foncière et accueils de proximité. La majorité des agents y travaillent.",
      "La DGFiP est née du **décret du 3 avril 2008**, de la fusion de la **DGI** (assiette et contrôle) et de la **DGCP** (comptes et dépenses). Cette double culture fiscale et comptable explique la diversité de ses métiers."
    ],
    attentes: [
      "Une logique central / national / territorial.",
      "Le nom de deux ou trois services locaux."
    ],
    eviter: [
      "Tenter de réciter tout l'organigramme et se perdre.",
      "Croire que la DGFiP ne comprend que des services centraux à Paris."
    ],
    relances: [
      "Où travaille un agent C en début de carrière ?",
      "Qu'est-ce qu'une direction départementale ?"
    ],
    motsCles: ["services centraux", "directions nationales", "DRFiP", "DDFiP", "réseau"],
    source: "Rejoindre les Finances publiques, « Notre organisation », 2025-2026"
  },

  {
    id: "d-sip",
    cat: 3,
    theme: "Le SIP",
    statut: "probable",
    importance: "importante",
    question: "Qu'est-ce qu'un service des impôts des particuliers et qu'y fait-on ?",
    duree: 75,
    enjeu: "C'est le service où débutent de nombreux agents : le jury attend des exemples concrets de tâches.",
    reponse: [
      "Le **SIP** gère la fiscalité des particuliers : impôt sur le revenu, taxe foncière, taxe d'habitation sur les résidences secondaires et contributions sociales. Il reçoit les déclarations, met à jour les dossiers et calcule les impositions.",
      "Il assure l'**accueil** physique et téléphonique, l'aide à la déclaration en ligne et le traitement des courriers et des réclamations simples. Il peut accorder des délais de paiement.",
      "L'année suit la **campagne d'impôt sur le revenu** d'avril à juin, puis l'envoi des avis en juillet-août. Un agent administratif y fait de l'accueil, de la saisie, de l'enregistrement et de l'orientation."
    ],
    attentes: [
      "Le périmètre : impôts des particuliers, accueil, réclamations.",
      "Le rôle concret d'un agent administratif dans ce service."
    ],
    eviter: [
      "Confondre SIP et SIE.",
      "Décrire uniquement le contrôle fiscal."
    ],
    relances: [
      "Quelles sont les missions les plus difficiles au SIP ?",
      "Comment aide-t-on un usager qui ne maîtrise pas internet ?"
    ],
    motsCles: ["SIP", "particuliers", "accueil", "déclaration", "réclamation"],
    source: "Site officiel DGFiP ; fiches métiers du réseau ; notes personnelles (11/11/2026)"
  },

  {
    id: "d-sie",
    cat: 3,
    theme: "Le SIE",
    statut: "probable",
    importance: "importante",
    question: "À quoi sert un service des impôts des entreprises ?",
    duree: 75,
    enjeu: "Le jury vérifie que vous distinguez fiscalité des particuliers et fiscalité des entreprises.",
    reponse: [
      "Le **SIE** est le service de proximité des **entreprises** : artisans, commerçants, professions libérales et sociétés. Il gère la cotisation foncière des entreprises, la TVA, l'impôt sur les sociétés et les déclarations professionnelles.",
      "Il accompagne les entreprises pour leur création, leurs changements de situation, leurs déclarations et leurs réclamations, et les oriente en cas de difficulté.",
      "Pour un agent administratif, le travail est proche de celui du SIP : accueil, saisie, enregistrement et traitement du courrier. La différence tient au **public** et au **vocabulaire** professionnel."
    ],
    attentes: [
      "Le périmètre entreprises : CFE, TVA, IS, déclarations.",
      "La distinction claire avec le SIP."
    ],
    eviter: [
      "Dire que le SIE s'occupe des déclarations de revenus des particuliers.",
      "Rester vague sur les impôts concernés."
    ],
    relances: [
      "Qu'est-ce que la CFE ?",
      "Pourquoi les entreprises ont-elles un service dédié ?"
    ],
    motsCles: ["SIE", "entreprises", "TVA", "CFE", "déclarations"],
    source: "Site officiel DGFiP ; fiches métiers du réseau"
  },

  {
    id: "d-sgc",
    cat: 3,
    theme: "Le SGC",
    statut: "probable",
    importance: "importante",
    question: "Qu'est-ce qu'un service de gestion comptable ?",
    duree: 75,
    enjeu: "Question qui permet de vérifier que vous connaissez la mission de gestion publique, pas seulement la fiscalité.",
    reponse: [
      "Le **SGC** exerce la fonction de **comptable public** pour les collectivités locales et les établissements publics : il tient leur comptabilité, exécute les paiements et les encaissements, et contrôle la régularité des opérations.",
      "Il travaille avec les **ordonnateurs** (maires, présidents) selon la séparation ordonnateur / comptable : l'ordonnateur décide de la dépense, le comptable vérifie et paie. Ce contrôle protège l'argent public.",
      "Le SGC conseille aussi les collectivités. Un agent administratif y prépare les pièces, traite les dépenses et les recettes et répond aux collectivités."
    ],
    attentes: [
      "La fonction de comptable public et le contrôle de la dépense.",
      "Le principe ordonnateur / comptable."
    ],
    eviter: [
      "Confondre SGC et SIP.",
      "Dire que le comptable décide des dépenses de la collectivité."
    ],
    relances: [
      "Qu'est-ce que la séparation ordonnateur / comptable ?",
      "Pourquoi ce contrôle est-il important ?"
    ],
    motsCles: ["SGC", "comptable public", "collectivités", "ordonnateur", "dépense"],
    source: "Site officiel DGFiP ; mission de gestion publique"
  },

  {
    id: "d-tresorerie",
    cat: 3,
    theme: "La trésorerie",
    statut: "probable",
    importance: "secondaire",
    question: "Quel est le rôle d'une trésorerie ?",
    duree: 60,
    enjeu: "Le jury vérifie votre connaissance du réseau de proximité et des opérations de caisse.",
    reponse: [
      "La trésorerie est un service de proximité qui **encaisse les recettes et paie les dépenses** pour l'État et les collectivités. Elle assure aussi des opérations de caisse et l'information des usagers.",
      "Pour un agent administratif, cela signifie des tâches de caisse, de saisie, de contrôle de pièces et d'accueil. **La manipulation d'argent public impose de la rigueur** : comptage, traçabilité et alerte immédiate en cas d'anomalie."
    ],
    attentes: [
      "Encaissement, paiement, tenue de comptes.",
      "La rigueur liée à la manipulation de fonds publics."
    ],
    eviter: [
      "Réduire la trésorerie à un simple guichet bancaire.",
      "Oublier la dimension de conseil aux collectivités."
    ],
    relances: [
      "Quelles vérifications faites-vous avant un paiement ?",
      "Que faites-vous si la caisse ne correspond pas ?"
    ],
    motsCles: ["trésorerie", "caisse", "encaissement", "paiement", "rigueur"],
    source: "Site officiel DGFiP ; réseau de proximité"
  },

  {
    id: "d-nrp",
    cat: 3,
    theme: "Le nouveau réseau de proximité",
    statut: "officiel",
    importance: "secondaire",
    question: "Qu'est-ce que le nouveau réseau de proximité ?",
    duree: 75,
    enjeu: "Sujet d'actualité structurant : le jury attend au moins l'objectif de la réforme et son achèvement.",
    reponse: [
      "Le **nouveau réseau de proximité (NRP)** est la réforme du maillage territorial de la DGFiP. Elle adapte l'implantation des services aux besoins des usagers et des collectivités, sans renoncer à la proximité.",
      "Elle s'appuie sur des **accueils de proximité** et des permanences, souvent avec **France Services**, l'accueil sur rendez-vous, les services en ligne et des **conseillers aux décideurs locaux**.",
      "Le déploiement est **achevé au 1er septembre 2025**, hors Paris. Pour un agent, cela veut dire plus de mobilité, de polyvalence et une attention forte à l'accueil des publics éloignés du numérique."
    ],
    attentes: [
      "L'objectif : adapter le réseau sans renoncer à la proximité.",
      "Les France Services et l'accueil sur rendez-vous."
    ],
    eviter: [
      "Présenter le NRP comme une simple fermeture de services.",
      "Ignorer la date d'achèvement."
    ],
    relances: [
      "Comment accueille-t-on les publics sans numérique ?",
      "Quel est le rôle des conseillers aux décideurs locaux ?"
    ],
    motsCles: ["NRP", "proximité", "France Services", "rendez-vous", "conseillers"],
    source: "Bilan du COM 2023-2027, DGFiP, septembre 2026"
  },

  {
    id: "d-controle-fiscal",
    cat: 3,
    theme: "Le contrôle fiscal",
    statut: "probable",
    importance: "importante",
    question: "Comment fonctionne le contrôle fiscal ?",
    duree: 90,
    enjeu: "Le jury vérifie que vous comprenez la logique de contrôle et les garanties du contribuable, sans confusion avec le recouvrement.",
    reponse: [
      "Le contrôle fiscal part d'une **programmation fondée sur l'analyse de risques** : croisement de données, signalements, écarts déclaratifs. Il prend la forme d'un **contrôle sur pièces** ou d'une **vérification de comptabilité** pour les entreprises.",
      "Il se déroule dans un cadre **contradictoire** : le contribuable est informé, peut se faire assister, répond aux demandes et dispose de garanties et de voies de recours. Les redressements peuvent entraîner des sanctions et des intérêts.",
      "Un agent administratif n'est pas contrôleur : il **appuie** le service (préparation de dossiers, courriers, accueil) et respecte le secret professionnel."
    ],
    attentes: [
      "Programmation, contrôle sur pièces, vérification de comptabilité.",
      "Le contradictoire et les garanties du contribuable."
    ],
    eviter: [
      "Décrire le contrôle comme une sanction automatique.",
      "Confondre contrôle et recouvrement forcé."
    ],
    relances: [
      "Quelles garanties a le contribuable ?",
      "Comment lutte-t-on contre la fraude fiscale ?"
    ],
    motsCles: ["contrôle fiscal", "programmation", "contradictoire", "redressement", "fraude"],
    source: "Site officiel DGFiP ; mission de contrôle fiscal"
  },

  {
    id: "d-recouvrement",
    cat: 3,
    theme: "Le recouvrement",
    statut: "probable",
    importance: "importante",
    question: "Comment la DGFiP recouvre-t-elle les impôts impayés ?",
    duree: 75,
    enjeu: "Le jury attend une progression logique : amiable, puis forcé, avec des garanties pour l'usager.",
    reponse: [
      "Le recouvrement commence par une phase **amiable** : relances, mise en demeure, proposition d'échéancier et information du contribuable. L'objectif est d'obtenir le paiement ou un accord réaliste.",
      "En cas d'échec, la DGFiP peut engager le recouvrement **forcé** : saisie sur salaire ou compte, avis à tiers détenteur, saisie de biens, hypothèque. Les entreprises en difficulté relèvent du **pôle de recouvrement spécialisé**.",
      "Des majorations et intérêts s'appliquent. Le contribuable peut demander un délai ou contester. Un agent administratif suit les dossiers et informe, mais **les poursuites relèvent de la hiérarchie**."
    ],
    attentes: [
      "La distinction amiable / forcé.",
      "L'existence d'échéanciers et de voies de recours."
    ],
    eviter: [
      "Dire que l'agent décide seul d'une saisie.",
      "Présenter le recouvrement comme une simple relance."
    ],
    relances: [
      "Qu'est-ce qu'un avis à tiers détenteur ?",
      "Que faites-vous face à un usager qui ne peut pas payer ?"
    ],
    motsCles: ["recouvrement", "amiable", "ATD", "échéancier", "PRS"],
    source: "Site officiel DGFiP ; missions de recouvrement"
  },

  {
    id: "d-collectivites",
    cat: 3,
    theme: "Les collectivités locales",
    statut: "probable",
    importance: "secondaire",
    question: "Quel est le rôle de la DGFiP auprès des collectivités locales ?",
    duree: 75,
    enjeu: "La gestion publique locale est une mission méconnue : la citer montre une connaissance solide de la direction.",
    reponse: [
      "La DGFiP est le **comptable des collectivités locales** : elle tient leurs comptes, exécute les recettes et les dépenses décidées par les ordonnateurs et contrôle la régularité des opérations.",
      "Elle assure aussi une mission de **conseil** aux collectivités, notamment avec les **conseillers aux décideurs locaux** créés par le nouveau réseau de proximité.",
      "Elle gère enfin la **fiscalité locale** et le cadastre. Un agent en SGC ou en trésorerie travaille au quotidien avec les services municipaux et les élus."
    ],
    attentes: [
      "Comptable public, contrôle de la dépense, conseil.",
      "Le lien avec la fiscalité locale et le cadastre."
    ],
    eviter: [
      "Dire que la DGFiP vote les budgets des communes.",
      "Oublier la mission de conseil."
    ],
    relances: [
      "Qu'est-ce qu'un conseiller aux décideurs locaux ?",
      "Comment se passe le contrôle d'une dépense locale ?"
    ],
    motsCles: ["collectivités", "comptable public", "conseil", "fiscalité locale", "cadastre"],
    source: "Rejoindre les Finances publiques ; mission de gestion publique"
  },

  {
    id: "d-cadastre",
    cat: 3,
    theme: "Cadastre et publicité foncière",
    statut: "probable",
    importance: "importante",
    question: "À quoi servent le cadastre et la publicité foncière ?",
    duree: 75,
    enjeu: "Sujet technique mais très DGFiP : il permet de montrer que vous savez ce qui fonde l'impôt local.",
    reponse: [
      "Le **cadastre** identifie les parcelles, leurs propriétaires et leurs caractéristiques. Il sert de base à la **fiscalité locale** (taxe foncière, CFE) et à l'aménagement du territoire.",
      "La **publicité foncière** publie et conserve les actes sur les immeubles : ventes, hypothèques, servitudes. Les services de publicité foncière contrôlent les actes déposés par les notaires et les rendent **opposables aux tiers**, ce qui sécurise les transactions.",
      "La DGFiP met à jour le plan cadastral avec les communes et gère les valeurs locatives. Un agent y traite des demandes et des recherches avec une exigence de **précision** : une erreur de parcelle a des conséquences fiscales et juridiques."
    ],
    attentes: [
      "Le lien cadastre / fiscalité locale.",
      "La sécurisation des transactions par la publicité foncière."
    ],
    eviter: [
      "Confondre cadastre et registre du commerce.",
      "Répondre que c'est un sujet trop technique."
    ],
    relances: [
      "Qui met à jour le cadastre ?",
      "Pourquoi la valeur locative est-elle importante ?"
    ],
    motsCles: ["cadastre", "publicité foncière", "parcelle", "valeur locative", "hypothèque"],
    source: "Site officiel DGFiP ; missions foncières"
  },

  {
    id: "d-depenses-etat",
    cat: 3,
    theme: "La dépense de l'État",
    statut: "probable",
    importance: "secondaire",
    question: "La DGFiP paie-t-elle les dépenses de l'État ?",
    duree: 75,
    enjeu: "Question qui teste la compréhension de la fonction comptable de l'État, souvent ignorée des candidats.",
    reponse: [
      "Oui : la DGFiP tient la **comptabilité de l'État** et exécute ses dépenses et ses recettes budgétaires. Elle contrôle la régularité des opérations et produit les comptes de l'État.",
      "Le circuit repose sur la **séparation entre l'ordonnateur et le comptable** : le ministère décide et engage la dépense ; le comptable vérifie les pièces, la régularité et la disponibilité des crédits, puis paie.",
      "Le service de la fonction financière et comptable de l'État (2FCE) pilote cette mission. Les comptes de l'État sont certifiés par la **Cour des comptes**."
    ],
    attentes: [
      "La DGFiP comptable de l'État.",
      "La séparation ordonnateur / comptable et la certification."
    ],
    eviter: [
      "Dire que la DGFiP décide des dépenses de l'État.",
      "Confondre budget de l'État et comptabilité des collectivités."
    ],
    relances: [
      "Qu'est-ce que la LOLF ?",
      "Pourquoi la Cour des comptes intervient-elle ?"
    ],
    motsCles: ["comptabilité de l'État", "2FCE", "ordonnateur", "Cour des comptes", "dépense"],
    source: "Site officiel DGFiP ; mission de gestion publique"
  },

  {
    id: "d-retraites",
    cat: 3,
    theme: "Les retraites de l'État",
    statut: "probable",
    importance: "secondaire",
    question: "Pourquoi la DGFiP gère-t-elle les retraites de l'État ?",
    duree: 60,
    enjeu: "Détail typique de la DGFiP : le citer prouve une connaissance qui dépasse les seuls impôts.",
    reponse: [
      "La DGFiP gère les **pensions des fonctionnaires de l'État** par le **service des retraites de l'État (SRE)**, un service à compétence nationale. Il instruit les dossiers, calcule les droits, liquide et paie les pensions.",
      "Cette mission découle de la culture comptable de la direction : une pension est une dépense publique qui suppose de vérifier les droits et la carrière.",
      "Pour un agent administratif, cela représente de la saisie, du contrôle de pièces, de l'accueil téléphonique et du suivi de dossiers. **C'est un métier de précision** : une erreur sur une date ou un indice a des conséquences directes pour la personne."
    ],
    attentes: [
      "Le SRE et la liquidation des pensions.",
      "Le lien avec la compétence comptable de la DGFiP."
    ],
    eviter: [
      "Confondre avec l'Agirc-Arrco ou la CNAV.",
      "Penser que la DGFiP gère toutes les retraites françaises."
    ],
    relances: [
      "Que fait concrètement le SRE ?",
      "Quelles qualités faut-il pour ce type de dossier ?"
    ],
    motsCles: ["retraites", "SRE", "pension", "liquidation", "fonctionnaires"],
    source: "Rejoindre les Finances publiques ; services à compétence nationale"
  },

  {
    id: "d-domaine",
    cat: 3,
    theme: "Le Domaine",
    statut: "probable",
    importance: "secondaire",
    question: "Quelles sont les missions domaniales de la DGFiP ?",
    duree: 60,
    enjeu: "Question de culture DGFiP : peu de candidats la préparent, elle distingue.",
    reponse: [
      "La DGFiP gère le **domaine de l'État** : elle recense et administre les biens immobiliers publics, suit les baux, les acquisitions et les ventes, et protège le domaine public.",
      "Elle intervient aussi dans l'**évaluation** des biens et les opérations immobilières de l'État, avec la Direction nationale d'interventions domaniales. Elle délivre des autorisations d'occupation et poursuit les occupations sans titre.",
      "Un agent administratif peut y traiter des courriers, des dossiers de location ou des demandes d'information, avec le souci de **protéger le patrimoine public**."
    ],
    attentes: [
      "Gestion du patrimoine de l'État, baux, ventes.",
      "La conscience de la protection du domaine public."
    ],
    eviter: [
      "Confondre avec le cadastre, qui est une documentation foncière.",
      "Répondre par une généralité sur l'immobilier."
    ],
    relances: [
      "Qu'est-ce que le domaine public ?",
      "Comment l'État vend-il un bien ?"
    ],
    motsCles: ["Domaine", "patrimoine", "baux", "DNID", "immobilier"],
    source: "Site officiel DGFiP ; directions à compétence nationale"
  },

  {
    id: "d-dgddi-missions",
    cat: 3,
    theme: "La DGDDI",
    statut: "probable",
    importance: "importante",
    question: "Quelles sont les missions de la DGDDI ?",
    duree: 75,
    enjeu: "Le concours C est commun : le jury peut être douanier et attend au moins une connaissance générale de la Douane.",
    reponse: [
      "La **DGDDI** est l'administration de la frontière et de la fiscalité indirecte. Elle perçoit les **droits de douane** et les **accises**. Depuis 2022, la TVA à l'importation est autoliquidée auprès de la DGFiP pour les redevables identifiés ; la Douane la recouvre pour les particuliers et non-identifiés.",
      "Elle contrôle les marchandises et les voyageurs, lutte contre les trafics (stupéfiants, contrefaçons, armes, espèces) et protège la santé et l'environnement. Elle assure la **sûreté de la chaîne logistique**.",
      "Elle dispose de bureaux de douane, de brigades et de services d'enquête. Comme la DGFiP, elle recrute des agents de catégorie C par un concours commun, avec deux branches : administrative et surveillance."
    ],
    attentes: [
      "Fiscalité indirecte et contrôle des flux.",
      "Lutte contre les trafics et protection du territoire."
    ],
    eviter: [
      "Réduire la Douane au contrôle des valises à l'aéroport.",
      "Confondre ses missions avec celles de la police."
    ],
    relances: [
      "Qu'est-ce qu'une accise ?",
      "Pourquoi un concours commun avec la DGFiP ?"
    ],
    motsCles: ["DGDDI", "douane", "accises", "frontière", "trafics"],
    source: "Site officiel de la Douane ; avis de concours commun C"
  },

  {
    id: "d-douane-controle",
    cat: 3,
    theme: "Le métier de douanier",
    statut: "probable",
    importance: "secondaire",
    question: "Que fait un agent de constatation des douanes ?",
    duree: 75,
    enjeu: "Si le jury est douanier, cette question peut arriver : il faut connaître les deux branches et les tâches de terrain.",
    reponse: [
      "L'agent de constatation des douanes appartient à la **branche administrative** ou à la **branche surveillance**. Il contrôle les marchandises, les moyens de transport et les voyageurs, vérifie les déclarations et constate les infractions.",
      "Il travaille en bureau de douane (accueil, saisie des déclarations, contrôle documentaire) ou en brigade, sur le terrain, pour surveiller les frontières et les flux.",
      "Comme l'agent administratif de la DGFiP, il doit être **rigoureux, discret et calme** et savoir rendre compte. Les deux concours partagent d'ailleurs des épreuves communes."
    ],
    attentes: [
      "Les deux branches et la double dimension bureau / terrain.",
      "Le parallèle avec les compétences d'un agent C de la DGFiP."
    ],
    eviter: [
      "Croire que tous les douaniers portent un uniforme et font des poursuites.",
      "Ignorer la branche administrative."
    ],
    relances: [
      "Quelle branche vous attirerait ?",
      "Quelles qualités sont communes aux deux métiers ?"
    ],
    motsCles: ["agent de constatation", "douane", "surveillance", "bureau", "brigade"],
    source: "Site officiel de la Douane ; concours commun C"
  },

  {
    id: "d-douane-fiscalite",
    cat: 3,
    theme: "La fiscalité douanière",
    statut: "probable",
    importance: "secondaire",
    question: "Quelles taxes la Douane perçoit-elle ?",
    duree: 60,
    enjeu: "Question de vérification factuelle : elle permet de distinguer fiscalité intérieure et fiscalité de frontière.",
    reponse: [
      "La Douane perçoit les **droits de douane** à l'entrée dans l'Union européenne, selon le tarif douanier commun. Depuis 2022, la **TVA à l'importation** est autoliquidée sur la déclaration de TVA auprès de la DGFiP pour les entreprises identifiées ; la Douane la recouvre seulement pour les particuliers et les organismes non identifiés.",
      "Elle perçoit aussi les **accises** sur les alcools, les tabacs et les produits énergétiques, ainsi que diverses taxes affectées. Ces recettes vont à l'État et, pour partie, à l'Union européenne.",
      "La DGFiP gère la fiscalité **intérieure** ; la Douane intervient sur les **flux internationaux** et les droits indirects."
    ],
    attentes: [
      "Droits de douane, accises, et TVA à l'importation seulement pour les particuliers et organismes non identifiés à la TVA.",
      "La distinction avec la fiscalité intérieure de la DGFiP."
    ],
    eviter: [
      "Dire que la Douane perçoit l'impôt sur le revenu.",
      "Oublier la dimension européenne des droits de douane."
    ],
    relances: [
      "Qui fixe les droits de douane ?",
      "Pourquoi les accises sont-elles sensibles ?"
    ],
    motsCles: ["droits de douane", "TVA import", "accises", "UE", "fiscalité indirecte"],
    source: "Site officiel de la Douane ; code des douanes"
  },

  {
    id: "d-concours-commun",
    cat: 3,
    theme: "Le concours commun",
    statut: "officiel",
    importance: "importante",
    question: "Pourquoi le concours de catégorie C est-il commun à la DGFiP et à la Douane ?",
    duree: 60,
    enjeu: "Le candidat doit savoir à quel concours il s'inscrit : c'est un point de crédibilité immédiat.",
    reponse: [
      "Le concours commun C des ministères économiques et financiers est organisé par la DGFiP pour son compte et pour celui de la **DGDDI**. Les épreuves sont communes, mais le candidat choisit sa direction et classe ses vœux.",
      "Cette mutualisation **simplifie l'organisation** pour des métiers qui partagent des compétences : sens du service, rigueur, confidentialité, application des règles et rendu compte.",
      "Pour le candidat, il faut **connaître les deux directions**, car le jury peut venir de la DGFiP ou de la Douane. La branche administrative mène à agent administratif principal des Finances publiques ou à agent de constatation des douanes ; la branche surveillance est propre à la Douane."
    ],
    attentes: [
      "Le concours commun et le choix de direction.",
      "La connaissance des deux branches."
    ],
    eviter: [
      "Croire que le concours est propre à la seule DGFiP.",
      "Ignorer la branche surveillance."
    ],
    relances: [
      "Quelle branche avez-vous choisie ?",
      "Que savez-vous de la DGDDI ?"
    ],
    motsCles: ["concours commun", "DGDDI", "branche administrative", "surveillance", "vœux"],
    source: "Page officielle du concours C, 2026 ; guide ENFiP 2026"
  },

  {
    id: "d-difference",
    cat: 3,
    theme: "DGFiP / DGDDI",
    statut: "probable",
    importance: "importante",
    question: "Quelle est la différence entre la DGFiP et la Douane ?",
    duree: 75,
    enjeu: "Question de synthèse : elle montre si vous avez compris la logique des deux directions du concours commun.",
    reponse: [
      "La **DGFiP** intervient à l'intérieur du territoire : impôts des particuliers et des entreprises, contrôle fiscal, recouvrement, comptabilité de l'État et des collectivités, cadastre, retraites. Son cœur est la **fiscalité intérieure et la gestion publique**.",
      "La **DGDDI** intervient sur les **frontières et les flux** : droits de douane, accises, contrôle des marchandises et des voyageurs, lutte contre les trafics. Son cœur est la **fiscalité indirecte et la protection du territoire**.",
      "Les deux directions partagent un même concours de catégorie C et des compétences proches : rigueur, intégrité, sens du service et travail en équipe."
    ],
    attentes: [
      "Deux périmètres clairement distincts.",
      "Des compétences communes reconnues."
    ],
    eviter: [
      "Dire que les deux font « la même chose ».",
      "Donner une réponse uniquement statutaire."
    ],
    relances: [
      "Lequel des deux métiers vous attire le plus ?",
      "Pourquoi avoir choisi la branche administrative ?"
    ],
    motsCles: ["DGFiP", "DGDDI", "fiscalité intérieure", "frontière", "comparaison"],
    source: "Sites officiels DGFiP et Douane, 2026"
  },

  {
    id: "d-defis-douane",
    cat: 3,
    theme: "Les enjeux de la Douane",
    statut: "probable",
    importance: "secondaire",
    question: "Quels sont les principaux enjeux de la Douane aujourd'hui ?",
    duree: 75,
    enjeu: "Le concours est commun : si le jury est douanier, il attend une connaissance des enjeux de la DGDDI et pas seulement de la DGFiP.",
    reponse: [
      "La Douane doit concilier **protection du territoire et fluidité du commerce** : elle contrôle les marchandises, les voyageurs et les flux sans ralentir les échanges légitimes.",
      "Ses enjeux sont la **lutte contre les trafics** (stupéfiants, contrefaçons, armes, espèces), la **sûreté de la chaîne logistique**, la transition écologique et la fiscalité indirecte. La numérisation et la coopération européenne renforcent les échanges de données et exigent de la rigueur.",
      "Pour un agent de catégorie C, cela veut dire apprendre les procédures, contrôler avec discernement, rendre compte et résister à la pression."
    ],
    attentes: [
      "La double mission : protection et fluidité du commerce.",
      "Un ou deux enjeux concrets et le rôle de l'agent C."
    ],
    eviter: [
      "Réduire la Douane au contrôle des valises.",
      "Confondre ses missions avec celles de la police."
    ],
    relances: [
      "Quel enjeu vous semble le plus important ?",
      "Comment la Douane protège-t-elle l'environnement ?"
    ],
    motsCles: ["Douane", "trafics", "sûreté", "transition écologique", "coopération"],
    source: "Site officiel de la Douane ; guide ENFiP 2026 ; actualité 2026"
  },

  {
    id: "d-disi",
    cat: 3,
    theme: "La DISI",
    statut: "probable",
    importance: "importante",
    question: "Qu'est-ce que la DISI Nord et que fait-elle ?",
    duree: 60,
    enjeu: "Le jury vérifie que vous connaissez la structure où vous avez fait votre alternance et que vous ne citez pas un sigle vide.",
    reponse: [
      "La DISI est une **direction interrégionale des services informatiques**, l'une des sept rattachées au service des systèmes d'information de la DGFiP. Elle exerce des fonctions support et des missions de pilotage pour les sites de son périmètre.",
      "À la DISI Nord, je travaillais au sein du **SIL**, le service chargé des infrastructures locales : réseau local, prises et câblage, postes de travail et assistance de proximité aux agents.",
      "J'ai participé au déploiement du **réseau RIE V2 et de la ToIP** sur des sites du Nord et du Pas-de-Calais : vérification des prises réalisées par les entreprises, remplacement d'équipements obsolètes et accompagnement des collègues en panne."
    ],
    attentes: [
      "La taille interrégionale et le rattachement au SSI.",
      "Un exemple de mission concrète et du rôle de votre service."
    ],
    eviter: [
      "Confondre la DISI avec une direction locale des finances publiques.",
      "Ne pas savoir expliquer le sigle."
    ],
    relances: [
      "Qu'est-ce que le SIL ?",
      "À quoi sert le RIE V2 ?"
    ],
    motsCles: ["DISI", "SSI", "SIL", "infrastructures", "numérique"],
    source: "Schéma directeur du numérique DGFiP 2026 ; guide des missions"
  },

  {
    id: "d-sil",
    cat: 3,
    theme: "Le SIL",
    statut: "probable",
    importance: "importante",
    question: "Qu'est-ce que le service SIL, où vous avez été affecté ?",
    duree: 60,
    enjeu: "Le jury peut demander de préciser un sigle peu connu : il attend une réponse simple et honnête.",
    reponse: [
      "Le SIL est le **service support aux infrastructures locales** d'une DISI. Il assure l'assistance de terrain sur les sites de son ressort : réseaux locaux, prises et câblage, équipements réseau et postes de travail.",
      "Ses agents réalisent les audits réseau, les recettes de câblage, les chantiers préalables à la téléphonie sur IP et la résolution des incidents.",
      "Personnellement, j'y ai fait des **vérifications de prises réseau installées par des entreprises**, le suivi de remplacements d'équipements obsolètes et l'accompagnement d'agents dont le site était en panne."
    ],
    attentes: [
      "Une définition du rôle du service, pas seulement le sigle.",
      "Le lien avec les tâches que vous avez exercées."
    ],
    eviter: [
      "Inventer une signification du sigle.",
      "Répondre « c'était le service informatique » sans plus."
    ],
    relances: [
      "Quel était votre rôle exact ?",
      "Comment travailliez-vous avec les entreprises ?"
    ],
    motsCles: ["SIL", "DISI", "infrastructure", "réseau", "assistance"],
    source: "Fiches de poste DGFiP (SIL) ; parcours personnel"
  },

  {
    id: "d-sdif-organisation",
    cat: 3,
    theme: "L'organisation du SDIF",
    statut: "probable",
    importance: "importante",
    question: "Comment un SDIF est-il organisé ?",
    duree: 75,
    enjeu: "Vous travaillez au SDIF : le jury attend une description simple de son organisation et de ses missions.",
    reponse: [
      "Le SDIF est un **service départemental des impôts fonciers**, rattaché à la direction départementale des Finances publiques. Il exerce trois missions : la mission foncière, la mission fiscale et la mission topographique, autrement dit le cadastre.",
      "Il traite les **déclarations foncières et les taxes d'urbanisme**, détermine la valeur locative des locaux et met à jour le plan cadastral. Il s'organise par pôles : secrétariat général, fiscalité, évaluation, topographie.",
      "Au secrétariat général, je reçois les **sollicitations des usagers** par courrier, courriel ou e-contact : je les qualifie et je les oriente vers le pôle compétent."
    ],
    attentes: [
      "Les trois missions du SDIF.",
      "Un exemple d'organisation par pôles ou de votre place au secrétariat général."
    ],
    eviter: [
      "Décrire le SDIF comme un simple service d'accueil.",
      "Confondre SDIF et SIP."
    ],
    relances: [
      "En quoi le SDIF diffère-t-il d'un SIP ?",
      "Quelles sont les missions du secrétariat général ?"
    ],
    motsCles: ["SDIF", "foncier", "cadastre", "valeur locative", "organisation"],
    source: "Fiches de poste SDIF ; services fonciers, organisation 2025"
  },

  {
    id: "d-sg-sdif",
    cat: 3,
    theme: "Le secrétariat général du SDIF",
    statut: "probable",
    importance: "importante",
    question: "Quel est le rôle du secrétariat général d'un SDIF ?",
    duree: 60,
    enjeu: "Question directe sur votre poste actuel : le jury vérifie que vous savez nommer vos tâches et leur utilité.",
    reponse: [
      "Le secrétariat général est le **point d'entrée et le pivot administratif** du SDIF. Il reçoit et enregistre les courriers, les courriels et les e-contacts, vérifie qu'une demande est complète, l'oriente vers le pôle compétent et en suit le traitement.",
      "Il gère aussi les **demandes particulières** : dégrèvements ou remises gracieuses des bailleurs sociaux, demandes de renseignements, réclamations simples. Les dossiers qui demandent une décision sont transmis aux agents habilités.",
      "Il assure enfin l'organisation courante du service : accueil, audiences et circulation de l'information. C'est un poste où **la rigueur de l'orientation et la discrétion** sont essentielles."
    ],
    attentes: [
      "Des tâches précises : courrier, e-contact, orientation, suivi.",
      "La conscience des limites de son rôle : on oriente, on ne décide pas seul."
    ],
    eviter: [
      "Répondre « je fais du secrétariat » sans détailler.",
      "S'attribuer un pouvoir de décision sur les dégrèvements."
    ],
    relances: [
      "Comment orientez-vous une demande ?",
      "Quelle est votre journée type ?"
    ],
    motsCles: ["secrétariat général", "courrier", "e-contact", "orientation", "dégrèvement"],
    source: "Poste actuel ; missions du SDIF"
  }

]);
