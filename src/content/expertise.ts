import type { Locale } from "@/lib/locale";

const pillars = {
  "data-strategy-foundations": { title: "Data Strategy & Foundations", icon: "database" },
  "agentic-ai": { title: "Agentic AI", icon: "zap" },
  "ai-adoption-enablement": { title: "AI Adoption & Enablement", icon: "chart" },
} as const;

type PillarId = keyof typeof pillars;

type Expertise = (typeof pillars)[PillarId] & {
  readonly id: PillarId;
  readonly body: string;
  readonly linkLabel: string;
  readonly statement: string;
  readonly description: string;
  readonly principle: string;
  readonly capabilities: readonly { readonly name: string; readonly description: string }[];
};

export const expertiseByLocale = {
  fr: [
    {
      ...pillars["data-strategy-foundations"],
      id: "data-strategy-foundations",
      body: "Transformer vos données en actif stratégique. Fiabiliser, structurer et valoriser votre patrimoine informationnel pour construire les fondations de votre transformation.",
      linkLabel: "Découvrir l’expertise Data Strategy & Foundations",
      statement: "De la matière première à l’actif stratégique.",
      description:
        "Nous définissons votre stratégie de données et structurons les informations nécessaires à vos opérations, à l’analyse et aux usages IA. Nous partons des besoins métier pour déterminer quelles données fiabiliser, quels contrôles appliquer et quelle architecture mettre en place.",
      principle:
        "La valeur des données dépend de leur qualité et de leur capacité à être exploitées. Nous adaptons l’intervention à vos usages, à votre maturité et à la valeur attendue.",
      capabilities: [
        {
          name: "Stratégie et maturité data",
          description:
            "Cartographier le patrimoine de données, évaluer la maturité et la préparation aux usages IA, puis établir une feuille de route à partir des priorités métier.",
        },
        {
          name: "Qualité et validation des données",
          description:
            "Profiler, nettoyer et réconcilier les données. Définir les règles de validation en entrée, automatiser les contrôles de cohérence et traiter les causes des anomalies.",
        },
        {
          name: "Architecture et intégration",
          description:
            "Cartographier les flux et relier les sources utiles, des CRM et ERP aux applications métier, bases, documents et API. Choisir les pipelines ETL ou ELT et l’architecture analytique adaptés, jusqu’à l’entrepôt de données lorsque l’usage le justifie.",
        },
        {
          name: "Modélisation et ingénierie des connaissances",
          description:
            "Modéliser les données métier, harmoniser les définitions et les indicateurs, structurer les référentiels et la documentation qui fournissent leur contexte aux systèmes IA.",
        },
        {
          name: "Gouvernance et DataOps",
          description:
            "Établir les responsabilités, les règles d’accès et la traçabilité. Documenter les traitements, superviser les pipelines et maintenir les contrôles de qualité dans le temps.",
        },
        {
          name: "Valorisation et analyse",
          description:
            "Consolider les données pour le reporting, la BI, l’analyse de performance, la prévision et la détection d’anomalies. Préparer des données fiables pour les décisions et les usages IA.",
        },
      ],
    },
    {
      ...pillars["agentic-ai"],
      id: "agentic-ai",
      body: "Concevoir, implémenter et déployer des systèmes intelligents intégrés à vos opérations, avec une approche rigoureuse de l’évaluation, de la gouvernance et de la mise en production.",
      linkLabel: "Découvrir l’expertise Agentic AI",
      statement: "De la conception à la mise en production de systèmes intelligents.",
      description:
        "Nous concevons, implémentons et déployons des systèmes d’IA intégrés à vos processus, à vos données et à vos outils. Nous choisissons le niveau d’autonomie en fonction du besoin métier, des risques et des possibilités de supervision.",
      principle:
        "L’évaluation guide la conception, accompagne les mises en production et se poursuit en exploitation. Les critères métier servent à décider ce que le système peut faire et dans quelles conditions.",
      capabilities: [
        {
          name: "Conception et architecture IA",
          description:
            "Cadrer les usages et leur faisabilité économique et technique. Comparer les modèles et les approches génératives, déterministes, automatisées ou hybrides.",
        },
        {
          name: "Ingénierie des systèmes agentiques",
          description:
            "Développer des agents, copilotes et assistants spécialisés, seuls ou orchestrés. Les relier aux outils métier via API ou MCP et leur donner accès aux connaissances utiles, par exemple avec une recherche documentaire (RAG).",
        },
        {
          name: "Évaluation et tests",
          description:
            "Définir les critères de réussite, les jeux de données et les scénarios représentatifs. Tester les réponses, l’exécution des tâches et les intégrations à chaque évolution. Mesurer la robustesse, les coûts et la latence, avec validation humaine lorsque nécessaire.",
        },
        {
          name: "Gouvernance et gestion des risques",
          description:
            "Encadrer les permissions et les actions, protéger les données, sécuriser l’accès aux outils et aux sources, tracer les décisions et prévoir les points de validation ou de reprise humaine.",
        },
        {
          name: "Déploiement et exploitation (LLMOps)",
          description:
            "Intégrer les systèmes à votre environnement cloud, local ou hybride. Versionner les configurations, superviser la production, prévoir la gestion des incidents et les mécanismes de repli, maîtriser les coûts et assurer la maintenance.",
        },
      ],
    },
    {
      ...pillars["ai-adoption-enablement"],
      id: "ai-adoption-enablement",
      body: "Travailler au plus près de vos équipes pour identifier les usages pertinents, développer leurs compétences et intégrer durablement l’IA dans leurs pratiques.",
      linkLabel: "Découvrir l’expertise AI Adoption & Enablement",
      statement: "Faire de l’intelligence artificielle une capacité de l’organisation.",
      description:
        "Nous associons conseil métier, développement des compétences et expérimentation pour intégrer durablement l’IA dans le travail. Les dirigeants et les équipes participent à l’identification des usages et à l’appropriation des solutions.",
      principle:
        "L’adoption se construit avec les utilisateurs dès le cadrage. Leurs pratiques guident la conception, puis l’usage réel guide les ajustements et le transfert de compétences.",
      capabilities: [
        {
          name: "Acculturation et développement des compétences",
          description:
            "Former dirigeants et collaborateurs aux capacités, limites et risques de l’IA. Développer les compétences adaptées aux décisions et aux tâches de chaque fonction.",
        },
        {
          name: "Identification des usages",
          description:
            "Observer les pratiques et animer des ateliers avec les équipes. Qualifier les opportunités et prioriser les cas d’usage selon leur valeur, leurs risques et leur faisabilité.",
        },
        {
          name: "Conseil et ingénierie de proximité",
          description:
            "Dans l’esprit des Forward Deployed Engineers, nous travaillons aux côtés des utilisateurs pour comprendre leurs contraintes, expérimenter dans leur environnement et ajuster les solutions avec eux.",
        },
        {
          name: "Conduite du changement et adoption",
          description:
            "Intégrer les usages aux processus, documenter les pratiques, désigner les référents et mesurer l’adoption effective. Transférer progressivement les compétences et les responsabilités.",
        },
        {
          name: "Déploiement des plateformes IA d’entreprise",
          description:
            "Configurer les environnements de travail, raccorder les outils collaboratifs, définir la gouvernance des usages et accompagner les utilisateurs dans la durée.",
        },
      ],
    },
  ],
  en: [
    {
      ...pillars["data-strategy-foundations"],
      id: "data-strategy-foundations",
      body: "Turn your data into a strategic asset. Improve its quality, structure it and put it to work as the foundation for your transformation.",
      linkLabel: "Explore Data Strategy & Foundations",
      statement: "From raw data to a strategic asset.",
      description:
        "We define your data strategy and structure the information your operations, analytics and AI use cases depend on. We start with business needs to determine which data to improve, which controls to apply and what architecture to put in place.",
      principle:
        "Data creates value when it is reliable and usable. We adapt the work to your needs, maturity and expected value.",
      capabilities: [
        {
          name: "Data strategy & readiness",
          description:
            "Map your data assets, assess data maturity and AI readiness, and build a roadmap around business priorities.",
        },
        {
          name: "Data quality & validation",
          description:
            "Profile, clean and reconcile data. Set input validation rules, automate consistency checks and address the causes of anomalies.",
        },
        {
          name: "Data architecture & integration",
          description:
            "Map data flows and connect the sources that matter, from CRM and ERP systems to business applications, databases, documents and APIs. Choose suitable ETL or ELT pipelines and analytical architectures, including a data warehouse where warranted.",
        },
        {
          name: "Data modeling & knowledge engineering",
          description:
            "Model business data, align definitions and metrics, and structure reference data and documentation to give AI systems the context they need.",
        },
        {
          name: "Data governance & DataOps",
          description:
            "Set responsibilities, access rules and traceability requirements. Document transformations, monitor pipelines and maintain quality controls over time.",
        },
        {
          name: "Data activation & analytics",
          description:
            "Consolidate data for reporting, business intelligence, performance analysis, forecasting and anomaly detection. Prepare reliable data for decisions and AI use cases.",
        },
      ],
    },
    {
      ...pillars["agentic-ai"],
      id: "agentic-ai",
      body: "Design, implement and deploy intelligent systems within your operations, with rigorous evaluation, governance and production practices.",
      linkLabel: "Explore Agentic AI",
      statement: "Intelligent systems from design to production.",
      description:
        "We design, implement and deploy AI systems within your processes, data and tools. The business need, operational risks and available oversight determine how much autonomy is appropriate.",
      principle:
        "Evaluation guides design, informs each release and continues in production. Business criteria determine what the system is ready to do and under which conditions.",
      capabilities: [
        {
          name: "AI solution design & architecture",
          description:
            "Scope use cases and assess technical and economic feasibility. Compare models and generative, deterministic, automated or hybrid approaches.",
        },
        {
          name: "Agentic systems engineering",
          description:
            "Build agents, copilots and specialized assistants, individually or in coordinated workflows. Connect them to business tools through APIs or MCP and to relevant knowledge, for example through retrieval-augmented generation (RAG).",
        },
        {
          name: "AI evaluation & testing",
          description:
            "Define success criteria, datasets and representative scenarios. Test response quality, task execution and integrations at each change to catch regressions. Measure robustness, cost and latency, with human validation where needed.",
        },
        {
          name: "AI governance & risk management",
          description:
            "Set permissions and action boundaries, protect data, secure access to tools and sources, record decisions and define when people approve or take over.",
        },
        {
          name: "AI deployment & LLMOps",
          description:
            "Integrate systems into your cloud, on-premises or hybrid environment. Version configurations, monitor production and plan for incidents, fallback, operating costs and maintenance.",
        },
      ],
    },
    {
      ...pillars["ai-adoption-enablement"],
      id: "ai-adoption-enablement",
      body: "Work alongside your teams to identify relevant uses for AI, build their skills and make it part of how they work.",
      linkLabel: "Explore AI Adoption & Enablement",
      statement: "Make AI an organizational capability.",
      description:
        "We combine business advisory, skills development and hands-on experimentation to embed AI in day-to-day work. Leaders and teams help identify where it can make a difference and learn to take ownership of the solutions.",
      principle:
        "Adoption starts with users during scoping. Their practices guide design, and actual usage informs refinements and skills transfer.",
      capabilities: [
        {
          name: "AI literacy & capability building",
          description:
            "Help leaders and staff understand AI capabilities, limitations and risks. Build skills for the specific decisions and tasks of each function.",
        },
        {
          name: "Use case discovery",
          description:
            "Observe day-to-day work and run workshops with teams. Qualify opportunities and prioritize use cases by value, risk and feasibility.",
        },
        {
          name: "Forward deployed approach",
          description:
            "Inspired by the work of Forward Deployed Engineers, we work alongside users to understand their constraints, test ideas in their environment and refine solutions with them.",
        },
        {
          name: "Change management & adoption",
          description:
            "Embed new practices into existing processes, document them, assign owners and measure actual adoption. Transfer skills and responsibilities progressively.",
        },
        {
          name: "Enterprise AI enablement",
          description:
            "Configure workspaces, connect collaboration tools, define governance for AI use and provide ongoing support to users.",
        },
      ],
    },
  ],
} as const satisfies Record<Locale, readonly Expertise[]>;

export const expertisePageByLocale = {
  fr: {
    title: "Conseil et ingénierie Data & IA",
    body: "Nos expertises couvrent la structuration de votre patrimoine de données, l’ingénierie de systèmes intelligents et l’adoption de l’IA par vos équipes.",
    mediaAlt: "Un espace de travail partagé, postes et documents prêts.",
    expertiseTitle: "Trois expertises complémentaires",
    expertiseIntro:
      "Nous mobilisons chaque expertise selon vos besoins et votre maturité. Une mission peut porter sur un enjeu précis ou associer plusieurs domaines.",
    reporting: {
      title: "Reporting Operations",
      body: "Nous fiabilisons les chaînes de reporting récurrentes, de la consolidation des sources à la diffusion des livrables. Les règles de calcul, les validations et la traçabilité des périodes s’intègrent à la chaîne de production.",
      link: "Voir la réalisation sur le reporting partenaires",
    },
  },
  en: {
    title: "Data & AI advisory and engineering",
    body: "Our expertise spans structuring your data assets, engineering intelligent systems and helping teams adopt AI in their work.",
    mediaAlt: "A shared workspace with desks and documents ready.",
    expertiseTitle: "Three complementary areas of expertise",
    expertiseIntro:
      "We bring in the expertise that fits your needs and maturity. An engagement can focus on a specific issue or bring several areas together.",
    reporting: {
      title: "Reporting Operations",
      body: "We make recurring reporting more reliable, from consolidating sources to distributing deliverables. Calculation rules, approvals and period-level traceability are built into the reporting process.",
      link: "See the partner reporting case",
    },
  },
} as const;
