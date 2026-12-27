/*
  BANQUE — catégorie 5 : Mises en situation professionnelle (25 questions)
  Méthode commune : accueillir, qualifier, agir dans son périmètre, alerter, tracer.
*/
window.BANQUE = (window.BANQUE || []).concat([

  {
    id: "x-colere",
    cat: 5,
    theme: "L'usager en colère",
    statut: "officiel",
    importance: "importante",
    question: "Un usager arrive furieux au guichet et parle très fort. Que faites-vous ?",
    duree: 60,
    enjeu: "Mise en situation classique : le jury observe votre capacité à ne pas répondre à l'agressivité et à rester dans le cadre.",
    reponse: [
      "Je l'accueille calmement, sans répondre à l'agressivité : « Je comprends que cette situation vous inquiète. Asseyez-vous, je vais regarder avec vous. » Je ne hausse pas la voix.",
      "Je le laisse expliquer, je reformule et je vérifie les faits dans le dossier. Je dis ce que je peux faire et ce que je ne peux pas décider, sans rien promettre.",
      "Si les insultes ou les menaces continuent, je pose une limite et j'appelle un collègue ou un responsable. Je signale l'incident : **la sécurité de l'accueil passe avant la poursuite de l'entretien**."
    ],
    attentes: [
      "Accueil calme, reformulation et vérification des faits.",
      "Une limite posée et un relais hiérarchique en cas d'escalade."
    ],
    eviter: [
      "Répondre sur le même ton ou prendre la remarque personnellement.",
      "Promettre une remise ou un délai que vous ne pouvez pas accorder."
    ],
    relances: [
      "Et si l'usager refuse de baisser le ton ?",
      "Que notez-vous après l'incident ?"
    ],
    motsCles: ["colère", "accueil", "reformulation", "limite", "alerte"],
    source: "Guide ENFiP 2026, mises en situation ; pratique d'accueil DGFiP"
  },

  {
    id: "x-sans-rdv",
    cat: 5,
    theme: "L'usager sans rendez-vous",
    statut: "probable",
    importance: "importante",
    question: "Un usager se présente sans rendez-vous et insiste pour être reçu immédiatement. Que faites-vous ?",
    duree: 60,
    enjeu: "Le jury vérifie que vous appliquez une règle d'organisation sans devenir rigide ni céder au rapport de force.",
    reponse: [
      "Je l'accueille et je qualifie sa demande : urgence, dépôt de pièce ou simple information. Si elle peut être réglée sans rendez-vous, je le fais dans le respect de l'organisation du service.",
      "Si un rendez-vous est nécessaire, je propose le prochain créneau, j'explique pourquoi et je donne les pièces à préparer. **Je ne crée pas de passe-droit**, même sous la pression.",
      "En cas d'urgence réelle, je demande à mon responsable s'il peut arbitrer. Je trace la demande et la réponse pour que l'usager reparte avec une information claire."
    ],
    attentes: [
      "Qualification de la demande et solution sans rendez-vous si possible.",
      "Refus du passe-droit et arbitrage hiérarchique en cas d'urgence."
    ],
    eviter: [
      "Céder parce que l'usager parle fort.",
      "Renvoyer sèchement sans proposer de créneau ni de solution."
    ],
    relances: [
      "Qu'est-ce qui justifie une urgence ?",
      "Comment gérez-vous la file d'attente ?"
    ],
    motsCles: ["rendez-vous", "urgence", "passe-droit", "organisation", "arbitrage"],
    source: "Organisation de l'accueil DGFiP ; mises en situation types"
  },

  {
    id: "x-langue",
    cat: 5,
    theme: "La barrière de la langue",
    statut: "probable",
    importance: "importante",
    question: "Un usager ne parle pas bien français et vous ne comprenez pas sa demande. Que faites-vous ?",
    duree: 60,
    enjeu: "Le jury évalue votre capacité d'adaptation et votre refus de laisser une personne sans réponse.",
    reponse: [
      "Je ralentis, je fais des phrases courtes et je reformule. Je m'appuie sur des supports écrits, des pictogrammes ou une traduction automatique pour les mots simples, et je vérifie que la personne a compris.",
      "Si besoin, je demande l'aide d'un collègue qui parle sa langue, ou je propose un rendez-vous avec un interprète ou une association partenaire. Je note la langue et le besoin pour le prochain contact.",
      "Je ne laisse jamais la personne sans solution."
    ],
    attentes: [
      "Adaptation de la communication et vérification de la compréhension.",
      "Recours à un tiers ou à une orientation adaptée."
    ],
    eviter: [
      "Parler plus fort en espérant être compris.",
      "Faire signer un document sans être sûr de la compréhension."
    ],
    relances: [
      "Comment vérifiez-vous que la personne a compris ?",
      "Quels partenaires peuvent vous aider ?"
    ],
    motsCles: ["langue", "compréhension", "interprète", "égalité", "orientation"],
    source: "Mises en situation types, accueil de proximité"
  },

  {
    id: "x-age",
    cat: 5,
    theme: "Le public âgé et le numérique",
    statut: "probable",
    importance: "importante",
    question: "Une personne âgée ne parvient pas à faire sa déclaration en ligne. Que faites-vous ?",
    duree: 60,
    enjeu: "Situation très fréquente au SIP : le jury attend une aide concrète, dans le respect de l'autonomie et de la confidentialité.",
    reponse: [
      "Je vérifie d'abord ce qui bloque : accès au compte, mot de passe, connexion ou compréhension de l'écran. Je l'accompagne pas à pas, en lui montrant plutôt qu'en faisant à sa place.",
      "Je ne saisis pas ses identifiants et je ne conserve pas ses codes. Si elle ne peut pas ou ne veut pas utiliser le numérique, je l'oriente vers la voie papier ou un rendez-vous d'assistance.",
      "Je lui remets une fiche avec les étapes et le numéro à appeler. L'objectif est qu'elle puisse refaire la démarche seule, sans créer de dépendance."
    ],
    attentes: [
      "Accompagnement progressif et respect de l'autonomie.",
      "Une alternative pour ceux qui ne peuvent pas utiliser internet."
    ],
    eviter: [
      "Prendre les identifiants et faire la déclaration à sa place.",
      "Répondre « tout se fait en ligne » sans solution."
    ],
    relances: [
      "Comment protégez-vous ses données ?",
      "Que faites-vous si elle ne veut pas du numérique ?"
    ],
    motsCles: ["numérique", "personnes âgées", "autonomie", "alternative", "confidentialité"],
    source: "Accueil DGFiP ; NRP et accompagnement au numérique"
  },

  {
    id: "x-handicap",
    cat: 5,
    theme: "L'usager en situation de handicap",
    statut: "probable",
    importance: "importante",
    question: "Une personne en situation de handicap se présente à l'accueil. Comment adaptez-vous votre accueil ?",
    duree: 60,
    enjeu: "Le jury vérifie votre connaissance de l'obligation d'accessibilité et votre capacité à adapter sans stigmatiser.",
    reponse: [
      "Je demande à la personne ce dont elle a besoin, sans décider à sa place : parler face à elle, utiliser un support écrit, proposer une salle calme ou appeler un collègue formé. Je m'adresse directement à elle, pas seulement à l'accompagnant.",
      "Je vérifie l'accessibilité du parcours et, si le service n'est pas adapté, je propose une alternative : rendez-vous téléphonique, aide à domicile ou service partenaire. Je signale le problème à ma hiérarchie.",
      "Je respecte la confidentialité : **l'accessibilité n'est pas une faveur**, c'est une obligation qui permet l'égal accès au service public."
    ],
    attentes: [
      "Demander à la personne plutôt que présumer.",
      "Connaissance de l'accessibilité et des alternatives."
    ],
    eviter: [
      "Parler à l'accompagnant au lieu de l'usager.",
      "Évoquer le handicap à voix haute devant la file d'attente."
    ],
    relances: [
      "Que faites-vous si le local n'est pas accessible ?",
      "Comment adaptez-vous un entretien téléphonique ?"
    ],
    motsCles: ["handicap", "accessibilité", "autonomie", "confidentialité", "égalité"],
    source: "Obligation d'accessibilité du service public ; accueil DGFiP"
  },

  {
    id: "x-cadeau",
    cat: 5,
    theme: "Le cadeau de l'usager",
    statut: "probable",
    importance: "redhibitoire",
    question: "Un usager satisfait vous laisse une enveloppe ou un cadeau. Que faites-vous ?",
    duree: 45,
    enjeu: "Mise en situation de probité : la réponse doit être un refus clair, courtois et sans négociation.",
    reponse: [
      "Je refuse poliment et tout de suite : « C'est très gentil, mais je ne peux pas accepter, nous n'avons pas le droit de recevoir de cadeau. » Je rends l'objet sans le garder, même un instant.",
      "Je n'accepte aucun équivalent, même un café. Si la personne insiste, je répète le refus et je lui propose d'exprimer sa satisfaction par un courrier ou un questionnaire.",
      "Je préviens ma hiérarchie si l'insistance est forte."
    ],
    attentes: [
      "Refus immédiat et courtois, sans ambiguïté.",
      "Une alternative pour exprimer la satisfaction."
    ],
    eviter: [
      "Accepter « pour ne pas vexer ».",
      "Partager le cadeau avec l'équipe."
    ],
    relances: [
      "Et si c'est un simple café ?",
      "Que faites-vous si l'enveloppe est laissée sur le comptoir ?"
    ],
    motsCles: ["cadeau", "probité", "impartialité", "refus", "signalement"],
    source: "Obligations déontologiques ; prévention de la corruption"
  },

  {
    id: "x-proche",
    cat: 5,
    theme: "Le dossier d'un proche",
    statut: "probable",
    importance: "redhibitoire",
    question: "Votre cousin vous demande de traiter son dossier fiscal. Que faites-vous ?",
    duree: 60,
    enjeu: "Conflit d'intérêts : le jury attend un retrait, pas seulement une promesse d'impartialité.",
    reponse: [
      "Je ne traite pas le dossier. Même si je pense rester impartial, la situation crée un **conflit d'intérêts** et un doute sur l'égalité de traitement. Je l'explique à mon cousin et je l'oriente vers la procédure normale.",
      "J'informe ma hiérarchie pour que le dossier soit confié à un autre agent. Je ne le consulte pas, je ne donne aucune information privilégiée et je ne m'entremets pas auprès d'un collègue.",
      "Si le dossier arrive quand même dans mon flux de travail, je le signale tout de suite pour le faire transférer."
    ],
    attentes: [
      "Retrait immédiat et information de la hiérarchie.",
      "Aucune consultation ni information privilégiée."
    ],
    eviter: [
      "« Je peux le faire, je suis honnête ».",
      "Confier le dossier à un collègue sans le signaler."
    ],
    relances: [
      "Et si le dossier est déjà dans votre pile ?",
      "Comment expliquez-vous ce refus à votre famille ?"
    ],
    motsCles: ["conflit d'intérêts", "proche", "impartialité", "retrait", "hiérarchie"],
    source: "Déontologie ; prévention des conflits d'intérêts"
  },

  {
    id: "x-collegue-curieux",
    cat: 5,
    theme: "Le collègue curieux",
    statut: "probable",
    importance: "redhibitoire",
    question: "Vous voyez un collègue consulter le dossier d'une célébrité ou d'un voisin, sans motif professionnel. Que faites-vous ?",
    duree: 60,
    enjeu: "Le jury teste votre capacité à réagir à une atteinte au secret, sans complaisance ni escalade inutile.",
    reponse: [
      "Je réagis tout de suite, discrètement mais fermement : « Tu n'as pas de raison de consulter ce dossier, il faut fermer. » Je ne ris pas et je ne regarde pas l'écran.",
      "Je vérifie s'il a un motif professionnel et, sinon, j'en informe ma hiérarchie. Je ne promets pas de me taire : le secret professionnel protège les personnes.",
      "Je ne l'humilie pas devant l'équipe, mais je ne couvre pas la faute. **La loyauté envers un collègue ne justifie pas de laisser violer la confidentialité**."
    ],
    attentes: [
      "Réaction immédiate, sans complaisance.",
      "Signalement à la hiérarchie et distinction avec un motif légitime."
    ],
    eviter: [
      "Ne rien dire pour éviter un conflit.",
      "Accuser publiquement sans vérifier."
    ],
    relances: [
      "Et si c'est votre supérieur ?",
      "Que risque le collègue ?"
    ],
    motsCles: ["secret", "collègue", "curiosité", "signalement", "confidentialité"],
    source: "Secret professionnel ; obligations déontologiques"
  },

  {
    id: "x-collegue-travail",
    cat: 5,
    theme: "Le collègue qui ne fait pas sa part",
    statut: "probable",
    importance: "importante",
    question: "Un collègue ne fait pas sa part du travail et l'équipe en souffre. Que faites-vous ?",
    duree: 60,
    enjeu: "Le jury évalue votre capacité à traiter un problème collectif sans juger les personnes.",
    reponse: [
      "Je m'appuie sur des faits : quelles tâches ne sont pas faites, depuis quand, avec quel impact pour l'équipe et les usagers.",
      "J'en parle d'abord au collègue, calmement : « Ces dossiers n'ont pas été traités cette semaine, est-ce qu'il y a une difficulté ? » Une surcharge ou un problème personnel peut s'aider.",
      "Si la situation persiste, j'en informe ma hiérarchie avec des faits. **Je ne fais pas le travail à sa place en silence**, car cela masque le problème."
    ],
    attentes: [
      "Faits observés, discussion directe, puis hiérarchie.",
      "Refus de compenser silencieusement."
    ],
    eviter: [
      "Rapporter immédiatement à la hiérarchie sans avoir parlé au collègue.",
      "Faire le travail à sa place sans rien dire."
    ],
    relances: [
      "Et si le collègue est en difficulté personnelle ?",
      "Quel impact pour les usagers ?"
    ],
    motsCles: ["équipe", "répartition", "faits", "dialogue", "hiérarchie"],
    source: "Mises en situation types, travail en équipe"
  },

  {
    id: "x-retard",
    cat: 5,
    theme: "Le collègue en retard",
    statut: "probable",
    importance: "importante",
    question: "Un collègue arrive systématiquement en retard, ce qui désorganise l'accueil. Que faites-vous ?",
    duree: 45,
    enjeu: "Situation de vie de service : le jury regarde si vous savez distinguer la solidarité de la complaisance.",
    reponse: [
      "Je constate l'impact concret : l'accueil ouvre en retard, les usagers attendent, un collègue doit compenser.",
      "J'en parle au collègue sans agressivité, en lui demandant s'il a une difficulté et en expliquant l'effet sur l'équipe. Si le retard est répété sans explication, je le signale à ma hiérarchie.",
      "Je ne falsifie pas un pointage et je ne fais pas de remarque devant les usagers."
    ],
    attentes: [
      "Constat d'impact et dialogue direct.",
      "Refus de la fausse solidarité et saisine de la hiérarchie."
    ],
    eviter: [
      "Falsifier un pointage ou mentir pour couvrir.",
      "Dénoncer devant les usagers."
    ],
    relances: [
      "Et si le retard est lié à un problème de transport ?",
      "Que dit le règlement sur les horaires ?"
    ],
    motsCles: ["retard", "horaires", "continuité", "dialogue", "hiérarchie"],
    source: "Organisation du travail ; mises en situation types"
  },

  {
    id: "x-erreur-saisie",
    cat: 5,
    theme: "L'erreur de saisie",
    statut: "officiel",
    importance: "importante",
    question: "Vous découvrez que vous avez saisi une mauvaise adresse ou un mauvais montant dans un dossier. Que faites-vous ?",
    duree: 60,
    enjeu: "Situation typique du métier : le jury veut voir un réflexe de signalement et de correction, pas une tentative de dissimulation.",
    reponse: [
      "Je vérifie l'erreur dans l'outil et dans les pièces du dossier. Je note la date, le dossier et la nature de l'erreur.",
      "Je la signale immédiatement à mon responsable ou au collègue qui peut corriger, selon la procédure. Je ne modifie pas une donnée sensible sans autorisation et je ne cherche pas à effacer la trace.",
      "Si l'usager en a subi les conséquences, je le signale pour qu'une information ou une régularisation soit faite."
    ],
    attentes: [
      "Vérification, signalement immédiat, correction et suivi.",
      "La conscience des conséquences pour l'usager."
    ],
    eviter: [
      "Corriger seul et ne rien dire.",
      "Attendre de voir si quelqu'un s'en aperçoit."
    ],
    relances: [
      "Comment évitez-vous ce type d'erreur ?",
      "Que faites-vous si la correction est impossible ?"
    ],
    motsCles: ["erreur", "saisie", "signalement", "correction", "usager"],
    source: "Métier d'agent administratif ; mises en situation types"
  },

  {
    id: "x-double",
    cat: 5,
    theme: "Le double paiement",
    statut: "probable",
    importance: "importante",
    question: "Un usager vous signale qu'il a payé deux fois la même somme. Que faites-vous ?",
    duree: 60,
    enjeu: "Situation financière concrète : le jury vérifie votre rigueur et votre capacité à ne pas promettre un remboursement que vous ne pouvez pas décider.",
    reponse: [
      "Je l'écoute et je relève les éléments : date, montant, moyen de paiement, références du dossier. Je vérifie si le double paiement est constaté avant de conclure.",
      "Je lui explique que la demande sera instruite et qu'un remboursement peut être proposé si le trop-perçu est confirmé. Je ne promets ni montant ni délai, car la décision ne m'appartient pas. Je l'oriente vers le service compétent avec les pièces à fournir.",
      "Je trace la demande et je la transmets au bon interlocuteur."
    ],
    attentes: [
      "Vérification factuelle avant toute promesse.",
      "Orientation et traçabilité de la demande."
    ],
    eviter: [
      "Annoncer un remboursement immédiat sans vérification.",
      "Dire à l'usager que ce n'est pas votre problème."
    ],
    relances: [
      "Quelles pièces demandez-vous ?",
      "Que faites-vous si le double paiement est confirmé ?"
    ],
    motsCles: ["double paiement", "trop-perçu", "remboursement", "traçabilité", "rigueur"],
    source: "Procédures de recouvrement et de remboursement DGFiP"
  },

  {
    id: "x-delai",
    cat: 5,
    theme: "Le délai impossible",
    statut: "probable",
    importance: "importante",
    question: "Votre responsable vous confie un dossier à rendre le jour même, alors que vous avez déjà une file d'attente. Que faites-vous ?",
    duree: 60,
    enjeu: "Le jury teste votre capacité à arbitrer et à alerter sans dramatiser.",
    reponse: [
      "Je regarde ce qui est réellement prioritaire : délai légal, usager qui attend, risque financier. Je ne dis pas oui si je sais que je ne pourrai pas tenir.",
      "Je vais voir mon responsable avec une information claire : « Je peux traiter ce dossier, mais l'accueil va attendre, ou je le fais en fin de journée. Qu'est-ce que vous préférez ? »",
      "Si je dois faire les deux, je préviens des délais réels et je note ce qui reste pour la relève."
    ],
    attentes: [
      "Arbitrage explicite et proposition de solution.",
      "Alerte précoce plutôt que promesse intenable."
    ],
    eviter: [
      "Accepter tout et rendre un travail bâclé.",
      "Refuser sans proposer d'alternative."
    ],
    relances: [
      "Comment priorisez-vous ?",
      "Et si votre responsable maintient l'échéance ?"
    ],
    motsCles: ["délai", "priorité", "arbitrage", "alerte", "qualité"],
    source: "Mises en situation types, organisation du travail"
  },

  {
    id: "x-ordre",
    cat: 5,
    theme: "L'ordre contestable",
    statut: "probable",
    importance: "importante",
    question: "Votre responsable vous demande de traiter en priorité le dossier d'un ami à lui. Que faites-vous ?",
    duree: 60,
    enjeu: "Mise en situation de déontologie : elle teste votre capacité à refuser un favoritisme sans insubordination.",
    reponse: [
      "Je demande d'abord une précision : s'agit-il d'une urgence réelle ou d'un dossier bloqué ? Si le motif est professionnel, je le traite selon les règles de priorité.",
      "Si la demande vise à **favoriser une personne**, je l'explique calmement : « Je peux traiter ce dossier selon l'ordre normal, mais je ne peux pas lui donner une priorité liée à vos relations. »",
      "Si l'instruction persiste, je demande une confirmation écrite ou je m'adresse au niveau supérieur."
    ],
    attentes: [
      "Distinction entre urgence professionnelle et favoritisme.",
      "Refus argumenté et recours au circuit hiérarchique."
    ],
    eviter: [
      "Exécuter pour ne pas contrarier son chef.",
      "Refuser sèchement sans vérifier le motif."
    ],
    relances: [
      "Et si votre chef insiste ?",
      "Que risque l'agent qui accepte ?"
    ],
    motsCles: ["favoritisme", "ordre", "égalité", "probité", "hiérarchie"],
    source: "Déontologie ; égalité de traitement des usagers"
  },

  {
    id: "x-journaliste",
    cat: 5,
    theme: "Le journaliste",
    statut: "probable",
    importance: "redhibitoire",
    question: "Un journaliste vous appelle pour obtenir des informations sur un dossier fiscal. Que faites-vous ?",
    duree: 45,
    enjeu: "Le jury vérifie votre réflexe : ni fuite, ni agressivité, ni improvisation.",
    reponse: [
      "Je ne confirme ni n'infirme aucune information, même indirectement. Je ne donne aucun nom, montant ou détail qui permettrait d'identifier une personne.",
      "Je réponds courtoisement que je ne suis pas habilité à communiquer et je l'oriente vers le service de communication ou la direction. Je note son nom, sa demande et l'heure de l'appel.",
      "J'informe immédiatement ma hiérarchie et je ne commente pas l'appel avec des collègues."
    ],
    attentes: [
      "Refus de toute information, même partielle.",
      "Orientation vers le service compétent et information de la hiérarchie."
    ],
    eviter: [
      "Répondre « je ne sais pas » tout en donnant un détail.",
      "Raccrocher sans orienter ni signaler."
    ],
    relances: [
      "Et si le journaliste insiste ?",
      "Qui est habilité à parler à la presse ?"
    ],
    motsCles: ["journaliste", "secret fiscal", "communication", "hiérarchie", "trace"],
    source: "Secret professionnel ; relations avec la presse"
  },

  {
    id: "x-menace",
    cat: 5,
    theme: "L'usager menaçant",
    statut: "probable",
    importance: "importante",
    question: "Un usager vous menace physiquement. Que faites-vous ?",
    duree: 45,
    enjeu: "Situation de sécurité : le jury attend des réflexes simples et hiérarchisés, pas un discours.",
    reponse: [
      "Je ne réponds pas à la menace et je ne reste pas seul face à la personne. Je me place en retrait, je garde une issue accessible et j'appelle un collègue ou un agent de sécurité.",
      "Je demande à l'usager de quitter les lieux ou je fais appel aux forces de l'ordre si la menace est immédiate. Je ne tente pas de le maîtriser moi-même.",
      "Après l'incident, j'informe ma hiérarchie, je rédige un compte rendu factuel et je demande, si nécessaire, la **protection fonctionnelle**."
    ],
    attentes: [
      "Sécurité d'abord, retrait et appel à de l'aide.",
      "Compte rendu, information de la hiérarchie et protection."
    ],
    eviter: [
      "Rester seul et tenter de calmer physiquement la personne.",
      "Minimiser l'incident et ne pas le signaler."
    ],
    relances: [
      "Que notez-vous dans le compte rendu ?",
      "Qu'est-ce que la protection fonctionnelle ?"
    ],
    motsCles: ["menace", "sécurité", "retrait", "protection fonctionnelle", "compte rendu"],
    source: "Sécurité des agents ; protection fonctionnelle"
  },

  {
    id: "x-donnees",
    cat: 5,
    theme: "La perte de données",
    statut: "probable",
    importance: "redhibitoire",
    question: "Vous perdez une clé USB contenant des données d'usagers. Que faites-vous ?",
    duree: 60,
    enjeu: "Mise en situation RGPD : le jury attend un signalement rapide et des mesures de protection.",
    reponse: [
      "Je préviens immédiatement ma hiérarchie et le service compétent, sans attendre de savoir si la clé sera retrouvée. Je décris ce qui était stocké, le nombre de personnes concernées et les circonstances.",
      "Je ne masque pas l'incident. Le service évalue le risque et peut informer la personne responsable de la protection des données, puis les personnes concernées si le risque est élevé.",
      "Je retiens la leçon : les données sensibles ne se transportent pas sur une clé personnelle ou non chiffrée."
    ],
    attentes: [
      "Signalement immédiat et factuel.",
      "Connaissance du risque RGPD et des mesures de sécurité."
    ],
    eviter: [
      "Attendre de voir si la clé réapparaît.",
      "Minimiser parce que la clé était dans un sac fermé."
    ],
    relances: [
      "Que faites-vous des données au quotidien ?",
      "Qui est le référent RGPD du service ?"
    ],
    motsCles: ["RGPD", "données personnelles", "clé USB", "signalement", "sécurité"],
    source: "RGPD ; obligations de sécurité des données"
  },

  {
    id: "x-pic",
    cat: 5,
    theme: "Le pic d'activité",
    statut: "probable",
    importance: "importante",
    question: "Nous sommes en pleine campagne déclarative et la file d'attente s'allonge. Comment gérez-vous ?",
    duree: 60,
    enjeu: "Situation récurrente aux Finances publiques : le jury cherche une organisation concrète et le respect de l'usager.",
    reponse: [
      "Je préviens les usagers du temps d'attente réel et je vérifie qu'ils ont les pièces nécessaires pour éviter un second passage. Je propose les services en ligne ou un rendez-vous à ceux dont la demande peut attendre.",
      "Avec l'accord de mon responsable, j'organise la file : demandes simples d'un côté, dossiers longs de l'autre. Je ne supprime pas les vérifications sous prétexte de rapidité.",
      "Je signale les tensions à ma hiérarchie : personnel insuffisant, outil lent, affluence inhabituelle."
    ],
    attentes: [
      "Information des usagers et tri des demandes.",
      "Priorité à la qualité et alerte sur les moyens."
    ],
    eviter: [
      "Accélérer en supprimant les vérifications.",
      "Laisser la file sans information."
    ],
    relances: [
      "Comment triez-vous les demandes ?",
      "Que faites-vous si un usager s'impatiente ?"
    ],
    motsCles: ["pic d'activité", "file d'attente", "organisation", "qualité", "alerte"],
    source: "Organisation de l'accueil DGFiP ; campagnes déclaratives"
  },

  {
    id: "x-discrimination",
    cat: 5,
    theme: "Les propos discriminatoires",
    statut: "probable",
    importance: "importante",
    question: "Un usager tient des propos racistes ou discriminatoires envers un autre usager. Que faites-vous ?",
    duree: 60,
    enjeu: "Situation sensible : le jury attend une réaction ferme, protectrice et non conflictuelle.",
    reponse: [
      "Je m'interpose calmement mais fermement : « Ces propos ne sont pas acceptables ici. Je suis là pour traiter votre demande, pas pour cela. » Je protège d'abord la personne visée et je vérifie qu'elle va bien.",
      "Si l'usager continue, je mets fin à l'entretien et je demande l'appui d'un responsable ou, si nécessaire, des forces de l'ordre. Je note les faits.",
      "J'en informe ma hiérarchie."
    ],
    attentes: [
      "Protection de la personne visée et limite claire.",
      "Information de la hiérarchie et traçabilité."
    ],
    eviter: [
      "Ne rien dire pour éviter d'envenimer.",
      "Répondre par des insultes ou entrer dans un débat."
    ],
    relances: [
      "Et si les propos visent un collègue ?",
      "Que notez-vous dans le compte rendu ?"
    ],
    motsCles: ["discrimination", "dignité", "protection", "limite", "signalement"],
    source: "Valeurs du service public ; lutte contre les discriminations"
  },

  {
    id: "x-harcelement",
    cat: 5,
    theme: "Le harcèlement",
    statut: "probable",
    importance: "importante",
    question: "Vous êtes témoin de propos ou de comportements harcelants d'un collègue envers un autre. Que faites-vous ?",
    duree: 60,
    enjeu: "Le jury évalue votre courage professionnel et votre connaissance des circuits de signalement.",
    reponse: [
      "Je ne reste pas spectateur. Je soutiens la personne visée, sans l'obliger à raconter, et je lui rappelle les recours : représentants du personnel, médecin de prévention, service RH ou référent harcèlement.",
      "Si les faits sont répétés et que je les constate, je les note précisément — dates, propos, témoins — et je les signale à ma hiérarchie ou au circuit dédié, sans les diffuser dans l'équipe.",
      "Le harcèlement peut être moral ou sexuel et engage la responsabilité de l'employeur."
    ],
    attentes: [
      "Soutien à la personne et connaissance des circuits.",
      "Signalement factuel et confidentialité."
    ],
    eviter: [
      "Minimiser en disant que c'est de l'humour.",
      "Répandre les faits dans l'équipe."
    ],
    relances: [
      "Qui peut être saisi ?",
      "Que faites-vous si le harceleur est votre supérieur ?"
    ],
    motsCles: ["harcèlement", "signalement", "RH", "témoin", "protection"],
    source: "Code du travail et statut ; prévention du harcèlement"
  },

  {
    id: "x-conseil-fiscal",
    cat: 5,
    theme: "La demande de conseil fiscal",
    statut: "probable",
    importance: "importante",
    question: "Un usager vous demande un conseil fiscal personnalisé. Que faites-vous ?",
    duree: 60,
    enjeu: "Mise en situation de déontologie : il faut distinguer l'information due à l'usager du conseil personnalisé qui engage l'administration.",
    reponse: [
      "Je distingue **information** et **conseil personnalisé**. Je peux expliquer la règle, aider à lire un avis, indiquer la démarche et les outils officiels ; je ne choisis pas un régime fiscal à sa place et ne conseille pas de montage.",
      "Si la situation est complexe — patrimoine, succession, contentieux —, j'oriente vers le service compétent ou un professionnel, sans donner d'avis qui engagerait l'administration.",
      "Je note la demande et la réponse, et je reste dans mon périmètre. **Un conseil personnalisé peut engager la responsabilité de l'administration** : l'agent informe et oriente."
    ],
    attentes: [
      "La distinction entre information et conseil personnalisé.",
      "Une orientation vers le bon interlocuteur, sans promesse."
    ],
    eviter: [
      "Donner un avis fiscal personnel pour rendre service.",
      "Renvoyer l'usager sans explication ni orientation."
    ],
    relances: [
      "Où se situe la limite entre informer et conseiller ?",
      "Que faites-vous si l'usager insiste ?"
    ],
    motsCles: ["conseil fiscal", "information", "neutralité", "responsabilité", "orientation"],
    source: "Guide ENFiP 2026 ; déontologie ; missions d'accueil DGFiP"
  },

  {
    id: "x-prise-non-conforme",
    cat: 5,
    theme: "La prise réseau non conforme",
    statut: "probable",
    importance: "importante",
    question: "Vous vérifiez une prise réseau installée par une entreprise et elle n'est pas conforme : que faites-vous ?",
    duree: 75,
    enjeu: "Le jury teste votre rigueur de contrôle et votre capacité à faire respecter un cahier des charges sans conflit.",
    reponse: [
      "Je **décris précisément la non-conformité** : prise mal fixée, câblage non conforme, étiquette manquante ou test qui échoue. Je la consigne dans mon compte rendu avec le numéro de la prise et le site concerné.",
      "Je préviens **l'entreprise et mon responsable** : l'entreprise reprend son intervention dans le cadre prévu et je note le délai. Si les travaux gênent les agents, je prévois une autre prise en attendant.",
      "Je ne valide pas la recette tant que le défaut n'est pas corrigé et je **contrôle à nouveau après le passage**. En cas de désaccord, je transmets à mon responsable, qui décide."
    ],
    attentes: [
      "Décrire le défaut, le tracer et prévenir avant de valider.",
      "Ne pas se substituer à la hiérarchie sur les suites à donner."
    ],
    eviter: [
      "Fermer les yeux pour ne pas bloquer le chantier.",
      "Régler le problème seul sans prévenir."
    ],
    relances: [
      "L'entreprise conteste votre diagnostic : que faites-vous ?",
      "Quel est le risque pour les agents du site ?"
    ],
    motsCles: ["contrôle", "entreprise", "réseau", "compte rendu", "recette"],
    source: "Chantiers réseau et ToIP ; entretien d'admission"
  },

  {
    id: "x-collegue-panne",
    cat: 5,
    theme: "Le collègue en panne",
    statut: "probable",
    importance: "importante",
    question: "Un collègue vous appelle : son site est en panne et il s'énerve. Que faites-vous ?",
    duree: 75,
    enjeu: "Mise en situation proche de votre expérience : le jury regarde si vous gardez votre calme et si vous agissez avec méthode.",
    reponse: [
      "Je le laisse exposer le problème sans le couper, puis je **reformule** : tout le site ou un seul poste, depuis quand, y a-t-il eu une coupure ou un chantier ?",
      "Je le rassure sur la prise en charge et je lui donne un premier délai : ce que je vérifie et quand je le rappelle. **Le calme et une information claire** valent mieux que des promesses.",
      "Je fais le premier diagnostic à distance, puis j'appelle l'équipe ou l'entreprise compétente et je **trace l'incident**. Je le tiens informé jusqu'à la résolution."
    ],
    attentes: [
      "Écouter et reformuler avant d'agir.",
      "Donner un délai et tenir informé, tracer l'incident."
    ],
    eviter: [
      "Répondre « ça va revenir » sans vérifier.",
      "Se laisser entraîner dans le conflit."
    ],
    relances: [
      "Et si la panne dure plusieurs jours ?",
      "Que dites-vous à sa hiérarchie ?"
    ],
    motsCles: ["panne", "calme", "diagnostic", "délai", "tracer"],
    source: "Parcours personnel ; assistance aux utilisateurs"
  },

  {
    id: "x-degrevement-refus",
    cat: 5,
    theme: "Le dégrèvement refusé",
    statut: "probable",
    importance: "importante",
    question: "Un bailleur social demande un dégrèvement que vous n'êtes pas habilité à accorder : que faites-vous ?",
    duree: 60,
    enjeu: "Mise en situation sur votre poste : le jury vérifie que vous distinguez l'instruction d'une demande et la décision.",
    reponse: [
      "Je ne promets rien et je ne refuse pas moi-même : **je ne suis pas habilité à décider**. J'accueille la demande, je vérifie qu'elle est écrite avec les pièces prévues, puis je l'enregistre et l'oriente vers le service compétent.",
      "S'il manque des pièces, je dis au bailleur ce qu'il doit compléter, sans lui laisser espérer une réponse favorable. S'il demande un délai ou conteste, je l'oriente vers le bon interlocuteur.",
      "Je **trace l'orientation** dans le dossier et je transmets à mon responsable si le courrier est ambigu."
    ],
    attentes: [
      "Distinguer accueil, instruction et décision.",
      "Orienter et tracer, sans promettre de résultat."
    ],
    eviter: [
      "« Je vais faire le nécessaire » ou laisser croire à une acceptation.",
      "Refuser lui-même sans orienter."
    ],
    relances: [
      "Qu'est-ce qu'un dégrèvement ?",
      "Que faites-vous si le bailleur revient mécontent ?"
    ],
    motsCles: ["dégrèvement", "bailleur social", "habilité", "orienter", "tracer"],
    source: "Missions SDIF ; déontologie"
  },

  {
    id: "x-courrier-sans-service",
    cat: 5,
    theme: "Le courrier mal orienté",
    statut: "probable",
    importance: "importante",
    question: "Un courrier arrive au secrétariat général sans service identifié : que faites-vous ?",
    duree: 60,
    enjeu: "Question directement liée à vos tâches : le jury attend une méthode de qualification et de consultation.",
    reponse: [
      "Je lis le courrier en entier pour identifier **l'objet et la situation** : impôt sur le revenu, taxe foncière, valeur locative, cadastre ou réclamation. Je note les pièces jointes et l'adresse du bien, qui aide à savoir de quel service il relève.",
      "Si l'orientation est évidente, je l'enregistre et je le transmets au pôle compétent. Si elle est incertaine, **je demande l'avis d'un collègue ou de mon responsable** avant de transmettre.",
      "Je **trace l'affectation** et, si le courrier est incomplet, je le signale au pôle destinataire pour qu'une demande de pièces soit faite à l'usager."
    ],
    attentes: [
      "Lire l'objet et les pièces avant d'orienter.",
      "Consulter en cas de doute et tracer l'affectation."
    ],
    eviter: [
      "Transmettre au hasard au premier service connu.",
      "Laisser dormir le courrier en attendant d'être sûr."
    ],
    relances: [
      "Quels services peut concerner un courrier au SDIF ?",
      "Et si le courrier est incomplet ?"
    ],
    motsCles: ["courrier", "qualification", "orientation", "traçabilité", "doute"],
    source: "Poste au secrétariat général du SDIF"
  }

]);
