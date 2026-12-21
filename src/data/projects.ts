/*
 * Tout le contenu des études de cas vit ici.
 * Pour changer un visuel : remplacer `src` (les fichiers sont dans public/img/…).
 * Pour changer une phrase : modifier `text`. Une étape = une phrase.
 */

/** outline : simple contour gris clair, pour les images à fond blanc */
export type Frame = 'none' | 'laptop' | 'phone' | 'card' | 'outline';

export interface Shot {
  src: string;
  alt: string;
  frame?: Frame;
  caption?: string;
  /** Format de l'écran dans un mockup laptop (par défaut 16 / 10) */
  aspect?: string;
  /** Fond de la zone autour du visuel */
  bg?: string;
  video?: boolean;
  /** Largeur / hauteur de l'image : sert à aligner les visuels d'une mosaïque sur la même hauteur */
  ratio?: number;
  /** Largeur maximale du visuel principal (ex. '960px') */
  maxWidth?: string;
  /** Carrousel : coins du haut arrondis (capture d'une modale) */
  roundedTop?: boolean;
}

/*
 * bleed    : visuel principal pleine largeur, les suivants en grille de 2
 * overflow : texte collant à gauche, visuels qui débordent de l'écran à droite
 * split    : écran coupé en deux, visuel sur un aplat coloré / texte
 * phones   : rangée de téléphones
 * mosaic   : un grand visuel + des visuels secondaires
 * focus    : focus composant sur fond sombre
 * brand    : logo + palette (utilise `project.brand`)
 * duo      : section compacte, deux blocs côte à côte (image + phrase), utilise `blocks`
 * showcase : carrousel horizontal sur fond sombre (façon Apple), défilement au doigt ou aux flèches
 * results  : texte + visuel plein cadre (1re image de `shots`), chiffres facultatifs dans `stats`
 * list     : enseignements numérotés en grille (utilise `items`)
 * cta      : grand lien de fin de page (utilise `link`)
 * custom   : section sur mesure, propre à un projet (utilise `component`)
 */
export type StepLayout =
  | 'bleed'
  | 'overflow'
  | 'split'
  | 'phones'
  | 'mosaic'
  | 'focus'
  | 'brand'
  | 'duo'
  | 'showcase'
  | 'results'
  | 'list'
  | 'cta'
  | 'custom';

/** Sections sur mesure de Camille's sketchbook (composants vivants repris de l'app) */
export type CustomSection = 'sketch-kit' | 'sketch-color' | 'sketch-rituals' | 'sketch-editor' | 'sketch-system';

export interface Step {
  title: string;
  text: string;
  layout: StepLayout;
  shots: Shot[];
  /** Remplace le numéro (ex. « Focus composant ») ; l'étape n'est alors pas numérotée */
  kicker?: string;
  /** Blocs de la mise en page `duo` (image + légende). Le titre est facultatif ;
   *  avec `shot.ratio`, les colonnes suivent la largeur des images pour qu'elles aient la même hauteur */
  blocks?: { title?: string; text: string; shot: Shot }[];
  /** Mise en page `duo` : petit label au-dessus de `text` (ex. « Contexte ») */
  textLabel?: string;
  /** Petite mention sous les visuels (mise en page `mosaic`), ex. « Chiffres indicatifs » */
  note?: string;
  /** Mise en page `focus` : la rangée de détails s'affiche avant le grand visuel */
  detailsFirst?: boolean;
  /** Largeur maximale des visuels (mise en page `mosaic`), ex. 'min(1040px, 80%)' */
  maxWidth?: string;
  /** Chiffres de la mise en page `results` (facultatifs) ; `step` : nom de l'étape du process qu'ils illustrent */
  stats?: { value: string; label: string; step?: string }[];
  /** Mots-clés affichés en pastilles (ex. concepts mis en pratique) */
  tags?: string[];
  /** Mise en page `list` : un titre court + une ou deux phrases par élément */
  items?: { title: string; text: string; icon?: string }[];
  /** Mise en page `cta` : le lien, son texte et une petite mention dessous */
  link?: { href: string; label: string; note?: string; credit?: string };
  /** Mise en page `custom` : la section à afficher */
  component?: CustomSection;
}

export interface Swatch {
  name: string;
  hex: string;
  dark?: boolean;
  /** Position dans la grille mobile (2 colonnes), si elle diffère de l'ordre de la liste */
  mobileOrder?: number;
}

export interface Project {
  slug: string;
  client: string;
  title: string;
  tagline: string;
  /** Texte sous la grande vignette de l'accueil (par défaut : tagline) */
  teaser?: string;
  year: string;
  tier: 'main' | 'side';
  meta: { label: string; value: string }[];
  problem: string;
  /** Titre de la section du problème (par défaut : « Le problème ») */
  problemLabel?: string;
  /** Suite du problème, en plus petit sous la grande phrase */
  problemMore?: string;
  /** Outil mis en avant sur la vignette et dans l'en-tête (ex. « Claude Code ») */
  /** Nom affiché sur la vignette de l'accueil, à la place de « client : titre » */
  homeTitle?: string;
  builtWith?: 'Claude Code';
  /** Lien mis en avant dans l'en-tête, à côté de l'outil (ex. la doc Storybook) */
  headerLink?: { href: string; label: string };
  /** mobilePosition : cadrage sur mobile, où la bannière est recadrée en hauteur.
   *  custom : bannière composée en code (src sert alors d'aperçu, ex. « Projet suivant ») */
  banner: { src: string; position?: string; mobilePosition?: string; fit?: 'cover' | 'contain'; bg?: string; custom?: 'sketchbook' };
  /** Vignette de la page d'accueil (par défaut : la bannière) */
  cover?: { src: string; position?: string; fit?: 'cover' | 'contain'; bg?: string };
  /** Interface affichée au survol de la vignette, sur la teinte du projet */
  hover?: { src: string };
  colors: {
    tint: string; // bloc d'en-tête
    ink: string; // texte sur la teinte
    soft: string; // fond des étapes
    deep: string; // fond des focus composants
    accent: string;
  };
  intro?: Shot;
  steps: Step[];
  brand?: { logo: string; logoBg: string; swatches: Swatch[] };
}

export const projects: Project[] = [
  {
    slug: 'playplay',
    client: 'PlayPlay',
    title: 'Avatar IA',
    tagline: 'Repenser la création de vidéos avec un avatar IA.',
    teaser: "Concevoir l'avatar IA d'un studio vidéo utilisé par les grands groupes",
    year: '2026',
    tier: 'main',
    meta: [
      { label: 'Rôle', value: 'Product Designer' },
      { label: 'Année', value: '2026' },
      { label: 'Équipe', value: 'Squad PM + tech lead' },
      { label: 'Contexte', value: 'Studio vidéo utilisé par 3 000+ entreprises (EDF, Airbus, Thales…)' },
    ],
    problem:
      "PlayPlay proposait déjà de créer des vidéos avec un avatar IA, mais les équipes marketing l'utilisaient très peu.",
    // Mobile : cadrée sur le logo (le mockup est trop large pour tenir en entier)
    banner: { src: '/img/playplay/banner.webp', position: '50% 50%', mobilePosition: '3% 50%' },
    // Vignette 4/3 de l'accueil : bannière entière, prolongée par les couleurs de ses bords haut et bas
    cover: {
      src: '/img/playplay/banner.webp',
      fit: 'contain',
      bg: 'linear-gradient(#B454FF 0 50%, #FA6269 50% 100%)',
    },
    hover: { src: '/img/playplay/pick-avatar.webp' },
    colors: { tint: '#E6D9FF', ink: '#260A47', soft: '#F4EEFF', deep: '#1B0B33', accent: '#B353FF' },
    intro: { src: '/media/playplay.mp4', alt: 'Présentation du studio PlayPlay', frame: 'laptop', video: true, aspect: '16 / 9', maxWidth: '1080px' },
    steps: [
      {
        title: 'Partir des usagers',
        text: 'Comprendre le faible usage : analyse du design existant et des retours utilisateurs.',
        layout: 'mosaic',
        note: '(Chiffres indicatifs)',
        maxWidth: 'min(1040px, 80%)',
        shots: [
          { src: '/img/playplay/existant.webp', ratio: 1.5, alt: "Analyse de l'existant : répartition de l'espace à l'écran", caption: "Carte des espaces de l'existant" },
          { src: '/img/playplay/data.webp', ratio: 0.48, alt: 'Données et retours sur les avatars IA', caption: 'Data & feedback', frame: 'outline' },
          { src: '/img/playplay/retours.webp', ratio: 0.211, alt: 'Signaux clients classés par impact', caption: 'Signaux CSM', frame: 'outline' },
        ],
      },
      {
        title: 'Explorer les pistes',
        text: "J'ai proposé plusieurs pistes de design, puis un user flow validé avec l'équipe.",
        layout: 'overflow',
        shots: [
          { src: '/img/playplay/solutions.webp', alt: 'Différentes solutions de design proposées', caption: 'Pistes de design comparées' },
          { src: '/img/playplay/user-flow.webp', alt: 'User flow cible de la génération d’avatar', caption: 'User flow cible', frame: 'outline' },
        ],
      },
      {
        title: 'Concevoir dans le design system',
        text: "L'utilisateur choisit son avatar, sa voix, puis écrit son script.",
        layout: 'showcase',
        shots: [
          { src: '/img/playplay/pick-avatar.webp', alt: 'Étape 1 : choix de l’avatar', ratio: 2.13, caption: 'Choisir son avatar, ou importer le sien.', roundedTop: true },
          { src: '/img/playplay/pick-voice.webp', alt: 'Étape 2 : choix de la voix', ratio: 2.13, caption: 'Choisir une langue et une voix.' },
          { src: '/img/playplay/write-script.webp', alt: 'Étape 3 : écriture du script', ratio: 2.13, caption: 'Écrire le script, régler la vitesse, générer.' },
        ],
      },
      {
        title: 'Résultats',
        text: "La nouvelle version a été très bien accueillie. La démo a été envoyée à toute l'équipe commerciale pour la présenter aux clients.",
        layout: 'results',
        shots: [
          {
            src: '/img/playplay/logo-white.webp',
            alt: 'Logo PlayPlay',
            // Dégradé de marque PlayPlay recréé en CSS (net à toutes les tailles)
            bg: 'radial-gradient(70% 60% at 95% 92%, #FF8A3D 0%, rgba(240, 100, 110, 0.85) 32%, rgba(227, 94, 150, 0) 72%), radial-gradient(55% 50% at 0% 0%, rgba(98, 92, 255, 0.95) 0%, rgba(98, 92, 255, 0) 70%), #A04DFF',
          },
        ],
      },
      {
        kicker: 'Aussi chez PlayPlay',
        title: 'Conformité IA : un watermark multilingue',
        textLabel: 'Contexte',
        text: "Avec la nouvelle réglementation sur l'IA (AI Act), les contenus générés par IA doivent être identifiables pour les clients.",
        layout: 'duo',
        shots: [],
        blocks: [
          {
            text: 'Le watermark intégré au design system : états et composants',
            shot: {
              src: '/img/playplay/watermark.webp',
              alt: 'Composant AI Watermark du design system : variantes en anglais, français et allemand, 2 tailles et 2 styles',
              ratio: 2400 / 1946,
            },
          },
          {
            text: 'Côté utilisateur, le watermark peut être positionné sur les vidéos librement',
            shot: {
              src: '/img/playplay/watermark-placement.webp',
              alt: "Studio PlayPlay : watermark « AI Generated » placé sur une vidéo, depuis la bibliothèque d'éléments",
              ratio: 2400 / 1167,
            },
          },
        ],
      },
    ],
  },
  {
    slug: 'weneeds',
    client: 'Weneeds',
    title: 'Interview IA',
    tagline: "Un recrutement augmenté par l'IA, qui reste humain.",
    year: '2024',
    tier: 'main',
    meta: [
      { label: 'Rôle', value: 'Product Designer & gestion produit' },
      { label: 'Année', value: '2024 — 2025' },
      { label: 'Équipe', value: 'Seule designer, avec 4 développeurs' },
      { label: 'Contexte', value: 'Startup SaaS B2B · direction artistique complète' },
    ],
    problem:
      'Les recruteurs de PME manquent de temps pour trier les candidatures, et le CV ne suffit pas à repérer les bons profils.',
    banner: { src: '/img/weneeds/banner.webp', position: '50% 40%' },
    cover: { src: '/img/weneeds/banner.webp', position: '36% 50%' },
    hover: { src: '/img/weneeds/assistant.webp' },
    colors: { tint: '#C7CAFF', ink: '#222222', soft: '#F4F4F4', deep: '#222222', accent: '#696FF9' },
    brand: {
      logo: '/img/weneeds/logo.webp',
      logoBg: '#696FF9',
      swatches: [
        { name: 'Rose', hex: '#FFC3D4' },
        { name: 'Gris clair', hex: '#F4F4F4' },
        { name: 'Encre', hex: '#222222', dark: true },
        // Sur mobile, Blanc et Indigo échangent leur place
        { name: 'Blanc', hex: '#FDFDFD', mobileOrder: 4 },
        { name: 'Indigo', hex: '#696FF9', dark: true, mobileOrder: 3 },
        { name: 'Lavande', hex: '#C7CAFF' },
      ],
    },
    steps: [
      {
        title: 'Créer la marque',
        text: "Toute la direction artistique : un logo qui sourit et une palette douce, à l'opposé des outils RH froids.",
        layout: 'brand',
        shots: [],
      },
      {
        title: 'Un onboarding qui fait le travail',
        text: "Le candidat importe son CV ou son profil LinkedIn : l'IA remplit son profil à sa place, en quelques secondes.",
        layout: 'phones',
        shots: [
          { src: '/img/weneeds/onboarding.webp', alt: 'Onboarding mobile', frame: 'phone', caption: 'Onboarding' },
          { src: '/img/weneeds/experience.webp', alt: 'Expérience générée par l’IA', frame: 'phone', caption: 'Expérience pré-remplie' },
          { src: '/img/weneeds/widgets.webp', alt: 'Widgets recommandés', frame: 'phone', caption: 'Widgets recommandés' },
        ],
      },
      {
        title: "L'interview IA",
        text: "Une interview IA en dix questions remplace l'appel de pré-qualification de 15 minutes.",
        layout: 'split',
        shots: [{ src: '/img/weneeds/interview.webp', alt: "Interview IA d'un candidat sur mobile" }],
      },
      {
        kicker: 'Focus composant',
        title: 'Widgets modulaires',
        text: "Des widgets pour qu'un profil raconte plus qu'un CV.",
        layout: 'focus',
        detailsFirst: true,
        shots: [
          { src: '/img/weneeds/formulaire.webp', alt: 'Formulaire du widget Citations de motivation, étape par étape', caption: 'Widget Citations · création en 5 écrans' },
          { src: '/img/weneeds/widgets-catalogue.webp', alt: 'Catalogue de widgets sur mobile', frame: 'phone', caption: 'Catalogue de widgets' },
          { src: '/img/weneeds/profil.webp', alt: 'Profil candidat composé de widgets', caption: 'Profil candidat' },
        ],
      },
      {
        title: 'Le dashboard recruteur',
        text: "Le recruteur voit d'un coup d'œil les forces du candidat, ses points de vigilance et les questions à poser en entretien.",
        layout: 'split',
        shots: [
          { src: '/img/weneeds/dashboard.webp', alt: 'Dashboard recruteur' },
        ],
      },
      {
        title: 'Un assistant, pas un robot',
        text: "Recruteurs et candidats posent leurs questions à l'assistant. Il répond et les informe sur leurs rendez-vous et leur matching.",
        layout: 'mosaic',
        shots: [
          { src: '/img/weneeds/assistant.webp', ratio: 1.76, alt: 'Assistant Weneeds sur desktop' },
        ],
      },
    ],
  },
  {
    slug: 'camille-sketchbook',
    client: 'Camille’s sketchbook',
    title: 'Suivi artistique',
    homeTitle: 'App de suivi artistique et son design system',
    tagline: 'Une app pour archiver mes dessins, codée avec Claude Code et structurée en design system.',
    year: '2026',
    tier: 'main',
    builtWith: 'Claude Code',
    headerLink: { href: 'https://camille-storybook.vercel.app/?path=/story/introduction--bienvenue', label: 'Design system sur Storybook' },
    meta: [
      { label: 'Rôle', value: 'Product design, design system & développement' },
      { label: 'Année', value: '2026' },
      { label: 'Contexte', value: 'Projet perso, conçu et codé en solo' },
      { label: 'Outils', value: 'Figma, Claude Code, Git, Storybook, Vercel' },
    ],
    problemLabel: 'Pourquoi je l’ai fait',
    problem:
      'Je dessine depuis des années, et le contexte de chaque dessin finit par se perdre : les références, l’humeur, ce que je voulais améliorer.',
    problemMore:
      'Je voulais garder une trace de mon travail et voir ma progression dans le temps. Alors j’ai conçu et codé une petite app pour ça, avec Claude Code.',
    // Bannière composée en code (titre manuscrit + dessins) ; l'image sert d'aperçu ailleurs
    banner: { src: '/img/sketchbook/landing.webp', custom: 'sketchbook' },
    cover: { src: '/img/sketchbook/cover.webp' },
    hover: { src: '/img/sketchbook/page-makima.webp' },
    colors: { tint: '#EFE7DA', ink: '#6E2A25', soft: '#F4EFE6', deep: '#6E2A25', accent: '#DF6A4C' },
    steps: [
      {
        title: 'L’idée',
        text: 'Une page par dessin, avec son histoire : sa palette, le mois, le temps passé, la musique, l’ambiance, les inspirations et une note.',
        layout: 'showcase',
        shots: [
          { src: '/img/sketchbook/landing.webp', alt: "Accueil du carnet : un mois par ligne, avec les dessins et la palette du mois", ratio: 1.951, caption: 'L’accueil : un mois par ligne. Au fil des mois, il devient la frise de ma progression.' },
          { src: '/img/sketchbook/page-makima.webp', alt: 'Page du dessin Makima : le dessin à gauche, sa fiche à droite', ratio: 1.947, caption: 'La fiche d’un dessin : palette, musique, ambiance et inspirations.' },
        ],
      },
      {
        title: 'Inspirations',
        text: 'Avant de coder : une maquette Figma, un benchmark et deux apps de référence.',
        layout: 'mosaic',
        note: '(Captures des apps One Year et Grug)',
        maxWidth: 'min(1240px, 90%)',
        shots: [
          { src: '/img/sketchbook/inspo-one-year.webp', ratio: 1.917, alt: "Captures de l'app One Year : journal, widget, humeur, confidentialité", caption: 'One Year, pour sa frise calme et personnelle' },
          { src: '/img/sketchbook/inspo-grug.webp', ratio: 1.778, alt: "Trois écrans de l'app Grug, au trait griffonné", caption: 'Grug, pour son trait griffonné façon doodle', frame: 'outline' },
        ],
      },
      {
        title: 'Une interface dessinée à la main',
        text: 'Un trait qui tremble, une police manuscrite, un papier : l’app doit ressembler à un carnet, pas à un dashboard.',
        layout: 'custom',
        component: 'sketch-kit',
        shots: [],
      },
      {
        title: 'Une page, une couleur',
        text: 'Chaque page prend la couleur de son dessin : le fond et le texte s’adaptent tout seuls, en gardant un contraste fort.',
        layout: 'custom',
        component: 'sketch-color',
        shots: [],
      },
      {
        kicker: 'Focus composant',
        title: 'Des petits rituels',
        text: 'Trois composants à tester : lancez la cassette, arrachez une page, entourez une inspiration.',
        layout: 'custom',
        component: 'sketch-rituals',
        shots: [],
      },
      {
        title: 'Un éditeur guidé',
        text: 'Ajouter un dessin en quelques étapes.',
        layout: 'custom',
        component: 'sketch-editor',
        shots: [],
      },
      {
        title: 'Le rendre partageable',
        text: 'L’app fonctionne sur mon ordinateur, mais elle est testable dans une démo.',
        link: { href: 'https://camille-sketchbook.vercel.app', label: 'Tester la démo' },
        layout: 'split',
        shots: [{ src: '/img/sketchbook/landing.webp', alt: "Accueil de la version en ligne : « try it! » invite à créer sa page avec le bouton +", frame: 'card' }],
      },
      {
        kicker: 'Focus design system',
        title: 'Du carnet au design system',
        text: 'Avec Claude Code, j’ai extrait un design system de l’app.',
        layout: 'custom',
        component: 'sketch-system',
        shots: [
          {
            src: '/img/sketchbook/storybook-docs.webp',
            alt: 'Storybook du carnet : la doc du composant Pastille, avec sa règle d’usage, ses trois variantes et un aperçu à tester',
            caption: 'Composant Pastille : règle d’usage, variantes et propriétés à tester.',
          },
        ],
        stats: [
          { step: 'Audit', value: '128', label: 'valeurs remplacées par une échelle de 6 paliers (4 à 24 px)' },
          { step: 'Tokens', value: '4', label: 'familles : couleurs, espacements, coins, contour tremblé' },
          { step: 'Composants', value: '3', label: 'composants (pastille, bouton, icônes) et 21 icônes, documentés dans Storybook' },
          { step: 'Vérification', value: '34', label: 'pages de documentation dans Storybook' },
        ],
        tags: [
          'Design tokens',
          'Composants & variantes',
          'Règles d’usage',
          'Thème dynamique',
          'Documentation vivante',
          'Refactoring sans régression',
          'Accessibilité',
          'Pilotage d’un agent IA',
        ],
        link: { href: 'https://camille-storybook.vercel.app/?path=/story/introduction--bienvenue', label: 'Explorer le Storybook' },
      },
      {
        title: 'Ce que j’ai appris',
        text: 'Coder moi-même m’a appris à aller au bout de mes intentions de design.',
        layout: 'list',
        shots: [],
        items: [
          {
            icon: 'figma',
            title: 'Partir d’une vraie base de design',
            text: 'Une maquette Figma (structure, captures, annotations), des inspirations et un benchmark, avant d’ouvrir le terminal. Claude Code part de ce cadre, pas d’une page blanche.',
          },
          {
            icon: 'palette',
            title: 'Sortir Claude de son style par défaut',
            text: 'Sans direction, l’IA produit un design générique. En fixant mes règles (couleurs, typo, espacements, ton) et en testant plusieurs palettes et versions, l’interface me ressemble.',
          },
          {
            icon: 'share',
            title: 'Comprendre la chaîne de production',
            text: 'Terminal, Git, GitKraken, mise en ligne dans le cloud : je sais comment un design devient un produit en ligne, et comment revenir en arrière.',
          },
          {
            icon: 'heart',
            title: 'Penser perso et public',
            text: 'Mon carnet privé et sa version publique n’ont pas les mêmes besoins : qui peut modifier, ce qui est enregistré, ce que le visiteur peut essayer.',
          },
          {
            icon: 'music',
            title: 'Oser des features nouvelles',
            text: 'Des musiques avec leurs extraits, un sélecteur de couleur maison, des animations : des choses que je n’avais jamais intégrées.',
          },
          {
            icon: 'spiral',
            title: 'Mener plusieurs projets en parallèle',
            text: 'Jongler entre plusieurs projets Claude Code m’a appris à cadrer chaque demande et à valider étape par étape.',
          },
        ],
      },
      {
        title: 'Essayer le carnet',
        text: 'Le carnet est en ligne : feuilletez mes pages, puis créez la vôtre.',
        layout: 'cta',
        shots: [],
        link: {
          href: 'https://camille-sketchbook.vercel.app',
          label: 'Ouvrir le carnet',
          note: 'La suite : des statistiques sur mes palettes, ambiances et outils préférés, puis un « Wrapped » de l’année.',
          credit: 'Polices : Grug Hand (HandDrawnFont, Jip van der Velde et Michel Elings, handdrawn.software) et Space Mono.',
        },
      },
    ],
  },
  {
    slug: 'edf',
    client: 'EDF',
    title: 'Pilotage énergie',
    tagline: 'Rendre pilotable un produit énergétique complexe, sans ingénieur.',
    year: '2022',
    tier: 'main',
    meta: [
      { label: 'Rôle', value: 'Chargée design & communication' },
      { label: 'Année', value: '2022 — 2023' },
      { label: 'Équipe', value: 'Produit & tech' },
      { label: 'Contexte', value: 'Agregio Solutions, filiale du groupe EDF · SaaS B2B énergie' },
    ],
    problem:
      "L'équipe technique paramétrait chaque site client à la main. Le produit ne pouvait pas passer à l'échelle.",
    banner: { src: '/img/edf/banner.webp', position: '50% 50%' },
    hover: { src: '/img/edf/dashboard.webp' },
    colors: { tint: '#DCEBCF', ink: '#173311', soft: '#EEF5E7', deep: '#0F2410', accent: '#54A034' },
    steps: [
      {
        title: 'Donner envie de tester',
        text: 'Une landing page qui propose une simulation gratuite pour dimensionner son projet avec batterie.',
        layout: 'mosaic',
        shots: [
          { src: '/img/edf/landing.webp', ratio: 1.16, alt: 'Landing page StorAdvisor', frame: 'card' },
          { src: '/img/edf/connexion.webp', ratio: 1.794, alt: 'Demande d’accès gratuit à StorAdvisor', frame: 'card' },
        ],
      },
      {
        title: 'Paramétrer sans ingénieur',
        text: 'Le client paramètre lui-même son site, étape par étape, dans un formulaire simple.',
        layout: 'overflow',
        shots: [{ src: '/img/edf/ems.webp', alt: 'Configuration EMS en self-service', frame: 'laptop', aspect: '1.19 / 1' }],
      },
      {
        title: 'Rendre la donnée lisible',
        text: "Un tableau de bord qui montre les flux d'énergie en temps réel, pour que les décideurs comprennent leur projet.",
        layout: 'bleed',
        shots: [{ src: '/img/edf/dashboard.webp', alt: 'Dashboard de pilotage énergétique', frame: 'laptop', aspect: '1.15 / 1', maxWidth: '900px' }],
      },
    ],
  },
  {
    slug: 'pole-emploi',
    client: 'Pôle Emploi',
    title: 'Emploi Store',
    tagline: "Des parcours sur-mesure pour chaque demandeur d'emploi.",
    year: '2023',
    tier: 'main',
    meta: [
      { label: 'Rôle', value: 'UX/UI Designer' },
      { label: 'Année', value: '2023' },
      { label: 'Usagers', value: 'Conseillers et demandeurs d’emploi' },
      { label: 'Contexte', value: 'Service public · aujourd’hui France Travail' },
    ],
    problem:
      "Pour construire l'accompagnement de chaque demandeur, les conseillers devaient piocher un à un parmi des dizaines de services numériques.",
    banner: { src: '/img/france-travail/banner.webp', position: '50% 50%' },
    cover: { src: '/img/france-travail/banner.webp', position: '50% 50%' },
    hover: { src: '/img/france-travail/resultats.webp' },
    colors: { tint: '#F9DCEA', ink: '#1E2A5E', soft: '#FBEFF5', deep: '#141C43', accent: '#F19FC5' },
    steps: [
      {
        title: 'Partir des conseillers',
        text: 'Des entretiens avec les conseillers pour comprendre comment ils construisent un accompagnement au quotidien.',
        layout: 'overflow',
        shots: [{ src: '/img/france-travail/espace-conseiller.webp', alt: 'Espace conseiller', frame: 'card' }],
      },
      {
        title: 'Composer un package',
        text: 'Le conseiller assemble un package de services adapté au projet du demandeur, ou le génère en quelques clics.',
        layout: 'split',
        shots: [{ src: '/img/france-travail/resultats.webp', alt: 'Résultat : package de services généré', frame: 'card' }],
      },
      {
        title: 'Tout retrouver',
        // À VALIDER
        text: 'Les packages se retrouvent par projet, prêts à être modifiés ou envoyés au demandeur.',
        layout: 'overflow',
        shots: [{ src: '/img/france-travail/packages.webp', alt: 'Mes packages favoris', frame: 'card' }],
      },
    ],
  },
  {
    slug: 'listes-populaires',
    client: 'Listes Populaires',
    title: 'Plateforme civique',
    tagline: "Des listes électorales, lisibles en un coup d'œil.",
    year: '2026',
    tier: 'side',
    meta: [
      { label: 'Rôle', value: 'Product Designer' },
      { label: 'Année', value: '2026' },
      { label: 'Équipe', value: 'Lead dev + porteur de projet' },
      { label: 'Contexte', value: 'Projet bénévole · civic tech' },
    ],
    // À VALIDER : qui consulte la plateforme et ce qu'il doit y trouver
    problem:
      'Citoyens, journalistes et associations doivent pouvoir suivre les inscriptions et radiations sur les listes électorales de leur commune.',
    banner: { src: '/img/listes-pop/banner.webp', position: '50% 50%' },
    hover: { src: '/img/listes-pop/dataviz.webp' },
    colors: { tint: '#FBD5EF', ink: '#4A0B32', soft: '#FDEDF8', deep: '#2B0820', accent: '#E559A8' },
    steps: [
      {
        title: 'Cartographier tous les parcours',
        text: 'Tous les parcours posés à plat avant le moindre pixel.',
        layout: 'bleed',
        shots: [{ src: '/img/listes-pop/wireframes.webp', alt: 'Tous les user flows en wireframe' }],
      },
      {
        title: "Donner envie d'entrer",
        // À VALIDER : ce que la landing doit faire comprendre tout de suite
        text: 'Suivre les listes, être alerté d’un changement, contribuer : les trois actions sont visibles dès l’arrivée.',
        layout: 'overflow',
        shots: [{ src: '/img/listes-pop/landing.webp', alt: 'Landing page Listes Populaires', frame: 'laptop', aspect: '1.25 / 1' }],
      },
      {
        title: 'Rendre la donnée lisible',
        text: 'Des données électorales brutes transformées en une vue claire, comparable et filtrable.',
        layout: 'bleed',
        shots: [{ src: '/img/listes-pop/dataviz.webp', alt: 'Page de visualisation des listes électorales', frame: 'laptop', aspect: '1.76 / 1' }],
      },
    ],
  },
  {
    slug: 'greenscale',
    client: 'Greenscale',
    title: 'Site éco-conçu',
    tagline: "Un site éco-conçu et accessible, pour une startup qui en a fait sa mission.",
    year: '2022',
    tier: 'side',
    meta: [
      { label: 'Rôle', value: 'UX/UI Designer' },
      { label: 'Année', value: 'Avril — juillet 2022' },
      { label: 'Contexte', value: 'Startup RSE' },
    ],
    problem:
      "Refondre le site web de Greenscale pour qu'il applique lui-même les engagements de la startup : sobriété et accessibilité.",
    banner: { src: '/img/greenscale/banner-logo.webp', bg: '#084440' },
    cover: { src: '/img/greenscale/banner-logo.webp', fit: 'contain', bg: '#084440' },
    hover: { src: '/img/greenscale/site.webp' },
    colors: { tint: '#D3E5DC', ink: '#073F3B', soft: '#EAF2EE', deep: '#062B28', accent: '#346865' },
    steps: [
      {
        title: 'Livrer et faire vivre',
        text: "Prototypé sur Figma et Adobe XD, puis intégré et mis à jour en autonomie dans le CMS. Une interface conçue selon les normes d'accessibilité (WCAG) et d'éco-conception (RGESN).",
        layout: 'split',
        shots: [{ src: '/img/greenscale/site.webp', alt: 'Le site Greenscale à sa mise en ligne', frame: 'card' }],
      },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const getNextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
