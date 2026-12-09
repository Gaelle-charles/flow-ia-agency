import brand from "@/content/brand.config.json";
import { perspective } from "@/content/perspectives";
import type { Locale } from "@/lib/locale";

const seoCopy = {
  "/": {
    fr: {
      title: "Cabinet de conseil et d’ingénierie Data & IA",
      description:
        "Caraaios accompagne votre transformation Data et IA, de la structuration de vos données au déploiement de systèmes intelligents et à leur adoption par vos équipes.",
    },
    en: {
      title: "Data & AI consulting and engineering firm",
      description:
        "Caraaios supports your data and AI transformation, from building reliable data foundations to deploying intelligent systems and helping teams adopt them.",
    },
  },
  "/work": {
    fr: {
      title: "Expertises Data, IA agentique et adoption",
      description:
        "Explorez nos expertises en stratégie et fondations data, ingénierie des systèmes agentiques, évaluation de l’IA et adoption par les équipes.",
    },
    en: {
      title: "Data foundations, Agentic AI and AI adoption",
      description:
        "Explore our expertise in data strategy and foundations, agentic systems engineering, AI evaluation and helping teams adopt AI.",
    },
  },
  "/realisations": {
    fr: {
      title: "Réalisations et cas d’usage Data & IA",
      description:
        "Découvrez une réalisation de reporting et des cas d’usage en intégration de données, automatisation et IA, avec leurs contrôles et objectifs opérationnels.",
    },
    en: {
      title: "Data & AI projects and use cases",
      description:
        "Explore a deployed reporting project and use cases in data integration, automation and AI, with their controls and operational objectives.",
    },
  },
  "/methode": {
    fr: {
      title: "Méthode de transformation Data & IA",
      description:
        "Diagnostic, pilote et industrialisation. Évaluez la valeur et les risques à chaque étape et impliquez vos équipes dès le cadrage.",
    },
    en: {
      title: "Our approach to data & AI transformation",
      description:
        "Diagnosis, pilot and production rollout. Assess value and risk at every stage and involve your teams from the outset.",
    },
  },
  "/a-propos": {
    fr: {
      title: "À propos de notre cabinet Data & IA",
      description:
        "Découvrez le cabinet Caraaios, son approche du conseil et de l’ingénierie Data et IA et sa manière de travailler avec les équipes métiers et techniques.",
    },
    en: {
      title: "About our data & AI consulting firm",
      description:
        "Meet Caraaios and explore our approach to data and AI consulting and engineering, working with business and technical teams.",
    },
  },
  "/journal": {
    fr: {
      title: "Journal des systèmes opérationnels et de l’IA",
      description:
        "Tribunes et retours de terrain sur l’IA et la performance opérationnelle. Perspectives, processus, mesure de la valeur et apprentissages.",
    },
    en: {
      title: "Operational systems and AI journal",
      description:
        "Perspectives and field notes on AI and operational performance: processes, value measurement, decisions and lessons learned.",
    },
  },
  [perspective.path]: {
    fr: {
      title: "IA et performance opérationnelle : du temps gagné à la valeur créée",
      description: perspective.description,
    },
    en: {
      title: "IA et performance opérationnelle : du temps gagné à la valeur créée",
      description: perspective.description,
    },
  },
  "/contact": {
    fr: {
      title: "Contact pour vos projets Data & IA",
      description:
        "Échangez avec Caraaios sur vos objectifs data et IA, les données dont vous disposez et les besoins de vos équipes.",
    },
    en: {
      title: "Contact us about your data & AI project",
      description:
        "Talk to Caraaios about your data and AI objectives, the information you have and what your teams need.",
    },
  },
  "/mentions-legales": {
    fr: {
      title: "Mentions légales",
      description: "Informations légales sur Caraaios et OptiQuant IA.",
    },
    en: {
      title: "Legal notice",
      description: "Legal information about Caraaios and OptiQuant IA.",
    },
  },
  "/confidentialite": {
    fr: { title: "Confidentialité", description: "Politique de confidentialité de Caraaios." },
    en: { title: "Privacy", description: "Caraaios privacy policy." },
  },
} as const;

export type SeoPath = keyof typeof seoCopy;

export function isSeoPath(path: string): path is SeoPath {
  return Object.prototype.hasOwnProperty.call(seoCopy, path);
}

export function pageSeo(path: SeoPath, locale: Locale) {
  return seoCopy[path][locale];
}

export function pageHead(path: SeoPath, locale: Locale, index = true) {
  const { title, description } = pageSeo(path, locale);
  const canonical = `${brand.siteUrl}${path === "/" ? "/" : path}`;
  const fullTitle = `${title} | ${brand.name}`;

  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { name: "robots", content: index ? "index, follow" : "noindex, follow" },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonical },
      { property: "og:site_name", content: brand.name },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: fullTitle },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: canonical }],
  };
}
