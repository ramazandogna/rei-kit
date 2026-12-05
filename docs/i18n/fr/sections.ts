/** Blocs de la page d’accueil et des docs : axes, apparences, animation, surcharge, nouveautés, premiers pas. */
export default {
  axes: {
    label: 'Trois axes',
    title: 'Changez l’apparence sans toucher à un composant.',
    lead: 'Trois axes, chacun commutable séparément : une {palette} redéfinit les onze rôles de couleur, un {material} redéfinit la matière dont est faite une surface, et le {mode} est clair ou sombre. Dix par quatre par deux, avec deux attributs et une classe. L’animation vit dans des tokens que chacun peut ajuster. Les composants lisent les tokens et ne demandent jamais lequel est actif.',
    leadPalette: 'palette',
    leadMaterial: 'matériau',
    leadMode: 'mode',
    materials: 'Matériaux',
    active: 'actif',
    primary: 'Principal',
    secondary: 'Secondaire',
    accent: 'Accent',
    delete: 'Supprimer',
    copy: {
      quiet: {
        tag: 'minimalisme',
        body: 'Bordures filigranes, aplats teintés, une profondeur à peine perceptible. Le matériau par défaut, celui qui sait se faire oublier.',
      },
      glass: {
        tag: 'glassmorphism',
        body: 'Des surfaces dépolies, éclairées sur leur bord, au-dessus d’une page assez colorée pour jouer la transparence, le style spatial. Retombe sur un fond opaque pour qui demande moins de transparence.',
      },
      brutal: {
        tag: 'néo-brutalisme',
        body: 'Bordures d’encre de deux pixels, ombres franches décalées, angles droits. Les boutons s’enfoncent dans leur propre ombre.',
      },
      soft: {
        tag: 'claymorphism',
        body: 'Arrondi et en relief, éclairé par le haut, avec un peu de rebond : du neumorphisme qui garde une vraie bordure, pour que la profondeur ne soit jamais la seule limite.',
      },
    },
    palettes: 'Palettes',
    palettesNote:
      'Sept palettes ouvertes bien connues, reprises à leurs valeurs officielles, et trois palettes propres au kit. La couleur du contenu de chaque rôle plein est choisie par mesure, et chaque association de texte, dans les deux modes, atteint WCAG AA : une palette qui échoue sur un seul point n’est pas publiée.',
    live: 'Les trois ensemble, en direct',
    onTime: 'Dans les temps',
    overdue: 'En retard',
    progress: 'Progression',
    notifications: 'Notifications',
    notificationsHint: 'L’interrupteur vaut validation',
  },
  looks: {
    eyebrow: 'Les trois axes',
    title: '4 matériaux × 10 palettes × clair et sombre.',
    lead: 'Le même balisage. Choisissez une vignette pour prévisualiser, appuyez sur Entrée pour la garder.',
    matrixLabel: 'Matrice des apparences',
    groupLabel: 'Matériau et palette',
  },
  motion: {
    label: 'Animation',
    title: 'Ce qui bouge, à dessein.',
    lead: '{code} : des compteurs, des mots qui changent, du contenu qui arrive et quelques effets pour les endroits d’une page qui doivent attirer l’œil. Chacun affiche son état final côté serveur et pour quiconque a demandé moins d’animation à son système, ne lit que la valeur finale à un lecteur d’écran, et s’arrête au survol. Tous ensemble, ils pèsent moins de 2 KB.',
    parts: {
      'motion-ticker': {
        title: 'NumberTicker : un compteur qui défile',
        pitch:
          'Chaque chiffre tourne séparément, comme un compteur mécanique. Pour un solde, un score ou tout ce qui change sous les yeux de l’utilisateur.',
      },
      'motion-count': {
        title: 'CountUp : un chiffre qui s’incrémente',
        pitch:
          'Passe par toutes les valeurs intermédiaires et attend d’être à l’écran. Pour les chiffres d’une page d’accueil, décimales comprises.',
      },
      'motion-rotate': {
        title: 'TextRotate : un mot qui ne cesse de changer',
        pitch:
          'Remplace un mot au milieu d’une phrase. S’immobilise au survol et ne bouge pas du tout pour qui a demandé moins d’animation.',
      },
      'motion-text-shimmer': {
        title: 'TextShimmer : la couleur bouge, pas les lettres',
        pitch:
          'Une bande aux couleurs primaire et accent de la palette balaie un logotype, puis revient. Les mots ne bougent jamais, donc il reste lisible à chaque image ; il s’immobilise au survol et pour qui a demandé moins d’animation.',
      },
      'motion-type': {
        title: 'TypeWriter : une ligne qui se tape toute seule',
        pitch:
          'Tape, marque une pause, efface et passe à la ligne suivante. Un lecteur d’écran entend la ligne entière, jamais la moitié d’un mot.',
      },
      'motion-reveal': {
        title: 'BaseReveal : du contenu qui arrive',
        pitch:
          'Apparaît en fondu ou en glissant au fil du défilement ; donnez à chaque élément un délai croissant pour un effet en cascade. Jamais masqué là où JavaScript ne s’est pas exécuté.',
      },
      'motion-marquee': {
        title: 'BaseMarquee : une rangée sans fin',
        pitch:
          'Logos, témoignages, bandeau d’actualités. Sans coupure et sans rien mesurer, en pause au survol, et une simple rangée défilable pour qui a demandé moins d’animation.',
      },
      'motion-shimmer': {
        title: 'text-shimmer : un titre qui accroche la lumière',
        pitch:
          'Une classe sur un titre. Une bande de lumière le traverse aux couleurs de la palette ; deux variables suffisent pour l’aligner sur votre marque.',
      },
      'motion-attention': {
        title: 'Effets d’attention : flotter, pulser, briller, osciller, surgir',
        pitch:
          'Cinq petites boucles pour l’unique élément d’un écran qui doit être remarqué. Un seul à la fois : dans une page où tout bouge, plus rien ne ressort.',
      },
    },
    balance: 'Solde',
    earn: 'Gagner',
    spend: 'Dépenser',
    downloads: 'Téléchargements',
    uptime: 'Disponibilité',
    buildIt: 'Construisez-le',
    typeLines: ['Écrivez-le une fois.', 'Changez l’apparence.', 'Livrez.'],
    scrollsIn: 'Apparaît au défilement, un élément après l’autre.',
    replay: 'Rejouer',
    shipFriday: 'Livrer le vendredi',
    everyLook: 'Toutes les apparences.',
    shimmerNote: 'Utilisé sur le titre de cette page et sur celui de cette section.',
    wordmarkNote: 'Le logotype du pied de page de ce site.',
    live: 'En direct',
    useStatus: 'un état actif',
    notifications: 'Notifications',
    useBell: 'quelque chose attend, appuyez sur la cloche',
    new: 'Nouveau',
    useArrived: 'vient d’arriver',
    upgrade: 'Passer à l’offre supérieure',
    useAction: 'l’unique action qui compte',
    useRest: 'une illustration au repos',
  },
  override: {
    label: 'Un composant',
    title: 'Changez une partie sans toucher au reste.',
    lead: 'Une palette ou un matériau change la page. Pour changer un seul composant, définissez le token sur cet élément. Ce n’est pas une surcharge par classe : une classe perd contre celle du kit environ une fois sur deux, et sans prévenir, car c’est Tailwind qui décide laquelle de deux utilitaires équivalents l’emporte. Un token défini sur l’élément est hérité, il n’y a donc aucune course à gagner.',
    default: 'Par défaut',
    button: 'Bouton',
    ignored: '{code} : ignoré',
    note: 'La quatrième carte est ce que la plupart des gens essaient en premier, placée ici pour que ce ne soit pas qu’une affirmation : ses angles font toujours 16px. Rien n’est cassé et rien ne vous avertit : la règle existe, mais celle du kit arrive simplement plus tard dans la feuille de style.',
  },
  new: {
    eyebrow: 'Nouveau dans cette version',
    title: 'Des effets qui s’habillent aux couleurs du thème.',
    revenue: 'Chiffre d’affaires',
    chartLabel: 'Chiffre d’affaires par mois',
    months: ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'],
    spotlightTitle: 'Une lumière qui vous suit',
    spotlightText: 'SpotlightCard, avec un graphique qui se dessine une seule fois.',
    view: 'Voir →',
    readDocs: 'Lire la doc →',
    dock: {
      label: 'Applications',
      home: 'Accueil',
      search: 'Recherche',
      mail: 'Mail',
      calendar: 'Calendrier',
      settings: 'Réglages',
    },
    chat: {
      label: 'Conversation',
      you: 'Vous',
      question: 'On livre ?',
      answer: 'Oui. Quatre matériaux, un seul attribut.',
      message: 'Message',
      placeholder: 'Demandez…',
      title: 'Kit de chat',
    },
    beam: {
      end: 'Votre application',
      description: 'tokens.css alimente le matériau, la palette, puis votre application.',
    },
    copy: {
      copy: 'Copier la commande d’installation',
      copied: 'Copié',
      error: 'Copie impossible',
    },
  },
  gettingStarted: {
    label: 'Premiers pas',
    title: 'D’un dossier vide à votre premier écran.',
    lead: 'rei-kit repose sur deux éléments à installer d’abord : une application Vue et Tailwind CSS. Six étapes, environ trois minutes. Chaque commande suit le gestionnaire de paquets que vous choisissez, et chaque exemple bascule entre TypeScript et JavaScript. Le kit fournit ses propres types, donc TypeScript profite de l’autocomplétion et de la vérification, et JavaScript fonctionne à l’identique sans eux.',
    runsOn: 'Environnements pris en charge',
    onlyIfUsed: 'Seulement si vous les utilisez',
    ssr: 'Compatible avec le rendu serveur et le prérendu : rien ne touche au navigateur à l’import.',
    requirements: {
      vue: 'Composition API et <script setup>',
      tailwind: 'Via son plugin Vite',
      vite: 'Ou tout bundler pris en charge par Tailwind 4',
      icons: 'Icônes dans quelques composants',
      browsers: 'Navigateurs',
      browsersNote: 'Ceux que cible Tailwind 4',
    },
    optional: {
      router: 'Composants qui naviguent : TabBar, NavLinks, BaseBreadcrumb',
      i18n: 'Uniquement pour l’exécution i18n facultative',
      supabase: 'Uniquement pour rei-kit/supabase',
    },
    create: {
      title: 'Créer une application Vue',
      text: 'Passez cette étape si vous en avez déjà une. Le modèle suit votre choix TS/JS ci-dessous : {template}.',
    },
    tailwind: {
      title: 'Ajouter Tailwind CSS 4',
      text: 'Les styles du kit sont des utilitaires Tailwind : c’est donc Tailwind qui les compile dans votre CSS.',
    },
    kit: {
      title: 'Ajouter rei-kit',
      text: 'Avec le jeu d’icônes que quelques composants utilisent. Aucune autre dépendance à l’exécution.',
    },
    styles: {
      title: 'Importer les styles',
      text: 'Remplacez le contenu de votre feuille de style par ces deux lignes. Elles apportent les styles de tous les composants, les quatre matériaux, les dix palettes et les utilitaires d’animation, et indiquent à Tailwind où se trouvent les composants.',
    },
    use: {
      title: 'Utiliser un composant',
      text: 'Importez ce dont vous avez besoin depuis {pkg} ; tout ce que vous n’importez pas reste hors de votre bundle. Chaque composant ci-dessous a un exemple comme celui-ci.',
    },
    screen: {
      title: 'Construire un écran, pas un composant',
      text: 'Un formulaire, parce que c’est l’écran le plus courant et celui où ce kit économise le plus de travail. Le plus fastidieux n’est pas les champs : c’est l’id généré, le libellé qui le désigne, l’aide et l’erreur qui partagent {attr}, et un récapitulatif qui prend le focus quand l’envoi est refusé, pour que personne ne reste sur un bouton qui semble n’avoir rien fait. Tout cela est déjà câblé. Envoyez-le vide.',
    },
    makeTitle: 'Faites-le à votre image, sans toucher à un composant.',
    makeLead:
      'Deux décisions, chacune tenant en une ligne de CSS ou un attribut : les couleurs, et la matière des surfaces. Essayez-les ici, cette page suit.',
    colour: {
      kicker: 'Couleur',
      title: 'Choisissez une palette, ou apportez votre marque',
      text: 'Dix palettes, chacune mesurée selon WCAG AA en clair et en sombre. Ou définissez vos propres couleurs ; le texte posé sur chaque couleur pleine est choisi pour vous.',
      waysPalette: 'Une palette',
      waysBrand: 'Votre marque',
    },
    material: {
      kicker: 'Matériau',
      title: 'Décidez-le une fois, ou laissez vos utilisateurs choisir',
      text: 'La matière dont est faite chaque surface. Hibi et Kakei laissent ce choix dans leurs réglages ; une ligne de code suffit.',
      waysOnce: 'Décider une fois',
      waysUsers: 'Laisser choisir',
    },
  },
}
