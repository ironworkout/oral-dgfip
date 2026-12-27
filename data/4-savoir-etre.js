/*
  BANQUE — catégorie 4 : Savoir-être et déontologie (18 questions)
*/
window.BANQUE = (window.BANQUE || []).concat([

  {
    id: "s-secret",
    cat: 4,
    theme: "Le secret professionnel",
    statut: "probable",
    importance: "redhibitoire",
    question: "Qu'est-ce que le secret professionnel ?",
    duree: 75,
    enjeu: "Question de déontologie fondamentale : la réponse doit être exacte, pas seulement morale.",
    reponse: [
      "Le secret professionnel interdit à l'agent de **révéler les informations** qu'il apprend dans son travail : vie privée, situation fiscale, données personnelles. En matière fiscale, le **secret fiscal** renforce cette obligation, sous peine de sanctions pénales et disciplinaires.",
      "En pratique, je ne consulte un dossier que pour mon travail, je ne le commente pas hors du service et je ne laisse pas un écran ouvert. Le secret s'applique aussi entre collègues qui n'ont pas besoin de l'information.",
      "Il n'empêche pas de **rendre compte à sa hiérarchie** ni de coopérer avec les services habilités dans un cadre légal."
    ],
    attentes: [
      "La distinction secret professionnel / secret fiscal.",
      "Des gestes concrets de protection des données."
    ],
    eviter: [
      "Réduire le secret à une simple politesse.",
      "Croire que le secret empêche de signaler une anomalie."
    ],
    relances: [
      "Un collègue vous demande un dossier : que faites-vous ?",
      "Que dites-vous à un proche qui vous interroge ?"
    ],
    motsCles: ["secret professionnel", "secret fiscal", "confidentialité", "données", "sanctions"],
    source: "Code pénal, art. 226-13 ; livre des procédures fiscales, art. L.103"
  },

  {
    id: "s-secret-fiscal",
    cat: 4,
    theme: "Le secret fiscal en pratique",
    statut: "probable",
    importance: "redhibitoire",
    question: "Un ami vous demande des informations sur un contribuable qu'il connaît. Que faites-vous ?",
    duree: 60,
    enjeu: "Mise en situation de déontologie : le jury attend un refus clair, immédiat et non négociable.",
    reponse: [
      "Je refuse tout de suite : « Je ne peux pas te répondre, ces informations sont couvertes par le secret professionnel. » Je ne consulte même pas le dossier : vérifier une donnée sans motif professionnel est déjà une faute.",
      "Je ne confirme rien, je ne commente pas la personne et, si l'ami insiste, je redis calmement non puis je change de sujet. Ce n'est pas un manque d'amitié, c'est une règle du métier.",
      "Une violation du secret fiscal expose à des **sanctions disciplinaires et pénales**. **La loyauté envers l'institution prime sur la familiarité.**"
    ],
    attentes: [
      "Un refus immédiat, sans justification détaillée ni exception.",
      "La conscience du caractère pénal de la violation."
    ],
    eviter: [
      "Répondre « je regarde mais je ne dis rien ».",
      "Minimiser en disant que ce n'est pas grave entre amis."
    ],
    relances: [
      "Et si la personne est en difficulté et que vous voulez aider ?",
      "Que faites-vous si un collègue insiste ?"
    ],
    motsCles: ["secret fiscal", "refus", "déontologie", "sanction", "loyauté"],
    source: "Obligations déontologiques des fonctionnaires ; secret fiscal"
  },

  {
    id: "s-reserve",
    cat: 4,
    theme: "Le devoir de réserve",
    statut: "probable",
    importance: "redhibitoire",
    question: "Qu'est-ce que le devoir de réserve ?",
    duree: 75,
    enjeu: "Notion souvent confondue avec la neutralité : le jury vérifie que vous savez la définir et l'appliquer.",
    reponse: [
      "Le devoir de réserve est l'obligation de **mesure dans l'expression publique** de ses opinions, surtout politiques, syndicales ou religieuses. Il protège la neutralité et la réputation de l'administration.",
      "Il ne supprime ni la liberté d'opinion ni l'engagement syndical : un agent peut voter, adhérer ou manifester. Mais il ne doit pas laisser croire qu'il parle au nom du service, ni attaquer publiquement l'institution ou sa hiérarchie.",
      "En pratique, je ne publie pas de propos politiques en me présentant comme agent de la DGFiP, et je réserve mes désaccords aux **circuits internes** : hiérarchie, représentants du personnel, recours."
    ],
    attentes: [
      "La distinction entre liberté d'opinion et expression publique.",
      "Une application concrète, notamment sur les réseaux sociaux."
    ],
    eviter: [
      "Dire que le fonctionnaire n'a pas le droit d'avoir d'opinion.",
      "Confondre réserve, secret et neutralité."
    ],
    relances: [
      "Un agent peut-il manifester ?",
      "Que diriez-vous sur les réseaux sociaux de votre travail ?"
    ],
    motsCles: ["réserve", "liberté d'opinion", "réseaux sociaux", "institution", "hiérarchie"],
    source: "Statut général des fonctionnaires ; obligations déontologiques"
  },

  {
    id: "s-neutralite",
    cat: 4,
    theme: "La neutralité",
    statut: "probable",
    importance: "redhibitoire",
    question: "Comment rester neutre face à un usager ?",
    duree: 75,
    enjeu: "Le jury évalue votre capacité à traiter tout le monde de la même façon, y compris quand l'usager est sympathique ou désagréable.",
    reponse: [
      "La neutralité, c'est **appliquer la même règle à tout le monde**, sans tenir compte des opinions, de l'origine, de la religion, du sexe, de l'âge ou de la situation sociale. On peut être courtois et attentif sans être froid.",
      "Concrètement, je ne donne pas de rendez-vous prioritaire à un usager insistant et je n'accélère pas un dossier pour un ami. Si un traitement particulier est justifié, c'est le **droit applicable** qui le prévoit, pas mon avis.",
      "Si l'usager me demande mon opinion politique ou religieuse, je réponds que ce n'est pas le sujet et je reviens à sa démarche."
    ],
    attentes: [
      "L'égalité de traitement, y compris dans les détails.",
      "Une distinction claire entre neutralité et froideur."
    ],
    eviter: [
      "Dire qu'on traite mieux les personnes polies.",
      "Donner son opinion personnelle sur un sujet politique."
    ],
    relances: [
      "Et si l'usager est un proche ?",
      "Comment refusez-vous sans être brutal ?"
    ],
    motsCles: ["neutralité", "égalité", "impartialité", "usagers", "discrétion"],
    source: "Statut général ; charte de déontologie du service public"
  },

  {
    id: "s-laicite",
    cat: 4,
    theme: "La laïcité",
    statut: "probable",
    importance: "redhibitoire",
    question: "Qu'est-ce que la laïcité dans un service public ?",
    duree: 75,
    enjeu: "Sujet sensible : le jury attend une définition juridique et une attitude professionnelle, pas un débat.",
    reponse: [
      "La laïcité garantit la **liberté de conscience** et l'égalité de tous devant le service public. L'État ne reconnaît ni ne subventionne aucun culte, et le service fonctionne sans tenir compte des convictions religieuses.",
      "Pour l'agent, c'est une **neutralité religieuse** : pas de signe religieux ostensible, pas de prosélytisme, pas de traitement différent selon la religion de l'usager. Pour l'usager, la liberté de conscience est garantie, dans les limites de l'ordre public.",
      "Si un usager demande un traitement particulier au nom de sa religion, j'applique la règle commune et j'explique calmement. Si un collègue fait du prosélytisme, j'en parle à ma hiérarchie."
    ],
    attentes: [
      "Liberté de conscience et neutralité du service.",
      "Une distinction claire entre agent et usager."
    ],
    eviter: [
      "Confondre laïcité et athéisme d'État.",
      "Entrer dans un débat théologique avec l'usager."
    ],
    relances: [
      "Un usager porte un signe religieux : que faites-vous ?",
      "Un collègue prie visiblement à l'accueil : que faites-vous ?"
    ],
    motsCles: ["laïcité", "neutralité", "liberté de conscience", "prosélytisme", "égalité"],
    source: "Loi de 1905 ; Constitution ; charte de la laïcité dans les services publics"
  },

  {
    id: "s-probite",
    cat: 4,
    theme: "La probité",
    statut: "probable",
    importance: "redhibitoire",
    question: "Qu'est-ce que la probité et pourquoi est-elle essentielle aux Finances publiques ?",
    duree: 75,
    enjeu: "Question de déontologie financière : le jury veut voir que vous comprenez les risques propres à une administration qui manipule de l'argent et des données.",
    reponse: [
      "La probité est l'obligation de **ne pas utiliser sa fonction pour un avantage personnel** et d'éviter tout conflit d'intérêts. Elle interdit les cadeaux, les commissions, les favoritismes et l'usage privé des moyens du service.",
      "Aux Finances publiques, elle est centrale : les agents traitent des données fiscales, des paiements et parfois des espèces. Accepter une enveloppe ou modifier un dossier pour un proche est une faute pénale qui détruit la confiance.",
      " En pratique, je refuse tout cadeau ou avantage, je signale un conflit d'intérêts et je ne touche pas à un dossier qui concerne un proche."
    ],
    attentes: [
      "Le lien entre probité, confiance et consentement à l'impôt.",
      "Des exemples concrets de refus et de signalement."
    ],
    eviter: [
      "Répondre que l'agent est honnête « par nature ».",
      "Minimiser les petits cadeaux."
    ],
    relances: [
      "Un usager vous offre une bouteille : que faites-vous ?",
      "Qu'est-ce qu'un conflit d'intérêts ?"
    ],
    motsCles: ["probité", "intégrité", "conflit d'intérêts", "cadeaux", "confiance"],
    source: "Statut général ; obligations déontologiques ; politique de prévention de la corruption"
  },

  {
    id: "s-equipe",
    cat: 4,
    theme: "Le travail en équipe",
    statut: "probable",
    importance: "importante",
    question: "Comment travaillez-vous en équipe ?",
    duree: 60,
    enjeu: "Le jury cherche une attitude concrète, pas une déclaration d'amour au collectif.",
    reponse: [
      "Je clarifie ma part : je sais ce que je dois faire, je le fais dans les délais et je préviens si je ne peux pas. Je partage l'information utile pour qu'un collègue puisse reprendre le dossier.",
      "J'aide un collègue en difficulté sans faire sa place, et je demande de l'aide assez tôt quand j'en ai besoin. Je respecte le travail de chacun et je ne commente pas les erreurs devant les usagers.",
      "En cas de désaccord, j'en parle d'abord à la personne. Si cela persiste et gêne le service, je passe par la hiérarchie."
    ],
    attentes: [
      "Une contribution personnelle claire et des relais.",
      "Une méthode de gestion des désaccords."
    ],
    eviter: [
      "« Je m'entends avec tout le monde » sans exemple.",
      "Dire qu'on préfère travailler seul."
    ],
    relances: [
      "Avez-vous déjà aidé un collègue en difficulté ?",
      "Que faites-vous si un collègue ne fait pas sa part ?"
    ],
    motsCles: ["équipe", "entraide", "transmission", "désaccord", "hiérarchie"],
    source: "Question classique d'entretien d'admission, catégorie C"
  },

  {
    id: "s-hierarchie",
    cat: 4,
    theme: "La relation hiérarchique",
    statut: "probable",
    importance: "importante",
    question: "Quelle est votre relation à la hiérarchie ?",
    duree: 60,
    enjeu: "Le jury vérifie que vous savez obéir sans être passif, et alerter sans être insubordonné.",
    reponse: [
      "Je considère la hiérarchie comme un **cadre de responsabilité** : elle fixe les priorités, contrôle la régularité et protège l'agent. Mon rôle est d'exécuter les instructions légitimes, de rendre compte et de signaler les difficultés à temps.",
      "Je ne suis pas passif : si je vois une erreur ou une difficulté, je le dis avec des faits et une proposition. Si une instruction me paraît contestable, je demande une explication et je propose une alternative, sans contourner la voie hiérarchique.",
      "Si l'ordre était **manifestement illégal**, comme modifier un dossier ou communiquer une donnée confidentielle, je ne l'exécuterais pas et je le signalerais."
    ],
    attentes: [
      "Loyauté, rendu compte et capacité d'alerte.",
      "La limite de l'ordre manifestement illégal."
    ],
    eviter: [
      "« J'obéis à tout » ou « je n'aime pas qu'on me donne des ordres ».",
      "Confondre respect hiérarchique et soumission aveugle."
    ],
    relances: [
      "Et si votre chef vous demande quelque chose d'illégal ?",
      "Comment signalez-vous une erreur de votre chef ?"
    ],
    motsCles: ["hiérarchie", "loyauté", "rendu compte", "alerte", "ordre illégal"],
    source: "Statut général ; obligations déontologiques"
  },

  {
    id: "s-initiative",
    cat: 4,
    theme: "L'initiative",
    statut: "probable",
    importance: "importante",
    question: "Savez-vous prendre des initiatives ?",
    duree: 60,
    enjeu: "Le jury veut une initiative cadrée, pas un goût du risque.",
    reponse: [
      "Oui, mais dans mon **périmètre**. Je distingue l'initiative qui améliore le service — proposer une organisation, préparer une réponse, anticiper un dossier — de la décision qui ne m'appartient pas.",
      "Par exemple, si des usagers posent toujours la même question, je propose à mon responsable une fiche d'information ou une phrase type. Je demande un accord avant de modifier une procédure.",
      " En cas d'urgence, j'agis dans les limites de ma fonction, puis je rends compte immédiatement."
    ],
    attentes: [
      "Une initiative concrète, améliorante et tracée.",
      "La conscience des limites de son niveau de responsabilité."
    ],
    eviter: [
      "« Je prends toujours des initiatives » sans cadre.",
      "« Je ne prends jamais d'initiative, je suis un exécutant »."
    ],
    relances: [
      "Donnez un exemple d'initiative que vous avez prise.",
      "Que faites-vous sans attendre votre chef ?"
    ],
    motsCles: ["initiative", "périmètre", "proposition", "urgence", "rendu compte"],
    source: "Question classique d'entretien d'admission, catégorie C"
  },

  {
    id: "s-stress",
    cat: 4,
    theme: "La gestion du stress",
    statut: "probable",
    importance: "importante",
    question: "Comment gérez-vous le stress ?",
    duree: 60,
    enjeu: "Le jury teste votre lucidité : le stress est normal, la question est ce que vous en faites.",
    reponse: [
      "Je commence par **identifier ce qui stresse** : une échéance, un usager, une erreur possible, une surcharge. Ensuite j'agis : je découpe la tâche, je demande une priorisation à ma hiérarchie ou je prépare mes réponses.",
      "Dans l'urgence, je reviens aux fondamentaux : sécuriser les personnes, ne pas décider hors cadre, noter les faits et alerter. **Les procédures écrites sont un appui**, pas une contrainte.",
      "Je sais aussi reconnaître mes limites : si la charge reste trop lourde, j'en parle à mon responsable plutôt que de tenir jusqu'à l'épuisement."
    ],
    attentes: [
      "Des techniques concrètes et un recours à la hiérarchie.",
      "La conscience que le stress ne justifie pas un écart de procédure."
    ],
    eviter: [
      "« Je ne suis jamais stressé ».",
      "Raconter une situation de burn-out sans recul."
    ],
    relances: [
      "Comment vous préparez-vous à un oral ?",
      "Que faites-vous la veille d'une échéance difficile ?"
    ],
    motsCles: ["stress", "priorisation", "procédure", "alerte", "équilibre"],
    source: "Guide ENFiP 2026, gestion du stress ; questions classiques"
  },

  {
    id: "s-priorites",
    cat: 4,
    theme: "Les priorités",
    statut: "probable",
    importance: "importante",
    question: "Comment gérez-vous plusieurs tâches en même temps ?",
    duree: 60,
    enjeu: "Le jury cherche une méthode de priorisation, pas une aptitude au multitâche.",
    reponse: [
      "Je liste ce qui est demandé, puis je classe selon l'échéance, l'impact pour l'usager et le risque juridique ou financier. Un usager qui attend au guichet passe avant un classement ; un délai légal passe avant une tâche de forme.",
      "Si deux urgences arrivent ensemble, je préviens ma hiérarchie pour qu'elle arbitre. Je note ce qui reste à faire pour ne rien oublier et pour que le service puisse reprendre le dossier.",
      "Je me méfie du multitâche : **je préfère finir une tâche courte, la tracer, puis passer à la suivante.**"
    ],
    attentes: [
      "Une méthode explicite de priorisation.",
      "La traçabilité et le recours à l'arbitrage hiérarchique."
    ],
    eviter: [
      "« Je fais tout en même temps ».",
      "Prioriser uniquement selon ce qui est le plus agréable."
    ],
    relances: [
      "Quelle tâche laisseriez-vous de côté ?",
      "Comment gérez-vous une file d'attente ?"
    ],
    motsCles: ["priorités", "échéance", "risque", "traçabilité", "arbitrage"],
    source: "Question classique d'entretien d'admission, catégorie C"
  },

  {
    id: "s-accueil",
    cat: 4,
    theme: "Les qualités de l'accueil",
    statut: "probable",
    importance: "redhibitoire",
    question: "Quelles qualités faut-il pour accueillir du public ?",
    duree: 60,
    enjeu: "Question simple en apparence : le jury attend des qualités incarnées, pas une liste abstraite.",
    reponse: [
      "Il faut d'abord de l'**écoute** : laisser la personne expliquer, reformuler, puis répondre. De la **clarté** : parler simplement, sans jargon, et dire l'étape suivante. Et de la **patience** : l'usager peut être stressé ou perdu avec le numérique.",
      "Il faut aussi de la **rigueur** : ne pas inventer une réponse, vérifier dans le dossier et tracer ce qui a été dit. Et de la **maîtrise de soi** : ne pas répondre à l'agressivité, savoir poser une limite et appeler un responsable.",
      "Enfin, la **discrétion** : l'accueil donne accès à des informations personnelles qu'on ne commente pas. Ces qualités s'apprennent avec l'expérience et les formations."
    ],
    attentes: [
      "Écoute, clarté, patience, rigueur, maîtrise de soi.",
      "La dimension de confidentialité de l'accueil."
    ],
    eviter: [
      "« Il faut aimer les gens », sans autre contenu.",
      "Oublier la rigueur et la traçabilité."
    ],
    relances: [
      "Laquelle de ces qualités vous manque le plus ?",
      "Comment progressez-vous sur ce point ?"
    ],
    motsCles: ["accueil", "écoute", "clarté", "patience", "discrétion"],
    source: "Fiches métiers DGFiP ; questions classiques d'admission"
  },

  {
    id: "s-conflit",
    cat: 4,
    theme: "Le conflit",
    statut: "probable",
    importance: "importante",
    question: "Comment réagissez-vous à un conflit avec un collègue ?",
    duree: 60,
    enjeu: "Le jury évalue votre maturité relationnelle et votre capacité à ne pas polluer le service.",
    reponse: [
      "Je commence par **baisser la tension** : je ne réponds pas à chaud et je propose de reparler à un moment calme, à l'écart des usagers. Un conflit devant un usager dégrade le service et l'image de l'administration.",
      "Ensuite, je cherche les faits : ce qui a été dit, ce qui a été fait, ce qui pose problème. J'écoute la version de l'autre et je reformule la mienne sans accuser.",
      "Si le désaccord persiste ou s'il s'agit d'un comportement inacceptable — insultes, harcèlement, discrimination — j'en informe ma hiérarchie, avec des faits et pas des rumeurs."
    ],
    attentes: [
      "Apaissement, faits, discussion directe puis hiérarchie.",
      "La distinction entre désaccord et comportement inacceptable."
    ],
    eviter: [
      "« Je ne réponds jamais, je laisse passer ».",
      "Raconter un conflit en désignant un coupable sans recul."
    ],
    relances: [
      "Avez-vous déjà dû alerter votre hiérarchie ?",
      "Comment protégez-vous l'usager d'un conflit interne ?"
    ],
    motsCles: ["conflit", "écoute", "faits", "hiérarchie", "usager"],
    source: "Question classique d'entretien d'admission, catégorie C"
  },

  {
    id: "s-erreur",
    cat: 4,
    theme: "L'erreur",
    statut: "probable",
    importance: "importante",
    question: "Comment réagissez-vous quand vous vous trompez ?",
    duree: 60,
    enjeu: "Le jury teste votre rapport à l'erreur dans une administration où une saisie peut avoir des conséquences financières.",
    reponse: [
      "Je le signale **immédiatement**, sans attendre de voir si cela se remarque. Une erreur connue tôt se corrige souvent ; une erreur cachée s'aggrave et devient un problème de confiance.",
      "Je décris les faits : ce que j'ai fait, sur quel dossier, à quelle date. Je propose une correction ou je demande à qui m'adresser, puis je vérifie qu'elle a bien été faite. Je n'accuse ni un collègue ni l'outil.",
      "Ensuite, j'en tire une leçon : vérifier deux fois une donnée sensible, demander une relecture en cas de doute."
    ],
    attentes: [
      "Signalement immédiat, faits, correction et suivi.",
      "Une leçon concrète pour éviter la répétition."
    ],
    eviter: [
      "« Cela ne m'arrive jamais ».",
      "Rejeter la faute sur l'outil ou sur un collègue."
    ],
    relances: [
      "Donnez un exemple d'erreur et de correction.",
      "Que faites-vous si l'erreur concerne un proche ?"
    ],
    motsCles: ["erreur", "signalement", "correction", "traçabilité", "professionnalisme"],
    source: "Question classique d'entretien d'admission, catégorie C"
  },

  {
    id: "s-valeurs-dgfip",
    cat: 4,
    theme: "Les valeurs de la DGFiP",
    statut: "probable",
    importance: "redhibitoire",
    question: "Quelles sont les valeurs de la DGFiP ?",
    duree: 75,
    enjeu: "Question de socle : le jury attend les valeurs du service public et la déontologie propre aux Finances publiques, reliées à votre comportement.",
    reponse: [
      "La DGFiP s'appuie sur les **valeurs du service public** : intérêt général, égalité de traitement, neutralité, laïcité, continuité et probité. Elle ajoute des exigences propres à sa mission : **secret professionnel, exemplarité fiscale** et interdiction de consulter les applications sans motif professionnel.",
      "En mots simples : **honnêteté** (dire la règle et ne pas se servir), **loyauté** (servir l'institution et signaler une anomalie) et **altruisme** (aider l'usager sans rien attendre en retour, sans juger sa situation).",
      "Ces valeurs se voient au quotidien : à l'accueil, dans la discrétion d'un dossier et dans le refus d'un cadeau ou d'un passe-droit."
    ],
    attentes: [
      "Citer des valeurs exactes : probité, neutralité, laïcité, secret professionnel, égalité, continuité.",
      "Les relier à des situations concrètes du service."
    ],
    eviter: [
      "Réciter une liste sans lien avec le métier.",
      "Confondre valeurs de la DGFiP et valeurs de la République seulement."
    ],
    relances: [
      "Qu'est-ce que la probité au quotidien ?",
      "Quelle valeur vous semble la plus difficile à tenir ?"
    ],
    motsCles: ["valeurs", "probité", "neutralité", "laïcité", "secret professionnel", "honnêteté", "loyauté", "altruisme"],
    source: "Rejoindre les Finances publiques, Valeurs et engagements sociaux, 2026 ; guide de déontologie DGFiP"
  },

  {
    id: "s-expliquer-technique",
    cat: 4,
    theme: "Expliquer un problème technique",
    statut: "probable",
    importance: "importante",
    question: "Comment expliquez-vous un problème technique à un collègue qui n'est pas informaticien ?",
    duree: 60,
    enjeu: "Le jury teste votre pédagogie et votre capacité à traduire un sujet technique en langage clair, comme face à un usager.",
    reponse: [
      "J'écoute d'abord ce que la personne constate, sans jargon : depuis quand, sur quel poste, ce qui a changé juste avant.",
      "J'explique ensuite avec **des mots simples et une seule action à la fois** : « essayez de redémarrer », « vérifiez ce câble ». Je confirme chaque étape et je traduis le technique : « le poste ne trouve plus le réseau » plutôt que « problème d'IP ».",
      "Si la panne dépasse mon périmètre, je préviens l'équipe technique et je dis à la personne **ce qui va se passer et sous quel délai**."
    ],
    attentes: [
      "Une méthode : écouter, simplifier, faire une chose à la fois.",
      "L'annonce d'un délai et d'une prise en charge."
    ],
    eviter: [
      "Employer des termes techniques sans les expliquer.",
      "Faire croire que le problème est résolu sans vérifier."
    ],
    relances: [
      "Et si la personne s'énerve ?",
      "Comment gardez-vous une trace de l'intervention ?"
    ],
    motsCles: ["pédagogie", "vulgarisation", "dépannage", "collègue", "information"],
    source: "Parcours personnel ; assistance utilisateur"
  },

  {
    id: "s-discretion-sg",
    cat: 4,
    theme: "La discrétion au secrétariat général",
    statut: "probable",
    importance: "importante",
    question: "Pourquoi la discrétion est-elle importante au secrétariat général, où passent tous les courriers ?",
    duree: 60,
    enjeu: "Le jury vérifie que vous avez compris qu'un poste de courrier donne accès à des informations personnelles.",
    reponse: [
      "Au secrétariat général passent **les courriers, les e-contacts et les réclamations de tous les usagers** : situations fiscales, adresses, état civil. J'ai accès à des informations que je n'ai aucun droit de commenter en dehors du service.",
      "Concrètement, je ne consulte un dossier que pour le traiter, je ne laisse pas un courrier ouvert sur un bureau et je ne raconte pas ce que j'ai lu. Le secret s'applique aussi **entre collègues**.",
      "La discrétion protège l'usager et la crédibilité du service. Si un document sensible est mal orienté ou égaré, je le signale tout de suite à ma hiérarchie."
    ],
    attentes: [
      "Le lien entre accès aux données et secret professionnel.",
      "Des gestes concrets de protection des documents."
    ],
    eviter: [
      "Réduire la discrétion à une question de politesse.",
      "Dire que le courrier « n'est pas confidentiel »."
    ],
    relances: [
      "Et si un collègue vous demande de feuilleter un dossier ?",
      "Comment stockez-vous les courriers ?"
    ],
    motsCles: ["discrétion", "secret professionnel", "courrier", "données", "usager"],
    source: "Code pénal, art. 226-13 ; Livre des procédures fiscales, art. L.103"
  },

  {
    id: "s-methode",
    cat: 4,
    theme: "La méthode au quotidien",
    statut: "probable",
    importance: "importante",
    question: "Vous dites être méthodique : comment restez-vous méthodique quand plusieurs demandes arrivent en même temps ?",
    duree: 60,
    enjeu: "Le jury demande une preuve : il attend une organisation concrète, pas une affirmation.",
    reponse: [
      "Je découpe chaque demande en **une trace écrite et un délai** : qui demande, quoi, pour quand, à qui c'est transmis. Un courrier ou un e-contact est enregistré et orienté le jour même.",
      "Je classe selon l'urgence réelle : un délai légal ou une audience passe avant une simple demande d'information. Si deux urgences arrivent ensemble, **je demande l'arbitrage de ma hiérarchie**.",
      "Je vérifie en fin de journée ce qui est traité et ce qui reste. C'est une méthode que j'ai apprise en informatique, où il faut tester et tracer chaque intervention."
    ],
    attentes: [
      "Des outils simples : trace, délai, priorité.",
      "Le recours à la hiérarchie en cas d'arbitrage."
    ],
    eviter: [
      "« Je fais tout en même temps » ou « je gère au feeling ».",
      "Promettre un délai qu'on ne peut pas tenir."
    ],
    relances: [
      "Quelle tâche laisseriez-vous de côté ?",
      "Que faites-vous si votre chef vous demande de changer l'ordre ?"
    ],
    motsCles: ["méthode", "organisation", "priorité", "trace", "hiérarchie"],
    source: "Parcours personnel ; savoir-être de l'agent C"
  }

]);
