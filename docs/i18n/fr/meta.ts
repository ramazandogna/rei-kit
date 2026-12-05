import { SIZE, kb } from '../../sizes.ts'

/**
 * Ce qu’affichent un résultat de recherche et un aperçu de lien : titre et
 * description par route, noms du fil d’Ariane, et résumé réservé aux robots
 * sur la page d’accueil.
 */
export default {
  home: {
    title: 'rei-kit : bibliothèque de composants Vue 3 et Tailwind CSS 4',
    description: `Bibliothèque de composants Vue 3 accessibles pour Tailwind CSS 4, pensée pour l’IA : 123 composants, JSDoc sur chaque prop, llms.txt, TypeScript, ${kb(SIZE.button)} par bouton. Quatre matériaux, dix palettes WCAG, mode sombre.`,
  },
  components: {
    title: 'Les 123 composants Vue 3 — rei-kit',
    description:
      'Parcourez tous les composants rei-kit par catégorie : formulaires, surcouches, navigation, tableaux et graphiques, animation et structures d’application. Accessibles, typés et thématisés par rôle pour Tailwind CSS 4.',
    crumb: 'Composants',
  },
  themes: {
    title: 'Thèmes : matériaux et palettes — rei-kit',
    description:
      'Quatre matériaux (quiet, glass, brutal et soft) et dix palettes WCAG AA en clair et en sombre. Prévisualisez-les en direct et changez toute la bibliothèque de composants Vue avec un seul attribut.',
    crumb: 'Thèmes',
  },
  docs: {
    crumb: 'Docs',
    title: (page: string) => `${page} — documentation rei-kit`,
    description: (summary: string) =>
      `${summary} Documentation de rei-kit, la bibliothèque de composants Vue 3 et Tailwind CSS 4 accessible.`,
  },
  notFound: {
    title: 'Page introuvable — rei-kit',
    description: 'Cette page n’existe pas. Parcourez plutôt les composants Vue 3 de rei-kit.',
  },
  /** The home page's static summary, for crawlers that run no JavaScript. Plain text; links are added around it. */
  crawl: {
    whyTitle: 'Pourquoi rei-kit',
    why: (count: number) =>
      `Un kit d’interface Vue 3 pour Tailwind CSS 4 qui se thématise par rôle, pas par couleur : ${count} composants typés et trois axes indépendants. C’est un paquet npm que vous mettez à jour, sans dépendance à l’exécution, compatible SSR pour Nuxt et Vite.`,
    materialsTitle: 'Quatre matériaux : quiet, glassmorphism, neobrutalism et soft',
    materials:
      'Définissez data-material sur la racine et toutes les surfaces changent ensemble : cartes plates et discrètes, glassmorphism dépoli, neobrutalism aux arêtes vives ou ombres douces. Aucune prop de composant ne change.',
    materialsLink: 'Prévisualiser les matériaux',
    palettesTitle: 'Dix palettes vérifiées WCAG, en clair et en sombre',
    palettes:
      'Définissez data-palette pour choisir l’une des dix palettes ; chacune est vérifiée pour le contraste WCAG AA en mode clair comme en mode sombre.',
    palettesLink: 'Docs de thématisation',
    a11yTitle: 'Des composants Vue accessibles par défaut',
    a11y: 'Le clavier, la gestion du focus et les libellés ARIA suivent les motifs WAI-ARIA ; les animations respectent prefers-reduced-motion.',
    a11yLink: 'Docs d’accessibilité',
    installTitle: 'Installer rei-kit en trois étapes',
    install:
      'pnpm add rei-kit, importez tailwindcss puis les fichiers tokens.css, materials.css et palettes.css du kit, et utilisez un composant.',
  },
}
