import brand from "./brand.config.json";

export const navigation = [
  { label: "Réalisations", to: "/realisations" },
  { label: "Cas d’usage", to: "/cas-usage" },
  { label: "Approche", to: "/methode" },
  { label: "À propos", to: "/a-propos" },
] as const;

export const deliverySteps = [
  {
    index: "01",
    title: "Diagnostic",
    body: "Nous examinons vos objectifs, vos données et vos pratiques pour repérer les opportunités et les risques.",
    deliverable: "Un périmètre prioritaire et une mesure de départ",
  },
  {
    index: "02",
    title: "Pilote",
    body: "Nous fiabilisons les données utiles et évaluons une première solution avec ses utilisateurs.",
    deliverable: "Une solution testée selon des critères convenus",
  },
  {
    index: "03",
    title: "Industrialisation",
    body: "Nous intégrons la solution en production, organisons sa supervision et accompagnons sa prise en main.",
    deliverable: "Un système suivi et des équipes en mesure de le reprendre",
  },
] as const;

export const engagements = [
  {
    index: "01",
    title: "Diagnostic",
    body: "Nous examinons les objectifs économiques, les processus, les données disponibles, la maturité technologique et les pratiques des équipes. Nous identifions les opportunités, les contraintes et les risques avant de définir le périmètre.",
    outputs: [
      "Cartographie des processus et des données",
      "Opportunités et risques prioritaires",
      "Périmètre de travail",
      "Mesure de départ et critères de réussite",
    ],
  },
  {
    index: "02",
    title: "Pilote",
    body: "Nous expérimentons sur un périmètre défini. Nous fiabilisons les données nécessaires, construisons avec les utilisateurs et évaluons les résultats selon les critères convenus au diagnostic.",
    outputs: [
      "Solution reliée à vos outils",
      "Contrôles de qualité des données",
      "Scénarios d’évaluation et retours utilisateurs",
      "Résultats mesurés et décision de mise en production",
    ],
  },
  {
    index: "03",
    title: "Industrialisation",
    body: "Nous intégrons la solution en production et organisons sa gouvernance, sa supervision et sa maintenance. Nous accompagnons l’adoption, le transfert de compétences et l’amélioration continue avec les équipes.",
    outputs: [
      "Droits, sécurité et traçabilité",
      "Supervision, alertes et reprise",
      "Documentation et transfert de compétences",
      "Suivi de la valeur et de l’adoption",
    ],
  },
] as const;

export const featuredCase = {
  statuses: ["Déployé chez un client", "Résultats en revue interne"],
  title: "Un reporting partenaire mis à jour sans perdre son historique.",
  summary:
    "Un moteur commun relie les données aux présentations, conserve les zones manuelles et traite chaque période de façon traçable.",
  before:
    "Plusieurs sources, des présentations distinctes et des contrôles manuels à répéter chaque mois.",
  context:
    "Les partenaires, périodes, sources, graphiques et zones manuelles sont identifiés dans une même structure.",
  execution:
    "Le moteur récupère les données, actualise les présentations et reconstruit l’historique.",
  intelligence:
    "Aucune couche agentique n’a été ajoutée : des règles explicites suffisaient pour cette opération.",
  humanControl: "Les équipes conservent les zones manuelles et vérifient les cas signalés.",
  outcome: "Une boucle déployée, reproductible et testée sans imposer un nouvel outil aux équipes.",
  proofNote: "Les résultats chiffrés restent confidentiels pendant leur revue contractuelle.",
  disclaimer: "Cette recette technique ne constitue pas une mesure de ROI financier.",
} as const;

export const governancePrinciples = [
  {
    title: "Contrôle humain explicite",
    body: "Le système indique ce qu’il exécute, prépare, recommande ou refuse, et qui valide.",
  },
  {
    title: "Moindre privilège",
    body: "Chaque composant et chaque personne reçoit uniquement les accès nécessaires.",
  },
  {
    title: "Minimisation des données",
    body: "Seules les données utiles à l’opération sont collectées, transmises et conservées.",
  },
  {
    title: "Traçabilité",
    body: "Une sortie importante revient à ses sources, règles, paramètres et validations.",
  },
  {
    title: "Évaluation",
    body: "Nous évaluons règles et modèles dès le pilote sur des situations représentatives, y compris les échecs, puis vérifions les régressions et les résultats en production.",
  },
  {
    title: "Reprise",
    body: "Le système prévoit ce qui se passe lorsqu’une source, une API ou une personne manque.",
  },
] as const;

export const crew = {
  eyebrow: "Notre modèle de delivery",
  title: "Un responsable identifié, un collectif mobilisé.",
  intro:
    "Chaque mission est portée par un responsable qui garde le lien, le périmètre et le résultat.",
  responsibilities: [
    "Diagnostic opérationnel",
    "Architecture du système",
    "Construction et arbitrages",
    "Mise en production",
  ],
  team: "Le responsable de mission réunit les compétences de conseil, d’ingénierie des données et de l’IA, de sécurité et de conduite du changement selon les besoins du projet.",
} as const;
