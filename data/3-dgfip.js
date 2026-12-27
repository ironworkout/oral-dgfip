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
      "La DGFiP exerce d'abord une mission **fiscale** : elle participe à la définition de la politique fiscale, établit l'assiette des impôts, droits et taxes, en assure le recouvrement et le contrôle, et traite les réclamations et le contentieux. Elle instruit aussi les demandes de rescrits et d'agréments et représente la France dans les négociations fiscales internationales.",
      "Elle exerce ensuite une mission de **gestion publique** : elle tient la comptabilité de l'État, contrôle la production et la qualité des comptes, paie les dépenses de l'État, tient les comptes des collectivités locales et des établissements publics, et gère le Domaine de l'État.",
      "Elle assure également des missions **foncières et cadastrales** : tenue du plan cadastral, publicité foncière, sécurisation des transactions immobilières. Enfin, elle gère les **retraites de l'État** et intervient à l'international. Cette variété explique pourquoi un agent C peut travailler dans un SIP, un SIE, un SGC, une trésorerie ou un service à compétence nationale. Par exemple, un agent affecté au cadastre peut corriger la fiche d'une maison, ce qui a un effet direct sur sa taxe foncière."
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
      "La DGFiP doit d'abord concilier **qualité du service rendu à l'usager** et **efficacité de la gestion publique**. Le réseau de proximité a été réorganisé, l'accueil se fait davantage sur rendez-vous et les démarches sont dématérialisées ; il faut accompagner ceux qui restent éloignés du numérique sans renoncer à l'égalité d'accès.",
      "Elle doit aussi renforcer la **lutte contre la fraude** et la **sécurité des données** : croisement de fichiers, coopération internationale, cyberattaques, protection du secret fiscal. La facturation électronique et l'intelligence artificielle transforment les outils et les compétences attendues, sans remplacer le contrôle humain.",
      "Enfin, la DGFiP doit rester une administration **attractive et capable de transmettre ses savoir-faire**, alors que les agents expérimentés partent à la retraite et que les métiers évoluent. Pour un agent C, cela veut dire se former, s'adapter aux procédures, signaler une anomalie et travailler en équipe."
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
      "La DGFiP s'organise à **trois niveaux**. Au niveau central, des services animent les politiques publiques : le service de la gestion fiscale, le service de la sécurité juridique et du contrôle fiscal, le service des collectivités locales, le service des retraites de l'État, le service des ressources humaines, le service de la fonction financière et comptable de l'État et le service des systèmes d'information.",
      "Au niveau national, des directions et services à compétence nationale traitent des publics ou des missions spécifiques : la Direction des grandes entreprises, la Direction nationale des enquêtes fiscales, la Direction des impôts des non-résidents, le service de documentation nationale du cadastre, la Délégation à la transformation numérique. S'y ajoutent les directions des services informatiques et les directions spécialisées de contrôle fiscal.",
      "Au niveau **territorial**, une centaine de directions régionales ou départementales pilotent les services de proximité : services des impôts des particuliers, services des impôts des entreprises, services de gestion comptable, trésoreries, services de publicité foncière et accueils de proximité. C'est dans ce réseau que travaille la majorité des agents. Par exemple, un agent C débute souvent en SIP, en SGC ou en SDIF, sous l'autorité d'un chef de service.",
      "La DGFiP est née par le **décret du 3 avril 2008**, de la fusion de la **Direction générale des impôts** (DGI), chargée de l'assiette et du contrôle, et de la **Direction générale de la comptabilité publique** (DGCP), chargée des comptes et des dépenses. Cette double culture fiscale et comptable explique son organisation et la diversité de ses métiers."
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
      "Le **SIP** est le service de proximité qui gère la fiscalité des particuliers : impôt sur le revenu, taxe foncière, taxe d'habitation sur les résidences secondaires, contributions sociales, et certains impôts locaux. Il reçoit les déclarations, met à jour les dossiers des contribuables et calcule les impositions.",
      "Il assure aussi l'**accueil** physique et téléphonique, l'aide à la déclaration en ligne, la prise de rendez-vous, le traitement des courriers et des réclamations simples. Il peut accorder des délais de paiement et suivre les échéanciers, dans le cadre des règles fixées.",
      "Le SIP suit le **rythme de l'année fiscale**. En début d'année, le service traite les dossiers courants, les réclamations et les situations signalées. D'avril à juin se déroule la **campagne d'impôt sur le revenu** : les usagers déclarent leurs revenus par plusieurs canaux — accueil physique, téléphone, messagerie, rendez-vous, permanences en mairie ou en France Services. En juillet-août, les avis d'imposition sont envoyés : l'impôt est calculé en tenant compte du prélèvement à la source. De septembre à décembre, c'est la campagne des avis et le paiement du solde d'impôt sur le revenu et de la taxe foncière.",
      "Un agent administratif y occupe des fonctions d'appui : accueil, saisie, enregistrement, préparation de dossiers, orientation. **Le SIP est la vitrine de la DGFiP** : c'est là que l'usager rencontre l'administration fiscale, souvent dans un moment de doute."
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
      "Le **SIE** est le service de proximité compétent pour les **entreprises** : artisans, commerçants, professions libérales, sociétés. Il gère la cotisation foncière des entreprises, la TVA, l'impôt sur les sociétés et les déclarations professionnelles, ainsi que les taxes locales liées à l'activité.",
      "Il accompagne les entreprises dans leurs démarches : création, changement de situation, déclarations, demandes de délais ou de remises, réclamations. Il peut aussi les conseiller et les orienter vers les dispositifs adaptés, notamment en cas de difficulté.",
      "Pour un agent administratif, le travail est proche de celui du SIP : accueil, saisie, enregistrement, traitement du courrier, préparation de dossiers. La différence tient au **public** et au **vocabulaire** : il faut comprendre les notions de chiffre d'affaires, de régime d'imposition et de déclaration professionnelle."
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
      "Le **SGC** est le service qui exerce la fonction de **comptable public** pour les collectivités locales et les établissements publics de son ressort. Il tient leur comptabilité, exécute les paiements et les encaissements, et contrôle la régularité des opérations.",
      "Il travaille avec les **ordonnateurs** — maires, présidents d'établissement — selon le principe de séparation de l'ordonnateur et du comptable : l'ordonnateur décide de la dépense, le comptable vérifie sa régularité et la paie. Ce contrôle protège l'argent public.",
      "Le SGC assure aussi le conseil et l'information des collectivités, notamment sur leur situation financière et leurs obligations. Un agent administratif y traite des dossiers de dépenses et de recettes, prépare des pièces, répond aux collectivités et participe au suivi comptable. Par exemple, le SGC paie les fournisseurs d'une commune après vérification de la facture et du service fait."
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
      "La trésorerie est un service de proximité qui **encaisse les recettes et paie les dépenses** pour le compte de l'État et des collectivités. Elle assure aussi des opérations de caisse, la tenue de comptes et l'information des usagers et des partenaires.",
      "Selon son implantation, elle peut être une trésorerie générale, une trésorerie de collectivité ou un service de gestion comptable. Elle travaille avec les services fiscaux et les collectivités, et assure une mission de conseil financier local.",
      "Pour un agent administratif, cela signifie des tâches de caisse, de saisie, de contrôle de pièces et d'accueil. **La manipulation d'argent public impose une rigueur particulière** : comptage, traçabilité, respect des procédures et alerte immédiate en cas d'anomalie. Par exemple, un usager qui règle sa taxe foncière au guichet manipule de l'argent public : le comptage et le reçu sont contrôlés deux fois."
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
      "Le **nouveau réseau de proximité (NRP)** est la réforme du maillage territorial de la DGFiP. Elle vise à adapter l'implantation des services aux besoins des usagers et des collectivités, tout en maintenant un service public de proximité et en développant le conseil.",
      "Elle s'appuie sur plusieurs leviers : des **accueils de proximité** et des permanences, souvent en partenariat avec les **France Services**, un accueil sur rendez-vous, le développement des services en ligne et de l'accueil téléphonique, et des **conseillers aux décideurs locaux** pour accompagner les collectivités.",
      "Le déploiement du NRP a été **achevé au 1er septembre 2025**, hors Paris où des opérations se poursuivaient. Pour un agent, cela signifie des modalités de travail plus mobiles, une polyvalence accrue et une attention particulière à la qualité de l'accueil, y compris pour les publics éloignés du numérique."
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
      "Le contrôle fiscal part d'une **programmation fondée sur l'analyse de risques** : croisement de données, signalements, écarts déclaratifs. Il peut prendre la forme d'un **contrôle sur pièces**, sur dossier, ou d'une **vérification de comptabilité** sur place, pour les entreprises. Les agents disposent d'un droit de communication auprès de tiers. Par exemple, un écart entre les revenus déclarés et les données transmises par les banques peut déclencher un contrôle sur pièces.",
      "Le contrôle se déroule dans un cadre contradictoire : le contribuable est informé, peut se faire assister, répond aux demandes et dispose de garanties et de voies de recours. Les redressements donnent lieu à des sanctions et à des intérêts, selon la nature des manquements.",
      "Un agent administratif n'est pas contrôleur : il **appuie** le service (préparation de dossiers, courriers, saisie, accueil, classement) et doit respecter le secret professionnel. Il peut aussi contribuer à la prévention, en expliquant les obligations et en orientant les usagers."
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
      "Le recouvrement commence par une phase **amiable** : relances, mise en demeure, proposition d'échéancier et information du contribuable. L'objectif est d'obtenir le paiement ou un accord réaliste, avant toute mesure coercitive.",
      "En cas d'échec, la DGFiP peut engager le recouvrement **forcé** : saisie sur salaire ou compte bancaire, avis à tiers détenteur, saisie de biens, inscription d'hypothèque. Pour les entreprises en difficulté, le **pôle de recouvrement spécialisé** intervient. Des majorations et intérêts s'appliquent. Par exemple, un avis à tiers détenteur peut être adressé à la banque pour bloquer les fonds disponibles.",
      "Le contribuable peut demander un délai, contester ou solliciter une remise gracieuse dans certains cas. Un agent administratif participe au suivi des dossiers, à l'accueil et à l'information, mais **les décisions de poursuite relèvent de la hiérarchie** et d'un cadre juridique strict."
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
      "La DGFiP est le **comptable des collectivités locales**. Elle tient leurs comptes, exécute les recettes et les dépenses décidées par les ordonnateurs, et contrôle la régularité des opérations. Ce contrôle est une garantie pour l'argent public.",
      "Elle assure aussi une mission de **conseil** : information financière, aide à la compréhension des règles comptables, accompagnement des projets. Les **conseillers aux décideurs locaux**, créés dans le cadre du nouveau réseau de proximité, sont l'un des visages de cette mission.",
      "Enfin, elle gère la **fiscalité locale** — taxe foncière, cotisation foncière des entreprises, taxes annexes — et le cadastre, qui sert de base à ces impositions. Un agent administratif en SGC ou en trésorerie travaille quotidiennement avec les services municipaux et les élus. Par exemple, le SGC paie les factures d'une commune et lui adresse chaque année son compte de gestion."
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
      "Le **cadastre** est la documentation foncière de la France : il identifie les parcelles, leurs propriétaires et leurs caractéristiques. Il sert de base à la **fiscalité locale** — taxe foncière, cotisation foncière des entreprises — et à l'aménagement du territoire.",
      "La **publicité foncière** consiste à publier et conserver les actes relatifs aux immeubles : ventes, hypothèques, servitudes. Elle sécurise les transactions et permet à chacun de connaître la situation juridique d'un bien. Les services de publicité foncière de la DGFiP en sont responsables.",
      "La DGFiP met à jour le plan cadastral avec les communes et gère les valeurs locatives, qui servent au calcul des impôts locaux. Un agent administratif peut y traiter des demandes, des formalités ou des recherches, avec une exigence de **précision** : une erreur de parcelle ou de propriétaire a des conséquences fiscales et juridiques. Par exemple, une piscine non déclarée repérée par Foncier innovant est vérifiée, reportée au plan et intégrée à la base de la taxe foncière.",
      "Le **service de la publicité foncière** contrôle les actes déposés par les notaires, les publie et met à jour la documentation foncière ; cette publication rend les actes **opposables aux tiers**, sécurise l'achat et permet la mise à jour fiscale."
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
      "Oui, dans le cadre de sa mission de **gestion publique**. La DGFiP tient la comptabilité de l'État et exécute les dépenses et les recettes budgétaires. Elle contrôle la régularité des opérations et produit les comptes de l'État.",
      "Le circuit repose sur la **séparation entre l'ordonnateur et le comptable** : le ministère ordonnateur décide et engage la dépense ; le comptable public vérifie les pièces, la régularité et la disponibilité des crédits, puis paie. Ce contrôle évite les dépenses irrégulières ou sans crédits.",
      "Le service de la fonction financière et comptable de l'État (2FCE) pilote cette mission au niveau central. Les comptes de l'État sont ensuite certifiés par la **Cour des comptes**. Pour un agent, cela signifie travailler avec des procédures strictes et une traçabilité complète."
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
      "La DGFiP gère les **pensions des fonctionnaires de l'État** par l'intermédiaire du **service des retraites de l'État (SRE)**, service à compétence nationale. Il instruit les dossiers, calcule les droits, liquide les pensions et les paie.",
      "Cette mission découle de la culture comptable de la direction : payer une pension est une opération de dépense publique qui suppose de vérifier les droits, la carrière et les règles applicables. Le SRE travaille avec les employeurs publics et les régimes de retraite.",
      "Pour un agent administratif, cela peut représenter des tâches de saisie, de contrôle de pièces, d'accueil téléphonique et de suivi de dossiers. **C'est un métier de précision**, où une erreur sur une date ou un indice a des conséquences directes sur la pension d'une personne. Par exemple, le SRE reconstitue la carrière d'un professeur avant de liquider sa pension."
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
      "La DGFiP gère le **domaine de l'État** : elle recense et administre les biens immobiliers publics, suit les baux, les acquisitions et les ventes, et veille à la protection du domaine public.",
      "Elle intervient aussi dans l'**évaluation** des biens et dans les opérations immobilières de l'État, avec la Direction nationale d'interventions domaniales. Elle peut délivrer des autorisations d'occupation et poursuivre les occupations sans titre.",
      "Cette mission est moins connue que la fiscalité, mais elle illustre la diversité de la direction. Un agent administratif peut y traiter des courriers, des dossiers de location, des états des lieux ou des demandes d'information, avec le souci de **protéger le patrimoine public**."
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
      "La **Direction générale des douanes et droits indirects (DGDDI)** est l'administration de la frontière et de la fiscalité indirecte. Elle perçoit les **droits de douane** et les **accises** sur les alcools, les tabacs et les énergies. Depuis 2022, la TVA à l'importation est autoliquidée sur la déclaration de TVA auprès de la DGFiP pour les redevables identifiés à la TVA ; la Douane ne la recouvre plus que pour les particuliers et les organismes non identifiés.",
      "Elle contrôle les marchandises et les voyageurs, lutte contre les trafics — stupéfiants, contrefaçons, armes, espèces — et protège la santé, l'environnement et la sécurité. Elle assure aussi la **sûreté de la chaîne logistique** et produit les statistiques du commerce extérieur. Par exemple, un conteneur de jouets contrôlé au port du Havre peut faire l'objet d'un contrôle documentaire et physique.",
      "Elle dispose d'un réseau de bureaux de douane, de brigades et de services d'enquête, et d'une branche surveillance. Comme la DGFiP, elle recrute des agents de catégorie C par un concours commun, avec une branche administrative et une branche surveillance."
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
      "Il peut travailler en bureau de douane — accueil des opérateurs, saisie des déclarations, contrôle documentaire — ou en brigade, sur le terrain, pour la surveillance des frontières et des flux. Il utilise des outils informatiques et des procédures précises.",
      "Comme l'agent administratif de la DGFiP, il doit être **rigoureux, discret et calme**, et savoir rendre compte. Les deux concours partagent d'ailleurs des épreuves communes, ce qui montre la proximité des compétences attendues. Par exemple, en brigade, l'agent contrôle un camion ; en bureau, il saisit une déclaration d'importation."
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
      "La Douane perçoit les **droits de douane** à l'entrée dans l'Union européenne, selon le tarif douanier commun. Depuis 2022, la **TVA à l'importation** est autoliquidée sur la déclaration de TVA auprès de la DGFiP pour les entreprises identifiées à la TVA ; la Douane la recouvre seulement pour les particuliers et les organismes non identifiés.",
      "Elle perçoit aussi les **accises**, c'est-à-dire les taxes sur les alcools, les tabacs et les produits énergétiques, et diverses taxes affectées liées à ces produits. Ces recettes sont encaissées pour le compte de l'État et, pour partie, de l'Union européenne.",
      "Cette mission complète celle de la DGFiP : la DGFiP gère la fiscalité **intérieure** — revenus, sociétés, impôts locaux — tandis que la Douane intervient sur les **flux internationaux** et les droits indirects. Les deux directions travaillent ensemble sur certains dossiers, notamment les accises."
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
      "Le concours commun C des ministères économiques et financiers est organisé par la DGFiP pour son compte et pour celui de la **DGDDI**. Les épreuves sont communes, mais le candidat choisit la direction qu'il souhaite rejoindre et classe ses vœux. Par exemple, un candidat peut classer la DGFiP en premier vœu et la Douane en second.",
      "Cette mutualisation **simplifie l'organisation** et évite de multiplier les concours pour des métiers qui partagent des compétences : sens du service, rigueur, confidentialité, capacité à appliquer des règles et à rendre compte.",
      "Pour le candidat, l'enjeu est de **connaître les deux directions**, car le jury peut être composé de membres de la DGFiP ou de la DGDDI, et une question sur l'autre direction est toujours possible. La branche administrative mène à agent administratif principal des Finances publiques ou à agent de constatation des douanes ; la branche surveillance est propre à la Douane."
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
      "La **DGFiP** intervient à l'intérieur du territoire : impôts des particuliers et des entreprises, contrôle fiscal, recouvrement, comptabilité de l'État et des collectivités, cadastre, retraites de l'État. Son cœur est la **fiscalité intérieure et la gestion publique**.",
      "La **DGDDI** intervient sur les **frontières et les flux** : droits de douane, accises, contrôle des marchandises et des voyageurs, lutte contre les trafics, statistiques du commerce extérieur. Son cœur est la **fiscalité indirecte et la protection du territoire**. Par exemple, une entreprise qui importe des marchandises autoliquide la TVA à l'importation sur sa déclaration de TVA au SIE ; la Douane contrôle la marchandise et perçoit les droits de douane.",
      "Les deux directions partagent un même concours de catégorie C et des compétences proches : rigueur, intégrité, sens du service, capacité à travailler en équipe et à rendre compte. **Ce n'est donc pas un choix par défaut** : c'est un choix de métier, entre le guichet fiscal et la frontière."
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
      "La Douane doit concilier **protection du territoire et fluidité du commerce**. Elle contrôle les marchandises, les voyageurs et les flux, tout en veillant à ne pas ralentir les échanges légitimes ; cette tension est au cœur de son métier.",
      "Ses enjeux sont aussi la **lutte contre les trafics** — stupéfiants, contrefaçons, armes, espèces —, la **sûreté de la chaîne logistique**, la transition écologique et la fiscalité indirecte. La numérisation et la coopération européenne renforcent les échanges de données, mais exigent de la rigueur et de la confidentialité.",
      "Pour un agent de catégorie C, cela signifie apprendre les procédures, contrôler avec discernement, rendre compte et résister à la pression. **La Douane n'est pas seulement un contrôle à la frontière** : c'est aussi un service fiscal et un acteur de la protection des personnes et de l'environnement."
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
      "La DISI est une **direction interrégionale des services informatiques**, l'une des sept DISI rattachées au service des systèmes d'information de la DGFiP. Elle exerce des fonctions support et des missions de pilotage pour les sites de son périmètre.",
      "À la DISI Nord, je travaillais au sein du **SIL**, le service chargé des infrastructures locales : réseau local, prises et câblage, postes de travail, supervision des liens entre les sites. Les équipes assurent aussi l'assistance de proximité aux agents des directions.",
      "J'ai participé au déploiement du **réseau RIE V2 et de la ToIP** sur des sites du Nord et du Pas-de-Calais : vérification des prises réalisées par les entreprises, remplacement d'équipements obsolètes et accompagnement des collègues dont le site était en panne."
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
      "Le SIL est le **service support aux infrastructures locales** d'une DISI. Il assure l'assistance de terrain sur les sites de son ressort : réseaux locaux, prises et câblage, équipements réseau, postes de travail et serveurs locaux.",
      "Ses agents réalisent les audits réseau, les recettes de câblage, les chantiers préalables au passage à la téléphonie sur IP et la résolution des incidents. Ils rédigent des comptes rendus d'intervention pour les directions locales.",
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
      "Le SDIF est un **service départemental des impôts fonciers**, rattaché à la direction départementale des Finances publiques. Il exerce trois grandes missions : la mission foncière, la mission fiscale et la mission topographique, autrement dit le cadastre.",
      "Le service traite les **déclarations foncières et les taxes d'urbanisme**, détermine la valeur locative des locaux d'habitation, professionnels et non bâtis, et met à jour le plan cadastral. Il peut s'organiser par pôles d'activité : accueil et secrétariat général, fiscalité, évaluation, topographie.",
      "Au secrétariat général, je vois arriver les **sollicitations des usagers** par courrier, courriel ou e-contact : je les qualifie et je les oriente vers le pôle compétent. Cette position centrale m'a permis de comprendre l'ensemble des missions du service."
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
      "Le secrétariat général est le **point d'entrée et le pivot administratif** du service. Il reçoit et enregistre les courriers, les courriels et les e-contacts, vérifie qu'une demande est complète, l'oriente vers le pôle compétent et en suit le traitement.",
      "Il gère aussi les **demandes particulières** : dégrèvements ou remises gracieuses adressés par des bailleurs sociaux, demandes de renseignements, réclamations simples. Pour les dossiers qui demandent une décision, il les transmet aux agents habilités.",
      "Enfin, il assure l'organisation courante du service : accueil, audiences, suites données aux dossiers et circulation de l'information entre les pôles. C'est un poste où **la rigueur de l'orientation et la discrétion** sont essentielles."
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
