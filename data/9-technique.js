/*
  BANQUE — catégorie 8 : technique interne DGFiP (31 questions)
  Réponses directes, avec un exemple concret dans chaque fiche.
  Sources : carnet d'oral (pages 2, 3, 5, 16, 17), fiches manuscrites,
  impots.gouv.fr, service-public.fr et documentation DGFiP.
*/
window.BANQUE = (window.BANQUE || []).concat([

  {
    id: "t-sdif",
    cat: 8,
    theme: "Le SDIF",
    statut: "probable",
    importance: "importante",
    question: "Qu'est-ce qu'un service départemental des impôts fonciers (SDIF) ?",
    duree: 75,
    reponse: [
      "Le **SDIF** est le service déconcentré de la DGFiP chargé des **impôts fonciers** dans le département. Il évalue les locaux d'habitation et professionnels, établit les bases de la taxe foncière et des taxes d'urbanisme, tient et met à jour le plan cadastral, et répond aux questions d'**assiette et de valeur locative**. La réclamation sur l'avis de taxe foncière relève du **SIP** ; le SDIF intervient quand la contestation porte sur l'évaluation du local.",
      "Il s'organise autour de **trois pôles** — le PELH pour les locaux d'habitation, le PELP pour les locaux professionnels et le PTGC pour la topographie et la gestion cadastrale — auxquels s'ajoute un secrétariat général. Les équipes travaillent sur les fichiers fonciers, les déclarations de travaux et les demandes des usagers.",
      "**Exemple concret :** une piscine construite sans déclaration est repérée sur une image aérienne par Foncier innovant ; le SDIF vérifie, reporte la piscine au plan cadastral, met à jour la base et invite le propriétaire à régulariser sa taxe foncière."
    ],
    motsCles: ["SDIF", "impôts fonciers", "cadastre", "PELP", "taxe foncière"]
  },

  {
    id: "t-pelp",
    cat: 8,
    theme: "Le PELP",
    statut: "probable",
    importance: "secondaire",
    question: "Qu'est-ce que le PELP ?",
    duree: 60,
    reponse: [
      "Le **PELP** est le pôle d'évaluation des locaux professionnels du SDIF. Il évalue les bureaux, commerces, entrepôts, hôtels et autres locaux professionnels qui servent de base à la taxe foncière et à la cotisation foncière des entreprises.",
      "La valeur locative est calculée à partir de la **surface pondérée**, d'un **tarif au mètre carré** par catégorie et par secteur, et d'un **coefficient de localisation**. Le pôle vérifie les déclarations, traite les changements de situation et répond aux contestations de valeur locative.",
      "**Exemple concret :** un commerce qui ouvre dans un local réaménagé fait l'objet d'une déclaration ; le PELP met à jour sa valeur locative, ce qui ajuste la CFE de l'entreprise et, si elle est propriétaire des locaux, sa taxe foncière."
    ],
    motsCles: ["PELP", "locaux professionnels", "valeur locative", "CFE", "SDIF"]
  },

  {
    id: "t-taxe-fonciere",
    cat: 8,
    theme: "La taxe foncière",
    statut: "probable",
    importance: "importante",
    question: "Comment est calculée la taxe foncière sur les propriétés bâties ?",
    duree: 75,
    reponse: [
      "La **taxe foncière sur les propriétés bâties** est due par le propriétaire ou l'usufruitier au **1er janvier** de l'année. Elle porte sur les constructions et leurs dépendances, même si le bien est loué ou inoccupé.",
      "Sa base est la **valeur locative cadastrale**, après un abattement de **50 %**. Les taux sont votés chaque année par la commune, le département et l'EPCI ; s'y ajoutent les taxes annexes, comme la taxe d'enlèvement des ordures ménagères.",
      "**Exemple concret :** une construction neuve achevée en cours d'année est exonérée de taxe foncière pendant **deux ans à compter du 1er janvier suivant son achèvement** ; elle est imposée ensuite, et la **TEOM** reste due pendant l'exonération. À l'inverse, une piscine ou une extension non déclarée peut être rattrapée et imposée."
    ],
    motsCles: ["taxe foncière", "propriétés bâties", "valeur locative", "taux", "exonération"]
  },

  {
    id: "t-vlc",
    cat: 8,
    theme: "La valeur locative",
    statut: "probable",
    importance: "importante",
    question: "Qu'est-ce que la valeur locative cadastrale ?",
    duree: 60,
    reponse: [
      "La **valeur locative cadastrale** est le loyer théorique annuel d'un local, estimé dans des conditions normales de location. Elle sert de base à la taxe foncière, à la taxe d'habitation sur les résidences secondaires et à la cotisation foncière des entreprises.",
      "Elle dépend de la **surface**, de la **catégorie**, de l'état, de la situation et des dépendances du local. Elle est revalorisée chaque année par un coefficient voté en loi de finances.",
      "**Exemple concret :** deux appartements identiques dans la même rue peuvent avoir des valeurs locatives différentes si l'un dispose d'une terrasse ou d'un garage. Un propriétaire qui constate une erreur peut demander une rectification au SDIF."
    ],
    motsCles: ["valeur locative cadastrale", "VLC", "base imposable", "taxe foncière", "revalorisation"]
  },

  {
    id: "t-taxe-habitation",
    cat: 8,
    theme: "La taxe d'habitation",
    statut: "probable",
    importance: "secondaire",
    question: "Où en est la taxe d'habitation aujourd'hui ?",
    duree: 60,
    reponse: [
      "La taxe d'habitation sur la **résidence principale** est supprimée depuis le **1er janvier 2023**. Elle reste due pour les **résidences secondaires**, les logements meublés non affectés à l'habitation principale et certains logements vacants.",
      "La **TH sur résidence secondaire (THRS)** est calculée sur la valeur locative, sans abattement, avec les taux de la commune ; certaines communes appliquent une **majoration de 5 à 60 %**. Pour les logements vacants, deux régimes coexistent : la **THLV** dans les communes hors zone tendue qui l'ont instituée, après plus de deux ans de vacance, et la **TLV** en zone tendue après un an. Les deux fusionnent au **1er janvier 2027**.",
      "**Exemple concret :** un propriétaire d'un appartement à la mer paie la TH sur cette résidence secondaire, même s'il n'y séjourne que quelques semaines. Sa résidence principale, elle, n'est plus imposée."
    ],
    motsCles: ["taxe d'habitation", "résidence secondaire", "suppression", "THLV", "majoration"]
  },

  {
    id: "t-tu",
    cat: 8,
    theme: "Les taxes d'urbanisme",
    statut: "probable",
    importance: "secondaire",
    question: "Qu'est-ce que la taxe d'aménagement (taxe d'urbanisme) ?",
    duree: 75,
    reponse: [
      "La **taxe d'aménagement** est due pour les constructions, extensions et aménagements soumis à permis de construire ou à déclaration préalable. Elle finance les équipements publics rendus nécessaires par l'urbanisation.",
      "Sa base est la **surface de plancher créée**, multipliée par une valeur forfaitaire fixée chaque année. Les taux sont votés par la commune (1 à 5 %) et par le département (1 à 2,5 %). La **déclaration de travaux** doit être déposée dans les **90 jours** suivant l'achèvement.",
      "**Exemple concret :** une extension de 30 m² déclarée en mairie donne lieu à une taxe d'aménagement calculée sur ces 30 m², à laquelle s'ajoute la taxe d'archéologie préventive."
    ],
    motsCles: ["taxe d'aménagement", "taxe d'urbanisme", "surface de plancher", "permis de construire", "déclaration"]
  },

  {
    id: "t-tfpnb",
    cat: 8,
    theme: "La taxe foncière non bâtie",
    statut: "probable",
    importance: "secondaire",
    question: "Qu'est-ce que la taxe foncière sur les propriétés non bâties ?",
    duree: 60,
    reponse: [
      "La **taxe foncière sur les propriétés non bâties (TFPNB)** frappe les terrains, les terres agricoles, les bois, les étangs et les carrières. Elle est due par le propriétaire au 1er janvier.",
      "Sa base est la **valeur locative cadastrale**, après un abattement de **80 %**. Les taux sont votés par les collectivités ; certaines terres agricoles, jeunes plantations et parcelles bénéficient d'exonérations.",
      "**Exemple concret :** un terrain constructible laissé nu paie la TFPNB ; dès qu'une maison y est construite, il bascule dans la taxe foncière sur les propriétés bâties."
    ],
    motsCles: ["TFPNB", "propriétés non bâties", "terrain", "valeur locative", "exonération"]
  },

  {
    id: "t-tlv",
    cat: 8,
    theme: "Les logements vacants",
    statut: "probable",
    importance: "secondaire",
    question: "Qu'est-ce que la taxe sur les logements vacants ?",
    duree: 60,
    reponse: [
      "La **taxe sur les logements vacants (TLV)** s'applique dans les communes situées en **zone tendue**. Elle vise les logements inoccupés depuis **plus d'un an**.",
      "Elle est due par le propriétaire : **17 %** la première année de vacance, **34 %** à partir de la deuxième. Hors zone tendue, la **taxe d'habitation sur les logements vacants (THLV)** s'applique dans les communes qui l'ont instituée, après plus de deux ans de vacance. Les deux taxes fusionnent au **1er janvier 2027**.",
      "**Exemple concret :** un appartement vide depuis deux ans à Bordeaux peut être soumis à la TLV. Le propriétaire a intérêt à le remettre en location ou à justifier une vacance indépendante de sa volonté."
    ],
    motsCles: ["TLV", "logement vacant", "zone tendue", "propriétaire", "THLV"]
  },

  {
    id: "t-ir",
    cat: 8,
    theme: "L'impôt sur le revenu",
    statut: "probable",
    importance: "importante",
    question: "Comment fonctionne l'impôt sur le revenu ?",
    duree: 75,
    reponse: [
      "L'**impôt sur le revenu** est un impôt direct, progressif et déclaratif. Il frappe le revenu net global du foyer, après abattements, charges et application du **quotient familial**.",
      "Le barème est divisé en **tranches**, chacune avec son taux. S'y ajoutent la décote, les réductions et crédits d'impôt. Le prélèvement à la source est versé chaque mois, puis régularisé avec la déclaration annuelle.",
      "**Exemple concret :** un célibataire qui déclare 30 000 € de revenus nets est imposé selon les tranches du barème ; s'il a un enfant à charge, le quotient familial réduit son impôt."
    ],
    motsCles: ["impôt sur le revenu", "barème", "tranches", "quotient familial", "décote"]
  },

  {
    id: "t-is",
    cat: 8,
    theme: "L'impôt sur les sociétés",
    statut: "probable",
    importance: "secondaire",
    question: "Qu'est-ce que l'impôt sur les sociétés ?",
    duree: 60,
    reponse: [
      "L'**impôt sur les sociétés (IS)** est un impôt direct sur les **bénéfices** des sociétés et des autres personnes morales qui y sont soumises. L'assiette est le **résultat fiscal** : les produits imposables diminuent des charges déductibles, avec les règles fiscales propres.",
      "Le taux normal est de **25 %** ; certaines PME peuvent bénéficier d'un **taux réduit de 15 %** sur une fraction de leur bénéfice. L'IS est déclaré et payé auprès du **SIE**, avec des acomptes et une régularisation après la clôture de l'exercice.",
      "**Exemple concret :** une société soumise à l'IS réalise un bénéfice fiscal de 40 000 € ; elle calcule l'IS selon le taux applicable, verse des acomptes et dépose sa déclaration de résultats. L'agent C saisit et contrôle les pièces, sans confondre l'IS avec l'impôt sur le revenu des associés."
    ],
    motsCles: ["IS", "impôt sur les sociétés", "bénéfice", "SIE", "acomptes"]
  },

  {
    id: "t-quotient",
    cat: 8,
    theme: "Le quotient familial",
    statut: "probable",
    importance: "secondaire",
    question: "Qu'est-ce que le quotient familial ?",
    duree: 60,
    reponse: [
      "Le **quotient familial** est un mécanisme de calcul de l'impôt sur le revenu : il divise le **revenu net imposable** du foyer par un nombre de **parts**, puis applique le barème progressif à ce quotient. Le résultat est ensuite multiplié par le nombre de parts.",
      "Le nombre de parts dépend de la situation familiale et des personnes à charge : une personne seule a généralement **1 part**, un couple **2 parts**, chaque enfant à charge ajoute en principe **0,5 part**. L'avantage est **plafonné** pour les revenus élevés.",
      "**Exemple concret :** un couple avec deux enfants dispose de **3 parts** ; son revenu est divisé par 3, imposé selon le barème, puis l'impôt est multiplié par 3. Le quotient familial n'est pas une réduction d'impôt directe : c'est une modalité de calcul."
    ],
    motsCles: ["quotient familial", "parts", "barème", "enfants", "plafonnement"]
  },

  {
    id: "t-pas",
    cat: 8,
    theme: "Le prélèvement à la source",
    statut: "probable",
    importance: "importante",
    question: "Comment fonctionne le prélèvement à la source ?",
    duree: 60,
    reponse: [
      "Le **prélèvement à la source (PAS)** est le mode de paiement mensuel de l'impôt sur le revenu. Le salaire ou la pension est diminué de l'impôt dès son versement, ce qui supprime le décalage d'un an.",
      "La DGFiP transmet au payeur un **taux de prélèvement**, personnalisé ou non. La déclaration annuelle régularise la situation, avec un complément à payer ou un remboursement.",
      "**Exemple concret :** un salarié dont le taux est de 5 % voit 5 % de son revenu imposable prélevé chaque mois. S'il a oublié de déclarer un revenu, la régularisation intervient après sa déclaration."
    ],
    motsCles: ["prélèvement à la source", "PAS", "taux", "mensualisation", "régularisation"]
  },

  {
    id: "t-campagnes",
    cat: 8,
    theme: "Les campagnes du SIP",
    statut: "probable",
    importance: "importante",
    question: "Quelles sont les grandes campagnes d'un SIP ?",
    duree: 75,
    reponse: [
      "L'année d'un SIP suit trois temps forts. D'**avril à juin**, c'est la **campagne d'impôt sur le revenu** : les usagers déclarent leurs revenus et le service traite les demandes, les corrections et les réclamations simples.",
      "De **juillet à août**, les avis d'impôt sur le revenu sont envoyés. De **septembre à décembre**, la **campagne des avis** concerne le paiement du solde d'IR et de la taxe foncière. Le contrôle et le contentieux se poursuivent toute l'année.",
      "**Exemple concret :** un usager qui conteste l'avis de taxe foncière (montant, exonération, dégrèvement) dépose sa réclamation au **SIP** ; si le litige porte sur la **valeur locative** du local, le dossier est transmis au **SDIF**. Pour un délai de paiement d'IR ou de taxe foncière, il s'adresse au SIP."
    ],
    motsCles: ["campagne IR", "campagne des avis", "SIP", "taxe foncière", "calendrier"]
  },

  {
    id: "t-declaration",
    cat: 8,
    theme: "La déclaration en ligne",
    statut: "probable",
    importance: "importante",
    question: "Comment se passe la déclaration de revenus en ligne ?",
    duree: 60,
    reponse: [
      "La déclaration se fait sur **impots.gouv.fr**, avec un compte personnel ou **FranceConnect**. Les données connues de la DGFiP sont pré-remplies : l'usager vérifie, complète et valide sa déclaration.",
      "Les dates limites dépendent du département. La déclaration papier reste possible dans certains cas, et les services accompagnent les personnes éloignées du numérique, au SIP ou en France Services.",
      "**Exemple concret :** un usager sans connexion peut être reçu au SIP pour être aidé à déclarer. L'agent ne déclare pas à sa place : il explique, vérifie avec lui et le laisse valider."
    ],
    motsCles: ["déclaration en ligne", "impots.gouv.fr", "FranceConnect", "pré-remplissage", "accompagnement"]
  },

  {
    id: "t-reclamation",
    cat: 8,
    theme: "La réclamation",
    statut: "probable",
    importance: "importante",
    question: "Que faire quand un usager conteste son imposition ?",
    duree: 75,
    reponse: [
      "Une **réclamation** est une contestation écrite et motivée d'une imposition. Elle se dépose via la messagerie sécurisée d'impots.gouv.fr ou par courrier, avec les justificatifs utiles.",
      "Pour les impôts locaux, le délai court jusqu'au **31 décembre de l'année qui suit la mise en recouvrement**. La réclamation est traitée par le **SIP** ; si elle porte sur l'**évaluation ou la valeur locative**, le SDIF est saisi pour avis technique. Le service vérifie, rectifie si la demande est fondée, ou rejette en expliquant les motifs.",
      "**Exemple concret :** un propriétaire qui constate que sa maison est classée en local professionnel dépose sa réclamation au SIP ; le SDIF vérifie la description et la valeur locative, puis la base est corrigée et le dégrèvement calculé."
    ],
    motsCles: ["réclamation", "contentieux", "dégrèvement", "délai", "SDIF"]
  },

  {
    id: "t-depense",
    cat: 8,
    theme: "Le circuit de la dépense",
    statut: "probable",
    importance: "secondaire",
    question: "Quel est le circuit de la dépense publique ?",
    duree: 75,
    reponse: [
      "La dépense publique suit quatre étapes : **engagement, liquidation, mandatement, paiement**. L'ordonnateur engage et liquide ; le comptable public paie.",
      "L'**engagement** réserve le crédit, la **liquidation** vérifie le service fait et le montant, le **mandatement** ordonne le paiement, le **paiement** est exécuté par le comptable.",
      "**Exemple concret :** pour l'achat de fournitures, le service commande (engagement), réceptionne et atteste le service fait (liquidation), puis l'ordonnateur mandate et le comptable paie le fournisseur.",
      "Pour un achat de matériel, le service exprime le besoin, compare les **devis**, émet un bon de commande, réceptionne et atteste le service fait. Il doit respecter les **seuils de la commande publique**, comparer les offres et conserver les pièces ; le **BIL** (Budget, Immobilier, Logistique) accompagne les services sur ces achats et la logistique. Le stock est suivi par inventaire."
    ],
    motsCles: ["circuit de la dépense", "engagement", "liquidation", "mandatement", "paiement"]
  },

  {
    id: "t-ordonnateur",
    cat: 8,
    theme: "Ordonnateur et comptable",
    statut: "probable",
    importance: "secondaire",
    question: "Quelle différence entre l'ordonnateur et le comptable ?",
    duree: 60,
    reponse: [
      "L'**ordonnateur** décide de la dépense ou de la recette : il engage, liquide et mandate. Le **comptable public** contrôle la régularité, la disponibilité des crédits et exécute le paiement.",
      "Cette **séparation des fonctions** est une garantie : celui qui décide ne manipule pas les fonds, et celui qui paie ne décide pas. Le comptable engage sa responsabilité personnelle et pécuniaire.",
      "**Exemple concret :** un maire ordonne une dépense pour une école ; le comptable du SGC vérifie les pièces, la disponibilité des crédits et paie l'entreprise."
    ],
    motsCles: ["ordonnateur", "comptable public", "séparation des fonctions", "SGC", "responsabilité"]
  },


  {
    id: "t-essoc",
    cat: 8,
    theme: "La loi ESSOC",
    statut: "probable",
    importance: "secondaire",
    question: "Qu'est-ce que la loi ESSOC et le droit à l'erreur ?",
    duree: 60,
    reponse: [
      "La **loi ESSOC** du 10 août 2018, « État au service d'une société de confiance », instaure le **droit à l'erreur** pour l'usager de bonne foi.",
      "Pour une **première erreur de bonne foi**, elle ouvre un droit à régularisation : l'usager corrige sa situation et évite la sanction pécuniaire, dans un dialogue avec l'administration. L'**impôt dû reste payable**, et le droit à l'erreur ne couvre ni la fraude, ni la récidive, ni les retards et omissions qui ne peuvent pas être régularisés. Elle renforce aussi le conseil et la transparence.",
      "**Exemple concret :** un usager qui a oublié de déclarer un revenu le signale spontanément ; s'il s'agit d'une première erreur de bonne foi, il régularise sans pénalité mais paie l'impôt dû. À ne pas confondre avec l'ESS, l'économie sociale et solidaire."
    ],
    motsCles: ["ESSOC", "droit à l'erreur", "bonne foi", "régularisation", "confiance"]
  },

  {
    id: "t-rfr",
    cat: 8,
    theme: "Le revenu fiscal de référence",
    statut: "probable",
    importance: "secondaire",
    question: "Qu'est-ce que le revenu fiscal de référence ?",
    duree: 60,
    reponse: [
      "Le **revenu fiscal de référence (RFR)** est un indicateur calculé par la DGFiP à partir des revenus déclarés, après abattements et déductions. Il figure sur l'avis d'impôt.",
      "Il sert de condition pour de nombreuses aides et exonérations : bourses, aides au logement, tarifs sociaux, seuils de la taxe d'habitation ou de la CFE.",
      "**Exemple concret :** deux foyers avec le même salaire peuvent avoir des RFR différents selon leurs revenus fonciers ou leurs charges ; c'est le RFR qui est pris en compte pour la bourse de l'enfant."
    ],
    motsCles: ["RFR", "revenu fiscal de référence", "avis d'impôt", "aides", "seuils"]
  },

  {
    id: "t-foncier-innovant",
    cat: 8,
    theme: "Foncier innovant",
    statut: "probable",
    importance: "importante",
    question: "Qu'est-ce que « Foncier innovant » ?",
    duree: 75,
    reponse: [
      "**Foncier innovant** est un projet de la DGFiP qui utilise l'**intelligence artificielle** pour exploiter les images aériennes de l'IGN. Les algorithmes détectent les piscines et les bâtiments qui ne figurent pas au plan cadastral.",
      "Les détections sont croisées avec les fichiers fonciers ; **chaque anomalie est vérifiée par un agent** avant toute relance. Le propriétaire est ensuite invité à déclarer, et la base est mise à jour.",
      "**Exemple concret :** une piscine construite sans déclaration est repérée sur une photo aérienne ; après contrôle, le SDIF régularise la situation et la taxe foncière est ajustée. Le premier passage national a permis de détecter plus de 150 000 piscines non imposées, hors Paris et départements d'outre-mer."
    ],
    motsCles: ["Foncier innovant", "IA", "piscines", "cadastre", "IGN"]
  },

  {
    id: "t-categories-abc",
    cat: 8,
    theme: "Les catégories A, B, C",
    statut: "probable",
    importance: "importante",
    question: "Que font concrètement un agent C, un contrôleur et un inspecteur ?",
    duree: 75,
    reponse: [
      "La **catégorie C** correspond aux emplois d'exécution : accueil, saisie, tenue de fichiers, application des procédures. La **catégorie B** correspond à la gestion et au contrôle : dossiers complexes, vérification, encadrement d'une petite équipe. La **catégorie A** correspond à la conception et au pilotage ; un agent A peut encadrer une équipe ou un service.",
      "Les concours et les grilles indiciaires sont distincts ; on progresse par concours interne ou par examen professionnel.",
      "**Exemple concret :** dans un SDIF, un agent C traite les déclarations et les courriers, un contrôleur B vérifie les évaluations et encadre une équipe, un inspecteur A pilote le pôle et prend les décisions."
    ],
    motsCles: ["catégorie C", "contrôleur", "inspecteur", "concours interne", "missions"]
  },


  {
    id: "t-revenus",
    cat: 8,
    theme: "Les catégories de revenus",
    statut: "probable",
    importance: "secondaire",
    question: "Quelles sont les catégories de revenus imposables ?",
    duree: 75,
    reponse: [
      "L'impôt sur le revenu distingue plusieurs catégories : **traitements et salaires, pensions, revenus fonciers, revenus mobiliers, bénéfices agricoles, bénéfices non commerciaux, bénéfices industriels et commerciaux et plus-values**.",
      "Chaque catégorie a ses règles de calcul et ses abattements. Les revenus sont ensuite additionnés pour former le revenu net global du foyer.",
      "**Exemple concret :** un salarié qui loue un logement **meublé** déclare ses salaires et des **bénéfices industriels et commerciaux (BIC)** ; s'il loue un logement **nu**, il déclare des revenus fonciers. S'il vend des actions, la plus-value est imposée selon un régime distinct."
    ],
    motsCles: ["catégories de revenus", "salaires", "pensions", "revenus fonciers", "plus-values"]
  },

  {
    id: "t-tva",
    cat: 8,
    theme: "La TVA",
    statut: "probable",
    importance: "secondaire",
    question: "Qu'est-ce que la TVA et quels sont ses taux ?",
    duree: 60,
    reponse: [
      "La **TVA** est un impôt indirect sur la consommation. Elle est collectée par les entreprises sur leurs ventes et reversée à la DGFiP, après déduction de la TVA payée sur leurs achats.",
      "Le taux normal est de **20 %** ; il existe des taux réduits à **10 %, 5,5 % et 2,1 %** pour certains biens et services. Depuis 2022, la **TVA à l'importation** est autoliquidée sur la déclaration de TVA auprès de la DGFiP pour les entreprises identifiées à la TVA ; la Douane ne la recouvre que pour les particuliers et les organismes non identifiés.",
      "**Exemple concret :** un commerce vend un produit 120 € TTC ; il collecte 20 € de TVA, déduit la TVA de ses achats et reverse la différence à l'État."
    ],
    motsCles: ["TVA", "taux", "impôt indirect", "collecte", "importation"]
  },

  {
    id: "t-cfe",
    cat: 8,
    theme: "La CFE",
    statut: "probable",
    importance: "secondaire",
    question: "Qu'est-ce que la cotisation foncière des entreprises ?",
    duree: 60,
    reponse: [
      "La **cotisation foncière des entreprises (CFE)** est due par les entreprises et les professions libérales qui exercent une activité professionnelle non salariée. Elle est assise sur la **valeur locative** des biens passibles de la taxe foncière.",
      "Elle est calculée par la commune ou l'EPCI, avec un taux et une base propres ; elle peut être exonérée la première année selon le régime.",
      "**Exemple concret :** un artisan qui installe son atelier dans un local professionnel paie la CFE sur la valeur locative de ce local, en plus de la taxe foncière."
    ],
    motsCles: ["CFE", "entreprise", "valeur locative", "commune", "taxe foncière"]
  },

  {
    id: "t-impots-locaux",
    cat: 8,
    theme: "Les impôts locaux",
    statut: "probable",
    importance: "importante",
    question: "Quels sont les principaux impôts locaux et qui fixe leurs taux ?",
    duree: 75,
    reponse: [
      "Les principaux impôts locaux sont la **taxe foncière sur les propriétés bâties**, la **taxe foncière sur les propriétés non bâties**, la **taxe d'habitation sur les résidences secondaires** et la **cotisation foncière des entreprises (CFE)**. S'y ajoutent des taxes annexes, comme la **TEOM** ou la taxe GEMAPI.",
      "Les **collectivités** — communes, départements, EPCI — votent les taux et les exonérations. L'État fixe les bases et les règles ; la DGFiP établit et recouvre l'impôt. La **valeur locative cadastrale** sert de base à la plupart de ces taxes.",
      "**Exemple concret :** une commune vote le taux de la taxe foncière ; un propriétaire reçoit son avis du SIP et paie selon la valeur locative de son bien. Une entreprise paie la CFE au SIE. L'agent oriente l'usager vers le bon service selon la taxe contestée."
    ],
    motsCles: ["impôts locaux", "taxe foncière", "CFE", "TEOM", "taux"],
    source: "Site officiel DGFiP ; collectivités locales ; fiscalité locale 2026"
  },

  {
    id: "t-qui-fait-quoi",
    cat: 8,
    theme: "SIP, SIE, SDIF, SGC",
    statut: "probable",
    importance: "importante",
    question: "Qui fait quoi entre le SIP, le SIE, le SDIF et le SGC ?",
    duree: 75,
    reponse: [
      "Le **SIP** gère les particuliers : impôt sur le revenu, taxe d'habitation, taxe foncière, accueil et réclamations. Le **SIE** gère les entreprises : TVA, impôt sur les sociétés, CFE et déclarations professionnelles.",
      "Le **SDIF** évalue les locaux et tient le cadastre ; le **SGC** tient la comptabilité des collectivités et paie leurs dépenses. La **trésorerie** encaisse et paie pour l'État et les collectivités.",
      "**Exemple concret :** une entreprise qui conteste sa CFE s'adresse au SIE ; un propriétaire qui conteste l'avis de taxe foncière s'adresse au SIP, et le SDIF n'intervient que sur la valeur locative ; une commune qui paie une facture passe par le SGC."
    ],
    motsCles: ["SIP", "SIE", "SDIF", "SGC", "réseau"]
  },

  {
    id: "t-rie-v2",
    cat: 8,
    theme: "Le RIE V2",
    statut: "probable",
    importance: "importante",
    question: "Qu'est-ce que le RIE V2 ?",
    duree: 60,
    enjeu: "Le jury peut creuser un chantier cité dans votre présentation : il attend une réponse simple et exacte.",
    reponse: [
      "Le RIE est le **réseau interministériel de l'État** : il relie les sites et les réseaux des administrations pour leur permettre d'accéder aux applications communes et de communiquer en sécurité. La DGFiP fait partie de ses utilisateurs.",
      "Le **RIE V2** est la nouvelle version de ce réseau, plus moderne et plus performante : débits plus élevés, meilleure disponibilité, services communs étendus. Les DISI et les ESI organisent le raccordement des sites et vérifient que le réseau local de chaque site est prêt.",
      "Dans mon alternance à la DISI Nord, j'ai participé à cette préparation pour des sites du Nord et du Pas-de-Calais, avec un autre chantier lié : le déploiement de la **ToIP**, qui passe lui aussi par le réseau."
    ],
    attentes: [
      "Le nom complet et l'usage du RIE.",
      "Un exemple de rôle de la DISI dans son déploiement."
    ],
    eviter: [
      "Inventer l'acronyme.",
      "Répondre « c'est un routeur » ou un terme trop technique."
    ],
    relances: [
      "Quelle est la différence avec Internet ?",
      "Quel était votre rôle dans le RIE V2 ?"
    ],
    motsCles: ["RIE", "réseau interministériel", "DISI", "déploiement", "sécurité"],
    source: "Schéma directeur du numérique DGFiP 2026 ; parcours personnel"
  },

  {
    id: "t-toip",
    cat: 8,
    theme: "La ToIP",
    statut: "probable",
    importance: "importante",
    question: "Qu'est-ce que la ToIP et pourquoi la déployer ?",
    duree: 60,
    enjeu: "Question technique liée à votre expérience : le jury attend la définition et un intérêt concret pour le service.",
    reponse: [
      "La **ToIP** signifie téléphonie sur IP : les appels téléphoniques passent par le réseau informatique au lieu des lignes téléphoniques classiques. Le poste est un logiciel ou un téléphone compatible, branché sur la prise réseau.",
      "L'intérêt est double : **une seule infrastructure** pour l'informatique et le téléphone, ce qui simplifie l'exploitation, et des services plus riches (poste logiciel, annuaire commun, renvoi d'appel, chiffrement). Pour la DGFiP, c'est un chantier majeur : fin 2025, 918 sites sur 1 096 avaient migré, soit 84 %.",
      "Pour réussir ce déploiement, il faut que le réseau local du site soit prêt : prises vérifiées, équipements à jour, postes compatibles. J'ai travaillé sur cette partie à la DISI Nord, puis sur l'accompagnement des collègues lors de la mise en service."
    ],
    attentes: [
      "La définition de la ToIP.",
      "Un intérêt concret et le rôle de la DISI."
    ],
    eviter: [
      "Confondre ToIP et VoIP sans savoir l'expliquer.",
      "Répondre seulement « c'est le téléphone par Internet » sans intérêt pour le service."
    ],
    relances: [
      "Quels services rend la ToIP ?",
      "Comment accompagner un site lors du changement ?"
    ],
    motsCles: ["ToIP", "téléphonie", "réseau", "déploiement", "DISI"],
    source: "Schéma directeur du numérique DGFiP 2026 ; rapport annuel de performances 2025"
  },

  {
    id: "t-degrevement",
    cat: 8,
    theme: "Le dégrèvement",
    statut: "probable",
    importance: "importante",
    question: "Qu'est-ce qu'un dégrèvement ? Qui peut en bénéficier ?",
    duree: 75,
    enjeu: "Vous traitez des demandes de dégrèvement de bailleurs sociaux : le jury attend la définition et le rôle du SDIF.",
    reponse: [
      "Un dégrèvement est une **réduction ou une suppression d'impôt** décidée par l'administration, en application de la loi, sur demande du contribuable ou d'office dans les cas prévus. Il ne faut pas le confondre avec une remise gracieuse, qui est une décision de bienveillance, ni avec l'abattement, qui réduit la base de calcul.",
      "Les motifs sont nombreux : **vacance involontaire d'un logement, travaux d'économie d'énergie ou d'adaptation au handicap, logement destiné à la démolition**, et dispositifs propres aux logements locatifs sociaux. Les bailleurs sociaux peuvent demander ces dégrèvements pour leurs logements sociaux, dans les conditions prévues par le code général des impôts.",
      "Pour la taxe foncière, le service compétent vérifie l'éligibilité, les pièces et la période, puis la décision est prise par l'agent habilité. Au secrétariat général du SDIF, je reçois ces demandes, je m'assure qu'elles sont complètes et je les oriente."
    ],
    attentes: [
      "Définir le dégrèvement et le distinguer d'une remise.",
      "Citer un motif et le rôle du SDIF : instruction, pas décision de l'agent d'accueil."
    ],
    eviter: [
      "Répondre « c'est une réduction d'impôt » sans autre précision.",
      "Promettre un dégrèvement ou en accorder un."
    ],
    relances: [
      "Quelle différence avec une remise gracieuse ?",
      "Qui décide du dégrèvement ?"
    ],
    motsCles: ["dégrèvement", "taxe foncière", "bailleur social", "vacance", "instruction"],
    source: "Code général des impôts (taxe foncière) ; Union sociale pour l'habitat, Repères 101 ; SDIF"
  },

  {
    id: "t-bailleur-social",
    cat: 8,
    theme: "Les bailleurs sociaux",
    statut: "probable",
    importance: "importante",
    question: "Qu'est-ce qu'un bailleur social et quelles relations a-t-il avec le SDIF ?",
    duree: 60,
    enjeu: "Le jury vérifie que vous comprenez le public spécifique de certaines demandes que vous traitez.",
    reponse: [
      "Un bailleur social est un **organisme qui construit et gère des logements locatifs sociaux** : offices publics de l'habitat, sociétés d'économie mixte, sociétés anonymes d'HLM, coopératives. Il loue ces logements à des ménages sous conditions de ressources et entretient le patrimoine.",
      "Avec le SDIF, il est un **propriétaire de locaux soumis à la taxe foncière** et un interlocuteur régulier : déclarations de travaux, modifications de locaux, contestation de la valeur locative et demandes de dégrèvement pour les logements sociaux.",
      "Ces demandes arrivent souvent au secrétariat général, accompagnées de pièces et concernant parfois des centaines de logements. Le SDIF les instruit ; pour l'agent, il faut **vérifier les références et les pièces** sans se prononcer sur la décision."
    ],
    attentes: [
      "Définir le bailleur social.",
      "Expliquer le lien avec la taxe foncière et le SDIF."
    ],
    eviter: [
      "Confondre bailleur social et syndic de copropriété.",
      "Dire que le SDIF « accorde » les dégrèvements."
    ],
    relances: [
      "Quelles demandes un bailleur social adresse-t-il au SDIF ?",
      "Que faites-vous d'une demande incomplète ?"
    ],
    motsCles: ["bailleur social", "HLM", "logement social", "taxe foncière", "SDIF"],
    source: "Union sociale pour l'habitat ; SDIF ; poste actuel"
  },

  {
    id: "t-econtact",
    cat: 8,
    theme: "E-contact",
    statut: "probable",
    importance: "importante",
    question: "Qu'est-ce qu'e-contact ?",
    duree: 45,
    enjeu: "Le jury vérifie la connaissance d'un canal de contact que vous citez dans votre présentation.",
    reponse: [
      "**E-contact** est la messagerie sécurisée de contact en ligne des usagers de la DGFiP sur impots.gouv.fr. Un usager peut y poser une question ou transmettre une pièce à un service sans se déplacer, avec une réponse écrite tracée.",
      "Pour le service, les demandes arrivent dans une boîte partagée : elles sont **qualifiées, orientées vers le bon pôle** et doivent recevoir une réponse dans les délais prévus. C'est un canal qui monte en puissance avec la dématérialisation.",
      "Au secrétariat général du SDIF, les e-contacts font partie des sollicitations que je traite avec les courriers et les courriels : même exigence de **secret professionnel, de clarté et de trace**."
    ],
    attentes: [
      "Le canal sécurisé sur impots.gouv.fr.",
      "Son traitement par le service : qualification, orientation, réponse."
    ],
    eviter: [
      "Confondre e-contact avec un courriel personnel ou les réseaux sociaux.",
      "Ne pas savoir que c'est un canal officiel."
    ],
    relances: [
      "Quelle différence entre un e-contact et un courriel ?",
      "Pourquoi privilégier un canal sécurisé ?"
    ],
    motsCles: ["e-contact", "messagerie sécurisée", "impots.gouv.fr", "usager", "dématérialisation"],
    source: "DGFiP, messagerie e-contact ; SDIF ; poste actuel"
  }

]);
