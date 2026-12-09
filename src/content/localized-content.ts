import { useI18n } from "@/lib/i18n-context";

import brand from "./brand.config.json";
import { claudeCertification as certificationFr, openAiPartner } from "./credentials";
import { faqItems as faqItemsFr } from "./faq";
import { operationExamples as operationExamplesFr } from "./operation-examples";
import evidenceFr from "./operational-evidence.json";
import { journalEntries as journalEntriesFr } from "./projects";
import {
  crew as crewFr,
  deliverySteps as deliveryStepsFr,
  engagements as engagementsFr,
  featuredCase as featuredCaseFr,
  governancePrinciples as governancePrinciplesFr,
} from "./site-content";
import { illustrativeStatus, useCases as useCasesFr } from "./use-cases";

/** Photos attached to the three illustrative operations and the three delivery stages. */
const exampleImages = {
  request: "/images/editorial/laptop-focus.webp",
  reporting: "/images/editorial/chart-review.webp",
  decision: "/images/editorial/office-desk.webp",
} as const;

const deliveryImages = [
  "/images/editorial/facade-garden.webp",
  "/images/editorial/forest-road.webp",
  "/images/editorial/operations-room-v2.webp",
] as const;

/**
 * Every string the site renders, in both languages. The French editorial
 * modules are the source of truth; the English block mirrors them.
 * Pages read this through useLocalizedContent(); the router loaders read it
 * through getLocalizedContent() to build <head>.
 */
const content = {
  fr: {
    common: {
      skipToContent: "Aller au contenu",
      homeLabel: "accueil",
      mainNavigation: "Navigation principale",
      mobileNavigation: "Navigation mobile",
      footerNavigation: "Navigation de pied de page",
      menu: "Menu",
      contactCta: "Parlons de votre projet",
      journal: "Journal",
      contact: "Contact",
      legal: "Mentions légales",
      privacy: "Confidentialité",
      brandCategory: brand.category,
      legalLine: "est une marque de travail portée par",
      rightsReserved: "Tous droits réservés.",
      languageLabel: "Choisir la langue",
      socialLabel: "Réseaux sociaux",
    },
    navigation: [
      { label: "Expertise", to: "/work" },
      { label: "Réalisations", to: "/realisations" },
      { label: "Approche", to: "/methode" },
      { label: "À propos", to: "/a-propos" },
      { label: "Journal", to: "/journal" },
    ],
    hero: {
      title: "De la donnée à l’intelligence opérationnelle.",
      intro:
        "Nous accompagnons les entreprises dans leur transformation par la donnée et l’intelligence artificielle.",
      body: "De la structuration de votre patrimoine informationnel au déploiement de systèmes intelligents et à leur adoption par vos équipes, nous associons conseil et ingénierie pour transformer vos capacités opérationnelles.",
      primaryCta: "Parlons de votre projet",
      secondaryCta: "Voir les réalisations",
      mediaAlt: "Des tours de bureaux vues en contre-plongée.",
    },
    home: {
      expertise: {
        title: "Trois expertises. Une même ambition de transformation.",
        body: "Nous mobilisons chaque expertise selon vos besoins, votre maturité et les résultats attendus.",
      },
      work: {
        eyebrow: "Notre expertise, en pratique",
        title: ["Le travail entre vos outils.", "Enfin relié."],
        intro:
          "Un email à traiter, un rapport à produire, une décision à préparer. Voici comment l’opération peut avancer.",
        link: "Voir les six cas d’usage",
        illustrative: "Exemples illustratifs",
      },
      human: {
        title: "L’IA se juge à l’usage.",
        body: "Nous partons du travail des équipes, des données disponibles et du résultat à atteindre. Quand des règles métier suffisent, nous les privilégions. Si l’IA apporte un bénéfice, nous l’évaluons sur des situations réelles.",
        alt: "Une personne relit des documents à son bureau.",
        cta: "Voir l’approche",
      },
      evidence: {
        eyebrow: "Pourquoi commencer par l’opération",
        title: "Le problème se voit dans les chiffres.",
        intro:
          "Trouver l’information, relier les outils, rendre l’IA utile : le même besoin de continuité opérationnelle.",
        disclaimer: evidenceFr.disclaimer,
        studyScope: "Périmètre des études",
        sources: evidenceFr.sources,
        metrics: evidenceFr.metrics,
      },
      faq: {
        eyebrow: "Avant de démarrer",
        title: ["Les questions utiles."],
        previous: "Question précédente",
        next: "Question suivante",
        items: faqItemsFr,
      },
      delivery: {
        eyebrow: "Notre façon de livrer",
        title: ["Du terrain", "à la production."],
        link: "Voir l’approche et les livrables",
        deliverable: "Livrable",
        items: deliveryStepsFr.map((step, index) => ({
          ...step,
          image: deliveryImages[index] ?? deliveryImages[0],
        })),
      },
      cta: {
        title: ["Quel objectif souhaitez-vous atteindre", "avec la donnée ou l’IA ?"],
        body: "Présentez-nous votre contexte et le résultat attendu. Nous examinerons ensemble le bon périmètre et les conditions de réussite.",
        action: "Décrire votre projet",
      },
    },
    examples: operationExamplesFr.map((example) => ({
      ...example,
      image: exampleImages[example.id],
    })),
    casesPage: {
      eyebrow: "Réalisations",
      title: ["La Data et l’IA", "dans les opérations."],
      body: "Découvrez une réalisation client en Reporting Operations et des exemples qui illustrent l’intégration des données, l’automatisation et les usages des agents IA.",
      mediaAlt: "Plusieurs mains examinent des graphiques imprimés.",
      featuredCase: featuredCaseFr,
      labels: {
        before: "Avant",
        context: "Contexte",
        execution: "Exécution",
        intelligence: "Intelligence",
        humanControl: "Contrôle humain",
        outcome: "Résultat observé",
        targetOutcome: "Résultat visé",
        examples: "Exemples",
        steps: "Comment l’opération avance",
      },
      examplesEyebrow: "Exemples illustratifs",
      examplesTitle: ["Le travail entre vos outils.", "Enfin relié."],
      examplesIntro:
        "Un email à traiter, un rapport à produire, une décision à préparer. Voici comment l’opération peut avancer.",
      situationsEyebrow: "Situations fréquentes",
      situationsTitle: ["Les situations où nous intervenons."],
      situationsBody:
        "Derrière chacune, nous cherchons la rupture entre les outils, les données, les personnes et les décisions. Ouvrez celle qui ressemble à votre quotidien.",
      situationsDisclaimer: "Cas d’usage illustratifs · les résultats décrits sont des objectifs.",
      illustrativeStatus,
      publicationEyebrow: "Publication des résultats",
      publicationTitle: "Des preuves documentées, publiées avec accord.",
      publicationBody:
        "Nous ne publions que les métriques validées et anonymisées. Les données sensibles restent confidentielles.",
      bannerTitle: "Quel sujet souhaitez-vous traiter dans vos opérations ?",
      bannerCta: "Décrire votre projet",
    },
    cases: useCasesFr,
    methodPage: {
      eyebrow: "Approche",
      title: ["Du diagnostic", "à l’industrialisation."],
      body: "Nous partons de vos objectifs et du travail des équipes, éprouvons la solution dans votre environnement et accompagnons sa mise en production.",
      methodEyebrow: "Notre méthode",
      methodTitle: "Diagnostic → Pilote → Industrialisation",
      aside:
        "Les résultats du diagnostic et du pilote guident les décisions d’investissement et de déploiement.",
      mediaAlt: "Végétation luxuriante devant une façade vitrée.",
      steps: engagementsFr.map((step) => ({ id: step.index, ...step })),
      scopeEyebrow: "Ce que nous construisons avec vous",
      scopeTitle: "La valeur, les risques et les usages guident chaque étape.",
      scopeBody:
        "Nous suivons les résultats, réévaluons les risques et associons les utilisateurs dès le cadrage. Leurs retours éclairent les choix de conception, le déploiement et le suivi de l’adoption.",
      governanceEyebrow: "Gouvernance",
      governanceTitle: "L’autonomie se définit avant de se déployer.",
      governanceBody:
        "Nous définissons le niveau d’autonomie en fonction du besoin métier, des risques et de la capacité des équipes à superviser le système.",
      governancePrinciples: governancePrinciplesFr,
    },
    about: {
      eyebrow: "Le collectif",
      title: ["Conseil et ingénierie", "pour la Data et l’IA."],
      body: "Caraaios est un cabinet de conseil et d’ingénierie en transformation Data & IA. Un responsable de mission est votre interlocuteur et mobilise les compétences adaptées à votre projet.",
      mediaLabel: crewFr.responsibilities,
      mediaAlt: "Deux personnes cartographient une opération sur des documents imprimés.",
      modelEyebrow: "Le modèle",
      modelTitle: "Un interlocuteur clair, les expertises utiles au bon moment.",
      roles: [
        {
          id: "client",
          title: "Le client",
          body: "Il apporte le contexte, les priorités, les règles métier et la validation du résultat.",
        },
        {
          id: "lead",
          title: "Le responsable de mission",
          body: "Il porte la relation, le périmètre, la coordination et le résultat tout au long de la mission.",
        },
        {
          id: "collectif",
          title: "Le collectif",
          body: "Nous mobilisons les compétences utiles au moment où le workflow les exige, sans imposer une équipe standardisée.",
        },
      ],
      team: crewFr.team,
      engineering:
        "L’expérience de notre direction en ingénierie financière, finance quantitative, gestion des risques et transformation des chaînes de production de l’information nourrit notre pratique. Elle se traduit par des exigences précises en matière de qualité des données en entrée, de modélisation, de contrôles de cohérence, de validation des résultats et de performance.",
      credential: {
        eyebrow: "Certification technique",
        title: `${certificationFr.title} — ${certificationFr.level}`,
        body: certificationFr.scope,
        alt: "Badge Claude Certified Developer — Foundations",
      },
      recognitions: {
        eyebrow: "Reconnaissances et engagements",
        title: "Des expertises reconnues, une méthode vérifiable.",
        intro:
          "Caraaios est OpenAI Select Partner. La certification Claude Certified Developer — Foundations atteste de compétences techniques appliquées à nos prestations. Voici ce que ces reconnaissances signifient pour les solutions que nous livrons.",
        homeLinkLabel: "Découvrir nos reconnaissances et nos engagements",
        partnerLabel: "Partenariat OpenAI",
        partnerTitle: openAiPartner.title,
        partnerAlt: "Badge officiel OpenAI Select Partner",
        partnerBody:
          "Caraaios est OpenAI Select Partner et fait partie de l’OpenAI Partner Network. Nous travaillons avec OpenAI pour aider les organisations à concevoir, déployer et faire évoluer des solutions d’IA de manière responsable et efficace.",
        partnerLink: "Découvrir l’OpenAI Partner Network",
        certificationLabel: "Certification technique",
        certificationTitle: `${certificationFr.title} — ${certificationFr.level}`,
        certificationBody:
          "La certification Claude Certified Developer — Foundations atteste, à l’issue d’un examen surveillé, la capacité à concevoir, intégrer et livrer des applications et agents de production avec Claude. Elle couvre l’API Claude, Claude Code, les outils personnalisés, les serveurs MCP, l’ingénierie du contexte, l’évaluation, le débogage et la sécurité. Dans nos prestations, nous appliquons ces compétences pour construire des solutions testées, sécurisées, documentées et maintenables.",
        certificationLink: "Vérifier le badge sur Credly",
        commitmentsTitle: "Ce que nous nous engageons à faire avec vous",
        commitments: [
          {
            title: "Partir de votre opération",
            body: "Comprendre le travail réel, définir un périmètre clair et convenir d’une mesure de départ avant de choisir les outils.",
          },
          {
            title: "Évaluer et gouverner les systèmes",
            body: "Limiter les données et les accès, prévoir les validations humaines et tester les situations normales comme les échecs.",
          },
          {
            title: "Rendre le résultat transmissible",
            body: "Documenter les règles, les traces et les responsabilités pour que votre équipe puisse suivre et reprendre le système.",
          },
        ],
      },
      legalTitle: "Cadre juridique",
      legalText: "est porté par",
      publicRecord: "Consulter la fiche publique",
      publicRecordUrl: "https://annuaire-entreprises.data.gouv.fr/entreprise/943812297",
    },
    contactPage: {
      introEyebrow: "Premier échange",
      introAlt: "Une route sinueuse traverse une forêt, vue du ciel.",
      introTitle: "Parlons de votre projet Data & IA.",
      introBody:
        "Indiquez-nous vos objectifs, les données ou outils concernés et les équipes impliquées. Nous examinerons les enjeux et les conditions d’un premier périmètre de travail.",
      sectionEyebrow: "Avant de parler de solution",
      sectionTitle: "Ce qui nous aide à comprendre votre contexte.",
      bullets: [
        "L’objectif métier et le résultat que vous souhaitez mesurer",
        "Les données, outils et processus concernés",
        "Les équipes impliquées et leurs pratiques actuelles",
        "Les contraintes, risques ou échéances à prendre en compte",
      ],
    },
    journalPage: {
      introEyebrow: "Le Journal",
      introAlt: "Une personne concentrée travaille sur son ordinateur portable.",
      introTitle: "Perspectives et retours de terrain.",
      introBody:
        "Nos tribunes sur la valeur opérationnelle de l’IA, et ce que nos pilotes nous apprennent sur le travail réel.",
      lesson: "Ce que le pilote a montré",
      limitation: "Limite",
    },
    legalPage: {
      introEyebrow: "Informations légales",
      introTitle: "Mentions légales",
      introBody:
        "Cette page rassemble les informations vérifiées disponibles pour la version de travail du site.",
      publisher: "Éditeur",
      publisherBody: "est une marque de travail au statut provisoire.",
      publicationDirector: "Responsable de publication",
      contactHosting: "Coordonnées et hébergement",
      contactHostingBody:
        "L’adresse légale à afficher et l’identité de l’hébergeur doivent être validées avant la publication définitive. Aucune adresse personnelle n’est inventée ou exposée dans cette version de travail.",
      contents: "Contenus",
      contentsBody:
        "Les cas d’usage illustratifs sont identifiés comme tels. Les expériences professionnelles des membres du collectif ne constituent pas une liste de clients de la structure.",
    },
    privacyPage: {
      introEyebrow: "Confidentialité",
      introTitle: "Limiter les données dès le premier échange.",
      introBody:
        "Le formulaire demande uniquement les informations nécessaires pour comprendre un processus et préparer une prise de contact.",
      controller: "Responsable du traitement",
      requested: "Informations demandées",
      requestedBody:
        "Nom, fonction, organisation, email professionnel, description du processus, outils concernés et conséquence du dysfonctionnement.",
      purpose: "Finalité",
      purposeBody:
        "Examiner la demande, préparer l’échange et répondre à la personne qui l’a transmise. Les contenus ne doivent inclure aucune donnée client, pièce sensible, identifiant ou secret d’affaires.",
      retention: "Formulaire et conservation",
      retentionBody:
        "Le formulaire ne confirme une réception qu’après réponse positive de la destination configurée. La destination, la durée de conservation et le canal d’exercice des droits doivent être validés avant son activation publique.",
      analytics: "Mesure d’audience",
      analyticsBody:
        "Aucun outil d’analytics ou traceur marketing non nécessaire n’est intégré à cette version.",
    },
    component: {
      readCase: "Voir la réalisation",
      readArticle: "Lire l’article",
      credentialAlt: "Badge Claude Certified Developer — Foundations",
    },
    form: {
      genericError: "Vérifiez les champs.",
      deliveryError:
        "La réception n’a pas pu être confirmée. Votre demande n’est pas considérée comme envoyée.",
      name: "Prénom et nom",
      namePlaceholder: "Votre nom",
      email: "Email professionnel",
      emailPlaceholder: "vous@entreprise.fr",
      company: "Entreprise",
      companyPlaceholder: "Votre organisation",
      role: "Fonction",
      rolePlaceholder: "Votre rôle",
      process: "Quel projet ou besoin souhaitez-vous nous présenter ?",
      processPlaceholder: "Décrivez le contexte, les équipes concernées et la situation actuelle.",
      tools: "Quels outils ou données sont concernés ?",
      toolsPlaceholder: "Excel, Google Workspace, CRM, ERP, base métier…",
      impact: "Quel résultat souhaitez-vous obtenir ?",
      impactPlaceholder: "Données plus fiables, meilleur suivi, adoption par les équipes…",
      honeypot: "Ne pas remplir ce champ",
      consent:
        "J’accepte que ces informations soient utilisées uniquement pour examiner ma demande et préparer un échange.",
      privacy:
        "N’envoyez aucune donnée client, pièce comptable, information personnelle sensible, identifiant ou secret d’affaires dans ce formulaire.",
      submitting: "Envoi en cours",
      submit: "Envoyer la demande",
      reference: "Référence",
      success: "Votre demande a bien été reçue. Nous reviendrons vers vous après l’avoir examinée.",
      serverErrors: {
        rejected: "La demande n’a pas pu être vérifiée. Rechargez la page puis réessayez.",
        not_configured:
          "Le formulaire n’est pas encore relié à sa destination. Votre demande n’a pas été envoyée.",
        configuration_error:
          "Le formulaire est momentanément indisponible. Votre demande n’a pas été envoyée.",
        delivery_failed:
          "La destination n’a pas confirmé la réception. Votre demande n’est pas considérée comme envoyée.",
        delivery_error:
          "La réception n’a pas pu être confirmée. Votre demande n’est pas considérée comme envoyée.",
      },
    },
    journalEntries: journalEntriesFr,
    partner: openAiPartner,
    certification: certificationFr,
  },
  en: {
    common: {
      skipToContent: "Skip to content",
      homeLabel: "home",
      mainNavigation: "Main navigation",
      mobileNavigation: "Mobile navigation",
      footerNavigation: "Footer navigation",
      menu: "Menu",
      contactCta: "Discuss your project",
      journal: "Journal",
      contact: "Contact",
      legal: "Legal notice",
      privacy: "Privacy",
      brandCategory: "Data & AI transformation consulting and engineering",
      legalLine: "is a working brand operated by",
      rightsReserved: "All rights reserved.",
      languageLabel: "Choose language",
      socialLabel: "Social networks",
    },
    navigation: [
      { label: "Expertise", to: "/work" },
      { label: "Work", to: "/realisations" },
      { label: "Approach", to: "/methode" },
      { label: "About", to: "/a-propos" },
      { label: "Journal", to: "/journal" },
    ],
    hero: {
      title: brand.tagline,
      intro: "We help businesses transform through data and artificial intelligence.",
      body: "From structuring your data assets to deploying intelligent systems and helping teams adopt them, we combine consulting and engineering to change what your operations can do.",
      primaryCta: "Discuss your project",
      secondaryCta: "Explore our work",
      mediaAlt: "Office towers seen from below.",
    },
    home: {
      expertise: {
        title: "Three areas of expertise. One ambition for transformation.",
        body: "We bring in the expertise that fits your needs, maturity and expected outcomes.",
      },
      work: {
        eyebrow: "Our expertise, in practice",
        title: ["The work between your tools.", "Finally connected."],
        intro:
          "An email to process, a report to produce, a decision to prepare. Here is how the operation can move forward.",
        link: "See all six use cases",
        illustrative: "Illustrative examples",
      },
      human: {
        title: "AI earns its place in practice.",
        body: "We start with how teams work, the data they have and the outcome they need. We use business rules where they suffice and evaluate AI against real scenarios where it can add value.",
        alt: "A person reviewing documents at a desk.",
        cta: "See our approach",
      },
      evidence: {
        eyebrow: "Why start with the operation",
        title: "The problem shows up in the numbers.",
        intro:
          "Finding information, connecting tools and making AI useful all require the same operational continuity.",
        disclaimer: "External studies, not client results or promised gains.",
        studyScope: "Study scope",
        sources: [
          {
            ...evidenceFr.sources[0],
            scope:
              "31,000 full-time workers across 31 markets, surveyed in February–March 2023. The figure covers their reported difficulty with spending too much time searching for information.",
          },
          {
            ...evidenceFr.sources[1],
            scope:
              "2025 Connectivity Benchmark: 1,050 IT leaders across nine countries, surveyed in October–November 2024. Organizations have at least 1,000 employees; these results do not specifically describe small and medium-sized businesses.",
          },
        ],
        metrics: [
          {
            ...evidenceFr.metrics[0],
            title: "Information still takes too long to find.",
            description:
              "of surveyed workers say they spend too much time searching for information.",
          },
          {
            ...evidenceFr.metrics[1],
            title: "Systems remain difficult to connect.",
            description:
              "of surveyed IT leaders report challenges integrating data across systems.",
          },
          {
            ...evidenceFr.metrics[2],
            title: "AI depends on this foundation.",
            description:
              "of surveyed organizations cite data integration as a major barrier to AI adoption.",
          },
        ],
      },
      faq: {
        eyebrow: "Before we begin",
        title: ["Useful questions."],
        previous: "Previous question",
        next: "Next question",
        items: [
          {
            question: "When is AI the right choice?",
            answer:
              "We weigh the expected benefit against cost, reliability and operational risk. Depending on the task, we may recommend business rules, automation, AI or a combination.",
          },
          {
            question: "Do we need to replace our existing tools?",
            answer:
              "We start with the systems you use. We connect the relevant data and propose changes where they improve quality, access or reliability.",
          },
          {
            question: "Where should we start?",
            answer:
              "It depends on your priority: making data reliable, deploying an AI system or helping teams adopt it. The three areas can be used independently or together.",
          },
          {
            question: "Can the system act on its own?",
            answer:
              "Only within the boundaries defined with you. It can prepare an action, execute an authorized task, request approval or hand the case to a person. Sensitive decisions retain a clearly identified owner.",
          },
          {
            question: "How do you measure value?",
            answer:
              "We agree on an operational or financial baseline at the outset. During the pilot, we compare results against it and check how teams use the solution.",
          },
          {
            question: "Do you work with internal IT teams?",
            answer:
              "Yes. We involve IT and business teams early to agree on architecture, access, controls and who will own the solution.",
          },
          {
            question: "What happens after production deployment?",
            answer:
              "We monitor reliability, cost and adoption, address incidents and document how the solution works. We help your teams take ownership and improve it.",
          },
        ],
      },
      delivery: {
        eyebrow: "How we deliver",
        title: ["From the field", "to production."],
        link: "See our approach and deliverables",
        deliverable: "Deliverable",
        items: [
          {
            index: "01",
            title: "Diagnostic",
            body: "We review your goals, data and current practices to identify opportunities and risks.",
            deliverable: "A priority scope and a baseline",
            image: deliveryImages[0],
          },
          {
            index: "02",
            title: "Pilot",
            body: "We validate the data we need and evaluate an initial solution with its users.",
            deliverable: "A solution tested against agreed criteria",
            image: deliveryImages[1],
          },
          {
            index: "03",
            title: "Industrialization",
            body: "We integrate the solution into production, set up monitoring and help teams take it on.",
            deliverable: "A monitored system your teams can run",
            image: deliveryImages[2],
          },
        ],
      },
      cta: {
        title: ["What do you want to achieve", "with data or AI?"],
        body: "Tell us about your context and the outcome you want. Together, we will identify where to start and what it will take.",
        action: "Describe your project",
      },
    },
    examples: [
      {
        id: "request",
        label: "Client request",
        before:
          "An email arrives. The team must find the record, understand the request and follow up with the right person.",
        steps: [
          {
            title: "Find the record",
            body: "CRM brings together the client, history, documents and owner.",
          },
          {
            title: "Move the work forward",
            body: "The system creates the task, synchronizes status and passes on the documents.",
          },
          {
            title: "Understand the request",
            body: "An agent qualifies the message and prepares the next authorized action.",
          },
        ],
        humanControl: "An out-of-scope request returns to the owner with its context.",
        outcome: "A request tracked through to resolution.",
        image: exampleImages.request,
      },
      {
        id: "reporting",
        label: "Reporting",
        before:
          "Every month, the same data moves from file to file and everything must be checked again.",
        steps: [
          {
            title: "Set the source of truth",
            body: "Periods, versions and calculation rules are attached to the same reference.",
          },
          {
            title: "Produce and control",
            body: "Data is collected, variances checked and the report updated.",
          },
          {
            title: "Explain a variance",
            body: "When needed, an agent investigates possible causes of an anomaly.",
          },
        ],
        humanControl: "The owner approves exceptions before the report is distributed.",
        outcome: "Repeatable reporting with explained variances.",
        image: exampleImages.reporting,
      },
      {
        id: "decision",
        label: "Business decision",
        before:
          "The numbers exist, but every team rebuilds its analysis before a decision can be made.",
        steps: [
          {
            title: "Share the context",
            body: "Sources, indicators and confidence levels are brought together and made accessible.",
          },
          {
            title: "Trigger the review",
            body: "Crossing a threshold opens a review and gathers the required evidence.",
          },
          {
            title: "Prepare the options",
            body: "An agent summarizes the situation and documents possible actions.",
          },
        ],
        humanControl: "The decision-maker retains control over the trade-off and its consequences.",
        outcome: "A decision connected to its sources and next action.",
        image: exampleImages.decision,
      },
    ],
    casesPage: {
      eyebrow: "Work",
      title: ["Data and AI", "in business operations."],
      body: "Explore a Reporting Operations project delivered for a client and examples of data integration, automation and AI agents at work.",
      mediaAlt: "Several hands reviewing printed charts.",
      featuredCase: {
        statuses: ["Deployed for a client", "Results under internal review"],
        title: "Partner reporting updated without losing its history.",
        summary:
          "A common engine connects data to presentations, preserves manual areas and processes every period with traceability.",
        before: "Multiple sources, separate presentations and manual checks repeated every month.",
        context:
          "Partners, periods, sources, charts and manual areas are identified in one structure.",
        execution:
          "The engine retrieves data, updates presentations and rebuilds the historical record.",
        intelligence:
          "No agentic layer was added: explicit rules were sufficient for this operation.",
        humanControl: "Teams retain manual areas and review flagged cases.",
        outcome: "A deployed, repeatable and tested loop without forcing teams into a new tool.",
        proofNote: "Quantified results remain confidential during contractual review.",
        disclaimer: "This technical implementation is not a measure of financial ROI.",
      },
      labels: {
        before: "Before",
        context: "Context",
        execution: "Execution",
        intelligence: "Intelligence",
        humanControl: "Human control",
        outcome: "Observed outcome",
        targetOutcome: "Target outcome",
        examples: "Examples",
        steps: "How the operation moves forward",
      },
      examplesEyebrow: "Illustrative examples",
      examplesTitle: ["The work between your tools.", "Finally connected."],
      examplesIntro:
        "An email to process, a report to produce, a decision to prepare. Here is how the operation can move forward.",
      situationsEyebrow: "Common situations",
      situationsTitle: ["Where we step in."],
      situationsBody:
        "In each case, we look for the break between tools, data, people and decisions. Open the situation that resembles your day-to-day work.",
      situationsDisclaimer: "Illustrative use cases · the outcomes described are objectives.",
      illustrativeStatus: "ILLUSTRATIVE USE CASE",
      publicationEyebrow: "Publishing results",
      publicationTitle: "Documented evidence, published with consent.",
      publicationBody:
        "We only publish validated, anonymized metrics. Sensitive data remains confidential.",
      bannerTitle: "What would you like to improve in your operations?",
      bannerCta: "Describe your project",
    },
    cases: [
      {
        id: "critical-reporting",
        title: "Reporting depends on one person or a fragile file",
        shortTitle: "Fragile reporting",
        before: "Multiple sources, copy-paste work and a risk of error in every cycle.",
        context: "Structure sources, periods, versions, owners and control rules.",
        execution: "Collect data, check variances and produce the report.",
        intelligence: "Interpret anomalies only when deterministic rules are insufficient.",
        humanControl: "Require approval for exceptions and sensitive changes.",
        outcome: "Repeatable, traceable reporting that depends less on one person.",
        examples: ["Partner QBR", "Executive pack", "Multi-site reporting"],
      },
      {
        id: "decision-data",
        title: "Data exists but does not reach the right decision",
        shortTitle: "Decision without context",
        before: "Useful data is scattered and every team defends its own version.",
        context: "Bring together sources, definitions, responsibilities and confidence levels.",
        execution: "Calculate indicators and trigger the planned reviews or actions.",
        intelligence: "Qualify variances, summarize the situation and prepare options.",
        humanControl: "Leave consequential trade-offs to designated owners.",
        outcome: "A decision connected to its data, rules and next action.",
        examples: ["Cash management", "Cost anomalies", "Sales prioritization"],
      },
      {
        id: "workflow-tools",
        title: "A workflow crosses too many tools and people",
        shortTitle: "Manual handoffs",
        before: "A request moves through a form, email, spreadsheet, CRM and manual follow-ups.",
        context: "Identify the record, status, owner and expected next step.",
        execution: "Synchronize systems and create deterministic actions automatically.",
        intelligence:
          "Read or classify ambiguous requests before proposing an authorized next step.",
        humanControl: "Hand off out-of-rule cases with their full context.",
        outcome: "A visible workflow that moves forward without losing exceptions.",
        examples: ["Onboarding", "Quote follow-up", "Document processing"],
      },
      {
        id: "expertise-product",
        title: "Strong expertise remains difficult to apply at scale",
        shortTitle: "Unstructured expertise",
        before: "The method depends on a few people and varies across tools or cases.",
        context: "Formalize concepts, data, rules, edge cases and responsibilities.",
        execution:
          "Turn the method into repeatable journeys, calculations, controls and deliverables.",
        intelligence:
          "Support research, interpretation or preparation of a contextualized recommendation.",
        humanControl: "Keep expert approval where judgment affects the outcome.",
        outcome: "Expertise made accessible through a system without reducing it to a chatbot.",
        examples: ["Financial diagnosis", "Pricing", "Business control"],
      },
      {
        id: "ai-pilot",
        title: "An AI pilot works in a demo, not in the operation",
        shortTitle: "Blocked AI pilot",
        before: "The model can answer, but data, permissions and actions remain unclear.",
        context: "Define sources, record state, permissions and success criteria.",
        execution: "Connect the pilot to real steps and log its actions.",
        intelligence: "Restrict the system to explicitly authorized decisions or actions.",
        humanControl: "Define approval, refusal and escalation thresholds.",
        outcome:
          "An evaluable system that can be industrialized, corrected or stopped based on evidence.",
        examples: ["Document analysis", "Qualification", "Operations assistant"],
      },
      {
        id: "regulated",
        title: "A sensitive operation requires stronger control",
        shortTitle: "Sensitive operation",
        before:
          "Confidential data, closed systems and responsibilities that are difficult to delegate.",
        context: "Map access, required data and decision responsibilities.",
        execution: "Automate only the handoffs compatible with organizational rules.",
        intelligence: "Use models evaluated on an explicit, observable scope.",
        humanControl: "Provide approval, traceability, least privilege and manual recovery.",
        outcome: "A progressive path to greater autonomy without creating a black box.",
        examples: ["Finance", "Insurance", "Public sector"],
      },
    ],
    methodPage: {
      eyebrow: "Approach",
      title: ["From diagnosis", "to industrialization."],
      body: "We start with your goals and how your teams work, test the solution in your environment and support its rollout to production.",
      methodEyebrow: "Our method",
      methodTitle: "Diagnostic → Pilot → Industrialization",
      aside: "Findings from the diagnostic and pilot inform investment and deployment decisions.",
      mediaAlt: "Lush plants in front of a glass facade.",
      steps: [
        {
          id: "01",
          index: "01",
          title: "Diagnostic",
          body: "We examine business goals, processes, available data, technology maturity and how teams work. We identify opportunities, constraints and risks before defining the scope.",
          outputs: [
            "Process and data map",
            "Priority opportunities and risks",
            "Scope of work",
            "Baseline and success criteria",
          ],
        },
        {
          id: "02",
          index: "02",
          title: "Pilot",
          body: "We experiment within a defined scope. We make the required data reliable, build with users and evaluate results against the criteria agreed during the diagnostic.",
          outputs: [
            "Solution connected to your tools",
            "Data quality checks",
            "Evaluation scenarios and user feedback",
            "Measured results and a deployment decision",
          ],
        },
        {
          id: "03",
          index: "03",
          title: "Industrialization",
          body: "We integrate the solution into production and set up governance, monitoring and maintenance. We support adoption, skills transfer and continuous improvement with your teams.",
          outputs: [
            "Permissions, security and traceability",
            "Monitoring, alerts and recovery",
            "Documentation and skills transfer",
            "Value and adoption tracking",
          ],
        },
      ],
      scopeEyebrow: "What we build with you",
      scopeTitle: "Value, risk and use guide every stage.",
      scopeBody:
        "We track results, reassess risks and involve users from the start. Their feedback informs design decisions, deployment and how we measure adoption.",
      governanceEyebrow: "Governance",
      governanceTitle: "Autonomy is defined before it is deployed.",
      governanceBody:
        "We set the level of autonomy based on the business need, the risks and the team's ability to supervise the system.",
      governancePrinciples: [
        {
          title: "Explicit human control",
          body: "The system states what it executes, prepares, recommends or refuses, and who approves it.",
        },
        {
          title: "Least privilege",
          body: "Every component and person receives only the access they need.",
        },
        {
          title: "Data minimization",
          body: "Only data required by the operation is collected, transmitted and retained.",
        },
        {
          title: "Traceability",
          body: "Important outputs can be traced back to their sources, rules, parameters and approvals.",
        },
        {
          title: "Evaluation",
          body: "We evaluate rules and models on representative situations from the pilot onward, including failures, then check for regressions and monitor results in production.",
        },
        {
          title: "Recovery",
          body: "The system defines what happens when a source, API or person is unavailable.",
        },
      ],
    },
    about: {
      eyebrow: "The collective",
      title: ["Consulting and engineering", "for data and AI."],
      body: "Caraaios is a consulting and engineering firm specializing in data and AI transformation. Your engagement lead is your point of contact and brings in the expertise your project needs.",
      mediaLabel: [
        "Operational diagnosis",
        "System architecture",
        "Delivery and trade-offs",
        "Production deployment",
      ],
      mediaAlt: "Two people mapping an operation across printed documents.",
      modelEyebrow: "The model",
      modelTitle: "One clear point of contact, the right expertise at the right time.",
      roles: [
        {
          id: "client",
          title: "The client",
          body: "Provides the context, priorities, business rules and validation of the outcome.",
        },
        {
          id: "lead",
          title: "The engagement lead",
          body: "Owns the relationship, scope, coordination and outcome throughout the engagement.",
        },
        {
          id: "collectif",
          title: "The collective",
          body: "We mobilize the skills required by the workflow, without imposing a standardized team.",
        },
      ],
      team: "The engagement lead brings together expertise in consulting, data and AI engineering, security and change management according to the project’s needs.",
      engineering:
        "Our leadership’s experience in financial engineering, quantitative finance, risk management and transforming how information is produced informs our work. It shapes our standards for input data quality, modelling, consistency checks, validation and performance.",
      credential: {
        eyebrow: "Technical certification",
        title: `${certificationFr.title} — ${certificationFr.level}`,
        body: "Attests to assessed skills in building and shipping applications and agents with Claude.",
        alt: "Claude Certified Developer — Foundations badge",
      },
      recognitions: {
        eyebrow: "Credentials and commitments",
        title: "Recognized expertise, a verifiable way of working.",
        intro:
          "Caraaios is an OpenAI Select Partner. The Claude Certified Developer — Foundations certification attests to technical skills applied in our work. Here is what these credentials mean for the solutions we deliver.",
        homeLinkLabel: "Explore our credentials and commitments",
        partnerLabel: "OpenAI partnership",
        partnerTitle: openAiPartner.title,
        partnerAlt: "Official OpenAI Select Partner badge",
        partnerBody:
          "Caraaios is an OpenAI Select Partner and part of the OpenAI Partner Network. We work with OpenAI to help organizations build, deploy and scale AI solutions responsibly and effectively.",
        partnerLink: "Explore the OpenAI Partner Network",
        certificationLabel: "Technical certification",
        certificationTitle: `${certificationFr.title} — ${certificationFr.level}`,
        certificationBody:
          "The Claude Certified Developer — Foundations certification attests, through a proctored exam, to the ability to build, integrate and ship production applications and agents with Claude. It covers the Claude API, Claude Code, custom tools, MCP servers, context engineering, evaluation, debugging and security. We apply these skills in our work to build solutions that are tested, secure, documented and maintainable.",
        certificationLink: "Verify the badge on Credly",
        commitmentsTitle: "What we commit to doing with you",
        commitments: [
          {
            title: "Start with your operation",
            body: "Understand the real work, define a clear scope and agree on a baseline before choosing tools.",
          },
          {
            title: "Evaluate and govern systems",
            body: "Limit data and access, define human approvals, and test both normal cases and failures.",
          },
          {
            title: "Make the result transferable",
            body: "Document rules, traces and responsibilities so your team can monitor and take ownership of the system.",
          },
        ],
      },
      legalTitle: "Legal structure",
      legalText: "is operated by",
      publicRecord: "View the public company record",
      publicRecordUrl: "https://annuaire-entreprises.data.gouv.fr/entreprise/943812297",
    },
    contactPage: {
      introEyebrow: "First conversation",
      introAlt: "A winding road through a forest, seen from above.",
      introTitle: "Let’s discuss your data and AI project.",
      introBody:
        "Tell us your goals, the data or tools involved and the teams affected. We will look at what is at stake and what an initial project could cover.",
      sectionEyebrow: "Before discussing a solution",
      sectionTitle: "What helps us understand your context.",
      bullets: [
        "The business goal and the outcome you want to measure",
        "The data, tools and processes involved",
        "The teams involved and how they work today",
        "Any constraints, risks or deadlines to consider",
      ],
    },
    journalPage: {
      introEyebrow: "The Journal",
      introAlt: "A focused person working on a laptop.",
      introTitle: "Perspectives and field notes.",
      introBody:
        "Our perspectives on operational value from AI, and what our pilots teach us about the work itself.",
      lesson: "What the pilot showed",
      limitation: "Limitation",
    },
    legalPage: {
      introEyebrow: "Legal information",
      introTitle: "Legal notice",
      introBody:
        "This page gathers the verified information available for the working version of the site.",
      publisher: "Publisher",
      publisherBody: "is a working brand with provisional status.",
      publicationDirector: "Publication director",
      contactHosting: "Contact details and hosting",
      contactHostingBody:
        "The legal address to display and the identity of the hosting provider must be validated before final publication. No personal address is invented or exposed in this working version.",
      contents: "Contents",
      contentsBody:
        "Illustrative use cases are identified as such. The professional experience of collective members does not constitute a client list for the company.",
    },
    privacyPage: {
      introEyebrow: "Privacy",
      introTitle: "Limit data from the first exchange.",
      introBody:
        "The form only requests the information needed to understand a process and prepare a conversation.",
      controller: "Data controller",
      requested: "Information requested",
      requestedBody:
        "Name, role, organisation, professional email, process description, tools involved and the consequence of the malfunction.",
      purpose: "Purpose",
      purposeBody:
        "Review the request, prepare the conversation and reply to the person who submitted it. Content must not include any client data, sensitive documents, credentials or trade secrets.",
      retention: "Form and retention",
      retentionBody:
        "The form only confirms receipt after a positive response from the configured destination. The destination, retention period and channel for exercising rights must be validated before public activation.",
      analytics: "Audience measurement",
      analyticsBody:
        "No analytics tool or non-essential marketing tracker is included in this version.",
    },
    component: {
      readCase: "View the case",
      readArticle: "Read the article",
      credentialAlt: "Claude Certified Developer — Foundations badge",
    },
    form: {
      genericError: "Check the fields.",
      deliveryError: "Receipt could not be confirmed. Your request is not considered sent.",
      name: "First and last name",
      namePlaceholder: "Your name",
      email: "Professional email",
      emailPlaceholder: "you@company.com",
      company: "Company",
      companyPlaceholder: "Your organisation",
      role: "Role",
      rolePlaceholder: "Your role",
      process: "What project or need would you like to discuss?",
      processPlaceholder: "Describe the context, the teams involved and how things work today.",
      tools: "Which tools or data are involved?",
      toolsPlaceholder: "Excel, Google Workspace, CRM, ERP, business database…",
      impact: "What outcome would you like to achieve?",
      impactPlaceholder: "More reliable data, better oversight, adoption by teams…",
      honeypot: "Do not fill in this field",
      consent:
        "I agree that this information will be used only to review my request and prepare a conversation.",
      privacy:
        "Do not send any client data, accounting documents, sensitive personal information, credentials or trade secrets in this form.",
      submitting: "Sending",
      submit: "Send your request",
      reference: "Reference",
      success: "We received your request. We will get back to you after reviewing it.",
      serverErrors: {
        rejected: "The request could not be verified. Reload the page and try again.",
        not_configured:
          "The form is not yet connected to its destination. Your request was not sent.",
        configuration_error: "The form is temporarily unavailable. Your request was not sent.",
        delivery_failed:
          "The destination did not confirm receipt. Your request is not considered sent.",
        delivery_error: "Receipt could not be confirmed. Your request is not considered sent.",
      },
    },
    journalEntries: [
      {
        id: "gen-lead-us",
        title: "Measure the final useful outcome, not the intermediate volume.",
        statuses: ["SUPERVISED INTERNAL PILOT", "LIVE AUDIT"],
        statusLabels: ["Supervised internal pilot", "Audit in progress"],
        intro:
          "An internal pipeline collects job postings, extracts signals, qualifies companies and researches relevant contacts.",
        metrics: [
          { value: "14,337", label: "raw job postings" },
          { value: "9,982", label: "signals" },
          { value: "261", label: "contacts" },
          { value: "25", label: "emails marked valid" },
          { value: "10/38", label: "complete runs" },
        ],
        lesson:
          "The audit showed that the useful link remained the verified contact. Priority therefore shifted from collected volume to sales quality and execution completeness.",
        disclaimer:
          "This pilot is not presented as an autonomous pipeline or a commercial client engagement.",
      },
    ],
    partner: openAiPartner,
    certification: {
      ...certificationFr,
      scope:
        "Attests to assessed skills in building and shipping applications and agents with Claude.",
    },
  },
} as const;

export type LocalizedContent = (typeof content)[keyof typeof content];

export function getLocalizedContent(locale: "fr" | "en"): LocalizedContent {
  return content[locale];
}

export function useLocalizedContent(): LocalizedContent {
  const { locale } = useI18n();
  return getLocalizedContent(locale);
}
