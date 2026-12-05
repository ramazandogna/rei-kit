import { SIZE, kb } from '../../sizes.ts'

/**
 * Les textes de la page d’accueil dits deux fois : par l’application, et dans
 * le HTML statique lu par un robot avant l’hydratation (`scripts/prerender-docs.mjs`,
 * qui transforme aussi la FAQ en JSON-LD FAQPage). Chaque affirmation est
 * appuyée par le README, les tests ou bench/results.json.
 */
export default {
  h1: 'Bibliothèque de composants Vue 3 accessibles pour Tailwind CSS 4',
  faqTitle: 'Questions fréquentes',
  faq: [
    {
      q: 'Qu’est-ce que rei-kit ?',
      a: 'rei-kit est une bibliothèque de composants Vue 3 open source et un système de design pour Tailwind CSS 4. Chaque composant est thématisé par rôle, pas par couleur : quatre matériaux (quiet, glassmorphism, neobrutalism et soft), dix palettes et le mode clair ou sombre fonctionnent donc tous avec le même balisage.',
    },
    {
      q: 'Prend-il en charge Tailwind CSS 4 ?',
      a: 'Oui, Tailwind CSS 4 est la seule cible. Vous importez tailwindcss, puis les fichiers tokens.css, materials.css et palettes.css du kit ; les tokens sont de simples propriétés CSS personnalisées, il n’y a donc aucune configuration Tailwind à étendre. Tailwind 3 et Vue 2 ne sont pas pris en charge.',
    },
    {
      q: 'Fonctionne-t-il avec Nuxt et le rendu côté serveur ?',
      a: 'Oui. Dans Nuxt, c’est une simple dépendance Vue : importez les composants depuis rei-kit comme d’habitude. Chaque composant est compatible SSR, et un test rend chacun d’eux sur un serveur. Il n’y a pas de module Nuxt, et il n’en faut pas.',
    },
    {
      q: 'Les composants sont-ils vraiment accessibles ?',
      a: 'Les composants suivent les motifs WAI-ARIA pour le clavier, le focus et les libellés, et chaque palette est vérifiée selon le contraste WCAG AA en clair et en sombre. Les surcouches piègent puis restituent le focus, et les animations se coupent avec prefers-reduced-motion.',
    },
    {
      q: 'Comment changer de thème ?',
      a: 'Définissez un attribut sur l’élément racine : data-material choisit le matériau, data-palette la palette, et une classe dark le mode. Aucun composant ne change ; toutes les surfaces suivent.',
    },
    {
      q: 'Quel est son poids, et est-il compatible avec le tree-shaking ?',
      a: `Chaque composant est son propre module, compatible avec le tree-shaking et sans dépendance à l’exécution. Mesuré minifié et compressé en gzip, Vue exclu, un bouton coûte ${kb(SIZE.button)} de JavaScript, un bouton, un champ et une modale ensemble ${kb(SIZE.trio)}, et tous les composants ${kb(SIZE.all)}. Le CSS de base pèse ${kb(SIZE.css)}, payé une seule fois quoi que vous importiez.`,
    },
    {
      q: 'rei-kit est-il prêt pour l’IA ?',
      a: 'Oui. Chaque page de composant a un onglet de prompt IA prêt à coller, et le site publie llms.txt et llms-full.txt, qui listent chaque composant et son usage. Des props entièrement typées donnent aux outils de code IA comme Copilot, Cursor et Claude un contrat exact, si bien que le code qu’ils écrivent correspond à l’API réelle.',
    },
    {
      q: 'Sous quelle licence est-il publié ?',
      a: 'MIT. Il est libre pour un usage personnel comme commercial, et le code source est sur GitHub.',
    },
    {
      q: 'En quoi diffère-t-il de shadcn-vue, Nuxt UI, PrimeVue ou Vuetify ?',
      a: 'rei-kit est un paquet npm que vous mettez à jour, pas du code que vous copiez, et il fournit un seul système de tokens par rôle qui change de matériau et de palette à l’exécution. PrimeVue et Vuetify sont plus volumineux et plus anciens, avec plus de composants et de fonctions pour l’entreprise ; shadcn-vue vous donne le code source à posséder ; Nuxt UI est conçu autour de Nuxt. Choisissez rei-kit si vous voulez Tailwind 4, la thématisation à l’exécution et une empreinte réduite, sans dépendance.',
    },
  ],
  hero: {
    changeOne: 'Changez un seul attribut.',
    everySurface: 'Toutes les surfaces suivent.',
    sub: (count: number, button: string) =>
      `${count} composants Vue 3 accessibles pour Tailwind CSS 4. Quatre matériaux, dix palettes vérifiées WCAG et le mode sombre, avec le même balisage. Un bouton pèse ${button}.`,
    copyInstall: 'Copier la commande d’installation',
    copied: 'Copié',
    copyError: 'Copie impossible',
    browse: 'Parcourir les composants →',
    searchHint: '⌘K pour rechercher',
    stageCaption: 'La même carte dans quatre matériaux : quiet, glass, brutal et soft.',
    tourPause: 'Mettre la visite en pause',
    tourPlay: 'Lancer la visite',
    pause: 'Pause',
    play: 'Lecture',
    palette: 'Palette',
  },
  card: {
    name: 'Aiko Tanaka',
    greeting: 'Bonsoir, Aiko',
    streak: '21e jour de votre série',
    days21: '21 jours',
    saved: 'Économisé ce mois-ci',
    days: 'Jours',
    words: 'Mots',
    recall: 'Rappel',
    level: 'JLPT N4',
    progress: 'Progression JLPT',
    reminder: 'Rappel quotidien',
    save: 'Enregistrer la progression',
    undo: 'Annuler',
  },
  nav: {
    why: 'Pourquoi rei-kit',
    looks: 'Matériaux et palettes',
    effects: 'Effets',
    install: 'Installation',
    step1: '1. Installer',
    step2: '2. Importer les styles',
    step3: '3. Utiliser un composant',
    ai: 'Pensé pour l’IA',
    faq: 'FAQ',
  },
  install: {
    eyebrow: 'Installation',
    title: 'Installez rei-kit en trois étapes.',
    step1: 'Ajouter le paquet',
    step2: 'Importer les styles',
    step3: 'Utiliser un composant',
    guide: 'Lire le guide d’installation complet →',
  },
  features: {
    title: 'Tranchant comme un rasoir.',
    titleEnd: ' Léger comme une plume.',
    lead: (count: number, button: string, trio: string, all: string, css: string) =>
      `${count} composants. Un BaseButton coûte ${button} de JavaScript ; un bouton, un champ et une modale ensemble coûtent ${trio}, et tous les composants ${all} (minifié, gzip, Vue exclu). Le CSS de base pèse ${css}, payé une seule fois.`,
    weightsLabel: 'Poids mesuré du JavaScript, minifié et compressé en gzip',
    weightButton: 'un BaseButton',
    weightTrio: 'bouton + champ + modale',
    weightElement: 'les trois mêmes dans Element Plus',
    weightPrime: 'les trois mêmes dans PrimeVue',
    blocks: [
      {
        title: 'Prêt pour l’IA dès le premier prompt',
        body: 'Chaque page de composant a un onglet de prompt IA à coller directement dans votre assistant, et le site fournit llms.txt et llms-full.txt. Des props typées donnent à Copilot, Cursor et Claude un contrat précis : le code généré compile au lieu de deviner.',
      },
      {
        title: 'TypeScript et JavaScript, sur un pied d’égalité',
        body: 'Chaque exemple est présenté en TypeScript et en JavaScript. Props, événements et slots sont entièrement typés, sans aucun any : l’autocomplétion et la vérification des types fonctionnent dès l’installation.',
      },
      {
        title: 'Accessible par défaut',
        body: 'Les composants suivent les motifs WAI-ARIA pour le clavier, le focus et les libellés ; les surcouches piègent puis restituent le focus. Chaque palette est vérifiée selon le contraste WCAG AA en clair et en sombre, et les animations respectent prefers-reduced-motion.',
      },
      {
        title: 'Un attribut change l’apparence',
        body: 'Définissez data-material et data-palette sur la racine et toutes les surfaces suivent : quiet, glassmorphism, neobrutalism ou soft, sur dix palettes, en clair ou en sombre. Aucun composant à modifier, aucune configuration Tailwind à étendre.',
      },
    ],
    lightTitle: 'Léger, et mesuré',
    lightBody: (element: string, prime: string, trio: string) =>
      `Dans notre benchmark, les trois mêmes composants pèsent ${element} dans Element Plus et ${prime} dans PrimeVue, contre ${trio} ici.`,
  },
  ai: {
    badge: 'IA / LLM',
    title: 'Un kit d’interface moderne 100 % adapté à l’IA et aux LLM',
    pitch:
      'Chaque composant porte une JSDoc écrite pour le prochain lecteur, humain ou modèle, afin que le code généré utilise les vraies props au lieu de deviner.',
    hoverTitle: 'Survolez BaseCombobox dans votre éditeur',
    hoverLabel: 'JSDoc affichée au survol de BaseCombobox',
    points: [
      'Chaque exemple est un vrai fichier, vérifié par rapport aux props du composant, puis copié dans la JSDoc que votre éditeur affiche au survol.',
      'Chaque page de composant a un onglet de prompt IA : un objectif, le prompt qui en découle, prêt à coller dans votre assistant.',
      'Le site fournit llms.txt et llms-full.txt, un plan et un résumé en une ligne de chaque composant.',
    ],
    goalLabel: 'Que construisez-vous ?',
    promptLabel: 'Prompt',
    copyPrompt: 'Copier le prompt',
    copied: 'Copié',
    openInClaude: 'Ouvrir dans Claude',
    newTab: ' (s’ouvre dans un nouvel onglet)',
    note: 'Généré dans votre navigateur. Rien n’est envoyé tant que vous ne cliquez pas.',
  },
  evidence: {
    label: 'Preuves',
    title: 'Plus léger à mesure que vous en utilisez.',
    lead: 'Tout kit paraît léger dans une démo. Celui-ci est une feuille de style unique et du JavaScript par composant, si bien que le dixième composant ne coûte presque rien, soit l’inverse d’un kit qui embarque ses styles dans son JavaScript. Voici ce que cela donne sur un écran réel : dix composants, empaquetés comme la documentation de chaque kit le prescrit.',
    chartLabel: 'Poids total du bundle à dix composants, par kit',
    smaller:
      'Un quart plus léger à trois composants ; {strong}. Sept composants de plus coûtent environ 5 KB à ce kit et de 60 à 125 aux autres, car ici seul le JavaScript grossit.',
    smallerStrong: (times: string) => `${times} fois plus léger à dix`,
    drawn:
      'Dessiné avec le {chart} du kit lui-même, à partir du fichier que {file} écrit. En dessous, c’est un tableau, l’échelle part de zéro, et un test échoue si les chiffres ne sont pas ceux de la version publiée.',
    numbersTitle: 'Les chiffres, dans les deux cas',
    colKit: 'Kit',
    colJs: 'JavaScript',
    colCss: 'CSS',
    colTotal: 'Total',
    caption: (suite: string) => `Poids du bundle par kit — ${suite}`,
    caveat:
      'Trois composants, c’est le cas {least} favorable à une feuille de style unique, et c’est pourtant celui que ce kit gagne. Rien n’a été mesuré au-delà de dix, et il s’agit de dix composants importés, pas d’une application qui les utilise. La ligne à dix composants utilise {dataTable} et non le {baseTable} plus simple, parce que les autres embarquent une grille de données et que la comparaison porte sur la partie la plus lourde. Lancez-le vous-même : {command}. Mesuré le {date}.',
    least: 'le moins',
    cssTitle: (size: string) => `Où vont les ${size} fixes`,
    cssBody:
      'Presque tout tient dans un seul fichier : les styles de tous les composants, livrés d’un bloc. C’est ce que porte une application qui en utilise trois, et ce qu’une application qui en utilise quatre-vingt-dix ne repaie jamais.',
    donutLabel: 'Ce que contient le préréglage mobile.css',
    stylesheet: {
      components: 'Styles des composants',
      tokens: 'Tokens et utilitaires',
      palettes: 'Dix palettes, deux modes',
      motion: 'Animation',
      materials: 'Quatre matériaux',
    },
    a11yTitle: 'Il ne prétend pas être accessible',
    a11yLead:
      'Il a des vérifications qui passent au rouge, et chacune a été validée en cassant ce qu’elle protège. Trois des 1 333, pour montrer de quoi il s’agit :',
    headline: [
      {
        what: 'ArrowLeft, en arabe, doit faire avancer',
        why: 'dix composants reculaient à travers eux-mêmes, alors que le code passait le typage, s’affichait et réussissait axe',
      },
      {
        what: 'chaque exemple audité ouvert, pas seulement fermé',
        why: 'un menu, une boîte de dialogue et une liste de combobox sont précisément là où vit l’ARIA',
      },
      {
        what: 'le vrai tarball, installé dans trois applications',
        why: 'chacune de leurs propres suites de tests s’exécute dessus avant toute publication',
      },
    ],
    restTitle: 'Le reste, et ce qui n’est toujours pas mesuré',
    guards: [
      'Un cas par fichier, qui lit chaque feuille de style à la recherche d’une propriété qui choisit un côté (un `padding-left` là où `padding-inline-start` était voulu) et d’un dégradé unilatéral sans équivalent de droite à gauche. Il en a trouvé 61 dès sa première exécution.',
      'Un cas par contrôle, qui appuie sur ArrowLeft dans un document de droite à gauche et vérifie que le focus avance. Dix composants reculaient à travers eux-mêmes. Le code passe le typage, s’affiche, réussit axe, et seul quelqu’un qui lit l’arabe le voit.',
      'axe sur chaque exemple d’utilisation, puis de nouveau avec chacun ouvert. Un menu, une boîte de dialogue et une liste de combobox sont précisément là où vit l’ARIA, et un audit à l’état fermé n’en dit rien.',
      'Lit chaque composant pour y trouver un anneau de focus. S’il manque, le code compile, s’affiche et passe toutes les autres vérifications du projet.',
      'Un cas par composant pour une valeur hexadécimale, et un pour un `text-white` sur un rôle plein. Ni l’une ni l’autre n’est une couleur qu’une palette peut suivre, et le blanc sur l’avertissement de ce kit mesure 2,3:1.',
      'Nomme chaque export d’exécution des six points d’entrée. Un kit compile très bien sans un export que rien, à l’intérieur, n’appelle.',
      'Échoue si un composant n’a pas d’exemple d’utilisation, de description ou de test de comportement. La documentation ne peut pas prendre de retard sur le paquet.',
      'Empaquette le vrai tarball, l’installe dans trois applications distinctes et lance toute la chaîne de contrôle de chacune. La seule vérification qui importe le paquet comme le fait une application.',
    ],
    notMeasuredTitle: 'Ce qui n’est toujours pas mesuré.',
    notMeasured:
      '{strong} Ces tests s’exécutent dans jsdom, qui n’a pas de mise en page, si bien que le contraste et l’ordre du focus restent hors de portée. Les règles axe correspondantes sont désactivées plutôt que de passer sans rien dire, et les palettes sont vérifiées en mesurant leurs associations. Il faut pour cela un vrai navigateur, et tant qu’il n’existe pas, cette page le dit.',
  },
}
