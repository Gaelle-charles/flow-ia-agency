export const faqItems = [
  {
    question: "Vendez-vous de l’intelligence artificielle ?",
    answer:
      "Non. Nous concevons des systèmes opérationnels intelligents. L’IA n’intervient que lorsqu’une étape demande d’interpréter, rechercher, synthétiser ou choisir parmi plusieurs actions autorisées.",
  },
  {
    question: "Devons-nous remplacer nos outils actuels ?",
    answer:
      "Généralement, non. Nous commençons par structurer le contexte et relier les systèmes déjà utilisés. Un remplacement n’est proposé que lorsqu’un outil empêche réellement l’opération d’avancer.",
  },
  {
    question: "Comment articulez-vous fondations data, automatisation et systèmes agentiques ?",
    answer:
      "Des données fiables et structurées fournissent le contexte métier. L’automatisation exécute les passages déterministes. La couche agentique intervient ensuite sur les étapes qui demandent interprétation ou raisonnement. Ces trois couches forment un même système.",
  },
  {
    question: "Le système peut-il agir seul ?",
    answer:
      "Seulement dans les limites définies avec vous. Il peut préparer une action, exécuter une tâche autorisée, demander une validation ou transmettre le cas à un humain. Les décisions sensibles gardent un responsable identifié.",
  },
  {
    question: "Comment mesurez-vous la valeur ?",
    answer:
      "Nous définissons une mesure de départ liée à l’opération : délai, erreurs, temps de production, taux de suivi, dossiers exploitables ou résultat économique observable.",
  },
  {
    question: "Travaillez-vous avec la DSI ?",
    answer:
      "Oui. Nous construisons une trajectoire que la DSI peut challenger, intégrer et reprendre. Le pilote ne doit pas devenir une nouvelle boîte noire ou une dette technique isolée.",
  },
  {
    question: "Que se passe-t-il après la mise en production ?",
    answer:
      "Nous observons le système, corrigeons les ruptures et documentons son fonctionnement. Nous préparons ensuite son industrialisation, sa reprise par vos équipes ou son passage à l’échelle.",
  },
] as const;
