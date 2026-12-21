export interface NavLink {
  label: string;
  href: string;
}

export const siteConfig = {
  name: 'Robin Schweizer',
  /** Texte du logo dans le header et le footer, suivi d'un point jaune. */
  logo: 'Robin',
  /** Phrase sous le logo dans le footer. */
  tagline: 'Designer UI/UX basé à Lausanne. Médiamaticien CFC.',
  title: 'Robin Schweizer, designer UI/UX à Lausanne',
  description:
    "Portfolio de Robin Schweizer, designer UI/UX et Médiamaticien CFC basé à Lausanne : design systems, refontes, prototypes et automatisations, de l'analyse UX au produit codé.",
  siteUrl: 'https://robinschweizer.com',
  language: 'fr',
  locale: 'fr_CH',
  dateLocale: 'fr-CH',
  socialImage: '/og-image.png',

  author: {
    name: 'Robin Schweizer',
    role: 'Designer UI/UX',
    location: 'Lausanne, Suisse',
    email: 'hello@example.com',
  },

  /** Pastille au-dessus du titre de l'accueil. `enabled: false` pour la retirer. */
  availability: {
    enabled: true,
    label: 'Designer UI/UX · Lausanne',
  },

  /** Bouton à droite du header et dans le menu mobile. */
  action: { label: 'Me contacter', href: 'mailto:hello@example.com' },

  /** Un PDF dans `public/`, proposé sur la page CV. Laisser vide pour masquer le bouton. */
  resumePdf: '',

  /** The banner and preferences dialog. Set `enabled: false` to remove both. */
  cookieConsent: {
    enabled: true,
  },

  socials: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/' }] satisfies NavLink[],
};

export const navigation: NavLink[] = [
  { label: 'Projets', href: '/work/' },
  { label: 'À propos', href: '/about/' },
  { label: 'CV', href: '/resume/' },
];

export const legalLinks: NavLink[] = [
  { label: 'Confidentialité', href: '/privacy/' },
  { label: 'Conditions', href: '/terms/' },
  { label: 'Cookies', href: '/cookies/' },
];
