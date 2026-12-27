/*
  BANQUE — catégorie 6 : Questions pièges et classiques (15 questions)
*/
window.BANQUE = (window.BANQUE || []).concat([

  {
    id: "q-impot",
    cat: 6,
    theme: "Le niveau de l'impôt",
    statut: "piege",
    importance: "importante",
    question: "L'impôt est-il trop élevé en France ?",
    duree: 60,
    enjeu: "Question politique déguisée : le jury teste votre capacité à ne pas prendre position au nom de l'administration.",
    reponse: [
      "Je ne juge pas le niveau de l'impôt : **ce n'est pas mon rôle**. Ce choix relève du Parlement et du débat démocratique.",
      "Si je suis recruté, j'applique la loi avec équité et je l'explique à l'usager. L'impôt finance les services publics et la solidarité.",
      "Si on me demande mon avis personnel, je réponds que je ne l'exprime pas au nom du service et je reviens à la situation de l'usager."
    ],
    attentes: [
      "Refus de prendre position politiquement, sans fuite.",
      "Recentrage sur l'application de la loi et l'égalité de traitement."
    ],
    eviter: [
      "Donner son opinion sur le gouvernement ou sur les riches.",
      "Répondre « oui, clairement » ou « non, pas du tout »."
    ],
    relances: [
      "Et si un usager vous dit qu'il paie trop ?",
      "Que répondez-vous à quelqu'un qui conteste l'impôt ?"
    ],
    motsCles: ["impôt", "neutralité", "débat démocratique", "égalité", "usager"],
    source: "Question piège classique ; obligations de neutralité"
  },

  {
    id: "q-postes",
    cat: 6,
    theme: "Les effectifs",
    statut: "piege",
    importance: "importante",
    question: "Que pensez-vous des suppressions de postes à la DGFiP ?",
    duree: 60,
    enjeu: "Sujet syndical et politique : le jury vérifie que vous savez en parler sans militantisme et sans nier la réalité.",
    reponse: [
      "Je sais que les effectifs de la DGFiP baissent depuis plusieurs années, avec la dématérialisation et la modernisation. Je ne le nie pas.",
      "Ces changements pèsent sur l'organisation et la charge des agents. Mon rôle de futur agent est de servir les usagers avec les moyens disponibles, de signaler les difficultés et de m'organiser avec l'équipe.",
      "Je ne suis pas là pour arbitrer une politique publique : **je sers les usagers et je respecte les règles**."
    ],
    attentes: [
      "Connaissance du contexte de modernisation, sans militantisme.",
      "Une posture professionnelle : servir avec les moyens donnés, alerter si besoin."
    ],
    eviter: [
      "Dénoncer le gouvernement ou reprendre un slogan syndical.",
      "Nier les suppressions de postes ou leurs conséquences."
    ],
    relances: [
      "Comment faites-vous face à une charge de travail élevée ?",
      "Que pensez-vous de la dématérialisation ?"
    ],
    motsCles: ["effectifs", "modernisation", "charge de travail", "neutralité", "service"],
    source: "Question piège classique ; contexte DGFiP 2026"
  },

  {
    id: "q-diplome",
    cat: 6,
    theme: "Le niveau de diplôme",
    statut: "piege",
    importance: "importante",
    question: "Vous êtes trop diplômé pour un poste de catégorie C, non ?",
    duree: 60,
    enjeu: "Le jury teste votre cohérence : la réponse doit expliquer le choix sans le justifier par l'échec.",
    reponse: [
      "Je ne vois pas mon diplôme comme un obstacle. **J'ai choisi ce concours pour le métier**, pas par défaut.",
      "Mon parcours m'a apporté la rigueur, la rédaction et la capacité à expliquer une règle. Le diplôme peut m'aider à progresser plus tard, par la formation et le concours interne.",
      "Je sais aussi ce que je dois apprendre : le fonctionnement concret d'un service, les outils et la relation avec un usager mécontent."
    ],
    attentes: [
      "Un choix assumé, pas une justification par l'échec.",
      "La conscience de ce qu'il reste à apprendre."
    ],
    eviter: [
      "« C'est mieux que rien » ou « je prends ce qu'il y a ».",
      "Insister sur son diplôme comme une supériorité."
    ],
    relances: [
      "Comptez-vous passer le concours interne rapidement ?",
      "Qu'est-ce qui vous fera rester ?"
    ],
    motsCles: ["diplôme", "catégorie C", "cohérence", "apprentissage", "évolution"],
    source: "Question piège classique, entretien catégorie C"
  },

  {
    id: "q-ennui",
    cat: 6,
    theme: "L'ennui",
    statut: "piege",
    importance: "importante",
    question: "Vous allez vous ennuyer dans un poste de catégorie C, non ?",
    duree: 60,
    enjeu: "Le jury vérifie votre représentation du travail réel et votre capacité à trouver de l'intérêt dans des tâches répétitives.",
    reponse: [
      "Je ne confonds pas routine et ennui. Enregistrer un courrier, vérifier une pièce ou répondre au téléphone demande de l'attention : **la répétition garantit l'égalité de traitement**.",
      "Ce qui m'intéresse, c'est le contact avec le public : chaque usager a une situation différente et il faut adapter l'explication.",
      "Si je m'ennuie, je demanderai à apprendre une tâche ou à suivre une formation."
    ],
    attentes: [
      "Une vision réaliste des tâches répétitives.",
      "Une initiative personnelle pour apprendre et varier."
    ],
    eviter: [
      "Nier la répétition ou promettre qu'on ne s'ennuiera jamais.",
      "Dire qu'on attend un poste plus intéressant."
    ],
    relances: [
      "Quelle tâche vous paraît la plus répétitive ?",
      "Comment apprend-on dans un service ?"
    ],
    motsCles: ["ennui", "routine", "rigueur", "curiosité", "formation"],
    source: "Question piège classique, entretien catégorie C"
  },

  {
    id: "q-statut",
    cat: 6,
    theme: "La sécurité de l'emploi",
    statut: "piege",
    importance: "importante",
    question: "Le statut de fonctionnaire, c'est surtout la sécurité de l'emploi, non ?",
    duree: 60,
    enjeu: "Le jury cherche à savoir si vous venez pour le statut ou pour le métier.",
    reponse: [
      "La sécurité de l'emploi compte, mais **ce n'est pas ma première raison**. Sinon, j'aurais choisi n'importe quel concours de la fonction publique.",
      "Ce qui m'attire, c'est le métier : servir les usagers, appliquer une règle commune et travailler en équipe. Le statut apporte aussi des obligations : neutralité, réserve, mobilité.",
      "Je sais que le statut ne dispense pas de faire ses preuves : il y a un stage, une évaluation et des formations."
    ],
    attentes: [
      "Le statut reconnu sans en faire la motivation principale.",
      "La connaissance des obligations et de l'évaluation."
    ],
    eviter: [
      "« C'est surtout la sécurité » comme réponse principale.",
      "Nier l'attrait du statut et jouer l'idéalisme."
    ],
    relances: [
      "Que pensez-vous de l'obligation de mobilité ?",
      "Que se passe-t-il pendant le stage ?"
    ],
    motsCles: ["statut", "sécurité", "obligations", "stage", "évaluation"],
    source: "Question piège classique ; statut général"
  },

  {
    id: "q-greves",
    cat: 6,
    theme: "Le droit de grève",
    statut: "piege",
    importance: "importante",
    question: "Que pensez-vous du droit de grève dans les services publics ?",
    duree: 60,
    enjeu: "Question politique : le jury attend une position juridique et professionnelle, pas une opinion partisane.",
    reponse: [
      "Le droit de grève est un **droit constitutionnel** des agents publics. Il s'exerce dans un cadre : préavis et continuité du service public.",
      "Si je suis agent, je respecte ce cadre et je ne commente pas les mouvements sociaux devant les usagers. **Mon opinion personnelle reste au-dehors du service.**",
      "Je sais aussi que le dialogue social existe : représentants du personnel, négociations et instances permettent d'exprimer les difficultés."
    ],
    attentes: [
      "La reconnaissance du droit et de ses limites.",
      "La distinction entre opinion personnelle et devoir de réserve."
    ],
    eviter: [
      "Prendre parti pour ou contre les grévistes.",
      "Promettre qu'on ne fera jamais grève."
    ],
    relances: [
      "Participeriez-vous à une grève ?",
      "Qu'est-ce que la continuité du service public ?"
    ],
    motsCles: ["grève", "droit", "continuité", "réserve", "dialogue social"],
    source: "Constitution ; statut général ; question piège classique"
  },

  {
    id: "q-fraude",
    cat: 6,
    theme: "La fraude",
    statut: "piege",
    importance: "importante",
    question: "Avez-vous déjà fraudé le fisc ?",
    duree: 45,
    enjeu: "Question déstabilisante : le jury teste votre sincérité et votre rapport à la règle.",
    reponse: [
      "Non. Je n'ai jamais dissimulé de revenus ni demandé une aide à laquelle je n'avais pas droit. Je déclare mes revenus et je paie ce que je dois.",
      "Si j'ai fait une erreur, je l'ai corrigée. **La différence entre l'erreur et la fraude, c'est l'intention** de se soustraire à l'impôt.",
      "Je comprends cette question : un agent des Finances publiques doit être irréprochable, car il manipule des données et applique des règles qu'il doit respecter lui-même."
    ],
    attentes: [
      "Une réponse claire et cohérente.",
      "La distinction entre erreur et fraude intentionnelle."
    ],
    eviter: [
      "Faire une confession inutile ou minimiser.",
      "Répondre par une leçon de morale."
    ],
    relances: [
      "Que pensez-vous de la fraude fiscale ?",
      "Que faites-vous si un proche vous demande un conseil pour ne pas payer ?"
    ],
    motsCles: ["fraude", "sincérité", "erreur", "intention", "exemplarité"],
    source: "Question piège classique ; déontologie"
  },

  {
    id: "q-defaut",
    cat: 6,
    theme: "Le défaut",
    statut: "piege",
    importance: "importante",
    question: "Quel est votre pire défaut ?",
    duree: 60,
    enjeu: "Le jury attend un défaut réel, analysé, avec une correction en cours. Pas un faux défaut.",
    reponse: [
      "Mon défaut est l'**impatience**. Quand une tâche traîne, j'ai tendance à vouloir la finir moi-même, quitte à empiéter sur le travail d'un collègue.",
      "J'ai changé : je vérifie d'abord si le collègue a besoin d'aide, je demande une priorisation à ma hiérarchie et j'accepte de ne pas tout contrôler.",
      "Je garde l'énergie, mais je la canalise."
    ],
    attentes: [
      "Un défaut crédible, avec un exemple et une correction.",
      "La lucidité sur l'effet du défaut sur l'équipe."
    ],
    eviter: [
      "« Je suis trop perfectionniste » ou « je travaille trop ».",
      "Un défaut disqualifiant pour le poste (violence, mensonge)."
    ],
    relances: [
      "Comment vos collègues le vivent-ils ?",
      "Sur quoi progressez-vous encore ?"
    ],
    motsCles: ["défaut", "lucidité", "correction", "équipe", "impatience"],
    source: "Question classique d'entretien d'admission"
  },

  {
    id: "q-critique",
    cat: 6,
    theme: "La critique",
    statut: "piege",
    importance: "importante",
    question: "Comment réagissez-vous à la critique ?",
    duree: 60,
    enjeu: "Le jury teste votre ego : un agent qui se braque ne peut pas travailler en équipe ni accueillir un retour d'usager.",
    reponse: [
      "Je demande un exemple précis et je vérifie les faits avant de répondre. Si la critique est justifiée, je corrige ; si elle me paraît injuste, je l'explique calmement.",
      "Avec un usager, la critique vise le service ou la règle, pas moi. Je l'écoute, je reformule et je réponds sur le fond."
    ],
    attentes: [
      "Écoute, demande de faits, correction ou explication calme.",
      "La distinction entre critique personnelle et critique du service."
    ],
    eviter: [
      "« Je prends tout très mal » ou « personne ne me critique ».",
      "Se justifier immédiatement sans écouter."
    ],
    relances: [
      "Donnez un exemple de critique reçue.",
      "Et si la critique est publique, devant l'équipe ?"
    ],
    motsCles: ["critique", "écoute", "correction", "ego", "usager"],
    source: "Question classique d'entretien d'admission"
  },

  {
    id: "q-chiffre",
    cat: 6,
    theme: "La pression du résultat",
    statut: "piege",
    importance: "importante",
    question: "Que faites-vous si votre chef vous demande de « faire du chiffre » au détriment de l'équité ?",
    duree: 60,
    enjeu: "Question éthique : le jury vérifie que vous distinguez performance légitime et pression abusive.",
    reponse: [
      "Je demande d'abord ce qui est attendu : un objectif de qualité ou de délai, ou une pression pour redresser à tout prix. **Un objectif de performance est légitime ; une consigne injuste ne l'est pas.**",
      "Je rappelle les règles : le contrôle repose sur des critères objectifs et chaque contribuable est traité équitablement. Je ne modifie pas un dossier et je ne signe pas un acte irrégulier.",
      "Si la pression persiste, je m'adresse au niveau supérieur."
    ],
    attentes: [
      "Distinction entre performance et pression abusive.",
      "Refus argumenté et recours hiérarchique."
    ],
    eviter: [
      "Répondre qu'on obéit toujours.",
      "Accuser la hiérarchie sans avoir cherché à comprendre."
    ],
    relances: [
      "Qu'est-ce qu'un objectif légitime ?",
      "Que faites-vous si l'ordre vient d'en haut ?"
    ],
    motsCles: ["performance", "équité", "contrôle", "pression", "éthique"],
    source: "Déontologie ; contrôle fiscal et égalité de traitement"
  },

  {
    id: "q-lenteur",
    cat: 6,
    theme: "La lenteur administrative",
    statut: "piege",
    importance: "importante",
    question: "L'administration est lente et paperassière, non ?",
    duree: 60,
    enjeu: "Question qui invite à critiquer son futur employeur : le jury attend une réponse nuancée et professionnelle.",
    reponse: [
      "Je comprends la gêne des usagers. **La lenteur apparente correspond souvent à des vérifications nécessaires** : régularité, contradictoire, protection des données.",
      "Tout n'est pas parfait, mais un agent peut agir : expliquer les étapes, donner un délai réaliste, ne pas redemander une pièce déjà fournie et tracer la demande.",
      "Si un usager se plaint, je reconnais la difficulté, j'explique ce qui est en cours et je donne un point de contact."
    ],
    attentes: [
      "Reconnaissance de la gêne de l'usager et explication du cadre.",
      "Des leviers concrets d'amélioration au niveau de l'agent."
    ],
    eviter: [
      "Critiquer ouvertement l'administration.",
      "Nier la lenteur et réciter un discours institutionnel."
    ],
    relances: [
      "Comment réduire les délais ?",
      "Que dites-vous à un usager qui attend depuis six mois ?"
    ],
    motsCles: ["lenteur", "paperasse", "délais", "simplification", "information"],
    source: "Question piège classique ; qualité de service DGFiP"
  },

  {
    id: "q-pourquoi-vous",
    cat: 6,
    theme: "Le choix du candidat",
    statut: "piege",
    importance: "redhibitoire",
    question: "Pourquoi vous plutôt qu'un autre candidat ?",
    duree: 60,
    enjeu: "Question de clôture : le jury attend une réponse confiante et concrète, sans comparaison arrogante.",
    reponse: [
      "Je ne connais pas les autres candidats, donc je ne me compare pas. **J'apporte de la fiabilité**, une capacité à comprendre une règle et à l'expliquer, et l'envie de servir les usagers.",
      "Mon parcours le montre : j'ai travaillé en équipe, au contact du public, et j'ai appris à m'organiser et à reconnaître une erreur.",
      "Je connais le cadre : secret professionnel, neutralité, travail en équipe. **Je viens pour construire un parcours dans la DGFiP**, avec la formation et l'expérience."
    ],
    attentes: [
      "Deux ou trois atouts prouvés par des exemples.",
      "Une connaissance du cadre et une projection dans la durée."
    ],
    eviter: [
      "Se déclarer meilleur que les autres candidats.",
      "Une liste de qualités sans preuve."
    ],
    relances: [
      "Quel est votre meilleur atout pour ce poste ?",
      "Qu'est-ce qui vous distingue d'un candidat expérimenté ?"
    ],
    motsCles: ["candidat", "atouts", "preuves", "fiabilité", "projection"],
    source: "Question de clôture fréquente, entretien catégorie C"
  },

  {
    id: "q-contractuel-concours",
    cat: 6,
    theme: "Contractuel et concours",
    statut: "piege",
    importance: "importante",
    question: "Vous êtes contractuel : vous n'avez pas vraiment besoin du concours pour rester, non ?",
    duree: 60,
    enjeu: "Question piège sur votre situation : le jury teste votre connaissance du statut et votre honnêteté.",
    reponse: [
      "Non, un contrat reste un contrat : il a une durée et un terme. **Seul le concours permet d'être nommé titulaire** et de construire une carrière dans la DGFiP.",
      "Mon contrat me permet de découvrir le service et d'y être utile. Je le vis comme une chance : je dois montrer par mon travail que je mérite d'y rester par le concours.",
      "Un renouvellement peut arriver, mais **ce n'est ni automatique ni un droit**. Je prépare donc le concours sérieusement."
    ],
    attentes: [
      "Connaître la différence entre contrat et statut.",
      "Ne pas laisser croire que le poste est acquis."
    ],
    eviter: [
      "« Oui, on va me garder de toute façon ».",
      "Donner l'impression de profiter d'une situation acquise."
    ],
    relances: [
      "Que se passe-t-il si votre contrat n'est pas renouvelé ?",
      "Pourquoi ne pas avoir passé le concours plus tôt ?"
    ],
    motsCles: ["contractuel", "concours", "titulaire", "statut", "mérite"],
    source: "Statut général des fonctionnaires ; parcours personnel"
  },

  {
    id: "q-informatique-ennui",
    cat: 6,
    theme: "L'informatique et l'ennui",
    statut: "piege",
    importance: "importante",
    question: "Vous venez de l'informatique : vous n'allez pas vous ennuyer dans un poste administratif ?",
    duree: 60,
    enjeu: "Question piège sur la cohérence de votre reconversion : le jury veut être rassuré sur votre motivation à durer.",
    reponse: [
      "Non, je cherche **un métier avec du sens et du contact**, pas la nouveauté technique permanente. Au SDIF, chaque courrier est une situation différente à comprendre, vérifier et orienter.",
      "Mes compétences informatiques restent un atout : je peux aider un usager à faire sa démarche en ligne ou aider un collègue en cas de difficulté.",
      "Si je m'ennuyais, ce serait un signe que je n'ai pas pris assez d'initiatives. **Je cherche des responsabilités et une équipe.**"
    ],
    attentes: [
      "Une motivation tournée vers le service et le contact.",
      "L'informatique présentée comme un atout transférable."
    ],
    eviter: [
      "« L'informatique me manque déjà ».",
      "Répondre sèchement ou paraître vexé."
    ],
    relances: [
      "Qu'est-ce qui vous plaît le plus dans les tâches administratives ?",
      "Comment utilisez-vous l'informatique dans votre poste actuel ?"
    ],
    motsCles: ["informatique", "ennui", "contact", "sens", "transversalité"],
    source: "Question classique d'entretien d'admission ; parcours personnel"
  },

  {
    id: "q-methodique-exemple",
    cat: 6,
    theme: "La preuve par l'exemple",
    statut: "piege",
    importance: "importante",
    question: "Vous dites être méthodique : donnez-moi un exemple précis.",
    duree: 75,
    enjeu: "Le jury piège ceux qui se vantent d'une qualité sans la prouver : il attend une scène vécue, pas une définition.",
    reponse: [
      "À la DISI Nord, je vérifiais les prises réseau d'un site avant le déploiement de la ToIP. Je suivais toujours le même ordre : **lire le plan, tester chaque prise, noter le résultat et étiqueter ce qui reste à reprendre**.",
      "Quand une prise était hors service, je la signalais à l'entreprise avec son numéro et je la contrôlais après réparation. Le site était livré sans mauvaise surprise et gardait une trace claire.",
      "Aujourd'hui, au secrétariat général, chaque demande est enregistrée, orientée et suivie."
    ],
    attentes: [
      "Un exemple vécu, avec un ordre d'actions vérifiable.",
      "Un résultat ou une trace concrète."
    ],
    eviter: [
      "Définir la méthode dans l'abstrait.",
      "Choisir un exemple qui ne vous appartient pas."
    ],
    relances: [
      "Quel a été le résultat ?",
      "Que feriez-vous différemment aujourd'hui ?"
    ],
    motsCles: ["exemple", "méthode", "vérification", "réseau", "preuve"],
    source: "Parcours personnel ; entretien d'admission"
  }

]);
