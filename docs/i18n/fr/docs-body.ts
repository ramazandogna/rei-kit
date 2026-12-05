/**
 * Les textes des pages de docs, par slug, et le tableau des conventions.
 * `{name}` marque l’endroit où le gabarit place du code ou un lien (voir `T.vue`).
 * `conventions.rules` suit l’ordre de `CONVENTIONS` dans `docs/conventions.ts` ;
 * une paire d’accents graves dans une règle marque du code.
 */
export default {
  common: {
    docsNav: 'Docs',
    onThisPage: 'Sur cette page',
    eyebrow: 'Docs',
    pagesNav: 'Pages de la documentation',
    previous: 'Précédent',
    next: 'Suivant',
  },
  install: {
    installTitle: 'Installer le paquet',
    installIntro:
      'Vous êtes déjà sur Vue 3.5 et Tailwind CSS 4 ? Cette ligne et {styles} suffisent. Si vous partez d’un dossier vide, suivez les étapes ci-dessous.',
    stylesLink: 'les deux imports de styles',
    runsOnTitle: 'Environnements pris en charge',
    platform: (vue: string, tailwind: string): string[] => [
      `Vue ${vue} (Composition API)`,
      `Tailwind CSS ${tailwind} (plugin Vite)`,
      'TypeScript (types inclus) et JavaScript (même API)',
      'SSR et prérendu',
      'Licence MIT',
    ],
  },
  conventions: {
    rulesTitle: 'Les règles',
    rulesIntro:
      'Tous les composants suivent les mêmes quelques règles : l’API d’un composant que vous n’avez pas encore utilisé ressemble donc presque toujours à celle d’un composant que vous connaissez déjà.',
    rules: [
      {
        topic: 'Taille',
        rule: 'La prop `size` accepte `sm`, `md` ou `lg`, et `md` est la valeur par défaut. Les champs de formulaire s’arrêtent à `md` ; `BaseButton` ajoute `xs` pour une action compacte.',
      },
      {
        topic: 'Valeur',
        rule: 'Tout contrôle qui porte une valeur la reçoit via `v-model`. Une seconde valeur passe par un modèle nommé, comme `v-model:expanded` ou `v-model:sort`.',
      },
      {
        topic: 'Ouverture',
        rule: 'Toute surcouche s’ouvre avec `v-model` et reste fermée quand le modèle vaut `false` ou est omis. Échap et le voile de fond le repassent à `false` pour vous.',
      },
      {
        topic: 'Texte',
        rule: 'Le kit n’embarque aucun texte. Chaque texte intégré arrive par une prop dont le nom se termine par `Label` (`closeLabel`, `emptyLabel`, `nextLabel`), déjà traduit. `label` est le nom accessible, `title` un titre visible.',
      },
      {
        topic: 'Ton d’état',
        rule: 'Les composants qui signalent un état prennent `tone` dans un même ensemble (`neutral`, `primary`, `info`, `success`, `warning`, `danger`), chacun n’acceptant que les valeurs qui ont du sens pour lui.',
      },
      {
        topic: 'Ton des données',
        rule: 'Les graphiques et les repères de données utilisent à la place les rôles de couleur du thème, parmi `primary`, `accent`, `positive`, `warning`, `negative` et `ink`.',
      },
      {
        topic: 'État',
        rule: '`disabled` désactive un contrôle. `loading` indique qu’un contrôle attend le résultat de sa propre action ; `busy` indique qu’un formulaire ou un flux entier attend, et transmet l’attente à tous les contrôles qu’il contient.',
      },
      {
        topic: 'Style',
        rule: 'Couleurs, rayons et ombres sont des rôles, jamais des valeurs : `bg-primary`, `rounded-card`, `rounded-pill`. Modifiez le rôle dans `@theme` et tous les composants suivent.',
      },
      {
        topic: 'Comportement sans l’apparence',
        rule: 'Les composants qui enveloppent un élément natif acceptent `variant="unstyled"` : le comportement, le focus et l’ARIA restent ; l’habillage disparaît.',
      },
    ],
  },
  motion: {
    reducedTitle: 'Animations réduites',
    reducedBody:
      'Tout ce qui bouge vérifie {query}. Les compteurs affichent leur valeur finale, les défilements continus s’arrêtent, le texte rotatif garde un seul mot et les effets affichent une image fixe. Aucune animation ne dure plus de cinq secondes, sauf si vous l’activez avec {loop}.',
  },
  accessibility: {
    whatTitle: 'Ce qui est couvert',
    whatLead: 'Des palettes WCAG AA, des interactions clavier APG, le tout testé.',
    whatBody:
      'Chaque association de couleurs d’une palette est mesurée en clair et en sombre avant publication. Les interactions clavier suivent les WAI-ARIA Authoring Practices. C’est un kit, pas une garantie sur votre produit : une application bâtie sur des briques accessibles peut rester inaccessible. Testez donc au clavier et avec un lecteur d’écran.',
  },
  performance: {},
  rtl: {
    tryTitle: 'Essayer',
    switchLabel: 'De droite à gauche',
    nameLabel: 'Nom',
    namePlaceholder: 'Aiko',
    nextButton: 'Suivant',
    body: 'Les composants utilisent des propriétés logiques, et les touches qui signifient « suivant » sont inversées par les utilitaires du kit.',
  },
  check: {
    runTitle: 'Lancer la vérification',
    runBody:
      'Un composant qui s’affiche sans style signale presque toujours un import manquant ou une ligne {source} absente. {fn} lit votre CSS et les tokens du kit, puis nomme le problème.',
  },
}
