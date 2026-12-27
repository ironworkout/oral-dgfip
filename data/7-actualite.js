/*
  BANQUE — catégorie 7 : Culture administrative et actualité (17 questions)
  Données vérifiées au 16 novembre 2026 ; chaque fiche indique sa source.
*/
window.BANQUE = (window.BANQUE || []).concat([

  {
    id: "a-valeurs",
    cat: 7,
    theme: "Les valeurs de la République",
    statut: "probable",
    importance: "importante",
    question: "Quelles sont les valeurs de la République française ?",
    duree: 75,
    enjeu: "Question de culture civique : elle doit être précise, avec la devise et le cadre constitutionnel.",
    reponse: [
      "La devise de la République est **« Liberté, Égalité, Fraternité »** (article 2 de la Constitution de 1958). L'**article 1er** la dit indivisible, **laïque**, démocratique et sociale, et garantit l'égalité devant la loi et le respect des croyances.",
      "La **liberté** protège les droits fondamentaux. L'**égalité** s'applique devant la loi et le service public. La **fraternité** fonde la solidarité nationale. La **laïcité** garantit la liberté de conscience et la neutralité de l'État.",
      "Au guichet, ces valeurs se traduisent par l'**égal accès** au service et la neutralité de l'agent."
    ],
    attentes: [
      "La devise, la laïcité et le cadre constitutionnel.",
      "Le lien avec le service public et le comportement de l'agent."
    ],
    eviter: [
      "Oublier la laïcité ou la réduire à une interdiction.",
      "Réciter sans faire le lien avec le métier."
    ],
    relances: [
      "Comment la fraternité se traduit-elle au guichet ?",
      "Que signifie « indivisible » ?"
    ],
    motsCles: ["liberté", "égalité", "fraternité", "laïcité", "Constitution"],
    source: "Constitution de 1958, art. 1er et 2 ; DDHC 1789"
  },

  {
    id: "a-egalite",
    cat: 7,
    theme: "L'égalité de traitement",
    statut: "probable",
    importance: "importante",
    question: "Qu'est-ce que l'égalité devant le service public ?",
    duree: 60,
    enjeu: "Notion centrale du concours : le jury attend une définition juridique et une application concrète.",
    reponse: [
      "L'égalité devant le service public, c'est **le même service et le même traitement pour tous**, sans discrimination d'origine, de sexe, de religion, d'âge, de handicap ou de situation sociale.",
      "Elle n'impose pas l'uniformité : une personne handicapée peut avoir besoin d'une adaptation.",
      "Au guichet, je ne donne pas de priorité à un usager influent et je n'accélère pas pour un ami. Si la loi prévoit une différence, je l'applique et je l'explique."
    ],
    attentes: [
      "Égalité de droit et adaptation légitime.",
      "Des exemples de non-discrimination au guichet."
    ],
    eviter: [
      "Confondre égalité et uniformité.",
      "Dire qu'on traite chacun « selon son feeling »."
    ],
    relances: [
      "Comment adaptez-vous le service sans rompre l'égalité ?",
      "Quelles discriminations sont interdites ?"
    ],
    motsCles: ["égalité", "non-discrimination", "service public", "adaptation", "usagers"],
    source: "DDHC, art. 6 ; statut général ; principes du service public"
  },

  {
    id: "a-statut",
    cat: 7,
    theme: "Le statut des fonctionnaires",
    statut: "probable",
    importance: "importante",
    question: "Qu'est-ce que le statut général des fonctionnaires ?",
    duree: 75,
    enjeu: "Question de culture administrative : elle permet de vérifier que vous connaissez le cadre dans lequel vous postulez.",
    reponse: [
      "Le statut général est fixé par la **loi du 13 juillet 1983** (loi Le Pors). Il s'applique aux trois fonctions publiques : **d'État, territoriale et hospitalière**.",
      "Il repose sur le recrutement par **concours**, la carrière, la formation et la protection fonctionnelle. Il fixe les obligations : secret, discrétion, réserve, obéissance hiérarchique, neutralité et probité.",
      "La loi du 20 avril 2016 a renforcé la déontologie : déclaration d'intérêts et référent déontologue."
    ],
    attentes: [
      "La loi de 1983 et les trois fonctions publiques.",
      "L'équilibre entre droits et obligations."
    ],
    eviter: [
      "Réduire le statut à la sécurité de l'emploi.",
      "Confondre statut général et statut d'un corps particulier."
    ],
    relances: [
      "Citez trois obligations du fonctionnaire.",
      "Qu'est-ce que la protection fonctionnelle ?"
    ],
    motsCles: ["statut", "1983", "Le Pors", "concours", "déontologie"],
    source: "Loi n° 83-634 du 13 juillet 1983 ; loi du 20 avril 2016"
  },

  {
    id: "a-categories",
    cat: 7,
    theme: "Les catégories A, B, C",
    statut: "probable",
    importance: "secondaire",
    question: "Que signifient les catégories A, B et C dans la fonction publique ?",
    duree: 60,
    enjeu: "Question simple mais souvent mal répondue : le jury attend une logique de niveau de recrutement et de fonctions.",
    reponse: [
      "Les catégories A, B et C classent les emplois par **niveau de recrutement et de responsabilité** : **A** conception et direction (bac+3), **B** application et encadrement (bac), **C** exécution et appui (brevet).",
      "Elles décrivent des fonctions, pas la valeur des personnes. Un agent C peut exercer des tâches complexes et évoluer par concours interne.",
      "À la DGFiP : agent administratif principal en **C**, contrôleur en **B**, inspecteur en **A**."
    ],
    attentes: [
      "Le lien niveau de recrutement / fonctions.",
      "Le cas concret de la DGFiP."
    ],
    eviter: [
      "Hiérarchiser les personnes et non les emplois.",
      "Confondre catégorie et grade."
    ],
    relances: [
      "Comment passe-t-on de C à B ?",
      "Qu'est-ce qu'un grade ?"
    ],
    motsCles: ["catégorie A", "catégorie B", "catégorie C", "grade", "concours"],
    source: "Statut général ; corps de la DGFiP"
  },

  {
    id: "a-droits-obligations",
    cat: 7,
    theme: "Droits et obligations",
    statut: "probable",
    importance: "importante",
    question: "Quels sont les principaux droits et obligations d'un fonctionnaire ?",
    duree: 75,
    enjeu: "Question de synthèse : le jury attend un équilibre, pas une liste incomplète.",
    reponse: [
      "**Droits** : rémunération après service fait, congés, formation, protection fonctionnelle, liberté d'opinion, droit syndical et droit de grève dans le cadre légal.",
      "**Obligations** : secret professionnel, discrétion, réserve, obéissance hiérarchique, neutralité, laïcité, probité, dignité et impartialité.",
      "L'agent se consacre à ses fonctions et évite toute activité incompatible. La protection statutaire permet de résister aux pressions."
    ],
    attentes: [
      "Deux droits et deux obligations au minimum, exacts.",
      "L'idée d'équilibre au service de l'intérêt général."
    ],
    eviter: [
      "Ne citer que des droits ou que des obligations.",
      "Inventer un droit (par exemple un droit de refuser tout changement de service)."
    ],
    relances: [
      "Qu'est-ce que la protection fonctionnelle ?",
      "Un fonctionnaire peut-il exprimer ses opinions ?"
    ],
    motsCles: ["droits", "obligations", "protection fonctionnelle", "réserve", "neutralité"],
    source: "Loi du 13 juillet 1983 ; charte de déontologie"
  },

  {
    id: "a-rgpd",
    cat: 7,
    theme: "Le RGPD",
    statut: "probable",
    importance: "importante",
    question: "Qu'est-ce que le RGPD et que change-t-il pour un agent des Finances publiques ?",
    duree: 75,
    enjeu: "Sujet technique et quotidien : le jury vérifie que vous comprenez la protection des données au-delà du sigle.",
    reponse: [
      "Le **RGPD** est le règlement européen sur la protection des données personnelles, applicable depuis 2018. Il impose une finalité déterminée, des données minimales, la sécurité et le respect des droits des personnes.",
      "La DGFiP traite des données fiscales, familiales, patrimoniales et bancaires. L'agent consulte seulement les dossiers utiles à son travail, protège ses accès et signale toute violation.",
      "Le RGPD s'ajoute au secret fiscal : **la donnée fiscale est protégée deux fois**."
    ],
    attentes: [
      "Finalité, minimisation, sécurité et droits des personnes.",
      "L'application concrète aux dossiers fiscaux."
    ],
    eviter: [
      "Réduire le RGPD à l'accord cookies.",
      "Croire qu'il autorise à tout dire à l'usager sur lui-même sans vérification d'identité."
    ],
    relances: [
      "Que faites-vous si un usager demande son dossier ?",
      "Comment signale-t-on une violation de données ?"
    ],
    motsCles: ["RGPD", "données personnelles", "finalité", "sécurité", "CNIL"],
    source: "RGPD (UE) 2016/679 ; CNIL ; obligations DGFiP"
  },

  {
    id: "a-numerique",
    cat: 7,
    theme: "La transformation numérique",
    statut: "probable",
    importance: "secondaire",
    question: "Que pensez-vous de la dématérialisation des services publics ?",
    duree: 75,
    enjeu: "Sujet d'actualité qui touche directement le métier d'accueil : le jury attend une position équilibrée.",
    reponse: [
      "La dématérialisation simplifie les démarches et réduit les délais : déclaration pré-remplie, prélèvement à la source, compte impots.gouv.fr.",
      "Elle crée une **fracture numérique**. Le service public garde des alternatives : accueil physique, téléphone, rendez-vous d'assistance, formulaires papier, France Services.",
      "Pour l'agent, cela demande plus d'accompagnement. **Le numérique doit rester un moyen de mieux servir**, pas une condition d'accès."
    ],
    attentes: [
      "Les bénéfices et les limites, notamment la fracture numérique.",
      "Le maintien d'alternatives et le rôle de l'agent."
    ],
    eviter: [
      "« Tout doit se faire en ligne » ou « le numérique est une catastrophe ».",
      "Ignorer les usagers éloignés du numérique."
    ],
    relances: [
      "Comment accompagnez-vous une personne qui ne sait pas utiliser internet ?",
      "Que fait la DGFiP pour les non-connectés ?"
    ],
    motsCles: ["dématérialisation", "fracture numérique", "impots.gouv.fr", "accueil", "alternatives"],
    source: "COM DGFiP 2023-2027 ; NRP ; impots.gouv.fr"
  },

  {
    id: "a-ia",
    cat: 7,
    theme: "L'intelligence artificielle",
    statut: "probable",
    importance: "secondaire",
    question: "Que pensez-vous de l'usage de l'intelligence artificielle dans l'administration ?",
    duree: 75,
    enjeu: "Question d'actualité : le jury attend une position prudente et concrète, pas un jugement technophobe ou naïf.",
    reponse: [
      "L'IA peut analyser des données, détecter des incohérences ou orienter un usager. À la DGFiP, **Foncier innovant** repère les piscines non déclarées sur des images aériennes de l'IGN ; un agent vérifie chaque détection. **TAAP** aide à cibler les factures à contrôler.",
      "Elle pose des risques : **protection des données**, biais, traçabilité, explication de la décision. Une décision administrative ne peut pas être prise par une machine seule.",
      "Je la vois comme un **outil d'appui** : je vérifie les résultats et ne saisis pas de données confidentielles dans un outil non autorisé."
    ],
    attentes: [
      "Les usages utiles et les risques (données, biais, responsabilité).",
      "La primauté de la décision humaine et du contrôle."
    ],
    eviter: [
      "« L'IA va remplacer les agents » ou « l'IA est magique ».",
      "Ignorer la confidentialité des données fiscales."
    ],
    relances: [
      "Utiliseriez-vous ChatGPT pour rédiger un courrier ?",
      "Qui est responsable d'une décision prise avec une IA ?"
    ],
    motsCles: ["intelligence artificielle", "biais", "données", "décision", "contrôle"],
    source: "Actualité de la transformation numérique de l'État, 2025-2026"
  },

  {
    id: "a-cyber",
    cat: 7,
    theme: "La cybersécurité",
    statut: "probable",
    importance: "importante",
    question: "Pourquoi la cybersécurité est-elle un enjeu pour la DGFiP ?",
    duree: 60,
    enjeu: "Sujet d'actualité sensible : le jury attend des réflexes de base, pas une expertise technique.",
    reponse: [
      "La DGFiP détient des données fiscales, bancaires et patrimoniales et gère des paiements. Elle est une **cible privilégiée** : hameçonnage, rançongiciels, vols d'identifiants, fraude au virement.",
      "La sécurité dépend aussi des agents : un mot de passe partagé, une pièce jointe ouverte ou une clé USB trouvée suffisent à créer un incident.",
      "Mes réflexes : vérifier l'expéditeur, ne pas cliquer sur un lien douteux, ne jamais communiquer mes identifiants, verrouiller ma session et signaler toute anomalie."
    ],
    attentes: [
      "La nature des données et des menaces.",
      "Des réflexes concrets et le signalement."
    ],
    eviter: [
      "Répondre que la cybersécurité est l'affaire des informaticiens.",
      "Minimiser le risque de hameçonnage."
    ],
    relances: [
      "Que faites-vous si vous recevez un courriel suspect ?",
      "Qu'est-ce que l'hameçonnage ?"
    ],
    motsCles: ["cybersécurité", "hameçonnage", "données", "signalement", "ANSSI"],
    source: "ANSSI ; enjeux numériques de la DGFiP, 2026"
  },

  {
    id: "a-facturation",
    cat: 7,
    theme: "La facturation électronique",
    statut: "officiel",
    importance: "secondaire",
    question: "Qu'est-ce que la réforme de la facturation électronique ?",
    duree: 75,
    enjeu: "Actualité majeure pour la DGFiP et les entreprises : la citer avec les bonnes dates montre une veille sérieuse.",
    reponse: [
      "La réforme rend obligatoire la **facturation électronique** entre entreprises et avec les administrations. Depuis le **1er septembre 2026**, toutes les entreprises doivent pouvoir en recevoir ; grandes entreprises, ETI et administrations doivent en émettre. Les PME et TPE devront en émettre au plus tard le **1er septembre 2027**.",
      "Les entreprises transmettent aussi des données de facturation via des plateformes partenaires : objectif, simplifier leurs démarches et lutter contre la fraude à la TVA. Pour l'agent, il faut connaître le calendrier pour répondre aux usagers."
    ],
    attentes: [
      "Les dates de 2026 et 2027 et le principe de la réforme.",
      "Le lien avec la lutte contre la fraude à la TVA."
    ],
    eviter: [
      "Confondre avec la déclaration de revenus des particuliers.",
      "Donner une date fausse ou un périmètre flou."
    ],
    relances: [
      "Quel est l'intérêt pour les entreprises ?",
      "Comment la DGFiP accompagne-t-elle ce changement ?"
    ],
    motsCles: ["facturation électronique", "2026", "2027", "TVA", "plateformes"],
    source: "Bilan du COM 2023-2027, DGFiP, septembre 2026 ; impots.gouv.fr"
  },

  {
    id: "a-budget",
    cat: 7,
    theme: "Le budget de l'État",
    statut: "probable",
    importance: "secondaire",
    question: "Comment est construit le budget de l'État ?",
    duree: 75,
    enjeu: "Question de culture administrative : le jury attend la logique LOLF et le rôle du Parlement.",
    reponse: [
      "Le budget de l'État est voté chaque année par le **Parlement** dans la **loi de finances**. Il prévoit les recettes et autorise les dépenses des ministères.",
      "Depuis la **LOLF de 2001**, il est présenté par **missions**, programmes et actions, avec des objectifs et des indicateurs. Les comptables publics vérifient les crédits, et la Cour des comptes contrôle l'exécution.",
      "En cas de déficit, l'État emprunte via l'**Agence France Trésor**. La DGFiP recouvre les recettes fiscales et exécute les dépenses de l'État."
    ],
    attentes: [
      "Loi de finances, Parlement, LOLF, missions et programmes.",
      "Le rôle de la DGFiP dans le circuit."
    ],
    eviter: [
      "Confondre budget de l'État et budget des collectivités.",
      "Donner des chiffres de déficit ou de dette non maîtrisés."
    ],
    relances: [
      "Qu'est-ce qu'une mission budgétaire ?",
      "Qui contrôle l'exécution du budget ?"
    ],
    motsCles: ["budget", "LOLF", "loi de finances", "Parlement", "Cour des comptes"],
    source: "LOLF 2001 ; Constitution ; finances publiques"
  },

  {
    id: "a-dette",
    cat: 7,
    theme: "La dette publique",
    statut: "probable",
    importance: "secondaire",
    question: "Qu'est-ce que la dette publique et pourquoi est-elle un enjeu ?",
    duree: 75,
    enjeu: "Question de culture budgétaire : il faut distinguer le déficit annuel du stock de dette et ne pas attribuer la gestion de la dette à la DGFiP.",
    reponse: [
      "La **dette publique** est le stock des engagements financiers des administrations : État, collectivités, sécurité sociale. Elle résulte des **déficits accumulés**.",
      "Le **déficit** est le solde annuel, la **dette** est le stock. L'**Agence France Trésor** pilote les emprunts de l'État ; la DGFiP recouvre les recettes et exécute les dépenses, mais ne gère pas la dette.",
      "La dette pèse par ses **charges d'intérêts** et pose une question d'équité entre générations."
    ],
    attentes: [
      "La distinction déficit / dette.",
      "Le rôle de l'Agence France Trésor et la limite du rôle de la DGFiP."
    ],
    eviter: [
      "Donner un chiffre de dette non maîtrisé.",
      "Dire que la DGFiP gère directement la dette de l'État."
    ],
    relances: [
      "Qu'est-ce qu'un déficit public ?",
      "Pourquoi la charge d'intérêts est-elle un enjeu ?"
    ],
    motsCles: ["dette publique", "déficit", "Agence France Trésor", "intérêts", "générations"],
    source: "LOLF ; Cour des comptes ; Agence France Trésor ; finances publiques 2026"
  },

  {
    id: "a-fraude-internationale",
    cat: 7,
    theme: "La fraude fiscale internationale",
    statut: "probable",
    importance: "secondaire",
    question: "Comment lutte-t-on contre la fraude fiscale internationale ?",
    duree: 75,
    enjeu: "Sujet d'actualité : le jury attend des mécanismes, pas seulement une condamnation morale.",
    reponse: [
      "La lutte repose sur la **coopération entre États** : conventions fiscales, échange automatique de renseignements bancaires, assistance administrative, travaux de l'OCDE et de l'Union européenne.",
      "Elle s'appuie sur des règles anti-abus : **prix de transfert**, imposition minimale des multinationales, listes de pays non coopératifs, déclaration des avoirs à l'étranger.",
      "À la DGFiP, des services spécialisés y travaillent. **Un agent C n'est pas enquêteur**, mais il peut repérer une incohérence, alerter et respecter la confidentialité."
    ],
    attentes: [
      "Échange automatique, conventions, règles anti-abus.",
      "Le rôle de la DGFiP et la limite du rôle de l'agent C."
    ],
    eviter: [
      "Réduire la lutte à la seule sanction pénale.",
      "Promettre que la fraude internationale est éradiquée."
    ],
    relances: [
      "Qu'est-ce que l'échange automatique ?",
      "Pourquoi les prix de transfert posent-ils problème ?"
    ],
    motsCles: ["fraude internationale", "échange automatique", "OCDE", "prix de transfert", "contrôle"],
    source: "OCDE ; DGFiP, coopération internationale ; actualité fiscale 2026"
  },

  {
    id: "a-ecologie",
    cat: 7,
    theme: "La fiscalité écologique",
    statut: "probable",
    importance: "secondaire",
    question: "Qu'est-ce que la fiscalité écologique ?",
    duree: 60,
    enjeu: "Question de culture générale reliée à la fiscalité : le jury attend le principe et un exemple.",
    reponse: [
      "La fiscalité écologique utilise l'impôt et les taxes pour **orienter les comportements** vers moins de pollution, selon le principe **pollueur-payeur**. Elle incite plus qu'elle ne rapporte.",
      "Exemples : taxes sur les produits énergétiques, taxe générale sur les activités polluantes, taxes sur les véhicules ou bonus-malus. Certaines recettes relèvent de la Douane, d'autres de la DGFiP.",
      "Elle doit être **lisible et juste** : l'agent explique la taxe et oriente vers les aides, sans jugement politique."
    ],
    attentes: [
      "Principe pollueur-payeur et fonction d'incitation.",
      "Un exemple de taxe et la question de la justice sociale."
    ],
    eviter: [
      "Confondre fiscalité écologique et subventions.",
      "Prendre position pour ou contre une taxe précise."
    ],
    relances: [
      "Quelle est la différence entre une taxe et une redevance ?",
      "Comment expliquer une taxe impopulaire à un usager ?"
    ],
    motsCles: ["fiscalité écologique", "pollueur-payeur", "énergie", "incitation", "justice"],
    source: "Code des impositions sur les biens et services ; actualité fiscale"
  },

  {
    id: "a-reforme",
    cat: 7,
    theme: "La réforme du concours 2026",
    statut: "officiel",
    importance: "secondaire",
    question: "Que change la réforme du concours de catégorie C en 2026 ?",
    duree: 60,
    enjeu: "Le candidat doit connaître l'épreuve qu'il passe : c'est un minimum de préparation et un signal de sérieux.",
    reponse: [
      "La réforme est prévue par l'**arrêté du 23 mars 2026**, qui modifie l'arrêté du 12 avril 2016. Elle rénove trois étapes : préadmissibilité, admissibilité et admission.",
      "La **préadmissibilité** est un QCM de 1 h 30 (coefficient 1) : mathématiques et raisonnement logique, culture générale, environnement numérique, missions des ministères économiques et financiers. L'**admissibilité** est une résolution de cas pratiques de 3 h (coefficient 2).",
      "L'**oral** dure 20 minutes (coefficient 3) : présentation du parcours de 2 minutes maximum, puis échange avec des **mises en situation**. Toute note inférieure à 5/20 est éliminatoire."
    ],
    attentes: [
      "Les trois épreuves, leurs durées et coefficients.",
      "La place renforcée des mises en situation à l'oral."
    ],
    eviter: [
      "Citer l'ancien format (coefficient 2, 15 minutes).",
      "Confondre les épreuves de préadmissibilité et d'admissibilité."
    ],
    relances: [
      "Comment préparez-vous l'oral ?",
      "Que savez-vous du QCM ?"
    ],
    motsCles: ["réforme 2026", "coefficient 3", "mises en situation", "QCM", "cas pratiques"],
    source: "Arrêté du 23 mars 2026 ; page officielle du concours C ; guide ENFiP 2026"
  },

  {
    id: "a-reseau-modernise",
    cat: 7,
    theme: "La modernisation du réseau",
    statut: "probable",
    importance: "importante",
    question: "La DGFiP modernise son réseau et ses outils : qu'est-ce que cela change pour les agents ?",
    duree: 60,
    enjeu: "Question d'actualité reliée à votre expérience : le jury attend un propos équilibré, ni technolâtre ni passéiste.",
    reponse: [
      "La DGFiP a fait du numérique un axe de son schéma directeur : **téléphonie sur IP, nouveau réseau, dématérialisation et transformation des services aux usagers**. Fin 2025, plus de 900 sites avaient migré.",
      "Pour les agents, cela change les outils et les méthodes : applications plus modernes, échanges dématérialisés, exigence de sécurité. Il faut se former et aider ceux qui sont moins à l'aise.",
      "Pour les usagers, le service devient plus rapide et plus accessible, mais l'accueil reste essentiel. **La modernisation ne remplace pas l'agent** : elle lui demande d'être plus fiable et plus pédagogue."
    ],
    attentes: [
      "Citer un chantier concret (ToIP, RIE, dématérialisation).",
      "Parler des conséquences pour les agents et pour les usagers."
    ],
    eviter: [
      "« Le numérique, c'est l'avenir » sans exemple.",
      "Dire que la modernisation supprime les agents ou dégrade tout."
    ],
    relances: [
      "Quel est l'intérêt de la ToIP pour un service ?",
      "Comment accompagner un agent réticent ?"
    ],
    motsCles: ["modernisation", "ToIP", "RIE", "dématérialisation", "formation"],
    source: "Schéma directeur du numérique DGFiP 2026 ; bilan 2025"
  },

  {
    id: "a-cyber-sdif",
    cat: 7,
    theme: "La cybersécurité au SDIF",
    statut: "probable",
    importance: "importante",
    question: "Pourquoi la cybersécurité est-elle un enjeu au SDIF ?",
    duree: 60,
    enjeu: "Le jury relie la cybersécurité au traitement de données foncières et fiscales, très personnelles.",
    reponse: [
      "Le SDIF manipule **des données foncières et fiscales sensibles** : propriétaires, parcelles, valeurs locatives, adresses. Une fuite ou une modification frauduleuse a des conséquences pour les personnes et l'impôt local.",
      "Les gestes de base : mot de passe personnel et robuste, hameçonnage signalé, données envoyées par messagerie sécurisée. **Les applications s'ouvrent uniquement pour un motif professionnel**, comme le rappelle le guide de déontologie.",
      "J'ai été sensibilisé à ces sujets à la DISI Nord : le réseau et les postes sont protégés à plusieurs niveaux, mais le comportement des agents fait la différence."
    ],
    attentes: [
      "Des données personnelles et des gestes concrets de protection.",
      "Le lien avec la déontologie : usage des applications et secret."
    ],
    eviter: [
      "Réduire la cybersécurité aux antivirus.",
      "Dire que ce n'est pas le problème d'un agent administratif."
    ],
    relances: [
      "Que faites-vous d'un courriel suspect ?",
      "Peut-on consulter le dossier d'une célébrité ?"
    ],
    motsCles: ["cybersécurité", "données personnelles", "hameçonnage", "déontologie", "RGPD"],
    source: "Guide de déontologie DGFiP ; schéma directeur du numérique"
  }

]);
