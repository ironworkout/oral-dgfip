/*
  BANQUE — catégorie 4 : Savoir-être et déontologie (19 questions)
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
      "Le secret professionnel interdit de **révéler les informations** apprises dans son travail : vie privée, situation fiscale, données personnelles.",
      "En matière fiscale, le **secret fiscal** le renforce sous peine de sanctions pénales et disciplinaires.",
      "Il s'applique aussi entre collègues. Il n'empêche pas de rendre compte à sa hiérarchie."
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
      "Je refuse tout de suite : « Ces informations sont couvertes par le secret professionnel. » Je ne consulte même pas le dossier : le faire sans motif professionnel est déjà une faute.",
      "Je ne confirme rien et, si l'ami insiste, je redis non puis je change de sujet.",
      "Une violation du secret fiscal expose à des **sanctions disciplinaires et pénales**. La loyauté envers l'institution prime sur la familiarité."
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
      "Le devoir de réserve est l'obligation de **mesure dans l'expression publique** de ses opinions, politiques, syndicales ou religieuses.",
      "Il ne supprime pas la liberté d'opinion : un agent peut voter, adhérer ou manifester. Il ne doit pas parler au nom du service ni attaquer publiquement l'institution.",
      "Je ne publie pas de propos politiques en me présentant comme agent de la DGFiP. Je réserve mes désaccords aux **circuits internes**."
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
      "Être neutre, c'est **appliquer la même règle à tous**, sans tenir compte des opinions, de l'origine, de la religion, du sexe, de l'âge ou de la situation sociale.",
      "Je ne donne pas de priorité à un usager insistant et je n'accélère pas un dossier pour un ami. Si un traitement particulier est prévu, c'est le **droit** qui le prévoit.",
      "Face à une question politique ou religieuse, je dis que ce n'est pas le sujet et je reviens à la démarche."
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
      "La laïcité garantit la **liberté de conscience** et l'égalité de tous devant le service public. L'État ne reconnaît ni ne subventionne aucun culte.",
      "Pour l'agent, c'est une **neutralité religieuse** : pas de signe religieux ostensible, pas de prosélytisme, pas de traitement différent selon la religion.",
      "Si un usager demande un traitement particulier au nom de sa religion, j'applique la règle commune. Si un collègue fait du prosélytisme, j'en parle à ma hiérarchie."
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
      "La probité interdit d'**utiliser sa fonction pour un avantage personnel** : cadeaux, commissions, favoritisme, usage privé des moyens du service.",
      "Aux Finances publiques, elle est vitale : les agents traitent des données fiscales, des paiements et parfois des espèces.",
      "Accepter une enveloppe ou modifier un dossier pour un proche est une **faute pénale**. Je refuse tout cadeau et je signale tout conflit d'intérêts."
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
      "Je fais ma part dans les délais et je préviens si je ne peux pas. Je partage l'information utile pour qu'un collègue puisse reprendre un dossier.",
      "J'aide un collègue sans faire sa place et je demande de l'aide assez tôt. Je ne commente pas les erreurs devant les usagers.",
      "En cas de désaccord, j'en parle d'abord à la personne. Si cela persiste, je passe par la hiérarchie."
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
      "La hiérarchie fixe les priorités, contrôle la régularité et protège l'agent. J'exécute les instructions légitimes et je rends compte.",
      "Si je vois une erreur, je le dis avec des faits et une proposition. Si une instruction me paraît contestable, j'en demande l'explication.",
      "Face à un ordre **manifestement illégal**, comme modifier un dossier ou révéler une donnée confidentielle, je ne l'exécute pas et je le signale."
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
      "Oui, dans mon **périmètre** : je propose, je prépare, j'anticipe, mais je ne prends pas les décisions qui ne m'appartiennent pas.",
      "Si des usagers posent toujours la même question, je propose à mon responsable une fiche d'information ou une phrase type.",
      "En cas d'urgence, j'agis dans les limites de ma fonction, puis je rends compte immédiatement."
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
      "Je **repère ce qui stresse** : une échéance, un usager, une erreur possible, une surcharge. Ensuite j'agis : je découpe la tâche ou je demande une priorisation.",
      "Dans l'urgence, je sécurise les personnes, je ne décide pas hors cadre, je note les faits et j'alerte. **Les procédures écrites sont un appui.**",
      "Si la charge reste trop lourde, j'en parle à mon responsable avant d'aller jusqu'à l'épuisement."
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
      "Je liste les demandes et je classe selon l'échéance, l'impact pour l'usager et le risque juridique ou financier.",
      "Un usager qui attend au guichet passe avant un classement ; un délai légal passe avant une tâche de forme.",
      "Si deux urgences arrivent ensemble, je demande l'arbitrage de ma hiérarchie. Je note ce qui reste et je **finis une tâche avant de passer à la suivante**."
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
      "Il faut de l'**écoute** : laisser la personne expliquer, reformuler, puis répondre. De la **clarté** : parler simplement et dire l'étape suivante.",
      "Il faut de la **patience** face à un usager stressé ou perdu avec le numérique. Et de la **maîtrise de soi** : ne pas répondre à l'agressivité, savoir appeler un responsable.",
      "Enfin, **rigueur** et **discrétion** : vérifier avant de répondre, tracer ce qui a été dit et ne pas commenter les informations personnelles."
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
      "Je **baisse la tension** : je ne réponds pas à chaud et je propose de reparler à un moment calme, à l'écart des usagers.",
      "Je cherche ensuite les faits : ce qui a été dit, ce qui a été fait. J'écoute l'autre et je reformule sans accuser.",
      "Si le désaccord persiste, j'informe ma hiérarchie avec des faits. Même chose pour des insultes, du harcèlement ou une discrimination."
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
      "Je le signale **immédiatement**, sans attendre de voir si cela se remarque. Une erreur cachée s'aggrave et devient un problème de confiance.",
      "Je décris les faits : ce que j'ai fait, sur quel dossier, à quelle date. Je propose ou je demande une correction, puis je vérifie qu'elle a été faite.",
      "Je n'accuse ni un collègue ni l'outil. Je retiens la leçon : vérifier deux fois une donnée sensible et demander une relecture en cas de doute."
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
      "La DGFiP s'appuie sur les **valeurs du service public** : intérêt général, égalité de traitement, neutralité, laïcité, continuité et probité.",
      "Elle ajoute des exigences propres : **secret professionnel, exemplarité fiscale** et interdiction de consulter les applications sans motif professionnel.",
      "En mots simples : **honnêteté** (dire la règle et ne pas se servir), **loyauté** (servir l'institution et signaler une anomalie) et **altruisme** (aider l'usager sans contrepartie)."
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
    id: "s-principes-dgfip",
    cat: 4,
    theme: "Les principes de la DGFiP",
    statut: "probable",
    importance: "redhibitoire",
    question: "Quels sont les principes déontologiques de la DGFiP ?",
    duree: 90,
    enjeu: "Question de socle : le jury attend chaque principe nommé et défini simplement, avec les exigences propres aux Finances publiques.",
    reponse: [
      "**Envers les usagers** : **neutralité** (ne pas manifester ses opinions politiques ou religieuses), **impartialité** (traiter sans préjugé ni lien personnel), **égalité de traitement** (même règle pour tous), **laïcité** (neutralité religieuse de l'agent, liberté de conscience de l'usager), **secret professionnel** (ne pas révéler les informations apprises dans ses fonctions) et **continuité** (le service fonctionne toujours).",
      "**Intégrité** : **probité** (honnêteté : ne pas utiliser sa fonction pour un avantage personnel, refuser les cadeaux et signaler un conflit d'intérêts), **dignité** (comportement irréprochable) et **exemplarité** (respecter les règles que l'on applique).",
      "**Envers l'administration** : **obéissance hiérarchique** (exécuter les instructions légitimes), **loyauté** (servir l'institution et signaler une anomalie), **devoir de réserve** (mesure dans l'expression publique) et **rendre compte** (informer sa hiérarchie).",
      "**Propres à la DGFiP** : **secret fiscal** (ne pas divulguer les données fiscales des usagers, sanctions pénales), **exemplarité fiscale** (respecter ses propres obligations fiscales) et **interdiction absolue de consulter les applications** sans motif professionnel."
    ],
    attentes: [
      "Chaque principe nommé et défini en une phrase.",
      "Les exigences propres à la DGFiP : secret fiscal, exemplarité fiscale, usage des applications."
    ],
    eviter: [
      "Réciter une liste sans définir.",
      "Oublier les principes envers l'administration ou les exigences propres à la DGFiP."
    ],
    relances: [
      "Quelle différence entre probité et intégrité ?",
      "Que signifie l'exemplarité en matière fiscale ?"
    ],
    motsCles: ["principes", "probité", "neutralité", "laïcité", "impartialité", "égalité de traitement", "secret professionnel", "réserve", "loyauté", "exemplarité fiscale"],
    source: "Guide de déontologie DGFiP ; mémo « Principes et valeurs du fonctionnaire » ; Rejoindre les Finances publiques, Valeurs et engagements sociaux, 2026"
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
      "J'écoute ce que la personne constate : depuis quand, sur quel poste, ce qui a changé juste avant.",
      "J'explique avec **des mots simples et une seule action à la fois** : « essayez de redémarrer », « vérifiez ce câble ». Je traduis : « le poste ne trouve plus le réseau » plutôt qu'« IP ».",
      "Si la panne dépasse mon périmètre, je préviens l'équipe technique et je dis **ce qui va se passer et sous quel délai**."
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
      "Au secrétariat général passent **les courriers, les e-contacts et les réclamations de tous les usagers** : situations fiscales, adresses, état civil.",
      "Je ne consulte un dossier que pour le traiter. Je ne laisse pas un courrier ouvert sur un bureau et je ne raconte pas ce que j'ai lu. Le secret s'applique aussi **entre collègues**.",
      "Si un document sensible est mal orienté ou égaré, je le signale tout de suite à ma hiérarchie."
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
      "Je note chaque demande avec **une trace et un délai** : qui, quoi, pour quand, à qui. Un courrier ou un e-contact est orienté le jour même.",
      "Je classe selon l'urgence : un délai légal ou une audience passe avant une demande d'information. Si deux urgences arrivent ensemble, **je demande l'arbitrage de ma hiérarchie**.",
      "Je vérifie en fin de journée ce qui est traité et ce qui reste. J'ai appris cette méthode en informatique : tester et tracer chaque intervention."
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
