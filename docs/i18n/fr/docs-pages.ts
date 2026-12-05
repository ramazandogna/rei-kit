/**
 * Titre, résumé et libellés de section de chaque page de docs, par slug puis
 * par id de section. Mêmes slugs et mêmes ids que l’anglais.
 */
export default {
  install: {
    title: 'Installation',
    summary: 'D’un dossier vide à votre premier écran thématisé.',
    sections: {
      'install-package': 'Installer le paquet',
      'runs-on': 'Environnements pris en charge',
      start: 'Pour commencer',
      requirements: 'Prérequis',
      'step-create': '1. Créer une application Vue',
      'step-tailwind': '2. Ajouter Tailwind CSS 4',
      'step-kit': '3. Ajouter rei-kit',
      'step-styles': '4. Importer les styles',
      'step-use': '5. Utiliser un composant',
      'step-screen': '6. Construire un écran',
      'make-it-yours': 'Faites-le à votre image',
    },
  },
  conventions: {
    title: 'Conventions',
    summary: 'Apprenez trois composants et devinez tous les autres.',
    sections: {
      rules: 'Les règles',
    },
  },
  theming: {
    title: 'Thématisation',
    summary: 'Matériaux, palettes et mode, et comment surcharger une seule partie.',
    sections: {
      axes: 'Trois axes',
      'axes-materials': 'Matériaux',
      'axes-palettes': 'Palettes',
      'axes-live-h': 'Les trois ensemble, en direct',
      override: 'Surcharger un composant',
    },
  },
  motion: {
    title: 'Animation',
    summary: 'Ce qui bouge, à dessein, et ce que fait la réduction des animations.',
    sections: {
      motion: 'Les composants',
      'motion-ticker': 'NumberTicker',
      'motion-count': 'CountUp',
      'motion-rotate': 'TextRotate',
      'motion-type': 'TypeWriter',
      'motion-reveal': 'BaseReveal',
      'motion-marquee': 'BaseMarquee',
      'motion-shimmer': 'Shimmer',
      'motion-text-shimmer': 'TextShimmer',
      'motion-attention': 'Attention',
      reduced: 'Animations réduites',
    },
  },
  accessibility: {
    title: 'Accessibilité',
    summary: 'Palettes conformes WCAG AA, interactions clavier APG, le tout testé.',
    sections: {
      what: 'Ce qui est couvert',
    },
  },
  performance: {
    title: 'Poids et vitesse',
    summary: 'Plus léger à mesure que vous en utilisez.',
    sections: {
      evidence: 'Les preuves',
      'evidence-css': 'Où va le CSS',
      'evidence-a11y': 'Ce que le kit ne prétend pas',
    },
  },
  rtl: {
    title: 'De droite à gauche',
    summary: 'Chaque composant se met en miroir, touches fléchées comprises.',
    sections: {
      try: 'Essayer',
    },
  },
  check: {
    title: 'Vérifier votre configuration',
    summary: 'Comprendre pourquoi un composant s’affiche sans style.',
    sections: {
      run: 'Lancer la vérification',
    },
  },
}
