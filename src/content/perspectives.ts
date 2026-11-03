import brand from "./brand.config.json";

export type PerspectiveParagraph = {
  text: string;
  source?: number;
  emphasis?: boolean;
};

export const perspective = {
  path: "/journal/ia-du-temps-gagne-a-la-valeur-creee",
  title: "Du temps gagné à la valeur créée.",
  subtitle:
    "L’IA fait gagner du temps. Pourquoi l’entreprise n’en voit-elle pas toujours les résultats ?",
  description:
    "Entre productivité individuelle et performance opérationnelle, comment transformer les gains de temps de l’IA en résultats utiles pour l’entreprise ?",
  introduction:
    "Entre un collaborateur qui travaille plus vite et une entreprise qui fonctionne mieux, il reste un travail d’organisation. C’est là que se joue une partie essentielle de la valeur de l’IA.",
  author: "Dorian Labry",
  authorRole: `Managing Director — ${brand.name}`,
  edition: "01",
  editionDate: "2026-10",
  editionLabel: "Octobre 2026",
  pdf: "/publications/caraaios-perspectives-01-du-temps-gagne-a-la-valeur-creee.pdf",
  pdfLabel: "PDF · 4 pages · 1,6 Mo",
  cover: "/images/perspectives/du-temps-gagne-a-la-valeur-creee.webp",
  socialImage: "/images/perspectives/du-temps-gagne-a-la-valeur-creee-social.png",
  takeaways: [
    "Accélérer une tâche ne suffit pas à améliorer le processus complet.",
    "Un premier périmètre maîtrisé permet d’avancer sans tout reconstruire.",
    "La valeur se mesure dans les délais, la qualité et les résultats réellement utilisables.",
  ],
} as const;

export const openingParagraphs: readonly PerspectiveParagraph[] = [
  {
    text: "Imaginez une équipe commerciale qui prépare ses revues clients. Grâce à l’IA, la rédaction des commentaires devient plus rapide et les présentations plus faciles à produire. Pourtant, les rendez-vous se préparent toujours dans l’urgence.",
  },
  {
    text: "Il faut encore récupérer les données dans plusieurs logiciels, vérifier les chiffres, retrouver les bons documents et attendre une validation.",
  },
  {
    text: "Dans cet exemple, l’outil a amélioré une tâche. Il n’a pas encore amélioré l’ensemble du processus.",
    emphasis: true,
  },
  {
    text: "Cette distinction aide à lire les résultats de l’enquête McKinsey publiée en août 2026.",
  },
  {
    text: "Parmi les répondants utilisant l’IA dans leur travail, 80 % déclarent qu’elle améliore leur productivité. Mais, à l’échelle des organisations, 37 % des répondants lui attribuent une contribution positive au résultat opérationnel, l’EBIT. Le rapport précise toutefois que des bénéfices existent dans certaines fonctions même lorsqu’ils ne sont pas encore visibles au niveau financier global.",
    source: 1,
  },
  {
    text: "Il ne faut donc y voir ni une preuve que l’IA ne fonctionne pas, ni la promesse qu’un gain individuel se transformera automatiquement en rentabilité. La question est plus concrète : qu’est-ce qui doit changer dans l’organisation pour que le temps gagné produise un résultat utile ?",
  },
];

export const perspectiveSections: readonly {
  id: string;
  title: string;
  shortTitle: string;
  paragraphs: readonly PerspectiveParagraph[];
}[] = [
  {
    id: "regarder-le-processus",
    title: "La tâche n’est pas toujours le bon niveau d’analyse",
    shortTitle: "Regarder le processus complet",
    paragraphs: [
      {
        text: "Pour décider d’un investissement, nous proposons de regarder le parcours complet d’un dossier, d’une demande ou d’un reporting. Où commence le travail ? Quelles informations faut-il réunir ? Qui intervient ? Quelles vérifications sont nécessaires ? À quel moment le résultat peut-il réellement être utilisé ?",
      },
      {
        text: "Reprenons notre revue client. Réduire le temps de rédaction a peu d’effet sur sa date de livraison si la collecte des données reste bloquée pendant deux jours. À l’inverse, une meilleure circulation de l’information peut rendre l’analyse disponible plus tôt, même sans générer une ligne de texte supplémentaire.",
      },
      {
        text: "Le sujet n’est donc pas seulement la vitesse d’exécution. C’est aussi la coordination entre les étapes, la qualité des informations transmises et la capacité à traiter les exceptions.",
      },
      {
        text: "Cette lecture rejoint l’enquête Deloitte sur les Global Business Services de 2025 : les organisations étudiées associent leurs investissements technologiques à l’amélioration des processus, à leur standardisation et à une responsabilité mieux définie de bout en bout.",
        source: 2,
      },
      {
        text: `Pour ${brand.name}, l’unité de valeur à privilégier n’est pas le nombre d’outils installés. C’est un résultat opérationnel qui arrive au bon moment, avec un niveau de qualité connu et un responsable identifié.`,
        emphasis: true,
      },
    ],
  },
  {
    id: "preparer-les-operations",
    title: "Préparer les opérations sans tout reconstruire",
    shortTitle: "Avancer sans tout reconstruire",
    paragraphs: [
      {
        text: "Parler de données, de processus et d’architecture peut donner l’impression qu’il faudrait lancer un grand programme de transformation avant de bénéficier de l’IA. Ce n’est pas notre approche.",
      },
      {
        text: "Une entreprise n’a pas besoin d’atteindre une maturité parfaite. Elle a besoin d’un premier périmètre suffisamment maîtrisé pour obtenir un résultat fiable.",
        emphasis: true,
      },
      {
        text: "Pour un reporting mensuel, cela peut consister à clarifier les sources, harmoniser quelques règles de calcul, rendre visibles les données manquantes et désigner la personne qui valide la diffusion.",
      },
      {
        text: "Pour une équipe commerciale, ce sera peut-être mettre de l’ordre dans les documents de référence avant de les rendre consultables par un assistant.",
      },
      {
        text: "Le diagnostic sert précisément à distinguer ce qui doit être corrigé de ce qui peut être conservé. Un ERP en place, un CRM utilisé ou un tableur bien construit ne sont pas des obstacles à éliminer par principe. Ils peuvent constituer le point de départ.",
      },
      {
        text: "Nous cherchons à éviter deux extrêmes : ajouter de l’IA sur un fonctionnement que personne ne maîtrise, ou repousser tout usage utile jusqu’à la fin d’une refonte générale.",
      },
    ],
  },
  {
    id: "automatisation-et-ia",
    title: "L’automatisation et l’IA ne rendent pas le même service",
    shortTitle: "Donner à chaque outil son rôle",
    paragraphs: [
      {
        text: "Dans un reporting, additionner des montants, appliquer une règle de marge ou contrôler une période relève d’une logique explicite. Notre préférence est de conserver ces opérations dans des traitements déterministes, dont les règles peuvent être vérifiées.",
      },
      {
        text: "L’IA peut intervenir ailleurs : proposer une synthèse, rapprocher une demande de documents pertinents ou préparer des pistes d’analyse à partir d’informations validées.",
      },
      {
        text: "Dans cette architecture, elle ne devient pas la source officielle des chiffres et ne remplace pas le responsable qui les interprète.",
      },
      {
        text: "Ce choix n’est pas une réserve envers l’IA. Il consiste à attribuer à chaque composant un rôle adapté. Anthropic recommande d’ailleurs de rechercher la solution la plus simple qui réponde au besoin, et de n’introduire davantage de complexité agentique que lorsqu’elle apporte un bénéfice réel.",
        source: 3,
      },
    ],
  },
  {
    id: "mesurer-la-valeur",
    title: "Mesurer ce qui change vraiment",
    shortTitle: "Mesurer la valeur créée",
    paragraphs: [
      {
        text: "Avant de transformer un processus, nous voulons savoir comment il fonctionne aujourd’hui. Combien de temps humain mobilise-t-il ? Quel délai sépare la demande du résultat ? Combien de corrections impose-t-il ? Que se passe-t-il lorsque la personne qui le connaît le mieux est absente ?",
      },
      {
        text: "Après le déploiement, la comparaison doit inclure le travail qui reste : préparation des données, relecture, traitement des exceptions et maintenance. Un brouillon produit en trente secondes n’est pas un livrable terminé s’il exige ensuite une longue vérification.",
      },
      {
        text: "Nous distinguons également la capacité libérée des économies de trésorerie. Des heures récupérées peuvent permettre de mieux suivre les clients, de traiter davantage de dossiers ou de réduire un retard.",
      },
      {
        text: "Elles ne deviennent une économie financière que si une dépense est effectivement évitée ou réduite. C’est un raisonnement économique à expliciter, pas un pourcentage à promettre.",
        emphasis: true,
      },
      {
        text: "Les coûts de fonctionnement méritent la même attention. Le rapport McKinsey de 2026 indique qu’environ un répondant sur cinq voit l’usage de l’IA limité par ces coûts. Ils doivent donc être examinés pendant la conception, pas seulement après le lancement.",
        source: 5,
      },
    ],
  },
  {
    id: "relier-au-travail-reel",
    title: "Relier la technologie au travail réel",
    shortTitle: "Partir d’une opération réelle",
    paragraphs: [
      {
        text: `Chez ${brand.name}, nous concevons l’adoption de l’IA comme une continuité entre conseil, intégration et fonctionnement quotidien. Comprendre le processus, clarifier les règles, connecter les sources autorisées, construire les contrôles et accompagner l’équipe font partie du même travail.`,
      },
      {
        text: "Notre ambition n’est pas de mettre de l’IA partout. Elle est de rendre vos opérations capables d’en tirer une valeur sans complexité excessive ni coûts cachés.",
      },
      {
        text: "La première conversation n’a donc pas besoin de commencer par le choix d’un modèle. Elle peut commencer par votre dernier reporting, une demande client ou un dossier qui a pris trop de temps. C’est souvent un meilleur point de départ pour décider de ce qu’il faut réellement changer.",
      },
    ],
  },
];

const mckinseyUrl =
  "https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai";

export const perspectiveSources = [
  {
    id: 1,
    title: "McKinsey — The state of AI in 2026: On the road to ROI",
    url: mckinseyUrl,
    details:
      "Août 2026, p. 11–12. Enquête déclarative conduite du 4 mai au 8 juin 2026 auprès de 1 719 participants dans 97 pays ; les questions sur les usages individuels et les résultats organisationnels portent sur des périmètres différents. Méthodologie p. 30.",
  },
  {
    id: 2,
    title: "Deloitte — 2025 Global Business Services Survey",
    url: "https://www.deloitte.com/hu/en/services/consulting/perspectives/deloitte-global-business-services-survey-2025.html",
    details: "2025, p. 5. Enquête menée au troisième et au quatrième trimestre 2024.",
  },
  {
    id: 3,
    title: "Anthropic — Building effective agents",
    url: "https://www.anthropic.com/engineering/building-effective-agents",
    details:
      "19 décembre 2024, p. 2. Conseil d’architecture issu de l’expérience de l’éditeur, et non étude causale.",
  },
  {
    id: 4,
    title: "McKinsey — The state of AI in 2026: On the road to ROI",
    url: mckinseyUrl,
    details:
      "P. 18–19. Les « high performers » déclarent attribuer au moins 5 % de leur EBIT à l’IA et en retirer une valeur significative. Association observée, non preuve de causalité.",
  },
  {
    id: 5,
    title: "McKinsey — The state of AI in 2026: On the road to ROI",
    url: mckinseyUrl,
    details: "P. 15. Repère sur les coûts de fonctionnement de l’IA.",
  },
  {
    id: 6,
    title:
      "Deloitte — State of AI in the Life Sciences and Health Care Industry: The untapped edge",
    details:
      "Mars 2026, figures 2 et 3, p. 10–11. Échantillon sectoriel : 378 répondants. Enquête d’août–septembre 2025. Référence bibliographique de la tribune PDF.",
  },
] as const;

export const aiBenefits = [
  { label: "Productivité / efficacité", observed: 71, expected: 56 },
  { label: "Réduction des coûts", observed: 44, expected: 62 },
  { label: "Relation client", observed: 30, expected: 59 },
  { label: "Revenus", observed: 18, expected: 77 },
] as const;

export const transformationLevels = [
  { value: 35, label: "Peu ou pas de changement" },
  { value: 29, label: "Refonte de processus clés" },
  { value: 35, label: "Transformation profonde" },
] as const;

const articleText = [
  perspective.introduction,
  ...openingParagraphs.map(({ text }) => text),
  ...perspectiveSections.flatMap(({ title, paragraphs }) => [
    title,
    ...paragraphs.map(({ text }) => text),
  ]),
].join(" ");

export const perspectiveReadingMinutes = Math.ceil(articleText.split(/\s+/u).length / 220);

export const perspectivePromoCopy = {
  fr: {
    eyebrow: "Perspectives · N° 01",
    title: perspective.title,
    body: perspective.subtitle,
    read: "Lire la tribune",
    time: `${perspectiveReadingMinutes} min de lecture`,
    language: "Tribune",
    methodLink: "Lire notre tribune sur la valeur opérationnelle de l’IA",
  },
  en: {
    eyebrow: "Perspectives · No. 01 · French edition",
    title: perspective.title,
    body: "AI saves time. Why doesn’t the business always see the results? Our perspective on turning individual productivity into operational value.",
    read: "Read the article (FR)",
    time: `${perspectiveReadingMinutes} min read`,
    language: "Article in French",
    methodLink: "Read our perspective on operational value from AI (in French)",
  },
} as const;
