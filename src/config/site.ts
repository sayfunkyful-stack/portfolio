export interface NavLink {
  label: string;
  href: string;
}

const email = 'robinschweizer@hotmail.com';

export const siteConfig = {
  name: 'Robin Schweizer',
  /** Texte du logo dans le header et le footer, suivi d'un point jaune. */
  logo: 'Robin',
  /** Phrase sous le logo dans le footer. */
  tagline: 'Designer UI/UX basé à Lausanne. Médiamaticien CFC.',
  title: 'Robin Schweizer, designer UI/UX à Lausanne',
  description:
    "Portfolio de Robin Schweizer, designer UI/UX et Médiamaticien CFC basé à Lausanne : design systems, refontes, prototypes et automatisations, de l'analyse UX au produit codé.",
  siteUrl: 'https://robinschweizer.com',
  language: 'fr',
  locale: 'fr_CH',
  dateLocale: 'fr-CH',
  socialImage: '/og-image.png',

  author: {
    name: 'Robin Schweizer',
    role: 'Designer UI/UX',
    location: 'Lausanne, Suisse',
    email,
  },

  /** Pastille au-dessus du titre de l'accueil. `enabled: false` pour la retirer. */
  availability: {
    enabled: true,
    label: 'Designer UI/UX · Lausanne',
  },

  /** Bouton à droite du header et dans le menu mobile. */
  action: { label: 'Me contacter', href: `mailto:${email}` },

  /** Un PDF dans `public/`, proposé sur la page CV. Laisser vide pour masquer le bouton. */
  resumePdf: '',

  socials: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/robin-schweizer/' }] satisfies NavLink[],
};

export const navigation: NavLink[] = [
  { label: 'Projets', href: '/work/' },
  { label: 'À propos', href: '/about/' },
  { label: 'CV', href: '/resume/' },
];

export const legalLinks: NavLink[] = [{ label: 'Mentions légales', href: '/mentions-legales/' }];
