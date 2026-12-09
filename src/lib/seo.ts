import brand from "@/content/brand.config.json";
import { perspective } from "@/content/perspectives";
import type { Locale } from "@/lib/locale";

const seoCopy = {
  "/": {
    fr: {
      title: "Systèmes IA, données et automatisation",
      description:
        "Caraaios conçoit des systèmes opérationnels qui relient données, workflows et agents IA. Diagnostic, intégration, automatisation et contrôle humain.",
    },
    en: {
      title: "AI operations, data and automation",
      description:
        "Caraaios designs operational systems that connect data, workflows and AI agents, from diagnosis and integration to automation and human oversight.",
    },
  },
  "/work": {
    fr: {
      title: "Expertise data, automatisation et agents IA",
      description:
        "Découvrez les expertises Caraaios en stratégie et fondations data, automatisation et systèmes agentiques, avec des intégrations et une supervision humaine.",
    },
    en: {
      title: "Data, automation and AI agent expertise",
      description:
        "Explore Caraaios expertise in data strategy and foundations, automation and agentic systems, with integrations and human oversight.",
    },
  },
  "/realisations": {
    fr: {
      title: "Réalisations en automatisation et systèmes IA",
      description:
        "Études de cas et exemples de systèmes opérationnels : contexte initial, workflows automatisés, intervention humaine et résultats observés.",
    },
    en: {
      title: "Automation and AI systems work",
      description:
        "Case studies and examples of operational systems: the initial context, automated workflows, human oversight and observed results.",
    },
  },
  "/methode": {
    fr: {
      title: "Méthode de déploiement de systèmes IA",
      description:
        "La méthode Caraaios : diagnostic de l’opération, première boucle dans vos outils, mesure des résultats et amélioration continue.",
    },
    en: {
      title: "Our method for deploying AI systems",
      description:
        "The Caraaios method: diagnose the operation, build a first working loop in your tools, measure results and improve continuously.",
    },
  },
  "/a-propos": {
    fr: {
      title: "À propos",
      description:
        "Découvrez Caraaios, marque portée par OptiQuant IA : un interlocuteur identifié et un collectif d’exécution pour vos projets CRM, automatisation et IA.",
    },
    en: {
      title: "About",
      description:
        "Meet Caraaios, a brand of OptiQuant IA: one accountable contact and an execution team for CRM, automation and AI projects.",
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
      title: "Contact",
      description:
        "Présentez à Caraaios une opération à améliorer. Nous examinerons vos outils, données, processus et objectifs pour cadrer une première étape.",
    },
    en: {
      title: "Contact",
      description:
        "Tell Caraaios about an operation to improve. We will review your tools, data, processes and goals to define a first step.",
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
