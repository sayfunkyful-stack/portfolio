import type { ImageMetadata } from 'astro';

export const about = {
  eyebrow: 'À propos',
  title: 'Je rends les interfaces complexes',
  highlight: 'simples à utiliser.',
  text: 'Designer UI/UX basé à Lausanne, je relie analyse, design et code pour livrer des interfaces claires et cohérentes, du premier croquis à la mise en ligne.',
  /**
   * Portrait au format 4:5, importé depuis `src/assets/images/`, par exemple :
   * `import portrait from '@/assets/images/robin.webp'`. Sans portrait, un panneau vide s'affiche.
   */
  portrait: undefined as ImageMetadata | undefined,
  portraitAlt: 'Portrait de Robin Schweizer',
  sections: [
    {
      title: 'Parcours',
      paragraphs: [
        "Médiamaticien CFC, j'ai commencé par le multimédia au sens large : graphisme, production audiovisuelle, développement web, puis marketing digital.",
        'Depuis 2025, je me concentre sur le design UI/UX : refontes de sites, design systems et prototypes, pour des mandats réels comme pour des projets personnels.',
      ],
    },
    {
      title: 'Ma méthode',
      paragraphs: [
        "Je suis un processus UX complet, où chaque étape répond à la précédente et prépare la suivante, de l'analyse aux maquettes finales.",
        'Mes design systems reposent sur Tailwind, avec des variables par breakpoint, pour que le passage au code reste fidèle à la maquette.',
      ],
    },
    {
      title: 'Mon stack',
      paragraphs: [
        'Figma, Claude Code et le MCP Figma me permettent de passer de la maquette au code rapidement, sans sacrifier la qualité.',
        "J'automatise aussi les tâches répétitives avec n8n et l'API Claude, pour garder mon temps pour les décisions de design.",
      ],
    },
  ],
  principles: {
    title: 'Mes principes',
    items: [
      {
        title: 'Comprendre avant de dessiner',
        text: "Chaque décision part d'une analyse : benchmark, parcours, données.",
      },
      { title: "Le système d'abord", text: 'Des composants solides rendent chaque écran cohérent.' },
      { title: 'Du design au code', text: "Une maquette n'est finie que lorsqu'elle fonctionne en vrai." },
      { title: "L'IA comme levier", text: 'Automatiser le répétitif pour garder du temps pour les choix.' },
    ],
  },
};
