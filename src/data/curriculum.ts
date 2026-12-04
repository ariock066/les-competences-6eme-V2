export type AllDomainNumber = '1' | '2' | '3' | '4' | '5';
export type DomainId = '1' | '2' | '3' | '4' | '5';
export type CompetencyId =
  | '1.1'
  | '1.2'
  | '1.3'
  | '2.1'
  | '2.2'
  | '2.3'
  | '2.4'
  | '3.1'
  | '3.2'
  | '3.3'
  | '4.1'
  | '4.2'
  | '4.3'
  | '5.1'
  | '5.2';

export interface CrcnDomainMeta {
  number: AllDomainNumber;
  title: string;
  shortTitle: string;
  description: string;
  available: boolean;
  competenciesSummary: string[];
  heroImage?: string;
  heroImageAlt?: string;
  route?: 'domaine-1' | 'domaine-2' | 'domaine-3' | 'domaine-4' | 'domaine-5';
  competencyIds?: CompetencyId[];
}

export const CRCN_DOMAINS: CrcnDomainMeta[] = [
  {
    number: '1',
    title: 'Information et données',
    shortTitle: '1. Information',
    description:
      'Mener une recherche et une veille d’information fiable, organiser ses fichiers et dossiers, et traiter des données avec un tableur.',
    available: true,
    route: 'domaine-1',
    competencyIds: ['1.1', '1.2', '1.3'],
    heroImage: './src/assets/images/dom1_hero_information_1796281349873.jpg',
    heroImageAlt:
      'Bureau lumineux d’élève de 6e avec un ordinateur portable affichant une barre de recherche vérifiée, des dossiers classés par matière et un graphique en barres',
    competenciesSummary: [
      '1.1. Mener une recherche et une veille d’information',
      '1.2. Gérer des données',
      '1.3. Traiter des données',
    ],
  },
  {
    number: '2',
    title: 'Communication et collaboration',
    shortTitle: '2. Communication',
    description:
      'Interagir par messagerie ou visio, partager avec esprit critique, collaborer sur un projet de groupe et maîtriser son identité numérique.',
    available: true,
    route: 'domaine-2',
    competencyIds: ['2.1', '2.2', '2.3', '2.4'],
    heroImage: './src/assets/images/dom2_hero_communication_1796280637987.jpg',
    heroImageAlt:
      'Bureau lumineux d’élève de 6e avec un ordinateur portable affichant une visioconférence de classe, un document partagé à deux curseurs et un casque audio',
    competenciesSummary: [
      '2.1. Interagir',
      '2.2. Partager et publier',
      '2.3. Collaborer',
      '2.4. S’insérer dans le monde numérique',
    ],
  },
  {
    number: '3',
    title: 'Création de contenus',
    shortTitle: '3. Création',
    description:
      'Développer des documents textuels et multimédias, et adapter chaque création à son usage et à ses licences.',
    available: true,
    route: 'domaine-3',
    competencyIds: ['3.1', '3.2', '3.3'],
    heroImage: './src/assets/images/hero_atelier_numerique_1796274073330.jpg',
    heroImageAlt:
      'Bureau créatif d’élève de 6e avec un ordinateur portable affichant un exposé structuré, un cahier de croquis et un appareil photo',
    competenciesSummary: [
      '3.1. Développer des documents textuels',
      '3.2. Développer des documents multimédia',
      '3.3. Adapter les documents à leur finalité',
    ],
  },
  {
    number: '4',
    title: 'Protection et sécurité',
    shortTitle: '4. Sécurité',
    description:
      'Sécuriser ses équipements et ses comptes, protéger ses données personnelles et préserver sa santé et l’environnement.',
    available: true,
    route: 'domaine-4',
    competencyIds: ['4.1', '4.2', '4.3'],
    heroImage: './src/assets/images/dom4_hero_securite_1796275907191.jpg',
    heroImageAlt:
      'Bureau lumineux d’élève de 6e avec un ordinateur protégé, un cadenas numérique, des paramètres de confidentialité et une plante verte',
    competenciesSummary: [
      '4.1. Sécuriser l’environnement numérique',
      '4.2. Protéger les données personnelles et la vie privée',
      '4.3. Protéger la santé, le bien-être et l’environnement',
    ],
  },
  {
    number: '5',
    title: 'Environnement numérique',
    shortTitle: '5. Environnement',
    description:
      'Résoudre des problèmes techniques courants et installer, configurer et faire évoluer un environnement numérique adapté à ses besoins.',
    available: true,
    route: 'domaine-5',
    competencyIds: ['5.1', '5.2'],
    heroImage: './src/assets/images/dom5_hero_environnement_1796276679973.jpg',
    heroImageAlt:
      'Bureau d’élève de 6e avec un ordinateur portable affichant des réglages système, un casque audio et une clé USB',
    competenciesSummary: [
      '5.1. Résoudre des problèmes techniques',
      '5.2. Évoluer dans un environnement numérique',
    ],
  },
];

export interface CompetencyMeta {
  id: CompetencyId;
  domainId: DomainId;
  code: string;
  shortTitle: string;
  fullTitle: string;
  subtitle: string;
  summary: string;
  collegeExample: string;
  durationLabel: string;
}

export const COMPETENCIES: CompetencyMeta[] = [
  // Domaine 1
  {
    id: '1.1',
    domainId: '1',
    code: '1.1',
    shortTitle: '1.1 Rechercher & Veille',
    fullTitle: 'Mener une recherche et une veille d’information',
    subtitle: 'Mots-clés, opérateurs de recherche, fiabilité des sources et veille',
    summary:
      'Formuler des requêtes précises avec des mots-clés et des opérateurs, distinguer publicités et résultats fiables, vérifier les sources avant d’utiliser une information et suivre l’actualité d’un sujet avec une veille simple.',
    collegeExample: 'Chercher des sources fiables sur les volcans pour un exposé de SVT ou suivre l’actu du CDI',
    durationLabel: '12 min de révision',
  },
  {
    id: '1.2',
    domainId: '1',
    code: '1.2',
    shortTitle: '1.2 Gérer des données',
    fullTitle: 'Gérer des données',
    subtitle: 'Fichiers, arborescence de dossiers, stockage cloud et bases de données',
    summary:
      'Identifier formats et poids des fichiers, organiser une arborescence claire de dossiers par matière, nommer proprement ses documents, combiner stockage local et cloud/ENT et comprendre les bases de données comme le catalogue du CDI.',
    collegeExample: 'Ranger ses devoirs de 6e par matière et retrouver un livre sur le catalogue e-sidoc du CDI',
    durationLabel: '12 min de révision',
  },
  {
    id: '1.3',
    domainId: '1',
    code: '1.3',
    shortTitle: '1.3 Traiter des données',
    fullTitle: 'Traiter des données',
    subtitle: 'Tableur, formules de calcul, tris, filtres et graphiques',
    summary:
      'Organiser des données dans un tableur, écrire des formules automatiques (=SOMME, =MOYENNE), trier et filtrer un tableau d’enquête sans décaler les lignes et choisir le graphique adapté pour interpréter les résultats.',
    collegeExample: 'Analyser les résultats d’un sondage sur les lectures de la classe dans un tableur',
    durationLabel: '14 min de révision',
  },
  // Domaine 2
  {
    id: '2.1',
    domainId: '2',
    code: '2.1',
    shortTitle: '2.1 Interagir',
    fullTitle: 'Interagir',
    subtitle: 'Messagerie électronique, tchat instantané et visioconférence',
    summary:
      'Choisir l’outil de communication adapté (e-mail/ENT, messagerie instantanée, visio), rédiger des messages clairs et polis, gérer les destinataires (À, Cc, Cci) et adopter les bonnes règles en visioconférence.',
    collegeExample: 'Envoyer un message poli sur l’ENT au professeur ou participer à une visio de révision',
    durationLabel: '12 min de révision',
  },
  {
    id: '2.2',
    domainId: '2',
    code: '2.2',
    shortTitle: '2.2 Partager & Publier',
    fullTitle: 'Partager et publier',
    subtitle: 'Réseaux, blogs/CMS, forums et esprit critique avant de relayer',
    summary:
      'Distinguer espace privé et publication publique, partager ses productions sur un blog ou CMS du collège, vérifier la source d’une information avant de la relayer et respecter chacun dans les commentaires.',
    collegeExample: 'Publier un article vérifié sur le blog du CDI et modérer ses commentaires',
    durationLabel: '12 min de révision',
  },
  {
    id: '2.3',
    domainId: '2',
    code: '2.3',
    shortTitle: '2.3 Collaborer',
    fullTitle: 'Collaborer',
    subtitle: 'Éditeurs partagés, suivi des modifications et gestion de versions',
    summary:
      'Travailler en groupe sur un espace partagé (cloud, pad, éditeur en ligne), attribuer les bons droits (lecture, commentaire, édition), utiliser le suivi des modifications et restaurer une version précédente si besoin.',
    collegeExample: 'Co-écrire un exposé d’histoire à trois élèves sans effacer le travail des autres',
    durationLabel: '12 min de révision',
  },
  {
    id: '2.4',
    domainId: '2',
    code: '2.4',
    shortTitle: '2.4 Monde numérique',
    fullTitle: 'S’insérer dans le monde numérique',
    subtitle: 'Identité numérique, e-réputation, droits, valeurs et citoyenneté',
    summary:
      'Comprendre les traces qui construisent son identité numérique, choisir entre pseudo et identité réelle selon le contexte, respecter les règles et valeurs citoyennes en ligne et préparer une présence publique positive.',
    collegeExample: 'Vérifier son e-réputation, choisir un pseudo adapté et participer au club éco-délégués en ligne',
    durationLabel: '14 min de révision',
  },
  // Domaine 3
  {
    id: '3.1',
    domainId: '3',
    code: '3.1',
    shortTitle: '3.1 Textuels',
    fullTitle: 'Développer des documents textuels',
    subtitle: 'Structurer, mettre en forme utilement et choisir le bon outil',
    summary:
      'Organiser un texte avec des titres hiérarchisés, utiliser les listes et les styles avec précision, éviter les décorations gênantes et choisir entre traitement de texte, diaporama, carte mentale ou page web.',
    collegeExample: 'Exposé d’histoire sur la Rome antique ou article pour le blog du CDI',
    durationLabel: '12 min de révision',
  },
  {
    id: '3.2',
    domainId: '3',
    code: '3.2',
    shortTitle: '3.2 Multimédia',
    fullTitle: 'Développer des documents multimédia',
    subtitle: 'Images, sons, vidéos : qualité, crédits et accessibilité',
    summary:
      'Enrichir une production avec des images, sons ou vidéos nets et bien cadrés, équilibrer texte et visuels, citer ses sources, respecter le droit à l’image et rédiger un texte alternatif.',
    collegeExample: 'Affiche du club photo, diaporama de SVT ou podcast en anglais',
    durationLabel: '12 min de révision',
  },
  {
    id: '3.3',
    domainId: '3',
    code: '3.3',
    shortTitle: '3.3 Finalité & Licences',
    fullTitle: 'Adapter les documents à leur finalité',
    subtitle: 'Support de diffusion, formats de fichiers et licences Creative Commons',
    summary:
      'Adapter un travail selon qu’on l’imprime, le projette ou le met en ligne, choisir entre fichier modifiable ou PDF, optimiser le poids des médias et décoder les licences Creative Commons.',
    collegeExample: 'Rendre un devoir sur l’ENT en PDF ou publier une photo sous licence CC BY',
    durationLabel: '14 min de révision',
  },
  // Domaine 4
  {
    id: '4.1',
    domainId: '4',
    code: '4.1',
    shortTitle: '4.1 Sécuriser',
    fullTitle: 'Sécuriser l’environnement numérique',
    subtitle: 'Mots de passe, hameçonnage, mises à jour, HTTPS et sauvegardes',
    summary:
      'Protéger ses appareils et ses comptes avec des mots de passe uniques, repérer les messages pièges (hameçonnage), faire les mises à jour, utiliser des connexions sécurisées et sauvegarder son travail.',
    collegeExample: 'Protéger son compte ENT, reconnaître un faux SMS de colis et sauvegarder son exposé',
    durationLabel: '12 min de révision',
  },
  {
    id: '4.2',
    domainId: '4',
    code: '4.2',
    shortTitle: '4.2 Vie privée',
    fullTitle: 'Protéger les données personnelles et la vie privée',
    subtitle: 'Données personnelles, traces numériques, confidentialité et droit d’autrui',
    summary:
      'Reconnaître les données personnelles, limiter ses traces en ligne, régler les paramètres de confidentialité, refuser les cookies publicitaires superflus et protéger aussi la vie privée de ses camarades.',
    collegeExample: 'Régler un compte de jeu en privé et ne jamais poster la photo d’un camarade sans accord',
    durationLabel: '12 min de révision',
  },
  {
    id: '4.3',
    domainId: '4',
    code: '4.3',
    shortTitle: '4.3 Santé & Écologie',
    fullTitle: 'Protéger la santé, le bien-être et l’environnement',
    subtitle: 'Posture, sommeil, cyberharcèlement, accessibilité et sobriété numérique',
    summary:
      'Préserver ses yeux, son dos et son sommeil face aux écrans, réagir contre le cyberharcèlement (3018), utiliser les outils d’accessibilité et adopter des gestes simples pour réduire l’empreinte écologique du numérique.',
    collegeExample: 'Couper les écrans avant de dormir, réparer son matériel et régler le mode dyslexie',
    durationLabel: '14 min de révision',
  },
  // Domaine 5
  {
    id: '5.1',
    domainId: '5',
    code: '5.1',
    shortTitle: '5.1 Dépanner',
    fullTitle: 'Résoudre des problèmes techniques',
    subtitle: 'Diagnostiquer une panne courante, débloquer un logiciel et demander de l’aide',
    summary:
      'Vérifier les branchements et le réseau Wi-Fi, débloquer une application figée, retrouver un fichier perdu, régler son ou projection et solliciter efficacement les ressources techniques ou humaines.',
    collegeExample: 'Débloquer un poste figé au CDI, retrouver un devoir dans la corbeille ou régler la sortie audio',
    durationLabel: '12 min de révision',
  },
  {
    id: '5.2',
    domainId: '5',
    code: '5.2',
    shortTitle: '5.2 Configurer & Évoluer',
    fullTitle: 'Évoluer dans un environnement numérique',
    subtitle: 'Système, réglages personnels, installation de logiciels et choix d’outils durables',
    summary:
      'Comprendre son système d’exploitation, personnaliser l’affichage et les raccourcis, installer des logiciels depuis des sources officielles, privilégier les outils libres/formats ouverts et organiser ses services.',
    collegeExample: 'Installer LibreOffice depuis le site officiel, passer le clavier en AZERTY et classer ses dossiers par matière',
    durationLabel: '14 min de révision',
  },
];

export function getCompetenciesByDomain(domainId: DomainId): CompetencyMeta[] {
  return COMPETENCIES.filter((c) => c.domainId === domainId);
}

export function getDomainIdForCompetency(competencyId: CompetencyId): DomainId {
  if (competencyId.startsWith('1.')) return '1';
  if (competencyId.startsWith('2.')) return '2';
  if (competencyId.startsWith('5.')) return '5';
  return competencyId.startsWith('4.') ? '4' : '3';
}

export function getDomainMeta(domainId: DomainId): CrcnDomainMeta {
  return CRCN_DOMAINS.find((d) => d.number === domainId)!;
}

export interface ComparisonTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface CourseExampleImage {
  src: string;
  alt: string;
  caption: string;
}

export type CourseDiagramKind =
  | '1.1-operateurs-recherche'
  | '1.2-arborescence-stockage'
  | '1.3-tableur-formules'
  | '2.2-public-prive'
  | '2.3-historique-versions'
  | '2.4-traces-identite';

export interface CourseExampleDiagram {
  kind: CourseDiagramKind;
  alt: string;
  caption: string;
}

export interface CourseLessonSection {
  id: string;
  shortNavTitle: string;
  title: string;
  paragraphs: string[];
  keyPoints: string[];
  collegeExample: string;
  exampleImage?: CourseExampleImage;
  exampleDiagram?: CourseExampleDiagram;
  table?: ComparisonTable;
}

export interface CourseSectionData {
  id: CompetencyId;
  intro: string;
  objectives: string[];
  sections: CourseLessonSection[];
  toRemember: string[];
  commonTraps: {
    trap: string;
    fix: string;
  }[];
}

export const COURSE_CONTENT: Record<CompetencyId, CourseSectionData> = {
  // =========================================================================
  // DOMAINE 1 : INFORMATION ET DONNÉES
  // =========================================================================
  '1.1': {
    id: '1.1',
    intro:
      'Sur Internet, on trouve des millions de pages en une fraction de seconde. Savoir mener une recherche et une veille d’information, c’est poser des requêtes précises, repérer les résultats fiables, vérifier qui parle et suivre un sujet sérieux dans la durée.',
    objectives: [
      'Formuler une requête efficace avec des mots-clés précis plutôt qu’une phrase bavarde',
      'Utiliser les guillemets, le signe moins et les filtres d’un moteur de recherche',
      'Distinguer les liens sponsorisés, les avis personnels et les sources fiables vérifiées',
      'Mettre en place une veille simple avec marque-pages, flux d’actualité ou lettres d’information',
    ],
    sections: [
      {
        id: '11-mots-cles',
        shortNavTitle: '1. Formuler une requête',
        title: '1. Poser une requête efficace avec de bons mots-clés',
        paragraphs: [
          'Quand tu tapes une question longue comme « bonjour je cherche à savoir pourquoi les volcans explosent en Auvergne », le moteur de recherche trie des mots inutiles (« bonjour », « je », « cherche »). À l’inverse, choisir 3 à 5 mots-clés précis (« volcanisme Auvergne chaîne des Puys ») donne immédiatement des pages documentaires utiles.',
          'N’hésite pas non plus à changer d’outil selon ton besoin : un moteur de recherche généraliste (Qwant, DuckDuckGo, Ecosia, Google), une encyclopédie en ligne adaptée (Vikidia, Wikipédia avec vérification des sources) ou le catalogue e-sidoc du CDI pour trouver des livres et articles sélectionnés par le professeur documentaliste.',
        ],
        keyPoints: [
          'Supprime les mots de liaison inutiles (« le », « comment », « est-ce que ») dans la barre de recherche.',
          'Va du mot général au mot précis, et essaie des synonymes si la première requête ne donne rien.',
          'Consulte aussi le portail e-sidoc du CDI et les sites éducatifs reconnus avant de tout chercher au hasard.',
        ],
        collegeExample:
          'Pour ton exposé de géographie sur les fleuves français, tape « bassin versant Loire carte collège » plutôt que « dis moi tout sur le grand fleuve qui passe à Orléans ».',
      },
      {
        id: '11-operateurs-filtres',
        shortNavTitle: '2. Opérateurs et filtres',
        title: '2. Cibler ses résultats avec les opérateurs et les filtres',
        paragraphs: [
          'Les moteurs de recherche comprennent des signes spéciaux très simples pour trier la jungle du web. Mettre une expression entre guillemets (« "guerre des Gaules" ») force le moteur à trouver ces mots exacts collés dans cet ordre.',
          'Le signe moins collé devant un mot (« jaguar -voiture ») exclut les pages qui parlent d’automobile quand tu cherches l’animal en SVT. Tu peux aussi utiliser les boutons de filtres sous la barre de recherche (Images, Vidéos, Date récente, Droits d’utilisation) ou l’opérateur « site: » pour limiter la recherche à un organisme fiable.',
        ],
        keyPoints: [
          'Guillemets "…" : recherche l’expression exacte (très utile pour un titre de livre, une citation ou un nom complet).',
          'Signe moins -mot : enlève un sens parasite ou un mot homonyme qui pollue tes résultats.',
          'Opérateur site:exemple.fr : cherche uniquement à l’intérieur d’un site précis (ex. site:education.gouv.fr ou site:louvre.fr).',
        ],
        collegeExample:
          'En histoire, tape « "charlemagne" "couronnement" 800 site:bnf.fr » pour consulter directement les dossiers vérifiés de la Bibliothèque nationale de France.',
        exampleDiagram: {
          kind: '1.1-operateurs-recherche',
          alt: 'Schéma montrant trois opérateurs de recherche : les guillemets pour une expression exacte, le signe moins pour exclure un mot et site: pour cibler un site fiable',
          caption:
            'Repère visuel : trois astuces simples pour passer de millions de réponses floues aux meilleurs résultats.',
        },
      },
      {
        id: '11-resultats-pub',
        shortNavTitle: '3. Lire une page de résultats',
        title: '3. Comprendre une page de résultats et éviter les pièges publicitaires',
        paragraphs: [
          'Tout en haut d’une page de résultats apparaissent souvent des liens marqués « Sponsorisé » ou « Annonce ». Ce ne sont pas forcément les meilleurs sites : ce sont des entreprises qui ont payé pour s’afficher en premier.',
          'Apprends aussi à lire l’adresse web (l’URL) avant même de cliquer : le nom de domaine juste avant le premier « / » indique qui publie la page (par exemple « meteofrance.com », « education.gouv.fr », « museum-toulouse.fr »). Les faux sites copient parfois une adresse connue en changeant une lettre.',
        ],
        keyPoints: [
          'Ne clique jamais les yeux fermés sur le 1er lien : vérifie s’il porte la mention « Sponsorisé » ou « Annonce ».',
          'Lis l’adresse URL complète et le court résumé sous le titre avant d’ouvrir l’onglet.',
          'Sur un réseau social ou une plateforme vidéo, rappelle-toi que l’algorithme met en avant ce qui fait réagir, pas ce qui est vrai.',
        ],
        collegeExample:
          'En cherchant « calculatrice fraction en ligne », ignore les 2 premiers résultats « Sponsorisé » et choisis un outil gratuit d’un site scolaire connu.',
      },
      {
        id: '11-fiabilite-sources',
        shortNavTitle: '4. Vérifier la fiabilité',
        title: '4. Évaluer la fiabilité d’une information et croiser ses sources',
        paragraphs: [
          'N’importe qui peut ouvrir un blog ou poster une vidéo en affirmant quelque chose de faux, parfois par erreur et parfois volontairement (infox ou rumeur). Avant de recopier une information dans un devoir, pose-toi quatre questions simples : Qui parle ? Quand cela a-t-il été publié ? Quelles preuves sont citées ? Un autre site sérieux dit-il la même chose ?',
          'Un site fiable présente clairement son auteur ou son institution (musée, journal reconnu, organisme scientifique, ministère), affiche une date récente ou mise à jour, cite ses sources et sépare les faits vérifiables des opinions personnelles.',
        ],
        keyPoints: [
          'Qui ? Identifie l’auteur ou l’organisme (page « À propos » / « Mentions légales »).',
          'Quand ? Vérifie la date : une fiche de 2012 sur une loi ou une mission spatiale peut être dépassée.',
          'Preuves & recoupement : confirme toujours une information importante avec au moins deux sources indépendantes et sérieuses.',
        ],
        collegeExample:
          'Avant d’écrire un chiffre sur le nombre de planètes naines en physique-chimie, vérifie sur le site du CNES ou de la NASA en plus de ta première page.',
        exampleImage: {
          src: './src/assets/images/ex_11_recherche_fiable_1796281350291.jpg',
          alt: 'Élève au CDI comparant des résultats de recherche cochés comme fiables avec un livre encyclopédique posé sur le bureau',
          caption:
            'Exemple visuel : croiser des sites institutionnels vérifiés et les ressources du CDI garantit un exposé exact.',
        },
        table: {
          caption: 'Grille rapide pour vérifier si un site est fiable en 6e',
          headers: ['Critère', 'Signe de confiance', 'Indice de prudence'],
          rows: [
            [
              'Auteur / Éditeur',
              'Musée, université, média reconnu, site public (.gouv.fr, .edu)',
              'Auteur anonyme, aucune page « Mentions légales » ni contact',
            ],
            [
              'Sources & preuves',
              'Liens vers des études, livres, organismes officiels cités',
              'Affirmations chocs sans preuve ni explication vérifiable',
            ],
            [
              'Date & mise à jour',
              'Article clairement daté et actualisé si besoin',
              'Aucune date visible ou vieille information présentée comme actuelle',
            ],
            [
              'Objectif du site',
              'Informer, expliquer ou enseigner clairement',
              'Vendre un produit caché ou déclencher la peur / la colère pour faire cliquer',
            ],
          ],
        },
      },
      {
        id: '11-veille-information',
        shortNavTitle: '5. Organiser sa veille',
        title: '5. Se tenir informé grâce à la veille d’information',
        paragraphs: [
          'Une recherche ponctuelle répond à une question précise aujourd’hui. Une « veille d’information » consiste à recevoir régulièrement les nouveautés sur un thème qui t’intéresse (astronomie, club lecture, écologie, sport au collège) sans devoir tout retaper chaque matin.',
          'Même en 6e, tu peux pratiquer une veille simple et propre : ranger les bons sites dans un dossier de favoris (marque-pages) du navigateur, s’abonner à la lettre d’information (newsletter) du CDI ou utiliser un lecteur de flux RSS qui rassemble automatiquement les nouveaux articles de tes sites préférés sans publicité ni algorithme piégeux.',
        ],
        keyPoints: [
          'Favoris / marque-pages rangés par dossier (« Veille Sciences », « Actu CDI ») pour retrouver tes sites fiables en 1 clic.',
          'Flux RSS : petit lien automatique permettant de suivre les nouveaux billets d’un blog scolaire ou d’un site d’info dans un agrégateur.',
          'Lettre d’information (newsletter) : e-mail régulier envoyé uniquement après inscription volontaire (avec l’accord des parents).',
        ],
        collegeExample:
          'Pour le club d’astronomie, crée un dossier de marque-pages « Espace » regroupant le site du CNES, de l’ESA Kids et du planétarium local.',
      },
      {
        id: '11-citer-sources',
        shortNavTitle: '6. Citer ses sources',
        title: '6. Noter et citer ses sources dans tout travail scolaire',
        paragraphs: [
          'Quand tu utilises un texte, un chiffre ou une photo trouvés pendant tes recherches, tu dois toujours indiquer d’où vient l’information. Copier-coller un paragraphe entier en faisant croire que tu l’as écrit s’appelle du plagiat et c’est interdit.',
          'Prends l’habitude, dès que tu notes une information dans ton brouillon, de copier aussi le titre de la page, le nom du site ou de l’auteur et la date de consultation. À la fin de ton exposé, une petite rubrique « Sources » montre au professeur que ton travail est sérieux et vérifiable.',
        ],
        keyPoints: [
          'Reformule toujours les idées avec tes propres mots de 6e au lieu de copier-coller des phrases d’adultes.',
          'Indique au minimum : Titre de l’article — Nom du site ou auteur — Date de consultation.',
          'N’écris jamais simplement « Source : Google » : Google est un moteur de recherche, pas l’auteur de l’information !',
        ],
        collegeExample:
          'À la dernière diapositive de ton exposé de SVT, écris : « Source : Muséum national d’Histoire naturelle — mnhn.fr (consulté en décembre 2026) ».',
      },
    ],
    toRemember: [
      'Une requête efficace utilise 3 à 5 mots-clés précis, et s’affine avec les guillemets ("…"), l’exclusion (-mot) ou les filtres.',
      'Avant de croire ou recopier une information, vérifie l’auteur, la date, les preuves et recoupe toujours avec au moins une autre source fiable.',
      'Une veille simple (dossiers de marque-pages, flux RSS, lettres d’information choisies) permet de suivre un sujet proprement, et on cite toujours les vraies sources consultées (jamais « Google »).',
    ],
    commonTraps: [
      {
        trap: 'Écrire « Source : Internet » ou « Source : Google » à la fin d’un exposé.',
        fix: 'Cite toujours le vrai site ou livre d’origine (ex. « Vikidia — Les volcans » ou « Cité des sciences — cite-sciences.fr »).',
      },
      {
        trap: 'Cliquer automatiquement sur le tout premier lien en haut de la page sans regarder.',
        fix: 'Vérifie s’il est indiqué « Sponsorisé / Annonce » et lis l’adresse URL avant d’ouvrir le lien.',
      },
      {
        trap: 'Se fier à une seule vidéo courte sur un réseau social pour faire un devoir scolaire.',
        fix: 'Confirme toujours les chiffres et les faits sur au moins deux sources documentaires sérieuses.',
      },
    ],
  },
  '1.2': {
    id: '1.2',
    intro:
      'Entre les cours, les exposés, les photos de sorties scolaires et les fiches d’exercices, un collégien accumule vite des dizaines de fichiers. Gérer ses données, c’est savoir ranger, nommer, sauvegarder et retrouver n’importe quel document en quelques secondes.',
    objectives: [
      'Comprendre les formats, extensions et tailles de fichiers courants (Ko, Mo, Go)',
      'Construire une arborescence de dossiers logique par année et par matière',
      'Nommer chaque fichier clairement pour le retrouver sans l’ouvrir',
      'Distinguer stockage local, clé USB, cloud/ENT et comprendre l’organisation d’une base de données',
    ],
    sections: [
      {
        id: '12-fichiers-extensions',
        shortNavTitle: '1. Fichiers, formats et poids',
        title: '1. Identifier les fichiers, leurs extensions et leur poids',
        paragraphs: [
          'Chaque document enregistré sur un ordinateur ou une tablette est un fichier. Son nom se termine presque toujours par un point suivi de 3 ou 4 lettres : c’est l’extension (par exemple « .odt », « .pdf », « .jpg », « .mp3 »). Elle indique au système quel logiciel doit ouvrir le fichier.',
          'Chaque fichier occupe aussi de la place en mémoire, mesurée en octets : un court texte pèse quelques kilo-octets (Ko), une photo ou un PDF illustré quelques méga-octets (Mo), et un long film ou un disque dur se compte en giga-octets (Go). Connaître ces ordres de grandeur aide à vérifier si un devoir tient en pièce jointe ou sur une clé USB.',
        ],
        keyPoints: [
          '1 Ko ≈ 1 000 octets (texte court) ; 1 Mo ≈ 1 000 Ko (photo nette, PDF) ; 1 Go ≈ 1 000 Mo (vidéo longue, mémoire d’un téléphone ou clé USB).',
          'Ne change jamais l’extension d’un fichier en le renommant : transformer « photo.jpg » en « photo.pdf » ne convertit pas l’image et risque d’empêcher son ouverture.',
          'Les formats ouverts standards (.odt, .pdf, .png, .csv) s’ouvrent facilement sur presque tous les appareils.',
        ],
        collegeExample:
          'Si ta pièce jointe dépasse 25 Mo sur la messagerie ENT, c’est probablement parce que tu as inséré des vidéos ou photos non compressées dans ton exposé.',
      },
      {
        id: '12-arborescence',
        shortNavTitle: '2. Arborescence de dossiers',
        title: '2. Organiser une arborescence claire de dossiers et sous-dossiers',
        paragraphs: [
          'Enregistrer tous ses devoirs en vrac sur le Bureau ou dans le dossier « Téléchargements » transforme ton ordinateur en sac de cours où toutes les feuilles sont froissées au fond. Pour t’y retrouver toute l’année, il faut créer une arborescence : un grand dossier principal qui contient des sous-dossiers bien rangés.',
          'Par exemple, crée un dossier « College_6e », puis à l’intérieur un dossier par matière (« Francais », « Histoire_Geo », « Maths », « SVT », « Technologie »). Chaque matière peut contenir un sous-dossier « Cours » et un sous-dossier « Exposes_Devoirs ». Ce chemin précis s’appelle le « chemin d’accès ».',
        ],
        keyPoints: [
          'Structure hiérarchique : Année scolaire → Matière → Projet ou type de document.',
          'Vide ou trie régulièrement le dossier « Téléchargements » après avoir déplacé les fichiers utiles au bon endroit.',
          'Évite les dossiers « Divers » ou « Nouveau dossier (4) » qui deviennent vite des fourre-tout impossibles à relire.',
        ],
        collegeExample:
          'Chemin propre pour ton schéma de plante : « Documents > College_6e > SVT > TP_Cellule > Schema_Feuille_Adam.png ».',
        exampleImage: {
          src: './src/assets/images/ex_12_arborescence_dossiers_1796281350607.jpg',
          alt: 'Écran d’ordinateur d’élève affichant une arborescence propre de dossiers par matières (Histoire, Maths, SVT) accompagnée d’une clé USB et d’une icône cloud',
          caption:
            'Exemple visuel : une arborescence par matière complétée par une sauvegarde sur clé USB ou cloud.',
        },
      },
      {
        id: '12-nommage',
        shortNavTitle: '3. Bien nommer ses fichiers',
        title: '3. Choisir des noms de fichiers clairs et faciles à trier',
        paragraphs: [
          'Imagine que ton professeur reçoive 28 fichiers tous appelés « Expose.pdf » ou « Document1.odt » : il ne sait plus qui a rendu quoi ! Un bon nom de fichier doit permettre de comprendre son contenu sans même avoir besoin de l’ouvrir.',
          'En informatique, évite les caractères spéciaux interdits ou risqués (« / », « ? », « * », « : ») et remplace les espaces par des tirets « - » ou des tirets bas « _ ». Commencer le nom par la date inversée (AAAA-MM-JJ) ou le numéro de chapitre permet aussi de trier tes devoirs automatiquement dans l’ordre chronologique.',
        ],
        keyPoints: [
          'Formule gagnante : Sujet_Prenom_Classe (ex. « Expose_Antiquite_Nora_6C.pdf ») ou AAAA-MM-JJ_Matiere_Sujet.',
          'Jamais de noms vagues comme « final_final_v2_vrai.odt » ou « sans titre 3 ».',
          'N’utilise pas de caractères spéciaux (* / ? : < >) dans le nom d’un fichier.',
        ],
        collegeExample:
          'Avant de déposer ton fichier dans le casier numérique de l’ENT, renomme « sans_titre1.odt » en « 2026-12_Francais_Conte_Leo_6A.odt ».',
      },
      {
        id: '12-stockage-cloud',
        shortNavTitle: '4. Local, USB et cloud',
        title: '4. Comparer stockage local, clé USB et espace en ligne (cloud)',
        paragraphs: [
          'Tu peux enregistrer tes fichiers à plusieurs endroits : directement sur le disque dur/SSD de l’ordinateur (stockage local), sur un support amovible (clé USB, carte SD) ou sur un espace de stockage en ligne appelé « cloud » (comme le porte-documents de l’ENT, Nextcloud ou un drive scolaire).',
          'Le stockage local reste accessible même sans Internet, mais si ton ordinateur tombe en panne ou reste à la maison, tu n’as pas ton exposé au collège. Le stockage en ligne permet de retrouver et partager tes fichiers depuis n’importe quel poste connecté (au CDI et à la maison), à condition d’avoir une connexion et un compte bien sécurisé.',
        ],
        keyPoints: [
          'Disque local (Mes Documents) : rapide et fonctionne hors ligne, mais lié à un seul appareil.',
          'Clé USB : pratique pour transporter sans réseau, mais facile à perdre ou à casser (toujours « Éjecter » avant de la débrancher).',
          'Stockage en ligne (cloud / ENT) : accessible partout sur Internet et utile pour travailler en groupe, hébergé sur des serveurs sécurisés.',
        ],
        collegeExample:
          'Enregistre ton diaporama à la fois dans ton dossier « College_6e » sur l’ordinateur et dans ton porte-documents sur l’ENT pour pouvoir l’ouvrir en salle informatique.',
        table: {
          caption: 'Comparer les trois supports de stockage utilisés par un élève de 6e',
          headers: ['Support', 'Avantage principal', 'Point de vigilance'],
          rows: [
            [
              'Disque dur / SSD de l’ordinateur',
              'Rapide et disponible sans connexion Internet',
              'Risque de tout perdre si l’appareil casse sans sauvegarde externe',
            ],
            [
              'Clé USB',
              'Transporte facilement un fichier hors connexion',
              'Peut être égarée ou abîmée ; toujours cliquer sur « Éjecter »',
            ],
            [
              'Cloud / Porte-documents ENT',
              'Accessible depuis le collège comme la maison et partageable',
              'Nécessite Internet et un mot de passe solide + déconnexion sur poste partagé',
            ],
          ],
        },
      },
      {
        id: '12-sauvegarde-recherche',
        shortNavTitle: '5. Sauvegarder et retrouver',
        title: '5. Sauvegarder, trier et retrouver un document perdu',
        paragraphs: [
          'Un ordinateur du collège efface parfois les documents laissés sur le Bureau entre deux séances, et une clé USB peut tomber par terre. Pour les travaux importants, applique la règle du double enregistrement : une copie dans ton dossier personnel et une copie sur l’ENT ou le cloud.',
          'Si tu ne retrouves plus un fichier, inutile de le refaire tout de suite : utilise la barre de recherche du gestionnaire de fichiers, trie par « Date de modification » pour voir les derniers fichiers enregistrés, ou regarde dans la Corbeille avant qu’elle ne soit vidée.',
        ],
        keyPoints: [
          'Enregistre régulièrement ton travail pendant que tu écris (raccourci Ctrl + S).',
          'Fais toujours deux copies séparées pour un gros exposé ou projet de fin de trimestre.',
          'Dans le gestionnaire de fichiers, utilise les filtres de recherche (nom, type, date de modification) ou vérifie la Corbeille.',
        ],
        collegeExample:
          'Si tu fermes par erreur ton dossier sans savoir où tu l’as enregistré, ouvre « Récents » ou trie « Documents » par « Modifié le » du plus récent au plus ancien.',
        exampleDiagram: {
          kind: '1.2-arborescence-stockage',
          alt: 'Diagramme montrant l’arborescence College_6e avec sous-dossiers par matière et la double sauvegarde entre ordinateur, ENT cloud et clé USB',
          caption:
            'Repère visuel : une arborescence rangée par matière et une double sauvegarde évitent toute perte de devoir.',
        },
      },
      {
        id: '12-bases-donnees',
        shortNavTitle: '6. Bases de données et SI',
        title: '6. Découvrir les bases de données et systèmes d’information',
        paragraphs: [
          'Au-delà des fichiers isolés, les établissements scolaires et les bibliothèques utilisent des « bases de données » et des « systèmes d’information » (comme Pronote ou le catalogue e-sidoc du CDI). Une base de données stocke des milliers de fiches structurées exactement sur le même modèle.',
          'Chaque fiche (appelée « enregistrement ») contient les mêmes champs précis : par exemple, pour un livre du CDI, les champs sont « Titre », « Auteur », « Cote », « Genre » et « Disponible (Oui/Non) ». Grâce à cette organisation rigoureuse, le logiciel répond en une seconde quand tu demandes tous les romans d’aventure disponibles.',
        ],
        keyPoints: [
          'Un système d’information (ENT, logiciel de vie scolaire, catalogue CDI) rassemble et organise des données de façon fiable pour tous les utilisateurs.',
          'Dans une base de données, chaque fiche possède des champs identiques (Nom, Classe, Date, Disponibilité) pour faciliter les recherches.',
          'Ne confonds pas un simple dossier de photos avec une base de données structurée permettant des recherches croisées.',
        ],
        collegeExample:
          'Sur e-sidoc au CDI, cherche « Genre = Bande dessinée » ET « Disponibilité = En rayon » pour trouver une BD à emprunter tout de suite.',
      },
    ],
    toRemember: [
      'Un fichier se reconnaît à son nom descriptif, son extension (.odt, .pdf, .jpg, .csv) et son poids (Ko, Mo, Go) ; on ne modifie jamais l’extension à la main.',
      'Range tes cours dans une arborescence claire (College_6e → Matière → Projet) avec des noms de fichiers précis (ex. 2026-12_SVT_Volcans_Emma_6B.pdf).',
      'Protège tes devoirs importants en les gardant sur deux supports (ordinateur + cloud/ENT ou clé USB éjectée proprement) et appuie-toi sur les champs des bases de données comme le catalogue du CDI.',
    ],
    commonTraps: [
      {
        trap: 'Tout laisser sur le Bureau ou dans Téléchargements sous le nom « Document1 ».',
        fix: 'Déplace chaque devoir dans le dossier de sa matière et donne-lui un nom clair dès le premier enregistrement.',
      },
      {
        trap: 'Renommer « expose.odt » en « expose.pdf » à la main en pensant le convertir en PDF.',
        fix: 'Utilise toujours le menu « Exporter vers → PDF » ou « Enregistrer sous → PDF » du logiciel.',
      },
      {
        trap: 'Arracher la clé USB sans cliquer sur « Éjecter » alors qu’un fichier est encore ouvert.',
        fix: 'Ferme d’abord le logiciel puis clique sur « Éjecter le périphérique » pour ne pas abîmer tes données.',
      },
    ],
  },
  '1.3': {
    id: '1.3',
    intro:
      'Collecter des notes, des températures météo ou les résultats d’un sondage de classe ne suffit pas : il faut les analyser ! Traiter des données avec un tableur ou un outil d’enquête permet de calculer automatiquement, trier et transformer des chiffres en graphiques clairs.',
    objectives: [
      'Se repérer dans un tableur (colonnes, lignes, coordonnées de cellule et plages)',
      'Saisir proprement un tableau en séparant données, unités et formules',
      'Écrire des formules de calcul automatiques (=SOMME, =MOYENNE, =MIN, =MAX)',
      'Trier, filtrer, créer un graphique adapté et repérer les erreurs d’interprétation',
    ],
    sections: [
      {
        id: '13-decouvrir-tableur',
        shortNavTitle: '1. Découvrir le tableur',
        title: '1. Se repérer dans un tableur : lignes, colonnes et cellules',
        paragraphs: [
          'Un tableur (LibreOffice Calc, Microsoft Excel, Collabora Calc) est un logiciel composé d’une immense grille. Les colonnes verticales sont repérées par des lettres (A, B, C…) et les lignes horizontales par des numéros (1, 2, 3…).',
          'Chaque case s’appelle une « cellule » et possède une adresse unique : la lettre de sa colonne suivie du numéro de sa ligne, comme « B4 » ou « C12 ». Un ensemble de cellules voisines forme une « plage », notée avec deux points : par exemple « B2:B8 » désigne toutes les cases de B2 jusqu’à B8.',
        ],
        keyPoints: [
          'Colonne = lettre (A, B, C) ; Ligne = chiffre (1, 2, 3) ; Cellule = lettre + chiffre (ex. B3).',
          'Plage de cellules : « A2:C5 » couvre tout le rectangle allant de la case A2 à la case C5.',
          'Une cellule contient soit du texte (étiquette), soit un nombre, soit une formule de calcul commençant par « = ».',
        ],
        collegeExample:
          'Dans le tableau des notes de mathématiques, la cellule A2 contient le prénom de l’élève et la cellule B2 contient sa note sur 20.',
      },
      {
        id: '13-tableau-propre',
        shortNavTitle: '2. Tableau bien saisi',
        title: '2. Organiser et saisir proprement ses données dans un tableau',
        paragraphs: [
          'Pour que le tableur puisse calculer, trier ou tracer un graphique, il faut respecter une règle d’or : une seule information par cellule ! Si tu écris « 14 km » (nombre + texte) dans la même case, le logiciel considère que c’est du texte et ne peut pas calculer de moyenne.',
          'Mets toujours les noms des colonnes sur la ligne 1 (les en-têtes) en précisant l’unité entre parenthèses, par exemple « Distance (km) » ou « Temps (min) », puis tape uniquement les nombres purs dans les lignes du dessous.',
        ],
        keyPoints: [
          'Place les titres de colonnes (avec unités) sur la ligne 1 : « Élève », « Taille (cm) », « Score (/20) ».',
          'Ne mélange pas chiffres et lettres dans une colonne destinée au calcul.',
          'Évite les lignes complètement vides au milieu d’un tableau de données, sinon les tris et filtres s’arrêtent trop tôt.',
        ],
        collegeExample:
          'Pour suivre la croissance des haricots en SVT, crée les colonnes « Jour » et « Hauteur (mm) » puis écris seulement « 12 », « 18 », « 25 » dans les cases de hauteur.',
      },
      {
        id: '13-formules-calcul',
        shortNavTitle: '3. Formules automatiques',
        title: '3. Calculer automatiquement avec les formules du tableur',
        paragraphs: [
          'Un élève débutant calcule parfois avec sa calculatrice puis tape le total à la main dans la case du tableur. C’est une erreur ! Si une donnée change ensuite, le total tapé à la main devient faux.',
          'Dans un tableur, toute formule commence obligatoirement par le signe « = » et utilise les adresses des cellules plutôt que des nombres fixes : par exemple « =B2+B3 », « =SOMME(B2:B6) » pour additionner toute une colonne, ou « =MOYENNE(B2:B6) » pour calculer la moyenne. Dès qu’un nombre est corrigé dans B3, le résultat se met à jour tout seul en un millième de seconde.',
        ],
        keyPoints: [
          'Toujours commencer par « = » : sans « = », le tableur affiche simplement le texte « SOMME(B2:B6) » sans calculer.',
          '=SOMME(plage) additionne ; =MOYENNE(plage) calcule la moyenne ; =MIN(plage) et =MAX(plage) trouvent la plus petite et la plus grande valeur.',
          'Utilise les références de cellules (=B2*C2) et la poignée de recopie pour reproduire une formule sur 30 lignes en 1 geste.',
        ],
        collegeExample:
          'Pour calculer le total des points de 4 équipes au cross du collège dans les cellules C2 à C5, écris « =SOMME(C2:C5) » dans la cellule C6.',
        exampleDiagram: {
          kind: '1.3-tableur-formules',
          alt: 'Illustration d’un tableau de tableur avec colonnes A et B, cellules B2 à B5 contenant des notes de livres lus et les formules =SOMME(B2:B5) et =MOYENNE(B2:B5)',
          caption:
            'Repère visuel : les formules =SOMME et =MOYENNE utilisent les adresses de cellules pour se mettre à jour automatiquement.',
        },
      },
      {
        id: '13-trier-filtrer',
        shortNavTitle: '4. Trier et filtrer',
        title: '4. Trier et filtrer des données pour trouver des réponses',
        paragraphs: [
          'Quand un tableau contient 30 élèves ou 100 relevés météo, le lire ligne par ligne est trop long. Le « tri » permet de ranger tout le tableau du plus petit au plus grand (ordre croissant), du plus grand au plus petit (ordre décroissant) ou par ordre alphabétique.',
          'Attention : avant de trier, il faut sélectionner tout le tableau (ou activer le filtre automatique sur les en-têtes) pour que le prénom reste bien accroché à son score ! Le « filtre », lui, sert à masquer temporairement les lignes qui ne t’intéressent pas, sans les effacer : par exemple afficher uniquement les élèves de « 6e B » ou les jours de pluie.',
        ],
        keyPoints: [
          'Trier : réorganise l’ordre des lignes (ex. du meilleur score au plus bas). Sélectionne toujours toutes les colonnes ensemble.',
          'Filtrer : n’efface rien mais affiche uniquement les lignes correspondant à un critère choisi (ex. Classe = 6e A).',
          'En programmation ou base de données, une « requête de sélection ou de calcul » joue le même rôle sur de très grands ensembles de fiches.',
        ],
        collegeExample:
          'Dans le tableau des résultats d’un sondage sur les sports du collège, active le filtre pour n’afficher que les réponses des élèves de 6e.',
      },
      {
        id: '13-graphiques',
        shortNavTitle: '5. Choisir le bon graphique',
        title: '5. Représenter des données par un graphique clair et adapté',
        paragraphs: [
          'Un graphique permet de comprendre une tendance d’un seul coup d’œil, à condition de choisir le bon type de dessin selon ce qu’on veut montrer. On ne choisit pas un graphique juste parce qu’on le trouve joli !',
          'Le diagramme en barres (ou colonnes) compare des quantités entre différentes catégories (ex. nombre de livres lus par classe). Le graphique circulaire (« camembert ») montre la répartition en parts d’un total de 100 % (ex. modes de transport pour venir au collège). La courbe montre une évolution dans le temps (ex. température au fil des mois).',
        ],
        keyPoints: [
          'Barres / Colonnes : comparer des catégories indépendantes.',
          'Secteurs (circulaire) : montrer des proportions / parts d’un même tout (total = 100 %).',
          'Courbe (lignes) : suivre une évolution continue au fil du temps (jours, mois, années).',
          'Obligatoire sur tout graphique : un titre clair, des noms d’axes avec unités et une légende si besoin.',
        ],
        collegeExample:
          'Pour l’enquête « Comment viens-tu au collège ? » (à pied 45 %, en bus 35 %, à vélo 20 %), trace un graphique circulaire ou en barres avec titre et pourcentages.',
        exampleImage: {
          src: './src/assets/images/ex_13_tableur_graphique_1796281351133.jpg',
          alt: 'Tablette et ordinateur de classe affichant un tableau d’enquête scolaire accompagné d’un graphique en barres et d’un graphique circulaire bien légendés',
          caption:
            'Exemple visuel : passer d’un tableau chiffré à des graphiques clairs pour présenter les résultats d’une enquête.',
        },
        table: {
          caption: 'Quel graphique choisir pour chaque type d’analyse en 6e ?',
          headers: ['Ce que tu veux montrer', 'Graphique adapté', 'Exemple au collège'],
          rows: [
            [
              'Comparer des quantités entre catégories',
              'Diagramme en barres / colonnes',
              'Nombre d’élèves inscrits dans chaque club du collège',
            ],
            [
              'Montrer des proportions sur un total (100 %)',
              'Diagramme circulaire (secteurs)',
              'Répartition des transports (marche, bus, vélo, voiture)',
            ],
            [
              'Suivre une mesure au fil du temps',
              'Courbe (graphique en lignes)',
              'Température relevée chaque jour de la semaine à 12 h',
            ],
          ],
        },
      },
      {
        id: '13-interpreter-verifier',
        shortNavTitle: '6. Interpréter sans erreur',
        title: '6. Analyser, interpréter et garder l’esprit critique face aux chiffres',
        paragraphs: [
          'Une fois les calculs et graphiques affichés, prends 30 secondes pour vérifier si le résultat est logique : si tu trouves une moyenne de « 42/20 » ou une température moyenne de « 250 °C » en janvier, tu as sûrement inclus un mauvais nombre ou fait =SOMME au lieu de =MOYENNE !',
          'Fais aussi attention aux graphiques trompeurs qu’on voit parfois sur Internet ou à la télévision : si l’axe vertical ne commence pas à zéro (par exemple il commence à 95 pour aller à 100), un minuscule écart de 2 % paraît gigantesque visuellement.',
        ],
        keyPoints: [
          'Contrôle toujours l’ordre de grandeur : une moyenne doit obligatoirement se trouver entre la valeur minimale et la valeur maximale.',
          'Sur un graphique en barres, vérifie que l’axe vertical démarre bien à 0 pour comparer honnêtement les hauteurs.',
          'Dans une enquête, indique toujours combien de personnes ont répondu (un sondage sur 3 amis ne représente pas tout le collège).',
        ],
        collegeExample:
          'Avant de rendre ton dossier d’enquête de maths, vérifie que l’axe vertical du graphique en colonnes commence à 0 et indique « Enquête menée auprès des 26 élèves de 6e C ».',
      },
    ],
    toRemember: [
      'Dans un tableur, chaque cellule a une adresse (Colonne + Ligne, ex. B4), ne contient qu’une seule information (sans unité collée au nombre) et utilise des formules commençant par = (ex. =SOMME(B2:B6), =MOYENNE(B2:B6)).',
      'Trier réorganise toutes les colonnes ensemble ; filtrer masque temporairement certaines lignes selon un critère pour analyser plus vite.',
      'Choisis le graphique adapté (barres pour comparer, circulaire pour des proportions sur 100 %, courbe pour le temps) avec titre, unités, axe à 0 et esprit critique sur les résultats.',
    ],
    commonTraps: [
      {
        trap: 'Taper « =12+15+9 » ou le résultat calculé à la main au lieu de « =SOMME(B2:B4) ».',
        fix: 'Utilise toujours les références de cellules dans tes formules pour que le total se mette à jour automatiquement si une valeur change.',
      },
      {
        trap: 'Écrire « 15 € » ou « 20 cm » en texte dans une cellule à additionner.',
        fix: 'Mets l’unité dans l’en-tête de colonne (« Prix (€) ») ou utilise le format monétaire du tableur afin que la cellule reste un vrai nombre.',
      },
      {
        trap: 'Trier une seule colonne sans le reste du tableau.',
        fix: 'Sélectionne tout le tableau (ou active le filtre sur les en-têtes) avant de trier, sinon les prénoms ne correspondront plus aux bonnes notes !',
      },
    ],
  },
  // =========================================================================
  // DOMAINE 2 : COMMUNICATION ET COLLABORATION
  // =========================================================================
  '2.1': {
    id: '2.1',
    intro:
      'Pour poser une question à un professeur, organiser un devoir avec un camarade ou suivre une réunion en ligne, il existe plusieurs outils numériques. Bien interagir, c’est choisir le bon canal, écrire clairement et rester poli en toutes circonstances.',
    objectives: [
      'Choisir entre messagerie électronique (e-mail/ENT), messagerie instantanée et visioconférence selon la situation',
      'Rédiger un e-mail scolaire structuré (objet clair, politesse, signature, pièce jointe vérifiée)',
      'Distinguer les champs À, Cc et Cci et savoir quand utiliser « Répondre à tous »',
      'Appliquer les règles d’écoute, de micro et de respect en visioconférence et sur les tchats',
    ],
    sections: [
      {
        id: '21-choisir-outil',
        shortNavTitle: '1. Choisir le bon outil',
        title: '1. Choisir le bon outil selon le contexte et l’urgence',
        paragraphs: [
          'On ne parle pas de la même façon dans un SMS rapide à un ami et dans un message officiel envoyé à un professeur sur l’ENT du collège. Les outils asynchrones (comme l’e-mail ou la messagerie de l’ENT) laissent au destinataire le temps de lire et de répondre tranquillement, et gardent une trace claire avec des pièces jointes.',
          'Les outils synchrones (messagerie instantanée/tchat et visioconférence) servent à échanger en direct : le tchat convient aux questions courtes en groupe d’amis ou de projet, tandis que la visioconférence permet de se voir, de partager son écran et d’expliquer quelque chose de complexe à l’oral.',
        ],
        keyPoints: [
          'E-mail / Messagerie ENT : messages officiels, envoi de devoirs, échanges avec professeurs ou administration.',
          'Messagerie instantanée : questions rapides du quotidien entre camarades déjà organisés.',
          'Visioconférence : travailler à plusieurs à distance en direct, montrer un diaporama grâce au partage d’écran.',
        ],
        collegeExample:
          'Pour rendre ton exposé en pièce jointe à ta professeure de français, utilise la messagerie de l’ENT (pas un SMS à 22 h) ; pour vérifier à quelle heure vous vous retrouvez au CDI à 13 h, un message court suffit.',
        table: {
          caption: 'Quel outil choisir pour communiquer efficacement au collège ?',
          headers: ['Situation', 'Outil adapté', 'Pourquoi ce choix ?'],
          rows: [
            [
              'Demander une précision sur un devoir à un professeur',
              'Messagerie de l’ENT / e-mail',
              'Cadre scolaire officiel, objet clair et réponse différée respectueuse',
            ],
            [
              'Se mettre d’accord à 17 h sur qui apporte les feutres demain',
              'Messagerie instantanée (groupe projet)',
              'Échange rapide et informel entre camarades',
            ],
            [
              'Répéter un oral d’exposé à deux depuis chez soi',
              'Visioconférence (avec micro et partage d’écran)',
              'Permet de s’entendre en direct et de voir défiler les diapositives',
            ],
            [
              'Annoncer un événement à 40 parents sans exposer leurs adresses',
              'E-mail avec destinataires en Cci',
              'Protège la confidentialité des adresses e-mail de chacun',
            ],
          ],
        },
      },
      {
        id: '21-rediger-email',
        shortNavTitle: '2. Rédiger un e-mail clair',
        title: '2. Structurer un message électronique ou un e-mail sans erreur',
        paragraphs: [
          'Un e-mail scolaire bien rédigé montre du respect et permet à ton lecteur de comprendre immédiatement ce que tu attends. Commence toujours par remplir la ligne « Objet » avec quelques mots précis (jamais « Salut » ou « Urgent !!! » tout seul).',
          'À l’intérieur du message : salue (« Bonjour Madame, »), explique ta demande en phrases complètes sans langage SMS ni majuscules agressives, vérifie que tu as bien attaché la pièce jointe si tu en annonces une, puis termine par une formule de politesse et ta signature (Prénom, Nom, Classe de 6e).',
        ],
        keyPoints: [
          'Objet précis : ex. « 6e B — Question sur le devoir d’histoire (Léo Martin) ».',
          'Ton poli et lisible : pas d’abréviations SMS (« slt pr dmain ») ni de phrases entièrement en MAJUSCULES.',
          'Toujours vérifier la pièce jointe avant de cliquer sur « Envoyer ».',
        ],
        collegeExample:
          'Écrire « Bonjour Monsieur, vous trouverez ci-joint mon exposé sur l’Égypte antique. Bonne journée, Camille Dupont (6e C) » évite au professeur de deviner qui envoie le fichier !',
        exampleImage: {
          src: './src/assets/images/ex_21_messagerie_ent_1796280640741.jpg',
          alt: 'Écran d’ordinateur affichant une fenêtre de rédaction de message électronique structurée avec objet précis, destinataire et trombone de pièce jointe',
          caption:
            'Exemple visuel : un objet précis, un destinataire vérifié et la pièce jointe attachée assurent un message efficace.',
        },
      },
      {
        id: '21-destinataires-cc-cci',
        shortNavTitle: '3. À, Cc, Cci & Répondre',
        title: '3. Maîtriser À, Cc, Cci et le bouton « Répondre à tous »',
        paragraphs: [
          'Dans une messagerie électronique, trois lignes existent pour les adresses : « À » (destinataire principal à qui tu t’adresses), « Cc » (Copie conforme : personnes informées pour suivi, dont l’adresse reste visible par tous) et « Cci » (Copie conforme invisible : destinataires masqués les uns aux autres).',
          'Utiliser « Cci » est indispensable dès qu’on écrit à un grand groupe qui ne se connaît pas ou dont on veut protéger les adresses e-mail. De même, attention au bouton « Répondre à tous » : ne l’utilise que si ta réponse concerne vraiment toute la liste des personnes !',
        ],
        keyPoints: [
          'À : la ou les personnes qui doivent agir ou répondre.',
          'Cc (Copie) : personnes tenues au courant (ex. un camarade du binôme).',
          'Cci (Copie cachée) : protège les adresses e-mail lors d’un envoi groupé (liste de diffusion).',
        ],
        collegeExample:
          'Lorsque tu envoies l’invitation du spectacle de fin d’année aux familles de l’atelier théâtre, place toutes leurs adresses dans « Cci » pour ne pas divulguer les e-mails privés des parents.',
      },
      {
        id: '21-tchat-netiquette',
        shortNavTitle: '4. Netiquette & rythme',
        title: '4. Respecter la nétiquette et le droit à la déconnexion',
        paragraphs: [
          'La « nétiquette » désigne l’ensemble des règles de politesse et de bon sens sur Internet. Sur un tchat de classe ou une messagerie, souviens-toi qu’il y a une vraie personne derrière l’écran : on ne voit ni son visage ni le ton de sa voix, donc une blague mal écrite ou un point d’exclamation brutal peuvent blesser.',
          'De plus, tout le monde n’est pas obligé de répondre dans la seconde. Envoyer dix « ??? T’es là ??? » à 21 h 45 est irrespectueux : chacun a droit à ses moments de pause et de sommeil sans écran.',
        ],
        keyPoints: [
          'Relire son message avant d’appuyer sur Entrée (éviter l’ironie ambiguë ou les majuscules qui « crient »).',
          'Regrouper ses idées en un seul message clair plutôt que d’envoyer 12 notifications d’un mot.',
          'Respecter les horaires de repos : un e-mail ou message envoyé le soir peut attendre le lendemain.',
        ],
        collegeExample:
          'Sur le groupe de travail de technologie, plutôt que d’envoyer huit messages « allo / répond / stp », écris un seul message clair : « Salut ! Demain je m’occupe de la diapo 3, dis-moi quand tu as pu lire la 4. »',
      },
      {
        id: '21-visioconference',
        shortNavTitle: '5. Règles en visio',
        title: '5. Bien se comporter pendant une visioconférence',
        paragraphs: [
          'En visioconférence (cours à distance, réunion d’éco-délégués ou répétition d’exposé), les bruits de fond (clavier, télé, porte qui claque) gênent tout le groupe si tous les micros restent ouverts. La règle d’or : coupe ton micro dès que tu ne parles pas !',
          'Pour demander la parole proprement, utilise le bouton « Lever la main » ou écris calmement dans le tchat dédié sans spammer d’émojis. Vérifie aussi ce qu’on voit derrière toi (pas d’informations privées ni de passage gênant) avant d’allumer la caméra.',
        ],
        keyPoints: [
          'Couper son micro en entrant et quand quelqu’un d’autre parle ; activer le micro uniquement pour parler.',
          'Utiliser un casque avec micro pour éviter l’écho désagréable.',
          'Lever la main virtuelle pour parler, rester concentré et vérifier le cadrage de la caméra.',
        ],
        collegeExample:
          'Lors d’une visio avec une classe correspondante, porte ton casque, garde ton micro coupé pendant que le professeur présente et utilise « Lever la main » pour poser ta question.',
        exampleImage: {
          src: './src/assets/images/ex_21_visioconference_1796280640162.jpg',
          alt: 'Élève de 6e portant un casque devant un appel vidéo de groupe, avec icônes de micro coupé et de main levée bien visibles',
          caption:
            'Exemple visuel : casque audio, micro coupé par défaut et bouton « lever la main » assurent une visio fluide.',
        },
      },
      {
        id: '21-securite-echanges',
        shortNavTitle: '6. Prudence dans les échanges',
        title: '6. Rester prudent face aux pièces jointes et liens reçus',
        paragraphs: [
          'Communiquer régulièrement en ligne demande aussi un œil vigilant. Avant d’ouvrir un fichier reçu ou de cliquer sur un lien dans un message, vérifie toujours qui est l’expéditeur réel et si tu attendais vraiment ce document.',
          'Si un message te paraît étrange (fautes inhabituelles, demande d’argent, demande urgente de mot de passe de la part d’un « ami » dont le compte a peut-être été piraté), n’ouvre rien et confirme par un autre moyen ou préviens un adulte.',
        ],
        keyPoints: [
          'Vérifier l’adresse réelle de l’expéditeur avant de cliquer sur un lien ou une pièce jointe.',
          'Ne jamais communiquer de mot de passe ou de code secret par messagerie ou tchat.',
          'En cas de message suspect d’un contact, confirmer oralement ou demander à un parent.',
        ],
        collegeExample:
          'Si un camarade t’envoie soudain un lien bizarre en anglais du type « Regarde ta photo ici !! », ne clique pas : son compte a sûrement été piraté.',
      },
    ],
    toRemember: [
      'Choisis l’outil adapté : e-mail/ENT pour les messages officiels et devoirs, tchat pour les échanges courts entre amis, visio pour travailler ensemble en direct.',
      'Un bon e-mail comporte un objet précis, une salutation polie, un texte clair, la pièce jointe vérifiée et ta signature (Prénom, Nom, Classe).',
      'Utilise « Cci » pour masquer les adresses lors d’envois groupés et coupe ton micro en visioconférence quand tu ne parles pas.',
    ],
    commonTraps: [
      {
        trap: 'Écrire tout son message dans la ligne « Objet » ou envoyer une pièce jointe sans aucun mot d’accompagnement.',
        fix: 'Mets un titre court dans l’Objet (« Exposé SVT - 6e A ») puis écris une phrase polie et signée dans le corps du mail.',
      },
      {
        trap: 'Cliquer sur « Répondre à tous » pour répondre à un seul professeur ou envoyer un message personnel à toute une liste.',
        fix: 'Vérifie toujours la liste des destinataires avant d’envoyer ; utilise « Répondre » pour parler uniquement à l’expéditeur.',
      },
      {
        trap: 'Mettre les adresses e-mail de 30 personnes dans « À » ou « Cc » lors d’une diffusion publique.',
        fix: 'Place les destinataires groupés dans « Cci » afin de respecter la confidentialité de leurs adresses.',
      },
    ],
  },
  '2.2': {
    id: '2.2',
    intro:
      'Publier un article sur le blog du collège, poster une photo sur un réseau ou commenter une vidéo en ligne, ce n’est plus une discussion privée : c’est s’adresser à un public. Cela demande de vérifier ce qu’on partage et de respecter les règles.',
    objectives: [
      'Faire la différence entre une communication privée et une publication publique sur Internet',
      'Comprendre le fonctionnement d’un blog, d’un forum ou d’un CMS (brouillon, relecture, modération)',
      'Exercer son esprit critique avant de relayer une information (source, date, auteur, preuve)',
      'Respecter autrui, citer ses sources et adopter un ton constructif dans les commentaires',
    ],
    sections: [
      {
        id: '22-prive-vs-public',
        shortNavTitle: '1. Privé vs public',
        title: '1. Distinguer partage privé et publication publique',
        paragraphs: [
          'Quand tu envoies une photo de ton dessin à ta grand-mère ou sur l’espace fermé de ta classe dans l’ENT, seules les personnes autorisées peuvent la voir. C’est un partage en cadre privé ou restreint.',
          'À l’inverse, dès que tu publies sur un blog ouvert, un réseau social public, un forum ou une plateforme de vidéos, n’importe qui dans le monde peut voir, enregistrer (capture d’écran) et réutiliser ce contenu — même si tu l’effaces dix minutes plus tard.',
        ],
        keyPoints: [
          'Cadre privé : destinataires choisis et connus (messagerie directe, espace classe protégé par mot de passe).',
          'Cadre public : blogs ouverts, réseaux sociaux publics, forums, plateformes vidéo, commentaires sous un article.',
          'Réflexe d’or avant de publier en public : « Est-ce que j’accepterais que mes parents, mes professeurs et tout le collège le voient ? »',
        ],
        collegeExample:
          'Poster un commentaire sous une vidéo YouTube publique peut être lu par n’importe quel élève ou adulte, contrairement à un message envoyé sur l’ENT uniquement à ton binôme.',
        exampleDiagram: {
          kind: '2.2-public-prive',
          alt: 'Schéma comparant un espace privé fermé à un cercle restreint et un espace public accessible à tous sur Internet',
          caption:
            'Repère visuel : vérifie toujours qui peut voir et copier ton contenu avant de cliquer sur « Publier ».',
        },
        table: {
          caption: 'Comparer les principaux espaces de partage et de publication',
          headers: ['Plateforme / Outil', 'Portée habituelle', 'Précaution essentielle en 6e'],
          rows: [
            [
              'Espace classe sur l’ENT',
              'Restreinte (élèves et professeurs du groupe)',
              'Rester poli, respecter les consignes de la classe et citer ses sources',
            ],
            [
              'Blog / CMS du collège',
              'Publique (site de l’établissement)',
              'Faire relire son brouillon par un professeur avant publication',
            ],
            [
              'Forum ou espace commentaires',
              'Publique (souvent lue par des inconnus)',
              'Critiquer une idée poliment sans jamais attaquer une personne',
            ],
            [
              'Réseau social / plateforme vidéo',
              'Publique ou semi-publique selon réglages',
              'Régler son compte en privé, ne jamais poster sans accord parental et accord d’autrui',
            ],
          ],
        },
      },
      {
        id: '22-esprit-critique',
        shortNavTitle: '2. Relayer avec esprit critique',
        title: '2. Vérifier une information avant de la partager ou de la relayer',
        paragraphs: [
          'Sur les réseaux sociaux et messageries, les fausses informations (infox / fake news), rumeurs et montages photo circulent souvent très vite parce qu’ils provoquent de la surprise, de la peur ou de la colère. Relayer un message faux sans le vérifier te rend complice de sa diffusion.',
          'Avant de repartager une nouvelle incroyable (« Il n’y aura plus d’école le mercredi ! », « Ce jeu gratuit donne 1000 € ! »), pose trois questions simples : Qui est l’auteur ? Quelle est la date exacte ? Une autre source sérieuse (site officiel, média reconnu, professeur) confirme-t-elle cette info ?',
        ],
        keyPoints: [
          'Se méfier des titres chocs en majuscules qui cherchent à faire cliquer ou réagir sous le coup de l’émotion.',
          'Contrôler l’auteur, la date (une vieille info ressortie hors contexte trompe souvent) et les preuves.',
          'Croiser l’information avec au moins une source officielle ou fiable avant de la relayer.',
        ],
        collegeExample:
          'Si une rumeur sur un réseau annonce la fermeture du collège demain à cause d’une tempête, ne la relaie pas à tes camarades : vérifie d’abord sur le site officiel de l’ENT ou avec tes parents.',
        exampleImage: {
          src: './src/assets/images/ex_22_partage_critique_1796280641037.jpg',
          alt: 'Élève vérifiant à l’aide d’une loupe la fiabilité d’un article sur un blog scolaire avant de le publier ou de le partager',
          caption:
            'Exemple visuel : vérifier l’auteur, la date et les sources avec esprit critique avant tout partage.',
        },
      },
      {
        id: '22-cms-blog-college',
        shortNavTitle: '3. Publier sur un blog / CMS',
        title: '3. Publier ses propres productions sur un blog ou un CMS',
        paragraphs: [
          'De nombreux collèges utilisent un CMS (Système de Gestion de Contenu, comme WordPress, SPIP ou le module blog de l’ENT) pour publier le journal des élèves ou les comptes rendus de sorties. Un CMS permet de mettre en ligne textes, images et vidéos sans avoir à programmer du code.',
          'Dans un CMS scolaire, un article passe généralement par plusieurs étapes : rédaction en « Brouillon », ajout des crédits et du texte alternatif des images, puis « Soumettre pour relecture » afin qu’un professeur vérifie l’orthographe et les droits avant le clic final sur « Publier ».',
        ],
        keyPoints: [
          'CMS : outil en ligne pour créer et organiser des articles sur un site web (titre, chapô, médias, catégories).',
          'Statuts d’un article : Brouillon (privé) → En attente de relecture → Publié (visible).',
          'Toujours ajouter la source des images réutilisées et obtenir les autorisations si des élèves apparaissent.',
        ],
        collegeExample:
          'Pour le blog du club lecture du CDI, enregistre ton avis de livre en « Brouillon », ajoute l’image de couverture avec son crédit, puis demande à la documentaliste de valider la publication.',
      },
      {
        id: '22-commentaires-forums',
        shortNavTitle: '4. Forums & commentaires',
        title: '4. Participer utilement dans les forums et espaces de commentaires',
        paragraphs: [
          'Les forums d’entraide (pour un jeu, une matière scolaire ou un logiciel) et les espaces de commentaires permettent d’échanger avec d’autres personnes sur un sujet commun. Avant de poser une question sur un forum, utilise la barre de recherche : quelqu’un a peut-être déjà reçu la réponse !',
          'Quand tu laisses un commentaire sous le travail d’un camarade ou d’un créateur, adopte une critique constructive : dis ce que tu as apprécié et propose une amélioration précise avec respect. Les insultes, la moquerie et le « flood » (répétition de messages inutiles) nuisent à tout le monde.',
        ],
        keyPoints: [
          'Lire les règles du forum et chercher si la question a déjà été posée avant de poster.',
          'Rester sur le sujet de la discussion (pas de hors-sujet ni de spam).',
          'Commentaire constructif : « J’aime beaucoup ta carte, tu pourrais juste agrandir un peu la légende pour qu’on la lise mieux. »',
        ],
        collegeExample:
          'Sur le forum de révision d’anglais du collège, réponds à un élève qui bloque sur un verbe irrégulier en lui expliquant la règle au lieu de te moquer de son erreur.',
      },
      {
        id: '22-droits-partage',
        shortNavTitle: '5. Crédits et droits de partage',
        title: '5. Respecter les créateurs et les droits lors du partage',
        paragraphs: [
          'Partager une image, une musique ou un texte créé par quelqu’un d’autre sur un blog ou une plateforme publique ne te dispense pas de respecter son travail. Copier-coller l’article d’un journaliste ou d’un camarade sans le citer s’appelle du plagiat.',
          'Quand tu relaies une création autorisée (par exemple sous licence Creative Commons ou avec accord de l’auteur), indique clairement son nom et le lien vers l’œuvre d’origine. Et si tu partages une photo où figurent d’autres personnes, tu dois avoir leur accord (et celui des parents pour un mineur).',
        ],
        keyPoints: [
          'Citer le nom de l’auteur et la source exacte quand on relaie ou cite une œuvre.',
          'Ne pas s’approprier le travail d’autrui (éviter le copier-coller sans citation).',
          'Respecter le droit à l’image : aucune photo ou vidéo d’un camarade publiée sans son accord et celui des parents.',
        ],
        collegeExample:
          'Tu rédiges un article sur la sortie au musée pour le site du collège : ne publie que les photos des camarades dont les parents ont signé l’autorisation de droit à l’image.',
      },
      {
        id: '22-moderation-signalement',
        shortNavTitle: '6. Modération & signalement',
        title: '6. Comprendre la modération et savoir signaler un contenu abusif',
        paragraphs: [
          'Sur un blog scolaire comme sur les grandes plateformes sérieuses, il existe un système de modération : des responsables (professeurs, modérateurs) ou des outils vérifient que les commentaires et publications respectent la loi et la charte du site avant ou après leur mise en ligne.',
          'Si tu tombes en ligne sur un contenu choquant, haineux, violent ou un commentaire de moquerie, ne le partage surtout pas (« même pour montrer que c’est nul », car cela augmente sa visibilité !). Utilise le bouton « Signaler » de la plateforme et préviens un adulte.',
        ],
        keyPoints: [
          'Modération a priori : validation par un adulte avant l’affichage (courant sur les blogs de collège).',
          'Modération a posteriori : suppression ou signalement après publication.',
          'Ne jamais relayer une publication haineuse ou violente : la signaler et en parler à un adulte.',
        ],
        collegeExample:
          'Si un commentaire méchant apparaît sous une vidéo de projet de classe, ne réponds pas par des insultes : fais une capture d’écran, signale le commentaire et préviens le professeur responsable.',
      },
    ],
    toRemember: [
      'Tout ce qui est publié sur un espace public (blog ouvert, réseau, forum) peut être lu, copié et conservé par n’importe qui : réfléchis avant de publier.',
      'Vérifie toujours l’auteur, la date et la source d’une information auprès de médias fiables ou officiels avant de la relayer.',
      'Dans un blog/CMS ou un forum, reste respectueux, cite tes sources, respecte le droit à l’image et utilise la fonction « Signaler » face aux abus.',
    ],
    commonTraps: [
      {
        trap: 'Partager immédiatement une rumeur choquante sur le groupe de classe « au cas où c’est vrai ».',
        fix: 'Vérifie d’abord la source officielle (ENT, site sérieux, parents) ; partager une rumeur sans vérifier propage les fausses informations.',
      },
      {
        trap: 'Publier sur un réseau public une vidéo rigolote d’un camarade prise dans la cour sans lui demander.',
        fix: 'Le droit à l’image et le règlement du collège interdisent de filmer et publier quelqu’un sans son autorisation et celle de ses parents.',
      },
      {
        trap: 'Copier-coller un paragraphe d’un site sur le blog du collège en faisant croire que c’est toi qui l’as écrit.',
        fix: 'Reformule avec tes propres mots ou mets des guillemets en citant clairement le nom de l’auteur et le lien source.',
      },
    ],
  },
  '2.3': {
    id: '2.3',
    intro:
      'Travailler en groupe au collège ne veut plus dire coller trois morceaux de feuilles au dernier moment ! Grâce aux outils collaboratifs en ligne, une équipe peut organiser ses tâches, co-écrire un document et garder l’historique de toutes les modifications.',
    objectives: [
      'Utiliser un espace de partage et un éditeur collaboratif en ligne (cloud ENT, pad, suite en ligne)',
      'Choisir le bon niveau de permission lors du partage : Lecture seule, Commentaire ou Édition',
      'Utiliser le suivi des modifications, les suggestions et les commentaires pour relire à plusieurs',
      'Comprendre la gestion de versions pour éviter les conflits et restaurer un travail supprimé',
    ],
    sections: [
      {
        id: '23-espaces-partages',
        shortNavTitle: '1. Outils collaboratifs',
        title: '1. Travailler ensemble sur un espace partagé en ligne',
        paragraphs: [
          'Quand deux ou trois élèves travaillent à distance sur un même exposé en s’envoyant des versions par e-mail (« Expose_v1.odt », « Expose_v2_Leo.odt », « Expose_final_final.odt »), on perd vite le fil de ce qui a été corrigé.',
          'Les plateformes collaboratives (espace partagé de l’ENT, Nextcloud, LibreOffice/Collabora en ligne, pad collaboratif) résolvent ce problème : le document vit à un seul endroit sur le cloud et chaque membre autorisé du groupe peut le consulter, le commenter ou le modifier depuis le collège ou la maison.',
        ],
        keyPoints: [
          'Un seul document partagé évite de multiplier des copies contradictoires par e-mail.',
          'Co-édition synchrone : chacun voit les curseurs de couleur de ses camarades en direct.',
          'Organiser un dossier partagé par projet avec les documents, images et un tableau de répartition des tâches.',
        ],
        collegeExample:
          'Pour votre exposé de géographie « Habiter une métropole », créez un dossier partagé sur l’ENT avec trois sous-parties attribuées clairement à chaque membre du trio.',
      },
      {
        id: '23-droits-partage',
        shortNavTitle: '2. Droits d’accès',
        title: '2. Régler les droits de partage : lecture, commentaire ou édition',
        paragraphs: [
          'Partager un document collaboratif ne veut pas dire donner tous les pouvoirs à n’importe qui ! Presque tous les outils en ligne proposent trois niveaux d’accès bien précis selon le rôle de la personne.',
          'Donne le droit « Peut modifier » (Édition) uniquement aux coéquipiers qui rédigent avec toi ; donne « Peut commenter » à un camarade ou professeur qui relit pour donner des conseils ; et choisis « Peut consulter » (Lecture seule) pour le reste de la classe quand le travail est fini.',
        ],
        keyPoints: [
          'Lecture seule (Consulter) : la personne lit ou télécharge sans pouvoir modifier le texte.',
          'Commentaire / Suggestion : la personne ajoute des remarques dans la marge sans casser le document.',
          'Édition (Modifier) : réservé aux membres actifs de l’équipe (et jamais via un lien public ouvert à tout Internet).',
        ],
        collegeExample:
          'Tu partages ton brouillon avec ta grande sœur pour qu’elle corrige tes fautes : donne-lui le droit « Peut commenter » (ou « Suggestion ») plutôt que de mettre le lien en édition ouverte à tout le web.',
        exampleImage: {
          src: './src/assets/images/ex_23_coedition_versions_1796280641763.jpg',
          alt: 'Deux collégiens collaborant sur un même document partagé avec curseurs de couleurs, bulles de commentaires et historique des versions',
          caption:
            'Exemple visuel : curseurs colorés, commentaires dans la marge et historique de versions rendent le travail d’équipe fluide.',
        },
        table: {
          caption: 'Quel droit d’accès choisir sur un document collaboratif ?',
          headers: ['Rôle de la personne', 'Droit conseillé', 'Ce qu’elle peut faire'],
          rows: [
            [
              'Coéquipier du groupe projet',
              'Édition (Peut modifier)',
              'Écrire, insérer des images et mettre en page le document',
            ],
            [
              'Relecteur / Professeur (brouillon)',
              'Commentaire / Suggestion',
              'Écrire des conseils dans la marge sans effacer directement ton texte',
            ],
            [
              'Toute la classe / Lecteurs finaux',
              'Lecture seule (Peut consulter)',
              'Lire le document final sans risque de modification accidentelle',
            ],
          ],
        },
      },
      {
        id: '23-suivi-commentaires',
        shortNavTitle: '3. Suivi & commentaires',
        title: '3. Utiliser les commentaires et le suivi des modifications',
        paragraphs: [
          'Une règle essentielle de collaboration : on n’efface jamais en silence tout un paragraphe écrit par un camarade ! Si tu penses qu’une phrase contient une erreur ou peut être améliorée, utilise deux outils précieux intégrés aux traitements de texte.',
          'D’abord, le « Commentaire » place une petite bulle dans la marge pour discuter (« Tu es sûr de cette date ? Sur mon manuel c’est 1492 »). Ensuite, le mode « Suivi des modifications » (ou « Suggestions ») affiche tes ajouts et suppressions en couleur : l’auteur peut ensuite cliquer sur « Accepter » ou « Refuser ».',
        ],
        keyPoints: [
          'Commentaire : discuter d’un passage sans modifier le texte principal, puis cliquer sur « Résoudre » quand c’est réglé.',
          'Suivi des modifications / Suggestions : trace en couleur chaque correction proposée pour validation par le groupe.',
          'Toujours expliquer gentiment pourquoi on propose un changement.',
        ],
        collegeExample:
          'Dans le dossier de SVT, active le mode « Suggestion » pour corriger trois fautes d’orthographe dans la partie de ton camarade : il verra clairement tes propositions et pourra les valider.',
      },
      {
        id: '23-gestion-versions',
        shortNavTitle: '4. Gestion de versions',
        title: '4. Comprendre l’historique et la gestion de versions',
        paragraphs: [
          '« Au secours, quelqu’un a tout effacé par erreur dans notre diaporama partagé ! » Pas de panique : les éditeurs collaboratifs en ligne conservent automatiquement un « Historique des versions » indiquant qui a modifié quoi, et à quelle heure.',
          'Tu peux ainsi consulter la version d’hier à 17 h 30 et cliquer sur « Restaurer cette version » pour retrouver tout ton travail intact. Et si tu travailles hors ligne sur des fichiers classiques, adopte un nommage clair avec numéro de version (`v1`, `v2`, `v3_final`) pour ne jamais écraser une étape importante.',
        ],
        keyPoints: [
          'Historique des versions en ligne : permet de voir les contributions de chacun et de revenir en arrière à tout moment.',
          'Nommage manuel si hors ligne : `Projet_Techno_v1_Alice.odt`, `Projet_Techno_v2_relecture.odt`.',
          'Ne jamais tout supprimer d’un coup sans vérifier l’historique.',
        ],
        collegeExample:
          'Pendant la co-édition, un camarade supprime sans faire exprès le tableau de données : ouvre « Fichier → Historique des versions », sélectionne la version d’avant l’erreur et restaure-la.',
        exampleDiagram: {
          kind: '2.3-historique-versions',
          alt: 'Frise montrant l’historique des versions v1, v2 avec commentaires et v3 finale avec bouton de restauration',
          caption:
            'Repère visuel : grâce à l’historique des versions, aucune erreur de suppression n’est définitive.',
        },
      },
      {
        id: '23-organisation-equipe',
        shortNavTitle: '5. S’organiser en groupe',
        title: '5. Répartir les rôles et coordonner le travail d’équipe',
        paragraphs: [
          'Même avec les meilleurs outils numériques, un projet de groupe échoue si chacun travaille dans son coin sans plan précis. Avant de commencer à écrire, créez une petite liste de tâches partagée : qui cherche les sources, qui rédige chaque partie, qui vérifie les images et qui met en page l’ensemble ?',
          'Fixez des échéances intermédiaires (par exemple : « mercredi soir chacun a mis ses notes, vendredi on relit ensemble ») pour éviter la panique la veille du rendu.',
        ],
        keyPoints: [
          'Définir un plan commun et un tableau simple : Qui fait quoi et pour quand.',
          'Harmoniser les styles à la fin (une seule police et les mêmes Titres 1 pour tout le groupe).',
          'Respecter les délais pour ne pas bloquer le camarade chargé de relire ou de finaliser.',
        ],
        collegeExample:
          'Pour le journal du collège, un élève note les idées dans un tableau partagé, deux rédigent chacun un article et le quatrième vérifie les légendes et les licences des photos.',
      },
      {
        id: '23-conflits-hors-ligne',
        shortNavTitle: '6. Éviter les conflits de fichiers',
        title: '6. Éviter les doublons et conflits quand on travaille hors connexion',
        paragraphs: [
          'Il arrive qu’un élève télécharge une copie d’un document cloud sur sa clé USB pour travailler sans Internet chez lui, pendant qu’un autre continue à modifier le fichier en ligne. Au moment de tout réunir, il y a deux versions différentes qui s’ignorent : c’est un conflit de version.',
          'Quand on collabore sur un document en ligne, privilégiez autant que possible l’édition directe sur le document partagé. Si quelqu’un doit travailler hors ligne, prévenez le groupe (« Je travaille sur la partie 2 hors ligne ce soir, je la colle demain matin dans le document commun »).',
        ],
        keyPoints: [
          'Éviter de télécharger puis re-déposer un fichier sans prévenir le groupe.',
          'Prévenir les coéquipiers si on travaille temporairement hors ligne sur sa propre partie.',
          'Toujours vérifier avant le rendu final qu’une seule version complète rassemble tout le travail.',
        ],
        collegeExample:
          'Si tu n’as pas Internet le week-end, écris uniquement ta partie dans un document à part, puis le lundi au CDI copie-colle ton texte dans le document collaboratif du groupe.',
      },
    ],
    toRemember: [
      'Un espace partagé unique (cloud ENT, pad, éditeur en ligne) permet de co-écrire sans multiplier les copies « final_v12 ».',
      'Règle toujours les droits d’accès : « Édition » pour le groupe, « Commentaire » pour les relecteurs et « Lecture seule » pour la diffusion.',
      'Utilise les commentaires, le suivi des modifications et l’historique des versions pour proposer des corrections et restaurer facilement une erreur.',
    ],
    commonTraps: [
      {
        trap: 'Effacer sans prévenir le paragraphe d’un camarade avec qui tu n’es pas d’accord.',
        fix: 'Ajoute un commentaire dans la marge ou utilise le mode « Suggestion » pour en discuter et décider ensemble.',
      },
      {
        trap: 'Partager le lien d’un devoir en « Toute personne disposant du lien peut modifier » sur un tchat public.',
        fix: 'Limite les droits d’édition nominativement aux membres de ton groupe et au professeur.',
      },
      {
        trap: 'Paniquer et tout réécrire de zéro après une fausse manipulation qui a supprimé une diapositive.',
        fix: 'Ouvre tout de suite « Historique des versions » pour retrouver et restaurer l’état précédent en un clic.',
      },
    ],
  },
  '2.4': {
    id: '2.4',
    intro:
      'Tout ce que tu publies, aimes, commentes ou laisses derrière toi sur Internet construit peu à peu ton identité numérique et ta réputation. Dès la 6e, apprendre à maîtriser ta présence en ligne et à agir en citoyen responsable te protège aujourd’hui et pour ton avenir.',
    objectives: [
      'Comprendre ce qu’est l’identité numérique et distinguer ses 3 types de traces (volontaires, involontaires, subies)',
      'Savoir vérifier et piloter son e-réputation (recherche de son nom, tri d’anciens contenus)',
      'Adapter sa visibilité selon le contexte (pseudo protecteur vs identité réelle scolaire/citoyenne)',
      'Connaître ses droits, devoirs et valeurs citoyennes en ligne (liberté d’expression, respect de la loi)',
    ],
    sections: [
      {
        id: '24-identite-traces',
        shortNavTitle: '1. Identité numérique & traces',
        title: '1. Qu’est-ce que ton identité numérique ?',
        paragraphs: [
          'Ton identité numérique est l’image que les autres (camarades, professeurs, inconnus, futurs recruteurs) se font de toi à travers tout ce qui existe à ton sujet sur Internet. Elle ne dépend pas que de toi : elle est fabriquée par trois familles de traces.',
          '1) Les traces volontaires : tes publications, photos de profil, pseudos, commentaires et vidéos. 2) Les traces involontaires : ce que les sites enregistrent discrètement (historique de clics, cookies, heure de connexion, position). 3) Les traces laissées par les autres : une photo de groupe où un ami te mentionne (tag), un classement sportif du club publié en ligne.',
        ],
        keyPoints: [
          'Traces volontaires : ce que tu choisis de publier ou de remplir sur ton profil.',
          'Traces involontaires : cookies, recherches, géolocalisation collectés automatiquement.',
          'Traces héritées / subies : contenus publiés ou commentés à ton sujet par d’autres personnes.',
        ],
        collegeExample:
          'Si le club de judo de ta ville publie la photo du podium avec ton prénom et ton nom sur son site, c’est une trace numérique liée à toi même si ce n’est pas toi qui l’as postée.',
        exampleImage: {
          src: './src/assets/images/ex_24_identite_citoyen_1796280641641.jpg',
          alt: 'Illustration d’un profil d’élève protégé par un bouclier et un cadenas entouré d’icônes de citoyenneté et de traces numériques maîtrisées',
          caption:
            'Exemple visuel : maîtriser sa présence en ligne, c’est protéger ses données tout en construisant une trace positive.',
        },
      },
      {
        id: '24-ereputation-duree',
        shortNavTitle: '2. Gérer son e-réputation',
        title: '2. Surveiller et soigner son e-réputation sur la durée',
        paragraphs: [
          'L’e-réputation désigne la réputation que ces traces créent autour de toi. Sur Internet, la mémoire est très longue : une photo gênante ou un commentaire méchant posté à 12 ans peut être retrouvé des années plus tard quand tu postuleras à un stage de 3e, à un lycée ou à un futur métier.',
          'Prendre soin de son e-réputation, c’est taper de temps en temps son prénom et son nom dans un moteur de recherche (en navigation privée, avec ses parents) pour voir ce qui est public, et demander le retrait ou passer en privé ce qui ne te correspond plus.',
        ],
        keyPoints: [
          'Ce qui est posté en public peut rester longtemps indexé même après suppression sur un seul site.',
          'Vérifier régulièrement (avec un parent) ce qui apparaît quand on cherche son nom en ligne.',
          'Construire aussi une réputation positive : articles du journal du collège, projets de sciences ou sportifs valorisants.',
        ],
        collegeExample:
          'Avant de poster une vidéo drôle en public, demande-toi : « Est-ce que j’aurai envie que mon maître de stage de 3e ou mon futur entraîneur voie ça dans 3 ans ? »',
        exampleDiagram: {
          kind: '2.4-traces-identite',
          alt: 'Schéma des trois composantes de l’identité numérique : traces volontaires, traces involontaires et traces publiées par les autres',
          caption:
            'Repère visuel : ton identité numérique combine ce que tu publies, ce que les sites mesurent et ce que les autres disent de toi.',
        },
      },
      {
        id: '24-pseudo-vs-reel',
        shortNavTitle: '3. Pseudo ou nom réel',
        title: '3. Choisir entre pseudonyme et identité réelle selon les espaces',
        paragraphs: [
          'Faut-il utiliser son vrai nom sur Internet ? Tout dépend du contexte ! Dans les espaces scolaires (ENT du collège, compte pour rendre un devoir) ou plus tard dans la vie professionnelle, on utilise son identité réelle pour que les professeurs et partenaires te reconnaissent.',
          'En revanche, sur les jeux vidéo en ligne, les forums publics ou les plateformes de création ouvertes à des inconnus, il est fortement recommandé d’utiliser un pseudonyme choisi avec soin : ni ton nom de famille, ni ta date de naissance, ni un mot insultant ou vulgaire.',
        ],
        keyPoints: [
          'Espace scolaire / officiel (ENT, club officiel) : identité réelle et photo neutre ou sans photo.',
          'Espace public / loisirs (jeux, forums) : pseudonyme protecteur sans prénom+nom ni ville/âge.',
          'Choisir un pseudo sérieux et durable : un pseudo agressif donne une mauvaise image de toi.',
        ],
        collegeExample:
          'Sur ton jeu en ligne préféré, préfère « ExplorateurEtoile » à « LucasDupont_6B_Lyon2014 » qui révèle ton identité, ta classe, ta ville et ton année de naissance !',
        table: {
          caption: 'Adapter sa présence en ligne selon le contexte d’utilisation',
          headers: ['Contexte', 'Identité à afficher', 'Niveau de visibilité conseillé'],
          rows: [
            [
              'ENT et messagerie du collège',
              'Prénom + Nom réel + Classe',
              'Strictement interne à l’établissement',
            ],
            [
              'Jeu vidéo ou forum de passion',
              'Pseudonyme neutre (sans âge ni ville)',
              'Public sous pseudo uniquement, infos perso cachées',
            ],
            [
              'Réseau social familial / amis',
              'Prénom ou pseudo reconnu par tes amis',
              'Compte « Privé », réservé aux proches validés',
            ],
            [
              'Projet citoyen / Blog du CDI',
              'Prénom + initiale ou nom du groupe (avec accord parents)',
              'Public modéré et relu par l’équipe pédagogique',
            ],
          ],
        },
      },
      {
        id: '24-droits-citoyennete',
        shortNavTitle: '4. Droits, loi et valeurs',
        title: '4. Exercer sa citoyenneté : liberté d’expression et respect de la loi',
        paragraphs: [
          'En France, la liberté d’expression est un droit fondamental : chacun a le droit de donner son opinion en ligne. Mais cette liberté s’arrête là où commencent la loi et le respect d’autrui : même caché derrière un pseudonyme, on n’est jamais vraiment anonyme ni au-dessus des lois.',
          'Les injures publiques, la diffamation (inventer des mensonges qui salissent quelqu’un), les propos racistes ou haineux, le cyberharcèlement et la diffusion de photos sans consentement sont interdits et punis par la loi.',
        ],
        keyPoints: [
          'Liberté d’expression ≠ droit d’insulter, de menacer ou de diffuser des rumeurs sur quelqu’un.',
          'Le pseudonyme protège ta vie privée face aux inconnus, mais la justice peut toujours retrouver un auteur en cas d’infraction.',
          'Agir en citoyen numérique : débattre avec des arguments calmes et défendre les valeurs de respect et d’égalité.',
        ],
        collegeExample:
          'Pendant un débat citoyen sur le forum du collège à propos du règlement de la cour, exprime ton avis avec des arguments polis sans attaquer les élèves qui pensent autrement.',
      },
      {
        id: '24-droit-effacement',
        shortNavTitle: '5. Droit à l’oubli & maîtrise',
        title: '5. Connaître ses droits sur ses données (rectification, effacement)',
        paragraphs: [
          'Tu n’es pas impuissant face à ce qui circule sur toi ! Grâce à la loi européenne (RGPD) et aux droits des mineurs, toi et tes parents disposez de droits précis sur vos données personnelles : droit d’accès (savoir ce qu’un site garde sur toi), droit de rectification (corriger une erreur) et droit à l’effacement (« droit à l’oubli »).',
          'Si une photo de toi gênante a été publiée sans accord par un camarade, demande-lui d’abord gentiment de la retirer ; si cela ne suffit pas, tes parents ou le collège peuvent saisir le modérateur du site ou la CNIL.',
        ],
        keyPoints: [
          'Droit d’opposition et d’effacement : pouvoir demander la suppression d’une photo ou d’un compte.',
          'En France, la CNIL veille sur la protection des données personnelles et accompagne les citoyens (y compris les jeunes).',
          'Commencer par un dialogue poli, puis demander l’aide des parents ou signaler sur la plateforme.',
        ],
        collegeExample:
          'Si une ancienne association sportive affiche encore une vieille photo de toi quand tu avais 7 ans et que tu ne veux plus qu’elle apparaisse sur Google, tes parents peuvent demander par e-mail de la retirer.',
      },
      {
        id: '24-participation-positive',
        shortNavTitle: '6. S’engager positivement',
        title: '6. Utiliser Internet pour apprendre, s’informer et s’engager',
        paragraphs: [
          'S’insérer dans le monde numérique, ce n’est pas seulement se protéger : c’est aussi profiter d’outils formidables pour devenir un acteur positif ! Au collège, tu peux consulter des sites publics fiables (service-public, sites culturels de musées, encyclopédies collaboratives), valoriser tes projets de classe ou suivre des actions solidaires.',
          'En contribuant avec rigueur à un projet collectif (comme rédiger un article vérifié sur Wikipédia junior/Vikidia, partager les actions des éco-délégués ou aider d’autres élèves), tu prépares déjà les compétences autonomes qui te serviront au lycée et plus tard.',
        ],
        keyPoints: [
          'Utiliser les services publics en ligne et ressources éducatives fiables pour s’informer en tant que citoyen.',
          'Contribuer positivement à des projets collaboratifs ou associatifs (éco-délégués, journal scolaire, Vikidia).',
          'Équilibrer présence utile et protection de sa vie privée.',
        ],
        collegeExample:
          'Avec ta classe, améliore un article sur votre région dans l’encyclopédie Vikidia (adaptée aux 8–13 ans) en ajoutant des informations vérifiées issues d’un livre du CDI.',
      },
    ],
    toRemember: [
      'Ton identité numérique mélange tes traces volontaires, les traces techniques involontaires et ce que les autres publient sur toi.',
      'Adapte ta visibilité : nom réel sur l’ENT scolaire, pseudonyme neutre et profil privé sur les jeux ou espaces de loisirs.',
      'Liberté d’expression rime avec responsabilité et respect de la loi : le pseudonyme ne rend pas anonyme, et tu as le droit de demander l’effacement de tes données (RGPD / CNIL).',
    ],
    commonTraps: [
      {
        trap: 'Croire qu’un pseudo empêche la justice d’identifier l’auteur d’insultes ou de cyberharcèlement.',
        fix: 'Un pseudo protège ta vie privée des inconnus, mais n’autorise jamais les infractions : reste toujours respectueux et légal.',
      },
      {
        trap: 'Choisir un pseudo avec son nom complet, sa classe et son année de naissance sur un jeu public.',
        fix: 'Invente un pseudonyme original qui ne donne aucune information personnelle permettant de te retrouver.',
      },
      {
        trap: 'Ne jamais se soucier de ce qu’on poste aujourd’hui en pensant que « ça disparaît tout seul demain ».',
        fix: 'Une capture d’écran suffit à garder une trace durable : réfléchis toujours à ton e-réputation avant de publier.',
      },
    ],
  },
  // =========================================================================
  // DOMAINE 3 : CRÉATION DE CONTENUS
  // =========================================================================
  '3.1': {
    id: '3.1',
    intro:
      'Un document textuel réussi n’est pas celui qui contient le plus d’effets ou de couleurs : c’est celui que ton professeur, tes camarades ou ta famille arrivent à lire, parcourir et comprendre en quelques secondes.',
    objectives: [
      'Hiérarchiser un document avec de vrais styles de titres',
      'Distinguer une mise en forme utile d’une décoration qui gêne la lecture',
      'Utiliser listes, alignements et sauts de page proprement',
      'Choisir le bon outil numérique selon le type de travail demandé',
    ],
    sections: [
      {
        id: '31-hierarchie',
        shortNavTitle: '1. Hiérarchie des titres',
        title: '1. Structurer un texte avec une vraie hiérarchie',
        paragraphs: [
          'Quand tu ouvres un livre ou un article de journal, tu repères tout de suite le grand titre, les chapitres et les sous-parties. Dans un traitement de texte (LibreOffice Writer, Microsoft Word, Collabora), on obtient le même résultat grâce aux styles de titres : « Titre » pour le sujet général, « Titre 1 » pour les grandes parties, « Titre 2 » pour les sous-parties.',
          'Beaucoup d’élèves se contentent d’agrandir le texte et de le mettre en gras à la main. Le problème est que l’ordinateur ne comprend pas qu’il s’agit d’un titre : il traite cette ligne comme une phrase ordinaire. En utilisant les vrais styles, ton document reste régulier de la première à la dernière page et le logiciel peut même générer un sommaire automatique en un clic.',
        ],
        keyPoints: [
          'Un seul « Titre » principal tout en haut du document.',
          'Des « Titre 1 » pour les grandes parties, puis « Titre 2 » à l’intérieur d’une partie (sans sauter directement du Titre au Titre 3).',
          'Des paragraphes courts (3 à 6 lignes) séparés par des retours à la ligne propres pour laisser respirer la page.',
        ],
        collegeExample:
          'Dans un exposé d’histoire sur la Grèce antique, utilise « Titre » pour « La cité d’Athènes au Ve siècle av. J.-C. », puis « Titre 1 : Les citoyens et la démocratie » et « Titre 2 : Le rôle de l’Ecclésia ».',
        exampleImage: {
          src: './src/assets/images/ex_31_hierarchie_expose_1796275545585.jpg',
          alt: 'Bureau d’élève de 6e avec un cahier de préparation et une tablette montrant un document organisé par blocs et titres hiérarchisés',
          caption:
            'Exemple visuel : passer du brouillon papier à une mise en page structurée par blocs et niveaux de titres.',
        },
      },
      {
        id: '31-listes',
        shortNavTitle: '2. Listes et aération',
        title: '2. Organiser les idées avec des listes à puces et numérotées',
        paragraphs: [
          'Lorsqu’un paragraphe contient une longue énumération séparée par des virgules, le lecteur perd vite le fil. Transformer cette énumération en liste améliore immédiatement la clarté.',
          'Il existe deux types de listes complémentaires : la liste à puces (des points ou tirets) quand l’ordre n’a pas d’importance, et la liste numérotée (1, 2, 3…) quand il faut suivre des étapes dans un ordre précis.',
        ],
        keyPoints: [
          'Liste à puces : idéale pour du matériel, des ingrédients, des arguments ou des caractéristiques.',
          'Liste numérotée : indispensable pour une recette, un protocole d’expérience en sciences ou un classement.',
          'Commence chaque ligne d’une liste de la même manière (par exemple avec un verbe ou un nom) pour faciliter la lecture.',
        ],
        collegeExample:
          'En cours d’anglais pour présenter une recette : utilise des puces pour la liste des 6 ingrédients, puis des numéros 1 à 5 pour les étapes de préparation dans l’ordre.',
      },
      {
        id: '31-mise-en-forme',
        shortNavTitle: '3. Mise en forme utile',
        title: '3. Mise en forme utile ou décorative : comment choisir ?',
        paragraphs: [
          'Une mise en forme est « utile » lorsqu’elle aide à comprendre le sens du texte. Le gras attire l’œil sur un mot-clé ou une date importante. L’italique sert en français à indiquer le titre d’un livre, d’un film, d’une œuvre d’art ou un mot étranger.',
          'À l’inverse, changer de police à chaque paragraphe, utiliser 5 couleurs vives, souligner des phrases entières ou écrire tout un texte en MAJUSCULES sont des choix purement décoratifs qui fatiguent les yeux. Sur un écran ou un blog, le soulignement est aussi un piège car les lecteurs croient qu’il s’agit d’un lien cliquable.',
        ],
        keyPoints: [
          'Garde 1 ou 2 polices lisibles maximum dans tout le document (une pour les titres, une pour le texte courant).',
          'Vérifie toujours le contraste : texte très sombre (noir ou gris foncé) sur fond clair uni.',
          'Évite le soulignement hors liens web et n’écris jamais tout un paragraphe en MAJUSCULES.',
        ],
        collegeExample:
          'Dans ta fiche de lecture en français, écris le titre du roman en italique (Le Petit Prince), mets seulement 2 ou 3 notions clés en gras par paragraphe et garde une police simple.',
      },
      {
        id: '31-gestes-propres',
        shortNavTitle: '4. Alignement et sauts de page',
        title: '4. Les bons gestes : alignement et saut de page',
        paragraphs: [
          'Pour centrer un titre ou aligner une signature à droite, n’appuie jamais 20 fois sur la barre d’espace ou sur la touche Tabulation. Dès que tu changeras la taille du texte ou que tu ouvriras ton fichier sur un autre ordinateur, tout sera décalé.',
          'De la même façon, si tu veux commencer un nouveau chapitre en haut de la page suivante, n’ajoute pas 30 lignes vides avec la touche Entrée : insère un « saut de page » (souvent avec le raccourci Ctrl + Entrée). Même si tu ajoutes des phrases sur la page précédente, la nouvelle partie restera toujours calée tout en haut de sa page.',
        ],
        keyPoints: [
          'Utilise les boutons d’alignement (Gauche, Centré, Droite, Justifié) plutôt que des espaces multiples.',
          'Insère un saut de page (menu Insertion → Saut de page, ou Ctrl + Entrée) entre deux grandes parties séparées.',
          'Active parfois l’icône des caractères non imprimables (¶) pour repérer et supprimer les espaces ou lignes vides en trop.',
        ],
        collegeExample:
          'Dans un conte rédigé en français, place un saut de page après la page de garde pour que le début de ton histoire reste toujours parfaitement aligné en haut de la page 2.',
      },
      {
        id: '31-outils',
        shortNavTitle: '5. Choisir le bon outil',
        title: '5. Quel outil numérique choisir selon ton projet ?',
        paragraphs: [
          'Produire un document textuel ne veut pas dire utiliser le même logiciel pour tout. Le choix de l’outil dépend de ce que tu veux faire : réfléchir et classer des idées, rédiger un compte-rendu complet, présenter à l’oral devant la classe ou publier un article interactif sur l’ENT.',
          'Par exemple, projeter 4 pages de traitement de texte pendant un exposé oral oblige le public à lire des lignes minuscules au lieu de t’écouter. À l’inverse, un diaporama avec quelques mots-clés et de grands schémas soutient ta parole.',
        ],
        keyPoints: [
          'Traitement de texte : pour rédiger un rapport, un exposé écrit, une fiche de cours ou une lettre.',
          'Diaporama : pour accompagner une présentation orale devant un public (peu de texte, grande police).',
          'Carte mentale : pour organiser tes idées en branches avant de rédiger ou pour mémoriser une leçon.',
          'Page web / Article d’ENT : pour publier en ligne avec des liens hypertextes cliquables et des médias intégrés.',
        ],
        collegeExample:
          'Pour un exposé oral de 4 minutes sur Tokyo en géographie, prépare d’abord tes idées en carte mentale, puis crée un diaporama de 5 diapositives claires au lieu de lire un document Word.',
        exampleImage: {
          src: './src/assets/images/ex_31_presentation_classe_1796275545894.jpg',
          alt: 'Salle de classe de collège avec un grand écran projetant un globe et des montagnes pendant un exposé oral',
          caption:
            'Exemple visuel : en classe, un diaporama projette des schémas clairs visibles depuis le fond de la salle.',
        },
        table: {
          caption: 'Tableau comparatif des 4 principaux outils textuels au collège',
          headers: ['Besoin au collège', 'Outil adapté', 'Pourquoi ?'],
          rows: [
            [
              'Rédiger un compte-rendu ou un dossier écrit',
              'Traitement de texte (Writer, Word)',
              'Gère les styles de titres, les pages, le sommaire et la mise en page détaillée.',
            ],
            [
              'Soutenir un exposé oral au tableau',
              'Diaporama (Impress, PowerPoint)',
              'Affiche peu de mots mais très lisibles de loin, avec des images plein écran.',
            ],
            [
              'Classer ses idées ou réviser un chapitre',
              'Carte mentale (MindView, Framindmap)',
              'Montre les liens logiques entre un thème central et ses sous-thèmes.',
            ],
            [
              'Publier une actualité du CDI ou d’un club',
              'Éditeur web / Blog de l’ENT',
              'Permet la lecture sur tout écran et l’ajout de liens cliquables.',
            ],
          ],
        },
      },
      {
        id: '31-relecture',
        shortNavTitle: '6. Relecture et vérification',
        title: '6. Relire et vérifier la lisibilité avant de rendre',
        paragraphs: [
          'La dernière étape est souvent oubliée : prendre deux minutes pour relire avec le regard du lecteur. Le correcteur orthographique du logiciel souligne en rouge les fautes d’orthographe probables et en bleu certains accords, mais il ne repère pas tout (comme « à » vs « a » ou « ses » vs « ces »).',
          'Vérifie aussi l’aperçu avant impression ou l’affichage complet : un titre ne doit pas rester tout seul tout en bas d’une page alors que son paragraphe commence sur la page suivante.',
        ],
        keyPoints: [
          'Lance le correcteur orthographique puis relis une fois à voix basse pour repérer les mots oubliés.',
          'Vérifie qu’aucun titre n’est isolé en bas de page.',
          'Donne un nom de fichier clair à ton document (ex. « Expose_Rome_Claire_6B.odt » plutôt que « Document1.odt »).',
        ],
        collegeExample:
          'Avant de déposer ton dossier sur l’ENT, renomme-le avec le sujet, ton prénom et ta classe : ton professeur te retrouve immédiatement.',
      },
    ],
    toRemember: [
      'La structure (styles Titre 1, Titre 2, listes à puces/numérotées, paragraphes aérés) rend le document immédiatement compréhensible et permet un sommaire automatique.',
      'Une mise en forme est utile quand elle clarifie le sens (gras pour mots-clés, italique pour titres d’œuvres) ; elle devient gênante quand elle accumule polices, couleurs, soulignements ou majuscules.',
      'Le choix de l’outil dépend toujours de l’objectif : rédiger (traitement de texte), parler devant la classe (diaporama), organiser des idées (carte mentale) ou publier en ligne (page web).',
    ],
    commonTraps: [
      {
        trap: 'Mettre un titre juste en gros et en gras sans utiliser le style « Titre 1 ».',
        fix: 'Applique toujours les vrais styles de titres du logiciel pour garder une hiérarchie propre et créer un sommaire en un clic.',
      },
      {
        trap: 'Souligner des mots partout pour les faire ressortir.',
        fix: 'Sur écran, un texte souligné ressemble à un lien cliquable. Préfère le gras avec modération pour les mots-clés.',
      },
      {
        trap: 'Centrer un titre avec des dizaines d’espaces ou passer à la page suivante avec 30 retours à la ligne.',
        fix: 'Utilise les boutons d’alignement et l’insertion d’un saut de page (Ctrl + Entrée).',
      },
    ],
  },
  '3.2': {
    id: '3.2',
    intro:
      'Ajouter une image, une capture d’écran, un son ou une courte vidéo rend une production beaucoup plus parlante. Mais chaque média doit être pertinent, net, bien crédité et accessible à tous.',
    objectives: [
      'Équilibrer texte et médias sans surcharger la page',
      'Vérifier la résolution et redimensionner sans déformer',
      'Réaliser des captures d’écran ciblées et recadrer l’essentiel',
      'Citer les crédits, respecter le droit à l’image et rédiger un texte alternatif',
    ],
    sections: [
      {
        id: '32-pertinence',
        shortNavTitle: '1. Pertinence et équilibre',
        title: '1. Choisir un média utile et équilibrer la mise en page',
        paragraphs: [
          'En 6e, on a parfois envie d’ajouter plein d’images ou d’animations sur une affiche ou une diapositive. Pourtant, trop d’images collées les unes aux autres empêchent de lire le message principal. Un bon média doit toujours apporter une information utile : montrer un lieu, expliquer un mécanisme avec un schéma ou faire entendre une prononciation.',
          'Pense aussi à l’espace vide autour des éléments : laisser des marges blanches entre le titre, le texte et les illustrations permet à l’œil de se repérer immédiatement.',
        ],
        keyPoints: [
          'Privilégie 1 ou 2 visuels forts et clairs plutôt que 8 petites vignettes dispersées.',
          'Ne pose jamais de texte sombre sur une photo sombre (ni de texte clair sans contraste sur une image chargée).',
          'Vérifie que chaque image ou son aide vraiment à comprendre ton sujet.',
        ],
        collegeExample:
          'Pour expliquer le vol des oiseaux en SVT, un schéma net avec les flèches de l’air et les ailes légendées est bien plus utile qu’une photo floue prise de loin.',
      },
      {
        id: '32-qualite',
        shortNavTitle: '2. Résolution et proportions',
        title: '2. Résolution nette et redimensionnement sans déformation',
        paragraphs: [
          'Une image numérique est composée de milliers de petits carrés colorés appelés pixels. Si tu prends une toute petite image (une vignette de 200 pixels de large) et que tu l’étires pour remplir une feuille A4, les carrés deviennent visibles : l’image est « pixelisée » et floue.',
          'Quand tu veux changer la taille d’une image dans un document, fais toujours attention à ne pas l’écraser ni l’étirer dans un seul sens. Pour garder les proportions d’origine, utilise uniquement les poignées situées dans les quatre coins du cadre.',
        ],
        keyPoints: [
          'Choisis dès le départ une image de bonne résolution (évite les miniatures floues).',
          'Redimensionne toujours en tirant sur une poignée d’angle (jamais uniquement sur les côtés haut/bas ou gauche/droite).',
          'Pour une affiche destinée à être imprimée en grand, vérifie la netteté en zoomant à 100 %.',
        ],
        collegeExample:
          'Sur l’affiche du tournoi de handball du collège, si ton logo devient crénelé quand tu l’agrandis, cherche une version de plus haute résolution ou en format vectoriel.',
      },
      {
        id: '32-recadrage',
        shortNavTitle: '3. Recadrage et capture d’écran',
        title: '3. Recadrer une photo et faire une capture d’écran ciblée',
        paragraphs: [
          'Quand tu prends une photo en classe ou que tu fais une capture d’écran, il y a souvent des détails inutiles autour : la trousse d’un voisin, le bureau, ou tes onglets personnels ouverts dans le navigateur.',
          'Avant d’insérer ton image, utilise l’outil « Rogner / Recadrer » pour ne garder que la zone importante. Pour expliquer comment utiliser un logiciel ou l’ENT, une capture d’écran ciblée accompagnée d’une flèche guide immédiatement le lecteur tout en protégeant ta vie privée.',
        ],
        keyPoints: [
          'Recadre tes photos autour du sujet principal pour supprimer le décor inutile.',
          'Pour un tutoriel, capture uniquement la fenêtre ou le bouton concerné (jamais tes messages privés à côté).',
          'Ajoute une courte flèche ou un encadré sobre si tu veux montrer un bouton précis.',
        ],
        collegeExample:
          'Pour illustrer un montage électrique en physique-chimie, recadre ta photo autour des fils, de la pile et de l’ampoule plutôt que de laisser toute la table de la classe.',
        exampleImage: {
          src: './src/assets/images/ex_32_experience_svt_1796275546750.jpg',
          alt: 'Expérience de sciences sur paillasse avec un bécher, une feuille verte et un thermomètre encadrés par des repères de recadrage photo',
          caption:
            'Exemple visuel : recadrer précisément autour de l’expérience supprime le désordre autour du sujet.',
        },
      },
      {
        id: '32-legendes-credits',
        shortNavTitle: '4. Légendes et crédits',
        title: '4. Légendes explicatives et citation des crédits',
        paragraphs: [
          'Une image posée sans explication laisse le lecteur se demander ce qu’il regarde. Ajoute systématiquement une légende juste sous le média pour dire ce qu’il représente.',
          'De plus, si la photo, l’illustration, la musique ou la vidéo n’a pas été créée par toi, tu dois obligatoirement indiquer son crédit : qui en est l’auteur, d’où elle vient (nom du site, pas « Google ») et sous quelle licence elle est diffusée.',
        ],
        keyPoints: [
          'Légende : une phrase courte sous l’image expliquant ce que l’on observe.',
          'Crédit complet : Auteur + Source précise (ex. Wikimedia Commons) + Licence (ex. CC BY-SA).',
          'Google Images est un moteur de recherche, jamais une source ni une autorisation d’utilisation.',
        ],
        collegeExample:
          'Sous la photo d’un volcan en SVT : « Éruption du Piton de la Fournaise (La Réunion) — Photo : L. Martin, Wikimedia Commons, CC BY-SA ».',
        table: {
          caption: 'Comment bien créditer un média trouvé en ligne',
          headers: ['Mauvaise pratique', 'Bonne pratique'],
          rows: [
            ['« Source : Google Images »', '« Photo : C. Dupont, Wikimedia Commons, CC BY »'],
            ['« Image prise sur Internet »', '« Illustration : Pixabay (domaine public CC0) »'],
            [
              'Aucun nom sous une photo de classe',
              '« Photo réalisée par la classe de 6e B (avec accord) »',
            ],
          ],
        },
      },
      {
        id: '32-accessibilite',
        shortNavTitle: '5. Accessibilité (alt & sous-titres)',
        title: '5. Accessibilité : rédiger un texte alternatif et sous-titrer',
        paragraphs: [
          'Tout le monde ne perçoit pas les images et les vidéos de la même manière. Les élèves malvoyants utilisent un logiciel appelé « lecteur d’écran » qui lit les pages web à voix haute. Quand le lecteur d’écran arrive sur une image, il lit le champ « texte alternatif » (appelé attribut alt).',
          'Un bon texte alternatif décrit simplement l’information utile de l’image en une phrase claire, comme si tu la décrivais à un camarade au téléphone. De la même façon, ajouter des sous-titres à une courte vidéo aide les personnes sourdes ou malentendantes, mais aussi tous ceux qui regardent la vidéo sans le son.',
        ],
        keyPoints: [
          'Ne laisse jamais le texte alternatif vide sur une image informative, et n’y mets pas un nom de fichier (« IMG_042.jpg »).',
          'Décris ce qui est important sur l’image en une phrase courte et précise.',
          'Active ou ajoute des sous-titres fiables sur tes vidéos de présentation.',
        ],
        collegeExample:
          'Pour la photo d’un robot construit en technologie, écris en texte alternatif : « Petit robot roulant à quatre roues muni d’un capteur vert posé sur une table ».',
      },
      {
        id: '32-audio-video-droit',
        shortNavTitle: '6. Audio, vidéo & droit à l’image',
        title: '6. Monter un son ou une vidéo et respecter le droit à l’image',
        paragraphs: [
          'Pour un podcast en anglais ou une courte vidéo au CDI, quelques règles simples changent tout : enregistre dans une pièce calme, tiens l’appareil stable, et coupe les silences ou bruits de chaise au début et à la fin grâce à un logiciel de montage (comme Audacity pour le son).',
          'Enfin, rappelle-toi d’une règle juridique très importante : le droit à l’image. Même si tu as pris la photo toi-même au collège, tu n’as pas le droit de publier le visage reconnaissable d’un camarade sur un site public sans son accord et l’autorisation écrite de ses responsables légaux.',
        ],
        keyPoints: [
          'Rogner les hésitations et bruits de début/fin lors du montage audio ou vidéo.',
          'Citer aussi les musiques libres utilisées dans le générique de fin.',
          'Ne jamais publier la photo ou la vidéo d’un élève mineur sans autorisation des parents.',
        ],
        collegeExample:
          'Pour la vidéo de présentation du club théâtre : écris un mini-plan avant de filmer, coupe les bruits parasites au montage, ajoute des sous-titres et vérifie les autorisations de droit à l’image.',
        exampleImage: {
          src: './src/assets/images/ex_32_podcast_college_1796275546121.jpg',
          alt: 'Studio radio de collège équipé d’un micro, d’un casque audio et d’un enregistreur affichant une onde sonore nette',
          caption:
            'Exemple visuel : enregistrer dans un coin calme avec un micro dédié garantit un son clair avant le montage.',
        },
      },
    ],
    toRemember: [
      'Un bon média complète le texte : il doit être pertinent, net (bonne résolution), redimensionné par les coins et recadré autour de l’essentiel.',
      'Indique toujours une légende explicative et le crédit complet (auteur, source réelle, licence), sans confondre Google Images avec une banque libre.',
      'Pense à l’accessibilité (texte alternatif descriptif pour les images, sous-titres pour les vidéos) et au droit à l’image des personnes.',
    ],
    commonTraps: [
      {
        trap: 'Étirer une petite vignette trouvée sur internet jusqu’à ce qu’elle devienne floue ou la déformer sur un seul côté.',
        fix: 'Vérifie la taille en pixels avant de télécharger et redimensionne uniquement par les poignées d’angle.',
      },
      {
        trap: 'Écrire « photo.png » ou « image de cours » dans le texte alternatif.',
        fix: 'Décris concrètement ce que montre l’image en une phrase utile pour un lecteur d’écran.',
      },
      {
        trap: 'Publier une photo de sortie scolaire où l’on reconnaît les visages des camarades sans autorisation.',
        fix: 'Demande l’accord des responsables légaux pour les élèves mineurs, ou cadre/floute les visages si ce n’est pas possible.',
      },
    ],
  },
  '3.3': {
    id: '3.3',
    intro:
      'Un document parfait sur ton ordinateur peut devenir illisible s’il est mal exporté ou inadapté à l’écran sur lequel on le regarde. Avant de partager, pose-toi toujours trois questions : pour quel support, dans quel format de fichier, et avec quels droits de réutilisation ?',
    objectives: [
      'Adapter la mise en page à l’impression, la projection ou la publication en ligne',
      'Choisir entre formats modifiables, PDF figé et formats multimédias',
      'Distinguer droit d’auteur classique, domaine public (CC0) et licences Creative Commons',
      'Organiser une diffusion multicanale sans perdre son fichier source',
    ],
    sections: [
      {
        id: '33-supports',
        shortNavTitle: '1. Adapter au support',
        title: '1. Adapter la mise en page à l’impression, la projection ou le web',
        paragraphs: [
          'On ne prépare pas de la même façon une fiche destinée à être imprimée, un diaporama projeté au tableau ou un article mis en ligne sur l’ENT. Pour une impression papier (souvent en noir et blanc au collège), il faut des marges nettes, une police moyenne (11–12 pt) et un contraste qui reste lisible une fois passé en niveaux de gris.',
          'Pour une projection devant toute la classe, utilise une grande police (au moins 24 pt pour le texte courant) et quelques mots-clés seulement par diapositive. Enfin, pour un site web ou l’ENT, privilégie des fichiers légers qui chargent vite sur smartphone, des liens cliquables et des textes alternatifs.',
        ],
        keyPoints: [
          'Impression : vérifier les marges et la lisibilité en noir et blanc (éviter le texte jaune clair ou bleu pâle).',
          'Projection : police ≥ 24 pt, fort contraste, pas de longs paragraphes lus mot à mot.',
          'En ligne (ENT/blog) : images compressées légères, liens actifs et lecture adaptée aux petits écrans.',
        ],
        collegeExample:
          'Si ton affiche en couleur doit être photocopiée en noir et blanc pour toute la classe, teste l’aperçu en niveaux de gris avant d’imprimer pour t’assurer que les textes restent bien lisibles.',
        exampleImage: {
          src: './src/assets/images/ex_33_impression_projection_1796275547618.jpg',
          alt: 'Feuille imprimée, tablette et ordinateur portable affichant un même schéma géométrique de planète adapté à chaque support',
          caption:
            'Exemple visuel : un même document adapté au papier (PDF), à la tablette et à l’ordinateur.',
        },
        table: {
          caption: 'Adapter un même contenu selon le support de diffusion',
          headers: ['Support d’usage', 'Règle clé de mise en page', 'Ce qu’il faut éviter'],
          rows: [
            [
              'Impression papier',
              'Marges propres, police 11–12 pt, contraste fort en gris',
              'Couleurs pastel illisibles en photocopie noir et blanc',
            ],
            [
              'Projection en classe',
              'Police ≥ 24 pt, mots-clés courts, grands schémas',
              'Paragraphes serrés impossibles à lire au fond de la salle',
            ],
            [
              'Site web / ENT',
              'Images légères, liens cliquables, texte alternatif',
              'Photos brutes de 12 Mo qui bloquent le chargement sur téléphone',
            ],
          ],
        },
      },
      {
        id: '33-formats-texte',
        shortNavTitle: '2. Formats modifiables vs PDF',
        title: '2. Choisir entre format modifiable (.odt, .docx) et format figé (.pdf)',
        paragraphs: [
          'Lorsque tu travailles encore sur ton devoir ou que tu collabores en binôme avec un camarade, partage un fichier modifiable : .odt ou .docx pour un texte, .odp ou .pptx pour un diaporama. Ainsi, chacun peut corriger les fautes, ajouter une partie ou modifier un titre.',
          'En revanche, dès que le travail est terminé et que tu veux l’envoyer à ton professeur ou l’imprimer, exporte-le au format .pdf. Le PDF « fige » exactement les polices, les marges et l’emplacement des images : ton devoir s’affichera à l’identique sur n’importe quel ordinateur, tablette ou imprimante.',
        ],
        keyPoints: [
          'En cours de création / travail à plusieurs : format modifiable (.odt, .docx, .odp, .pptx).',
          'Rendu final / impression / lecture seule : export en .pdf.',
          'Garde toujours une copie du fichier source modifiable dans ton dossier au cas où tu devrais corriger quelque chose plus tard.',
        ],
        collegeExample:
          'Pour un exposé en binôme de SVT : échangez le fichier .odp pendant la préparation, puis exportez-le en .pdf pour le déposer sur l’ENT le jour du rendu.',
      },
      {
        id: '33-formats-media',
        shortNavTitle: '3. Formats images, son, vidéo',
        title: '3. Bien choisir les formats d’images, de sons et de vidéos',
        paragraphs: [
          'Les extensions à la fin du nom de fichier indiquent le type de média et ses propriétés. Pour les images, le format .jpg (ou .jpeg) compresse très bien les photographies pour qu’elles soient légères sur le web. Le format .png garde des traits très nets et permet d’avoir un fond transparent : il est parfait pour les logos, schémas ou captures d’écran.',
          'Pour le son, le format .mp3 produit des fichiers légers faciles à écouter en ligne (podcast), alors que .wav garde un son très lourd non compressé. Pour une vidéo publiable sur l’ENT ou le blog, le format .mp4 est le plus universel.',
        ],
        keyPoints: [
          '.jpg : photographies destinées au web ou aux diaporamas (poids léger).',
          '.png : logos, schémas à traits nets, captures d’écran et fonds transparents.',
          '.mp3 (audio léger) et .mp4 (vidéo universelle) pour la diffusion en ligne.',
        ],
        collegeExample:
          'Pour insérer le logo du club robotique sans carré blanc autour sur le fond coloré du site du collège, exporte le logo en .png avec transparence.',
      },
      {
        id: '33-droit-auteur',
        shortNavTitle: '4. Droit d’auteur et CC0',
        title: '4. Droit d’auteur (« Tous droits réservés ») et Domaine public',
        paragraphs: [
          'En France, dès qu’une personne crée un texte, un dessin, une photo ou une musique originale, son œuvre est automatiquement protégée par le droit d’auteur, même si aucun symbole © n’est écrit dessus. On parle de « Tous droits réservés » : sans l’accord écrit de l’auteur, il est interdit de copier et publier son travail.',
          'À l’opposé, certaines œuvres appartiennent au Domaine public (soit parce que l’auteur est décédé depuis plus de 70 ans, soit parce qu’il a choisi la licence CC0). Tu peux alors les copier, les modifier et les partager librement.',
        ],
        keyPoints: [
          '« Gratuit à voir sur un site » ne veut pas dire « libre d’être copié ».',
          'Sans mention de licence libre, une œuvre est par défaut « Tous droits réservés ».',
          'CC0 / Domaine public : réutilisation totalement libre sans restriction (citer l’auteur reste néanmoins une bonne habitude polie).',
        ],
        collegeExample:
          'Si tu trouves une bande dessinée récente sans aucune mention de licence sur un blog personnel, tu ne peux pas la recopier dans le journal du collège sans demander la permission à son auteur.',
      },
      {
        id: '33-creative-commons',
        shortNavTitle: '5. Licences Creative Commons',
        title: '5. Décoder les licences Creative Commons (BY, NC, SA, ND)',
        paragraphs: [
          'Entre le « Tous droits réservés » (tout est bloqué) et le domaine public (tout est permis), de nombreux créateurs utilisent les licences Creative Commons (notées CC). Elles permettent de partager gratuitement une œuvre tout en fixant des règles claires grâce à quatre sigles simples à combiner.',
          'Connaître ces quatre lettres te permet de savoir immédiatement si tu peux réutiliser une photo pour ton exposé ou pour le site du collège, et à quelles conditions.',
        ],
        keyPoints: [
          'BY (Attribution) : tu dois obligatoirement citer le nom de l’auteur (présent dans presque toutes les licences CC).',
          'NC (Non Commercial) : pas d’utilisation pour gagner de l’argent ou faire de la publicité (autorisé pour un exposé scolaire).',
          'SA (Share Alike / Partage à l’identique) : si tu modifies l’œuvre, tu dois partager ta nouvelle création sous la même licence.',
          'ND (No Derivatives / Pas de modification) : tu peux partager l’œuvre telle quelle, sans la découper ni la transformer.',
        ],
        collegeExample:
          'Une musique en « CC BY-ND » peut accompagner ton diaporama si tu cites l’auteur et que tu la laisses entière, mais tu n’as pas le droit de la remixer ou de la couper en morceaux.',
        exampleImage: {
          src: './src/assets/images/ex_33_partage_creatif_1796275548497.jpg',
          alt: 'Appareil photo numérique, tirage photo encadré d’un paysage de montagne et symboles de partage collaboratif sur un bureau',
          caption:
            'Exemple visuel : les licences Creative Commons encadrent le partage et la réutilisation d’une photo prise au club.',
        },
        table: {
          caption: 'Guide rapide des combinaisons Creative Commons les plus fréquentes',
          headers: ['Licence', 'Citer l’auteur ?', 'Modifier / Remixer ?', 'Usage commercial ?'],
          rows: [
            ['CC0 (Domaine public)', 'Conseillé (non obligatoire)', 'Oui', 'Oui'],
            ['CC BY', 'Oui, obligatoire', 'Oui', 'Oui'],
            ['CC BY-SA', 'Oui, obligatoire', 'Oui (sous même licence)', 'Oui'],
            ['CC BY-NC', 'Oui, obligatoire', 'Oui', 'Non (interdit)'],
            ['CC BY-NC-ND', 'Oui, obligatoire', 'Non (interdit)', 'Non (interdit)'],
          ],
        },
      },
      {
        id: '33-multicanal',
        shortNavTitle: '6. Diffusion multicanale',
        title: '6. Organiser une diffusion multicanale sans perdre la source',
        paragraphs: [
          'Au collège, un même projet sert souvent à plusieurs endroits en même temps : on appelle cela la diffusion multicanale. Par exemple, une affiche pour la collecte solidaire doit être imprimée sur papier pour les couloirs, affichée en image sur l’ENT pour les familles et peut-être projetée sur les écrans du hall.',
          'La méthode des professionnels consiste à toujours conserver un seul fichier source modifiable bien rangé, puis à exporter depuis ce fichier les différents formats adaptés à chaque canal.',
        ],
        keyPoints: [
          'Garde un fichier source modifiable unique pour éviter de corriger trois versions différentes.',
          'Exporte en .pdf pour l’imprimeur ou le documentaliste.',
          'Exporte en .png ou .jpg léger pour la publication sur le blog du collège ou l’ENT.',
        ],
        collegeExample:
          'Pour la collecte solidaire : conserve « affiche_collecte_source.odp », exporte « affiche_impression.pdf » pour les couloirs et « affiche_ent.png » pour l’article en ligne.',
      },
    ],
    toRemember: [
      'Adapte toujours ton document à son support : marges et contraste gris pour l’impression, police ≥ 24 pt pour la projection, fichiers légers et liens pour le web.',
      'Formats modifiables (.odt, .docx, .odp) pour collaborer et mettre à jour ; .pdf figé pour diffuser ou rendre un travail fini tout en conservant le fichier source.',
      'Creative Commons : BY = citer l’auteur, NC = pas de commerce, SA = partager à l’identique, ND = pas de modification ; CC0 = domaine public libre.',
    ],
    commonTraps: [
      {
        trap: 'Envoyer un fichier .odt ou .docx pour une impression ou un rendu final.',
        fix: 'Exporte en .pdf pour figer les polices, les marges et l’emplacement des images.',
      },
      {
        trap: 'Confondre « gratuit à regarder sur un site » et « libre de réutilisation ».',
        fix: 'Vérifie toujours la licence : sans mention Creative Commons ou CC0, demande l’autorisation avant de copier.',
      },
      {
        trap: 'Supprimer son fichier modifiable après avoir exporté le PDF.',
        fix: 'Conserve toujours le fichier source modifiable dans ton dossier au cas où tu dois corriger une faute.',
      },
    ],
  },

  // =========================================================================
  // DOMAINE 4 : PROTECTION ET SÉCURITÉ
  // =========================================================================
  '4.1': {
    id: '4.1',
    intro:
      'Sécuriser son environnement numérique, ce n’est pas devenir un informaticien : c’est prendre quelques réflexes simples au quotidien pour empêcher qu’on vole tes comptes, qu’un virus bloque ton ordinateur ou que tu perdes ton exposé la veille de le rendre.',
    objectives: [
      'Créer des mots de passe robustes, différents pour chaque compte, avec la double authentification',
      'Repérer les messages pièges (hameçonnage / phishing) et pièces jointes suspectes',
      'Comprendre le rôle des mises à jour, de l’antivirus, du pare-feu et du protocole HTTPS',
      'Mettre en place des sauvegardes régulières et connaître les réflexes en cas d’incident',
    ],
    sections: [
      {
        id: '41-mots-de-passe',
        shortNavTitle: '1. Mots de passe & 2FA',
        title: '1. Des mots de passe solides, uniques et protégés par la 2FA',
        paragraphs: [
          'Un mot de passe est la clé de ton casier numérique (ton ENT, ta messagerie, ton compte de jeu). Si tu utilises « 123456 », ton prénom ou ta date de naissance, un programme pirate le devine en moins d’une seconde. Pour résister aux attaques automatiques, un mot de passe solide doit être long (au moins 12 caractères) et mélanger minuscules, majuscules, chiffres et caractères spéciaux.',
          'La meilleure astuce est la phrase de passe : invente une courte phrase facile à retenir pour toi mais impossible à deviner pour les autres (par exemple les initiales ou les mots reliés avec des symboles). Surtout, n’utilise jamais le même mot de passe sur deux sites différents, et active la double authentification (2FA) dès que possible : en plus du mot de passe, un code temporaire sur le téléphone bloque les intrus.',
        ],
        keyPoints: [
          'Longueur minimale conseillée : 12 caractères variés (minuscules, majuscules, chiffres, symboles).',
          'Un mot de passe différent par service (ENT, messagerie, jeu), mémorisé avec un gestionnaire de mots de passe si besoin.',
          'Double authentification (2FA) : une deuxième vérification qui protège le compte même si quelqu’un vole ton mot de passe.',
        ],
        collegeExample:
          'Pour ton compte ENT au collège, transforme une phrase personnelle comme « Mon chat gris dort sur 2 coussins ! » en « Mcgd@2Coussins! » plutôt que d’utiliser « Lucas2014 ».',
        exampleImage: {
          src: './src/assets/images/ex_41_mot_de_passe_1796275906538.jpg',
          alt: 'Tablette et ordinateur sur un bureau de collégien affichant un écran de verrouillage sécurisé par cadenas et double authentification',
          caption:
            'Exemple visuel : verrouiller ses appareils par code et utiliser des mots de passe uniques protège tous ses accès.',
        },
      },
      {
        id: '41-hameconnage',
        shortNavTitle: '2. Repérer l’hameçonnage',
        title: '2. Déjouer l’hameçonnage (phishing) par e-mail ou SMS',
        paragraphs: [
          'L’hameçonnage (ou phishing) est un piège très courant : un pirate se fait passer pour le collège, une banque, la Poste ou un jeu vidéo connu. Il t’envoie un message urgent (« Ton compte va être supprimé dans 2 heures ! » ou « Tu as gagné un skin gratuit ! ») pour te pousser à cliquer sur un lien et saisir ton mot de passe.',
          'Pour ne pas tomber dans le panneau, prends 5 secondes pour inspecter l’expéditeur réel, l’adresse du lien (en la survolant sans cliquer) et le ton du message. Un vrai service officiel ne te demandera jamais ton mot de passe par message ni ne te menacera de fermer ton compte en quelques minutes.',
        ],
        keyPoints: [
          'Méfie-toi des messages qui créent une urgence artificielle ou promettent un cadeau incroyable.',
          'Vérifie l’adresse d’expéditeur exacte (ex. « support@ent-college-promo.xyz » est suspect) et survole le lien avant de cliquer.',
          'Ne saisis jamais tes identifiants depuis un lien reçu par SMS ou e-mail : ouvre toi-même le site officiel dans ton navigateur.',
        ],
        collegeExample:
          'Si tu reçois un message « Urgent : votre mot de passe Pronote expire ce soir, cliquez ici », ne clique pas : préviens tes parents ou passe par le site habituel du collège.',
        exampleImage: {
          src: './src/assets/images/ex_41_hameconnage_1796275908181.jpg',
          alt: 'Écran d’ordinateur analysant un message électronique suspect comportant une alerte de sécurité et un lien douteux',
          caption:
            'Exemple visuel : vérifier l’adresse de l’expéditeur et les liens suspects évite de tomber dans le piège du phishing.',
        },
      },
      {
        id: '41-logiciels-protection',
        shortNavTitle: '3. Mises à jour et protections',
        title: '3. Mises à jour, antivirus et pare-feu : tes boucliers techniques',
        paragraphs: [
          'Un logiciel ou un système d’exploitation (Windows, macOS, Android, iOS) peut contenir de petites failles découvertes après sa sortie. Les mises à jour de sécurité servent justement à réparer ces trous avant que des pirates ou des logiciels malveillants (virus, rançongiciels) ne les utilisent.',
          'À côté des mises à jour, deux protections travaillent en continu : l’antivirus, qui analyse les fichiers téléchargés pour bloquer les programmes dangereux, et le pare-feu (firewall), qui filtre les connexions réseau entrant et sortant de ton appareil. Enfin, télécharge tes applications uniquement depuis les boutiques officielles ou les sites des éditeurs.',
        ],
        keyPoints: [
          'Installe rapidement les mises à jour de ton téléphone, de ton ordinateur et de ton navigateur.',
          'Garde un antivirus actif et ne télécharge pas d’applications ou de jeux « piratés » sur des sites inconnus.',
          'Les fichiers exécutables (.exe, .bat, .apk inconnus) reçus par message peuvent contenir un logiciel malveillant.',
        ],
        collegeExample:
          'Quand ton ordinateur affiche « Redémarrer pour installer une mise à jour de sécurité », fais-le le soir après tes devoirs au lieu de la repousser pendant des mois.',
      },
      {
        id: '41-navigation-wifi',
        shortNavTitle: '4. HTTPS et Wi-Fi publics',
        title: '4. Vérifier HTTPS et rester prudent sur les Wi-Fi publics',
        paragraphs: [
          'Quand tu visites un site web, regarde le début de son adresse (URL) dans la barre du navigateur : les lettres « https:// » (avec le « s » de sécurisé) indiquent que les échanges entre ton appareil et le site sont chiffrés. Personne sur le même réseau ne peut lire facilement ce que tu envoies.',
          'À l’inverse, sur un réseau Wi-Fi public gratuit (gare, café, centre commercial) sans mot de passe, des personnes malveillantes peuvent espionner les connexions non sécurisées. Sur ce type de réseau, évite de te connecter à des comptes importants (ENT, messagerie principale, compte bancaire des parents).',
        ],
        keyPoints: [
          'Vérifie le « https:// » et l’orthographe exacte du nom de domaine avant d’entrer un mot de passe.',
          'Sur un Wi-Fi public ouvert, limite-toi à des recherches simples et ne coche jamais « Se souvenir de moi ».',
          'Verrouille toujours ta session (Windows + L ou fermeture du capot) quand tu quittes un poste du CDI.',
        ],
        collegeExample:
          'En salle informatique du collège, ferme toujours ta session ENT avant de quitter ton siège pour que l’élève suivant n’ait pas accès à tes devoirs ni à ta messagerie.',
      },
      {
        id: '41-sauvegardes',
        shortNavTitle: '5. Sauvegarder ses données',
        title: '5. Sauvegarder régulièrement pour ne jamais perdre son travail',
        paragraphs: [
          'Une clé USB perdue au fond du sac, un ordinateur qui tombe en panne ou un fichier supprimé par erreur peuvent effacer des heures de travail en une seconde. La seule parade fiable est la sauvegarde régulière : avoir une copie de ses fichiers importants sur un autre support.',
          'En 6e, une règle simple consiste à garder tes devoirs à au moins deux endroits différents : par exemple sur le dossier personnel de ton ordinateur ET sur ton espace de stockage de l’ENT (ou une clé USB rangée à la maison).',
        ],
        keyPoints: [
          'Ne laisse jamais un exposé important sur un seul support (encore moins uniquement sur une clé USB transportée tous les jours).',
          'Fais une copie sur l’espace cloud de l’ENT ou un disque dur externe à la maison.',
          'Active l’enregistrement automatique dans ton traitement de texte pour ne pas perdre ton texte en cas de coupure.',
        ],
        collegeExample:
          'Avant d’apporter ton exposé de géographie sur une clé USB au collège, garde toujours l’original sur l’ordinateur de la maison et dépose une copie de secours sur ton casier ENT.',
        table: {
          caption: 'Les bons réflexes face aux menaces courantes au collège',
          headers: ['Situation risquée', 'Danger principal', 'Réflexe sécurisé'],
          rows: [
            [
              'Même mot de passe partout',
              'Un seul piratage ouvre tous tes autres comptes',
              '1 mot de passe long et unique par site + 2FA',
            ],
            [
              'E-mail « Tu as gagné un téléphone, clique ici »',
              'Vol de compte ou téléchargement de virus (phishing)',
              'Ne pas cliquer, vérifier l’expéditeur et supprimer',
            ],
            [
              'Travail enregistré uniquement sur une clé USB',
              'Perte totale si la clé est cassée, perdue ou infectée',
              'Conserver 2 copies (ordinateur/ENT + clé USB)',
            ],
            [
              'Session ouverte au CDI à la sonnerie',
              'Un autre élève peut modifier ou envoyer des messages en ton nom',
              'Se déconnecter et fermer sa session avant de partir',
            ],
          ],
        },
      },
      {
        id: '41-incidents',
        shortNavTitle: '6. Réagir en cas d’incident',
        title: '6. Que faire immédiatement en cas de piratage ou d’incident ?',
        paragraphs: [
          'Même quand on est prudent, un incident peut arriver : tu as cliqué trop vite sur un lien douteux, ton compte envoie des messages tout seul ou ton ordinateur affiche une fenêtre bloquante bizarre.',
          'Ne panique surtout pas et ne cache pas le problème par peur de te faire gronder ! Plus on agit vite, plus on limite les dégâts : préviens tout de suite un adulte (parents, professeur ou référent numérique au collège), change le mot de passe depuis un appareil sain et déconnecte l’appareil suspect d’Internet si besoin.',
        ],
        keyPoints: [
          'Préviens immédiatement tes parents ou un adulte du collège dès qu’un compte semble piraté.',
          'Change le mot de passe du compte touché (et de tout autre compte qui avait le même) depuis un appareil sûr.',
          'Lance une analyse antivirus complète et vérifie les paramètres de récupération du compte.',
        ],
        collegeExample:
          'Si tes camarades reçoivent des spams bizarres depuis ton compte de messagerie, préviens tes parents tout de suite pour changer ton mot de passe et vérifier les appareils connectés.',
      },
    ],
    toRemember: [
      'Un mot de passe robuste (≥ 12 caractères variés), unique par compte, accompagné de la double authentification (2FA), protège tes accès.',
      'Pour éviter l’hameçonnage (phishing), vérifie toujours l’expéditeur, méfie-toi des urgences et passe par le site officiel sans cliquer sur le lien du message.',
      'Mises à jour installées, antivirus/pare-feu actifs, connexion HTTPS vérifiée, session fermée au CDI et sauvegardes en 2 endroits garantissent la sécurité de tes données.',
    ],
    commonTraps: [
      {
        trap: 'Utiliser « MonPrenom2014 » partout parce que c’est facile à retenir.',
        fix: 'Utilise une phrase de passe d’au moins 12 caractères différente pour chaque service important.',
      },
      {
        trap: 'Cliquer sur un lien dans un SMS disant que ton colis ou ton compte ENT est bloqué.',
        fix: 'Ouvre ton navigateur et va directement sur le site officiel du collège sans utiliser le lien du message.',
      },
      {
        trap: 'N’enregistrer son exposé que sur une seule clé USB emmenée dans la trousse.',
        fix: 'Garde toujours une copie de sauvegarde à la maison ou sur ton espace ENT.',
      },
    ],
  },
  '4.2': {
    id: '4.2',
    intro:
      'Chaque recherche, publication, photo ou application installée laisse des traces numériques. Apprendre à protéger tes données personnelles, c’est garder le contrôle sur ce que les autres — et les entreprises — savent de toi et de tes proches.',
    objectives: [
      'Reconnaître ce qu’est une donnée personnelle (identifiant directement ou indirectement une personne)',
      'Comprendre ce que sont les traces numériques et l’e-réputation',
      'Régler les paramètres de confidentialité, la géolocalisation et les cookies',
      'Protéger la vie privée des autres (droit à l’image, discrétion, respect)',
    ],
    sections: [
      {
        id: '42-donnees-personnelles',
        shortNavTitle: '1. Données personnelles',
        title: '1. Qu’est-ce qu’une donnée personnelle ?',
        paragraphs: [
          'Une donnée personnelle est toute information qui permet d’identifier une personne, soit directement (ton nom, ton prénom, une photo de ton visage), soit indirectement en croisant plusieurs indices (ton numéro de téléphone, l’adresse de ton collège, ton identifiant de joueur, ta localisation ou l’adresse IP de ta box).',
          'En France et en Europe, une loi appelée RGPD (Règlement général sur la protection des données) protège ces informations. Avant de remplir un formulaire en ligne, demande-toi toujours si le site a vraiment besoin de connaître ton adresse ou ta date de naissance.',
        ],
        keyPoints: [
          'Identifiants directs : nom, prénom, portrait, voix reconnaissable.',
          'Identifiants indirects : adresse postale, téléphone, plaque d’immatriculation, pseudo unique relié à ton école, géolocalisation.',
          'Ne communique jamais de données personnelles sur un site public, un chat de jeu vidéo ou un forum inconnu.',
        ],
        collegeExample:
          'Dans un jeu en ligne, choisis un pseudonyme inventé (ex. « CometeBleue64 ») plutôt que « CamilleDupont_6B_CollegePasteur » qui révèle ton identité et ton école.',
      },
      {
        id: '42-traces-ereputation',
        shortNavTitle: '2. Traces et e-réputation',
        title: '2. Maîtriser ses traces numériques et son e-réputation',
        paragraphs: [
          'Tout ce que tu publies (commentaires, photos, vidéos), tout ce que tu « likes » et tout ce que d’autres publient à propos de toi forment tes traces numériques. L’image qui ressort de toi sur Internet s’appelle ton e-réputation.',
          'Attention : même si tu supprimes une photo ou une story au bout de quelques minutes, quelqu’un a déjà pu faire une capture d’écran ou un moteur de recherche a pu l’enregistrer. Il est donc essentiel de réfléchir avant de poster : « Est-ce que j’accepte que mes professeurs, mes parents ou un futur lycée voient cela dans 5 ans ? »',
        ],
        keyPoints: [
          'Sur Internet, l’effacement total est difficile : réfléchis toujours avant de publier ou de commenter.',
          'Tape parfois ton nom ou ton pseudo dans un moteur de recherche avec tes parents pour surveiller tes traces publiques.',
          'En France, les mineurs et leurs parents peuvent demander à un site de supprimer une information personnelle (droit à l’effacement).',
        ],
        collegeExample:
          'Écrire une moquerie ou publier une vidéo gênante « pour rire » sur un groupe peut rester enregistré par capture d’écran et blesser quelqu’un durablement.',
      },
      {
        id: '42-confidentialite',
        shortNavTitle: '3. Paramètres de confidentialité',
        title: '3. Régler ses paramètres de confidentialité et sa géolocalisation',
        paragraphs: [
          'Par défaut, beaucoup d’applications, de réseaux sociaux ou de plateformes de jeux règlent ton profil en mode « Public » : n’importe quel inconnu dans le monde peut alors voir tes informations, ta liste d’amis ou t’envoyer des messages.',
          'Prends toujours le temps d’ouvrir les réglages de confidentialité avec un adulte pour passer ton compte en mode « Privé », limiter qui peut te contacter et désactiver la géolocalisation précise lorsque l’application n’en a pas besoin (un jeu de puzzle ou une lampe torche n’ont pas besoin de savoir où tu habites !).',
        ],
        keyPoints: [
          'Passe tes comptes en mode « Privé » : seuls les amis acceptés voient tes publications.',
          'Refuse les permissions inutiles sur smartphone (micro, caméra, contacts, position GPS) pour une simple appli de jeu.',
          'Désactive la géolocalisation automatique sur les photos publiées pour ne pas révéler l’adresse de ta maison ou du collège.',
        ],
        collegeExample:
          'Avant de poster une photo de ton dessin sur un réseau, vérifie que la visibilité est réglée sur « Amis uniquement » et que ta position GPS n’est pas affichée.',
        exampleImage: {
          src: './src/assets/images/ex_42_vie_privee_1796275908871.jpg',
          alt: 'Smartphone posé sur un bureau de collégien montrant des réglages de confidentialité avec compte privé et géolocalisation désactivée',
          caption:
            'Exemple visuel : régler son compte en privé et couper les autorisations inutiles garde la maîtrise sur ses données.',
        },
        table: {
          caption: 'Réglages conseillés sur les applications et appareils d’un collégien',
          headers: ['Paramètre', 'Réglage risqué (à éviter)', 'Réglage protecteur (recommandé)'],
          rows: [
            [
              'Visibilité du profil',
              'Public (tout Internet voit tes infos)',
              'Privé (uniquement les personnes validées)',
            ],
            [
              'Géolocalisation (GPS)',
              'Toujours activée pour toutes les applis',
              'Désactivée par défaut, ou « Uniquement si l’appli est utilisée » (ex. GPS carte)',
            ],
            [
              'Cookies publicitaires sur un site',
              'Cliquer machinalement sur « Tout accepter »',
              'Cliquer sur « Tout refuser » ou « Continuer sans accepter »',
            ],
            [
              'Historique de navigation (ordinateur partagé)',
              'Rester connecté sur un poste du CDI',
              'Fermer sa session ou utiliser la navigation privée au CDI',
            ],
          ],
        },
      },
      {
        id: '42-cookies-traceurs',
        shortNavTitle: '4. Cookies et traceurs',
        title: '4. Comprendre les cookies et refuser le pistage publicitaire',
        paragraphs: [
          'Lorsque tu visites un site web, un bandeau te demande souvent d’accepter ou de refuser les « cookies ». Un cookie est un tout petit fichier enregistré dans ton navigateur. Certains cookies sont utiles et nécessaires : ils retiennent par exemple que tu es connecté à ton ENT ou que tu as choisi le mode sombre.',
          'En revanche, les cookies publicitaires (ou traceurs) suivent les pages que tu consultes d’un site à l’autre pour dresser ton profil et te montrer des publicités ciblées. En France, les sites doivent te permettre de les refuser aussi facilement que de les accepter (« Tout refuser » ou « Continuer sans accepter »).',
        ],
        keyPoints: [
          'Cookies nécessaires : font fonctionner le site (connexion, préférences d’affichage).',
          'Cookies publicitaires : suivent ta navigation à des fins commerciales ; tu peux toujours les refuser.',
          'Pense à vider de temps en temps ton historique et tes cookies, surtout sur un ordinateur utilisé par plusieurs personnes.',
        ],
        collegeExample:
          'Quand tu ouvres un site d’encyclopédie ou d’actualités pour un exposé et qu’une fenêtre cookies apparaît, clique sur « Tout refuser » ou « Gérer les choix » sans accepter le pistage publicitaire.',
      },
      {
        id: '42-proteger-les-autres',
        shortNavTitle: '5. Vie privée des autres',
        title: '5. Protéger la vie privée des autres : droit à l’image et discrétion',
        paragraphs: [
          'Protéger la vie privée, ce n’est pas seulement se protéger soi-même : c’est aussi respecter celle de ses camarades, de ses professeurs et de sa famille. Chaque personne possède un droit à l’image et au respect de sa vie privée.',
          'Même dans un groupe privé entre amis, tu n’as pas le droit de prendre en photo ou de filmer un camarade à son insu et de diffuser l’image sans son accord (et sans l’accord de ses parents s’il est mineur). De même, ne donne jamais le numéro de téléphone ou l’adresse d’un ami sans sa permission.',
        ],
        keyPoints: [
          'Demande toujours l’accord explicite de la personne (et de ses parents pour un mineur) avant de publier une photo ou vidéo où on la reconnaît.',
          'Ne transmets jamais le numéro, l’adresse ou les secrets d’un camarade dans un groupe ou en ligne.',
          'Lors d’une capture d’écran pour montrer un bug, cache ou recadre les noms et messages des autres.',
        ],
        collegeExample:
          'Après la sortie au musée avec la classe de 6e, demande l’accord de tes parents et vérifie que seuls les camarades ayant l’autorisation écrite apparaissent sur les photos du blog du collège.',
        exampleImage: {
          src: './src/assets/images/ex_33_partage_creatif_1796275548497.jpg',
          alt: 'Appareil photo numérique et tirage photo sur un bureau illustrant le respect du partage responsable des images',
          caption:
            'Exemple visuel : une photo prise en sortie ou en club ne se partage jamais sans l’accord des personnes visibles.',
        },
      },
      {
        id: '42-pratique-eclairee',
        shortNavTitle: '6. Pratique éclairée & droits',
        title: '6. Adopter une pratique éclairée : « Gratuit = qui paie ? »',
        paragraphs: [
          'Beaucoup de jeux mobiles et de réseaux sociaux sont gratuits à télécharger. Mais faire fonctionner des serveurs et payer des équipes coûte cher. Souvent, ces services gagnent de l’argent en collectant tes goûts et ton temps passé sur l’application pour vendre de la publicité ciblée.',
          'En 6e, adopter une pratique éclairée signifie lire ce que tu autorises, préférer les outils respectueux de la vie privée (comme l’ENT de l’établissement ou des services sans publicité), et garder toujours l’avis de tes parents avant de créer un nouveau compte.',
        ],
        keyPoints: [
          'Quand un service est gratuit avec de la pub ciblée, tes données d’usage ont une valeur économique.',
          'En France, la majorité numérique est fixée à 15 ans : avant 15 ans, l’autorisation des parents est obligatoire pour s’inscrire sur un réseau social.',
          'La CNIL (Commission nationale de l’informatique et des libertés) veille en France au respect de tes droits numériques.',
        ],
        collegeExample:
          'Avant d’installer une nouvelle application de retouche photo gratuite qui réclame l’accès à tous tes contacts, compare avec tes parents une alternative plus respectueuse de ta vie privée.',
      },
    ],
    toRemember: [
      'Une donnée personnelle permet d’identifier quelqu’un directement (nom, photo) ou indirectement (téléphone, adresse IP, pseudo relié au collège, GPS).',
      'Règle tes comptes en « Privé », refuse les cookies publicitaires superflus et coupe la géolocalisation quand elle ne sert pas.',
      'Respecte le droit à l’image et la vie privée des autres : ne publie jamais la photo, la vidéo ou les coordonnées d’un camarade sans accord.',
    ],
    commonTraps: [
      {
        trap: 'Croire que « mon pseudo ne contient pas mon nom, donc je suis anonyme » alors qu’il indique ton collège, ta classe et ta photo de profil.',
        fix: 'Utilise un pseudo neutre et un avatar dessiné, sans aucune information sur ton âge, ton école ou ta ville.',
      },
      {
        trap: 'Cliquer automatiquement sur « Tout accepter » sur chaque bandeau cookies pour aller plus vite.',
        fix: 'Clique sur « Tout refuser » ou « Continuer sans accepter » pour limiter le pistage publicitaire.',
      },
      {
        trap: 'Partager une photo drôle d’un ami sur un groupe sans lui avoir demandé, en pensant que « ce n’est pas méchant ».',
        fix: 'Demande toujours l’accord de la personne avant de publier son image : une photo partagée peut vite circuler hors du groupe.',
      },
    ],
  },
  '4.3': {
    id: '4.3',
    intro:
      'Le numérique est un outil formidable pour apprendre, communiquer et s’inclure, mais un mauvais usage peut fatiguer tes yeux, perturber ton sommeil, isoler ou polluer la planète. Voici comment protéger ta santé, ton bien-être et l’environnement.',
    objectives: [
      'Adopter une bonne posture et reposer ses yeux grâce aux pauses régulières',
      'Protéger son sommeil et gérer son temps d’écran et les notifications',
      'Savoir réagir face au cyberharcèlement (preuves, blocage, 3018) et utiliser les aides d’accessibilité',
      'Comprendre l’impact écologique du numérique et appliquer les gestes de sobriété',
    ],
    sections: [
      {
        id: '43-posture-yeux',
        shortNavTitle: '1. Posture, yeux et oreilles',
        title: '1. Protéger son dos, ses yeux et son audition face aux écrans',
        paragraphs: [
          'Rester courbé sur un téléphone ou un ordinateur portable pendant une heure fatigue rapidement la nuque, les poignets et le dos. Pour travailler confortablement, assieds-toi le dos droit, les pieds posés à plat au sol, et place le haut de l’écran à peu près à hauteur de tes yeux (à environ une longueur de bras).',
          'Tes yeux et tes oreilles ont aussi besoin de protection : fixer un écran de près assèche les yeux, et écouter de la musique trop fort au casque abîme définitivement l’audition. Applique la règle simple du 20-20-20 pour les yeux et garde le volume du casque modéré.',
        ],
        keyPoints: [
          'Règle 20-20-20 : toutes les 20 minutes, regarde au loin (à environ 6 mètres, par la fenêtre) pendant 20 secondes.',
          'Posture : dos droit, écran à hauteur des yeux, pas d’ordinateur posé sur un lit pendant des heures.',
          'Audition : garde le volume du casque sous les 60 % et fais des pauses sans écouteurs.',
        ],
        collegeExample:
          'Quand tu rédiges un exposé à la maison, pose l’ordinateur sur une table bien éclairée plutôt que dans le noir sur ton lit, et lève les yeux par la fenêtre toutes les 20 minutes.',
        exampleImage: {
          src: './src/assets/images/ex_43_sante_ecrans_1796275908381.jpg',
          alt: 'Bureau bien éclairé d’élève avec ordinateur à bonne hauteur, lampe de bureau, gourde d’eau et plante verte près d’une fenêtre',
          caption:
            'Exemple visuel : travailler sur une table bien éclairée, à bonne hauteur et près de la lumière du jour protège le dos et les yeux.',
        },
      },
      {
        id: '43-sommeil-equilibre',
        shortNavTitle: '2. Sommeil et temps d’écran',
        title: '2. Préserver son sommeil et maîtriser son attention',
        paragraphs: [
          'En 6e, ton cerveau et ton corps ont besoin de 9 à 10 heures de sommeil par nuit pour bien mémoriser les cours et rester en forme. Regarder un écran juste avant de dormir retarde l’endormissement pour deux raisons : la lumière bleue des écrans fait croire au cerveau qu’il fait encore jour, et les vidéos ou notifications excitent l’attention.',
          'De plus, beaucoup d’applications utilisent des mécanismes faits pour te garder scotché : lecture automatique de la vidéo suivante, alertes rouges, « flammes » quotidiennes. Couper les notifications non essentielles et poser les écrans hors de la chambre la nuit te redonne la maîtrise de ton temps.',
        ],
        keyPoints: [
          'Éteins tous les écrans au moins 1 heure avant de dormir et laisse le téléphone charger hors de la chambre.',
          'Désactive les notifications inutiles et la lecture automatique pour éviter d’y passer plus de temps que prévu.',
          'Équilibre ta journée entre devoirs, sport/jeux dehors, lecture et temps calme avec la famille.',
        ],
        collegeExample:
          'Active le mode « Ne pas déranger » pendant tes devoirs et pose ton téléphone dans le salon à 21 h pour bien dormir avant une journée de collège.',
      },
      {
        id: '43-cyberharcelement',
        shortNavTitle: '3. Cyberharcèlement et 3018',
        title: '3. Prévenir et réagir face au cyberharcèlement',
        paragraphs: [
          'Le cyberharcèlement, c’est quand des moqueries, des insultes, des rumeurs ou des photos humiliantes sont répétées en ligne (sur un groupe de messagerie, un jeu vidéo ou un réseau social). C’est grave, blessant et puni par la loi, même si la personne se cache derrière un pseudo.',
          'Si tu es victime ou témoin, ne reste surtout pas seul et ne réponds pas par d’autres insultes : fais des captures d’écran comme preuves, bloque les comptes auteurs, et parles-en immédiatement à tes parents, au CPE / à un adulte du collège ou appelle le numéro national gratuit et confidentiel 3018.',
        ],
        keyPoints: [
          'N’encourage jamais une moquerie en likant ou en transférant une image humiliante : être témoin actif, c’est signaler et soutenir la victime.',
          'Garde les preuves (captures d’écran des messages avec date et heure) avant de bloquer et signaler.',
          '3018 : numéro gratuit, anonyme et confidentiel (par téléphone ou chat) pour les jeunes victimes ou témoins de violences numériques.',
        ],
        collegeExample:
          'Dans le groupe de classe, si quelqu’un commence à se moquer d’un camarade avec des montages photo, ne partage pas, soutiens ton camarade et préviens un adulte ou le 3018.',
      },
      {
        id: '43-bienetre-inclusion',
        shortNavTitle: '4. Bien-être et inclusion',
        title: '4. Le numérique au service de la santé, du bien-être et de l’inclusion',
        paragraphs: [
          'Le numérique n’apporte pas que des risques : bien utilisé, il aide aussi chacun à s’épanouir et à être inclus à l’école et dans la société. Les outils d’accessibilité intégrés aux ordinateurs et tablettes permettent à tous les élèves d’apprendre dans de bonnes conditions.',
          'Par exemple, un élève dyslexique peut activer une police adaptée, une règle de lecture ou la synthèse vocale pour écouter un texte difficile. Une personne malentendante profite des sous-titres automatiques, et le mode contraste élevé ou zoom facilite la lecture pour les personnes malvoyantes.',
        ],
        keyPoints: [
          'Synthèse vocale / dictée vocale : aide précieuse pour relire ou écouter un cours.',
          'Police adaptée, espacement des lettres, mode sombre ou contraste élevé : soulagent la fatigue visuelle et aident les élèves dys.',
          'Sous-titres et descriptions audio : rendent les vidéos accessibles à tous.',
        ],
        collegeExample:
          'Si tu as du mal à relire un long texte en histoire, règle la taille d’affichage à 125 %, active l’espacement des lignes ou utilise la lecture vocale de l’ENT.',
      },
      {
        id: '43-impact-environnement',
        shortNavTitle: '5. Impact écologique',
        title: '5. Comprendre l’impact du numérique sur l’environnement',
        paragraphs: [
          'On imagine souvent que le numérique est « immatériel » parce que les fichiers voyagent dans le « nuage » (cloud). En réalité, Internet repose sur des millions de kilomètres de câbles, des centres de données (data centers) qui consomment énormément d’électricité et d’eau pour se refroidir, et surtout sur la fabrication de nos appareils.',
          'Sais-tu quelle étape pollue le plus dans la vie d’un smartphone ou d’un ordinateur ? C’est sa fabrication ! Extraire les métaux rares (lithium, cobalt, or…), fabriquer les composants et les transporter à travers le monde représentent la majorité des gaz à effet de serre et des déchets miniers d’un appareil.',
        ],
        keyPoints: [
          'La fabrication des appareils (ordinateurs, tablettes, téléphones) est la source principale de l’impact écologique du numérique.',
          'Le streaming vidéo en très haute définition (4K) et le stockage inutile de milliers de fichiers dans le cloud consomment de l’énergie dans les data centers.',
          'Les déchets électroniques contiennent des métaux toxiques s’ils sont jetés à la poubelle ordinaire.',
        ],
        collegeExample:
          'Garder sa tablette ou son ordinateur 5 ou 6 ans en le protégeant avec une coque évite la fabrication d’un nouvel appareil et réduit fortement son empreinte carbone.',
        exampleImage: {
          src: './src/assets/images/ex_43_ecologie_numerique_1796275909336.jpg',
          alt: 'Équipement numérique d’élève avec cahier d’écologie, ordinateur reconditionné, batterie et symboles de réparation et recyclage',
          caption:
            'Exemple visuel : faire durer ses appareils, réparer plutôt que jeter et trier les déchets électroniques préservent la planète.',
        },
        table: {
          caption: 'Comparatif des gestes de sobriété numérique efficaces',
          headers: ['Habitude gourmande en énergie', 'Geste de sobriété numérique', 'Impact positif'],
          rows: [
            [
              'Changer de téléphone tous les 18 mois',
              'Le garder 4–5 ans, acheter reconditionné ou faire réparer',
              'Évite l’extraction de métaux rares et la fabrication polluante',
            ],
            [
              'Laisser tourner des vidéos en 4K en fond pour la musique',
              'Écouter en audio seul (MP3/podcast) ou baisser en 480p/720p sur petit écran',
              'Divise fortement la quantité de données transportées sur le réseau',
            ],
            [
              'Utiliser la 4G/5G dans sa chambre à côté de la box',
              'Activer le Wi-Fi à la maison',
              'Le Wi-Fi consomme beaucoup moins d’énergie réseau que la 4G/5G',
            ],
            [
              'Jeter une vieille souris ou batterie dans la poubelle normale',
              'Déposer dans un bac de collecte DEEE (magasin ou déchetterie)',
              'Permet de recycler les métaux et d’éviter la pollution des sols',
            ],
          ],
        },
      },
      {
        id: '43-sobriete-gestes',
        shortNavTitle: '6. Sobriété au quotidien',
        title: '6. Adopter la sobriété numérique à la maison et au collège',
        paragraphs: [
          'La sobriété numérique consiste à utiliser le numérique de façon intelligente, sans gaspillage inutile. Au collège et à la maison, tu peux agir tout de suite grâce à des gestes simples et gratuits.',
          'Par exemple : utilise le Wi-Fi plutôt que la 4G/5G quand c’est possible, éteins complètement l’ordinateur ou l’écran le soir au lieu de le laisser en veille, trie tes vieux e-mails et photos floues en double, et ne jette jamais un appareil cassé à la poubelle classique : rapporte-le en point de collecte DEEE ou répare-le.',
        ],
        keyPoints: [
          'Faire durer et réparer ses appareils (ou choisir du reconditionné) est le geste écologique n°1.',
          'Préférer le Wi-Fi à la 4G/5G et baisser la qualité vidéo quand la HD ne sert à rien (sur un petit téléphone).',
          'Éteindre les appareils la nuit, nettoyer les fichiers inutiles et recycler l’électronique en borne DEEE.',
        ],
        collegeExample:
          'Au club éco-délégués du collège, vous pouvez organiser une boîte de collecte pour les vieux câbles et téléphones inutilisés afin qu’ils soient recyclés ou reconditionnés.',
      },
    ],
    toRemember: [
      'Prends soin de ton corps : dos droit, écran à hauteur des yeux, règle 20-20-20 pour les yeux, volume modéré et coupure des écrans 1 h avant de dormir.',
      'Face au cyberharcèlement : garde les preuves (captures d’écran), bloque, préviens un adulte ou appelle le 3018. Le numérique sert aussi à l’inclusion (synthèse vocale, sous-titres, mode dys).',
      'La fabrication des appareils pollue le plus : allonge leur durée de vie (réparation, reconditionné), préfère le Wi-Fi à la 4G/5G, évite le streaming 4K inutile et recycle en borne DEEE.',
    ],
    commonTraps: [
      {
        trap: 'Croire que vider sa boîte mail pollue moins que changer de téléphone tous les ans.',
        fix: 'Trier ses mails est utile, mais faire durer et réparer ses appareils (éviter d’en acheter de nouveaux) a un impact écologique bien plus grand.',
      },
      {
        trap: 'Répondre aux insultes ou supprimer les messages reçus en cas de cyberharcèlement.',
        fix: 'Fais d’abord des captures d’écran comme preuves, bloque la personne et préviens tout de suite tes parents, le collège ou le 3018.',
      },
      {
        trap: 'Regarder des vidéos dans le noir dans son lit juste avant de dormir avec le mode nuit activé, en pensant que le sommeil est protégé.',
        fix: 'Même avec un filtre chaud, le contenu vidéo maintient le cerveau en éveil : arrête les écrans 1 h avant le coucher.',
      },
    ],
  },

  // =========================================================================
  // DOMAINE 5 : ENVIRONNEMENT NUMÉRIQUE
  // =========================================================================
  '5.1': {
    id: '5.1',
    intro:
      'Un ordinateur qui ne s’allume pas, une page ENT qui refuse de charger, un fichier introuvable ou un son absent pendant un exposé : en suivant une méthode de diagnostic calme et logique, tu peux résoudre la plupart des petits pépins techniques toi-même — ou savoir exactement qui prévenir.',
    objectives: [
      'Appliquer une méthode de diagnostic simple (alimentation, branchements, réseau, redémarrage)',
      'Débloquer un logiciel figé et vérifier l’espace de stockage disponible',
      'Retrouver un fichier égaré, restaurer depuis la corbeille et éjecter proprement une clé USB',
      'Régler les soucis courants d’impression, de son, de projection et savoir demander de l’aide',
    ],
    sections: [
      {
        id: '51-diagnostic-methode',
        shortNavTitle: '1. Méthode de diagnostic',
        title: '1. Diagnostiquer une panne étape par étape sans paniquer',
        paragraphs: [
          'Quand un appareil refuse de fonctionner, le premier réflexe n’est pas d’appuyer sur tous les boutons au hasard. On procède toujours du plus simple et physique vers le plus technique : vérifier la prise secteur ou le niveau de batterie, contrôler si la multiprise est allumée, puis vérifier les câbles.',
          'Si l’ordinateur ou la tablette est déjà allumé mais agit bizarrement (connexion lente, écran bloqué, clavier muet), un redémarrage propre résout une grande partie des blocages passagers en vidant la mémoire temporaire.',
        ],
        keyPoints: [
          'Alimentation d’abord : prise branchée, chargeur connecté, voyant de batterie allumé, bouton de multiprise enclenché.',
          'Réseau ensuite : vérifier que le mode Avion est désactivé et que le bon réseau Wi-Fi (ou le câble Ethernet) est connecté.',
          'Redémarrer proprement l’appareil (menu Démarrer → Redémarrer) après avoir sauvegardé ce qui est ouvert.',
        ],
        collegeExample:
          'En salle informatique, avant de dire « Mon ordinateur est cassé ! », regarde si le câble d’alimentation de l’écran ou de l’unité centrale n’est pas juste légèrement débranché.',
        exampleImage: {
          src: './src/assets/images/ex_51_diagnostic_panne_1796276680100.jpg',
          alt: 'Élève de 6e vérifiant calmement le câble d’alimentation, l’icône Wi-Fi et le bouton de redémarrage sur son ordinateur portable',
          caption:
            'Exemple visuel : vérifier l’alimentation, le Wi-Fi et redémarrer résout la majorité des pannes courantes.',
        },
      },
      {
        id: '51-logiciel-fige',
        shortNavTitle: '2. Débloquer un logiciel & stockage',
        title: '2. Débloquer un logiciel figé et libérer de l’espace de stockage',
        paragraphs: [
          'Il arrive qu’un logiciel ne réponde plus (« Ne répond pas ») quand trop d’onglets ou un fichier très lourd sont ouverts en même temps. Avant de débrancher brutalement l’ordinateur (ce qui risque d’abîmer tes fichiers), tu peux ouvrir le Gestionnaire des tâches (Ctrl + Maj + Échap sur Windows) ou Forcer à quitter (Cmd + Option + Échap sur Mac) pour fermer uniquement l’application bloquée.',
          'Un autre problème fréquent vient d’un disque dur ou d’une tablette saturée (100 % d’espace utilisé) : quand il n’y a plus de place libre, le système ralentit et refuse d’enregistrer ou de faire les mises à jour. Vider la corbeille et supprimer les gros téléchargements inutiles redonne aussitôt de l’air à l’appareil.',
        ],
        keyPoints: [
          'Fermer uniquement l’application figée via le Gestionnaire des tâches / Moniteur d’activité au lieu de couper le courant.',
          'Éviter d’ouvrir 25 onglets vidéo en même temps si l’ordinateur n’a pas beaucoup de mémoire vive (RAM).',
          'Vérifier l’espace de stockage disponible si l’appareil devient très lent ou refuse une mise à jour.',
        ],
        collegeExample:
          'Si ton logiciel de diaporama se fige au milieu d’un collage d’image, ouvre le Gestionnaire des tâches pour fermer ce logiciel seul, puis relance-le pour récupérer la sauvegarde automatique.',
      },
      {
        id: '51-fichiers-cle-usb',
        shortNavTitle: '3. Fichiers perdus & clé USB',
        title: '3. Retrouver un fichier perdu, utiliser la corbeille et éjecter sa clé USB',
        paragraphs: [
          '« J’ai tout perdu ! » En réalité, un fichier « disparu » a presque toujours été enregistré dans un autre dossier (souvent le dossier Téléchargements ou Bureau au lieu de Documents), ou supprimé par erreur vers la Corbeille.',
          'Utilise la barre de recherche du gestionnaire de fichiers (par mot-clé ou par extension comme « .pdf » ou « .odt ») et trie par date de modification pour retrouver ton dernier devoir en quelques secondes. Enfin, lorsque tu retires une clé USB, clique toujours sur « Éjecter en toute sécurité » avant de la débrancher pour éviter de corrompre ton exposé en cours d’écriture.',
        ],
        keyPoints: [
          'Chercher dans « Téléchargements », « Documents », puis dans la « Corbeille » (clic droit → Restaurer) avant de tout refaire.',
          'Utiliser la recherche par nom ou extension (« *.odt », « *.pdf ») et le tri « Modifié le ».',
          'Toujours cliquer sur « Éjecter » avant de retirer une clé USB ou un disque externe.',
        ],
        collegeExample:
          'Tu viens de télécharger une fiche d’exercice sur l’ENT et tu ne la vois pas sur le Bureau : ouvre le dossier « Téléchargements », elle t’y attend tout en haut !',
        exampleImage: {
          src: './src/assets/images/ex_51_gestion_fichiers_1796276680098.jpg',
          alt: 'Écran affichant une arborescence claire de dossiers colorés, une loupe de recherche et une clé USB connectée',
          caption:
            'Exemple visuel : une arborescence claire et l’outil de recherche permettent de retrouver tout fichier en quelques secondes.',
        },
      },
      {
        id: '51-peripheriques-audio',
        shortNavTitle: '4. Son, impression & projection',
        title: '4. Régler un problème de son, d’imprimante ou de vidéoprojecteur',
        paragraphs: [
          'Au collège, trois petits incidents reviennent souvent en classe : pas de son pendant une vidéo, un document qui ne sort pas sur l’imprimante, ou un écran qui reste noir sur le vidéoprojecteur.',
          'Pour le son, vérifie d’abord le volume, l’icône « Muet » et le périphérique de sortie choisi (parfois l’ordinateur envoie le son vers un casque Bluetooth resté allumé dans le sac !). Pour la projection en classe, le raccourci « Windows + P » permet de basculer entre « Écran du PC uniquement », « Dupliquer » (même image sur le PC et au tableau) ou « Étendre ».',
        ],
        keyPoints: [
          'Pas de son : vérifier « Muet », le câble jack, le Bluetooth et la sortie audio sélectionnée dans les paramètres.',
          'Impression bloquée : vérifier papier/encre, que la bonne imprimante est choisie, et consulter la file d’attente d’impression.',
          'Vidéoprojecteur : vérifier le câble HDMI/VGA et utiliser « Windows + P » → « Dupliquer » pour projeter ton exposé.',
        ],
        collegeExample:
          'Pendant ton exposé d’anglais, la vidéo reste muette au tableau : vérifie la petite icône haut-parleur en bas à droite pour passer la sortie audio du casque vers les haut-parleurs de la salle.',
        table: {
          caption: 'Guide express de dépannage des incidents courants au collège',
          headers: ['Symptôme constaté', 'Vérification prioritaire', 'Solution rapide'],
          rows: [
            [
              'Aucun son ne sort de l’ordinateur',
              'Icône Muet, volume, ou casque Bluetooth encore connecté',
              'Couper le muet et sélectionner les haut-parleurs comme sortie audio',
            ],
            [
              'Un logiciel est complètement figé',
              'Attendre 10 secondes si une sauvegarde tourne',
              'Ouvrir le Gestionnaire des tâches (Ctrl+Maj+Échap) et fermer ce logiciel',
            ],
            [
              'L’image ne s’affiche pas au vidéoprojecteur',
              'Câble HDMI branché et projecteur allumé sur la bonne source',
              'Appuyer sur Windows + P et choisir « Dupliquer »',
            ],
            [
              'Devoir introuvable après téléchargement',
              'Regarder dans Téléchargements puis dans la Corbeille',
              'Trier par date récente ou restaurer depuis la Corbeille',
            ],
          ],
        },
      },
      {
        id: '51-navigateur-ent',
        shortNavTitle: '5. Navigateur et connexion ENT',
        title: '5. Résoudre les erreurs de navigateur et de connexion à l’ENT',
        paragraphs: [
          'Quand une page web affiche une erreur (« Connexion impossible » ou « Page introuvable »), vérifie d’abord si le problème vient d’Internet en ouvrant un deuxième site connu, puis contrôle l’orthographe exacte de l’adresse web.',
          'Si le site du collège tourne en rond ou refuse ton mot de passe : regarde si la touche « Verr Maj » (majuscules bloquées) n’est pas allumée sur ton clavier ! Parfois, vider le cache du navigateur ou tester dans une fenêtre de navigation privée suffit à débloquer un affichage ancien.',
        ],
        keyPoints: [
          'Vérifier l’état de la touche Verr Maj (Caps Lock) et du pavé numérique (Verr Num) avant de retaper un mot de passe.',
          'Actualiser la page (F5 / Ctrl + R) ou vider le cache si une page reste bloquée sur une vieille version.',
          'Tester avec un autre navigateur (ex. Firefox si Chromium bloque) pour savoir si le souci vient du navigateur ou du site.',
        ],
        collegeExample:
          'L’ENT te dit « Mot de passe incorrect » trois fois de suite : regarde le voyant « A / Verr Maj » au-dessus du clavier — il était activé par erreur !',
      },
      {
        id: '51-demander-aide',
        shortNavTitle: '6. Mobiliser de l’aide',
        title: '6. Savoir quand et comment mobiliser une aide technique ou humaine',
        paragraphs: [
          'Savoir dépanner, c’est aussi connaître ses limites : sur un ordinateur du collège, tu ne dois jamais ouvrir le boîtier, débrancher les câbles réseau du mur ni chercher à contourner les blocages administrateurs.',
          'Quand tes vérifications de base n’ont pas suffi, prépare les bonnes informations pour la personne qui va t’aider (parent, professeur, documentaliste du CDI ou référent numérique) : quel message d’erreur exact s’affiche (fais une capture d’écran !), ce que tu faisais juste avant la panne et ce que tu as déjà testé.',
        ],
        keyPoints: [
          'Ne jamais démonter un appareil du collège ni toucher aux prises réseau murales.',
          'Prendre une photo ou une capture d’écran du message d’erreur exact (sans infos privées autour).',
          'Expliquer clairement à l’adulte : « Voici ce que j’ai fait, voici le message affiché, j’ai déjà essayé de redémarrer. »',
        ],
        collegeExample:
          'Au CDI, si l’imprimante affiche un code d’erreur ou un bourrage papier, ne tire pas sur la feuille de force : note le message sur l’écran et préviens le professeur documentaliste.',
      },
    ],
    toRemember: [
      'Face à une panne, procède avec méthode : alimentation/batterie, câbles, Wi-Fi/réseau, puis redémarrage propre.',
      'Débloque un logiciel figé via le Gestionnaire des tâches, cherche un fichier perdu dans Téléchargements/Corbeille et éjecte toujours ta clé USB avant de la retirer.',
      'Pour demander de l’aide efficacement (professeur, CDI, parents), décris le contexte, fais une capture du message d’erreur et ne démonte jamais le matériel.',
    ],
    commonTraps: [
      {
        trap: 'Débrancher la prise électrique de l’ordinateur dès qu’un logiciel se bloque.',
        fix: 'Utilise Ctrl + Maj + Échap (Gestionnaire des tâches) pour fermer uniquement le programme bloqué sans abîmer le système.',
      },
      {
        trap: 'Arracher sa clé USB pendant qu’un fichier vient d’être enregistré.',
        fix: 'Clique toujours sur « Éjecter en toute sécurité » et attends la confirmation avant de débrancher.',
      },
      {
        trap: 'Taper cinq fois son mot de passe ENT et bloquer le compte sans vérifier le clavier.',
        fix: 'Contrôle toujours la touche Verr Maj (majuscules) et Verr Num dès la première erreur de saisie.',
      },
    ],
  },
  '5.2': {
    id: '5.2',
    intro:
      'Ton environnement numérique, ce sont tous les appareils, systèmes, logiciels et services en ligne que tu utilises pour apprendre et créer. Apprendre à l’installer, le régler et le faire évoluer selon tes besoins et tes valeurs te rend vraiment autonome.',
    objectives: [
      'Distinguer matériel, système d’exploitation (OS) et applications, ainsi que le rôle des pilotes',
      'Personnaliser ses réglages système (affichage, clavier, accessibilité, raccourcis) selon son usage',
      'Installer et désinstaller des logiciels proprement depuis des sources fiables',
      'Choisir des outils adaptés à ses valeurs (logiciels libres, formats ouverts) et organiser son environnement',
    ],
    sections: [
      {
        id: '52-os-materiel',
        shortNavTitle: '1. OS, matériel et pilotes',
        title: '1. Comprendre son système d’exploitation et ses périphériques',
        paragraphs: [
          'Un ordinateur ou une tablette fonctionne comme une équipe à trois niveaux : d’abord le matériel (écran, processeur, clavier, imprimante), ensuite le système d’exploitation (OS) qui dirige l’appareil (Windows, macOS, Linux/Ubuntu, Android, iOS/iPadOS), et enfin les applications que tu lances (navigateur, traitement de texte, lecteur audio).',
          'Pour qu’un nouveau périphérique matériel (une imprimante, une tablette graphique, un casque Bluetooth) communique bien avec le système d’exploitation, il faut parfois un petit programme traducteur appelé « pilote » (ou driver), souvent installé automatiquement lors du branchement.',
        ],
        keyPoints: [
          'Système d’exploitation (OS) : chef d’orchestre qui gère la mémoire, les fichiers, l’écran et les applications.',
          'Périphériques d’entrée (clavier, souris, micro) et de sortie (écran, casque, imprimante).',
          'Pilote (driver) : programme qui permet à l’OS de reconnaître et utiliser un matériel.',
        ],
        collegeExample:
          'Au collège, les postes fonctionnent souvent sous Windows ou Linux, alors que ta tablette à la maison utilise peut-être Android ou iPadOS : ce sont des systèmes d’exploitation différents avec les mêmes principes de base.',
      },
      {
        id: '52-personnaliser',
        shortNavTitle: '2. Réglages et accessibilité',
        title: '2. Configurer son environnement de travail et son confort visuel',
        paragraphs: [
          'Un bon environnement numérique s’adapte à toi, et non l’inverse ! Dans les Paramètres du système, tu peux régler la luminosité de l’écran, activer le thème clair ou sombre, agrandir la taille du texte si tu lis de loin ou si tu es fatigué, et ajuster les réglages de langue et de clavier (AZERTY français vs QWERTY).',
          'Apprendre quelques raccourcis clavier universels fait aussi gagner un temps précieux dans tous les logiciels : Ctrl + C (copier), Ctrl + V (coller), Ctrl + Z (annuler une erreur), Ctrl + S (enregistrer).',
        ],
        keyPoints: [
          'Adapter l’affichage : luminosité modérée, taille de police confortable, mode sombre ou contraste élevé.',
          'Vérifier la disposition du clavier (Français AZERTY) si les lettres « A » et « Q » s’inversent.',
          'Utiliser les raccourcis clavier essentiels (Ctrl+C, Ctrl+V, Ctrl+Z, Ctrl+S) sur tout ordinateur.',
        ],
        collegeExample:
          'Si tu appuies par erreur sur Alt + Maj et que ton clavier tape un « q » à la place d’un « a », regarde l’indicateur de langue en bas à droite (FRA / ENG) pour repasser en Français AZERTY.',
        exampleImage: {
          src: './src/assets/images/ex_52_reglages_systeme_1796276681174.jpg',
          alt: 'Ordinateur portable et tablette montrant des réglages de luminosité, de volume, de disposition clavier et de taille de texte',
          caption:
            'Exemple visuel : adapter la luminosité, la taille du texte, le son et le clavier rend le travail plus confortable.',
        },
      },
      {
        id: '52-installer-logiciels',
        shortNavTitle: '3. Installer et nettoyer',
        title: '3. Installer, mettre à jour et désinstaller proprement des logiciels',
        paragraphs: [
          'Quand tu as besoin d’un nouvel outil (par exemple un logiciel de montage audio pour ton podcast d’anglais ou une application de révision), passe toujours par une source fiable : le magasin officiel de l’appareil (logithèque Linux, Microsoft Store, App Store, Google Play) ou le site web officiel de l’éditeur.',
          'Sur les ordinateurs du collège, seuls les administrateurs ont le droit d’installer des programmes, pour éviter les pannes et les virus. À la maison, demande l’accord de tes parents, décoche les logiciels publicitaires parfois proposés pendant l’installation, et pense à désinstaller proprement les vieilles applications inutilisées.',
        ],
        keyPoints: [
          'Toujours télécharger depuis la boutique officielle ou le site de l’éditeur (jamais via une pub ou un site douteux).',
          'Lire attentivement les étapes d’installation pour ne pas installer de barres d’outils ou programmes bonus inutiles.',
          'Désinstaller via les Paramètres → Applications (et non en supprimant juste le raccourci du Bureau).',
        ],
        collegeExample:
          'Pour installer Audacity sur l’ordinateur familial afin de monter ton exposé audio, va sur le site officiel d’Audacity avec tes parents plutôt que sur le premier lien sponsorisé d’un moteur de recherche.',
        exampleImage: {
          src: './src/assets/images/ex_52_logiciels_libres_1796276680475.jpg',
          alt: 'Ordinateur portable affichant un catalogue officiel d’applications vérifiées par des boucliers verts, relié à un casque et une imprimante',
          caption:
            'Exemple visuel : utiliser un catalogue officiel d’applications vérifiées garantit des installations propres et sûres.',
        },
      },
      {
        id: '52-libres-valeurs',
        shortNavTitle: '4. Logiciels libres et valeurs',
        title: '4. Choisir ses outils selon ses valeurs : logiciels libres et formats ouverts',
        paragraphs: [
          'Configurer son environnement numérique, c’est aussi faire des choix réfléchis. Certains logiciels sont payants et « propriétaires » (leur code secret appartient à une seule entreprise et ils enregistrent parfois dans des formats fermés). D’autres sont des « logiciels libres » (comme LibreOffice, GIMP, Audacity, Firefox, VLC) : gratuits, vérifiables par tous, sans publicité cachée et utilisables librement au collège comme à la maison.',
          'Privilégier des formats de fichiers ouverts (.odt, .odp, .png, .pdf) garantit que tout le monde pourra ouvrir tes devoirs dans 10 ans sans être obligé d’acheter un logiciel précis.',
        ],
        keyPoints: [
          'Logiciel libre : chacun peut l’utiliser, l’étudier, le partager gratuitement et sans pub intrusive.',
          'Format ouvert (.odt, .png, .svg, .pdf) : lisible par plusieurs logiciels différents et durable dans le temps.',
          'Choisir des services éthiques (ENT de l’école, moteurs de recherche ou clouds sans revente de données) protège ta vie privée.',
        ],
        collegeExample:
          'En utilisant LibreOffice Writer (.odt) plutôt qu’un traitement de texte payant, toute la classe peut travailler avec exactement le même outil gratuit sur Windows, Mac ou Linux.',
        table: {
          caption: 'Comparer logiciel propriétaire payant et logiciel libre pour le collège',
          headers: ['Critère', 'Logiciel propriétaire classique', 'Logiciel libre (ex. LibreOffice, Firefox, Audacity)'],
          rows: [
            [
              'Coût d’accès pour l’élève',
              'Souvent payant ou abonnement annuel',
              'Gratuit et utilisable librement partout',
            ],
            [
              'Transparence & publicité',
              'Code fermé, parfois comptes ou publicités liés',
              'Code ouvert vérifiable, sans publicité ni pistage',
            ],
            [
              'Compatibilité des formats',
              'Parfois limitée à une seule marque',
              'Formats ouverts (.odt, .odp, .png) compatibles partout',
            ],
          ],
        },
      },
      {
        id: '52-organiser-services',
        shortNavTitle: '5. Organiser dossiers & services',
        title: '5. Organiser ses dossiers, favoris et services en ligne',
        paragraphs: [
          'Un bureau d’ordinateur couvert de 60 icônes nommées « Sans titre 1 » fait perdre un temps fou. Crée dès la rentrée une arborescence logique dans ton dossier Documents et dans ton espace ENT : un dossier principal « 6e », puis un sous-dossier par matière (Histoire-Géo, SVT, Français, Anglais).',
          'Dans ton navigateur web, ajoute les sites utiles du collège (ENT, CDI e-sidoc, dictionnaire en ligne) dans la barre de favoris (marque-pages) pour y accéder en un clic sans jamais te tromper d’adresse web.',
        ],
        keyPoints: [
          'Arborescence claire : Documents → College_6e → Matiere → NomDeProjet.',
          'Nommage propre : sans accents spéciaux compliqués ni espaces inutiles, avec date ou prénom (ex. Expose_Volcans_6B.odt).',
          'Barre de favoris (Ctrl + D) pour accéder directement aux sites officiels du collège sans passer par des liens douteux.',
        ],
        collegeExample:
          'Enregistre l’adresse de l’ENT et du portail du CDI dans tes favoris dès le mois de septembre : tu gagnes du temps et tu évites de tomber sur un faux site piège.',
      },
      {
        id: '52-adapter-evoluer',
        shortNavTitle: '6. S’adapter aux nouveaux outils',
        title: '6. Savoir s’adapter quand un outil change ou évolue',
        paragraphs: [
          'Les logiciels et sites web évoluent sans cesse : une icône change de place, une nouvelle fonction apparaît ou tu découvres un outil inconnu en passant de la maison au collège.',
          'Plutôt que d’être bloqué, appuie-toi sur ce que tu connais déjà : les mêmes symboles reviennent partout (engrenage pour Paramètres, loupe pour Rechercher, disquette ou nuage pour Enregistrer, trois points pour Plus d’options). N’hésite pas à lire les infobulles au survol de la souris ou le menu « Aide ».',
        ],
        keyPoints: [
          'Repérer les icônes universelles : engrenage (Paramètres), loupe (Recherche), crayon (Modifier), poubelle (Supprimer).',
          'Survoler un bouton avec la souris pendant 1 seconde affiche souvent une infobulle qui explique son rôle.',
          'Consulter l’aide intégrée (touche F1 ou icône « ? ») ou un tutoriel fiable pour découvrir une nouvelle fonctionnalité.',
        ],
        collegeExample:
          'Si tu passes de PowerPoint à LibreOffice Impress en salle informatique, repère les mêmes zones (liste des diapositives à gauche, zone de création au centre, barre de mise en forme en haut).',
      },
    ],
    toRemember: [
      'Un environnement numérique associe matériel, système d’exploitation (OS + pilotes) et applications que tu peux personnaliser (affichage, clavier, raccourcis).',
      'Installe toujours tes logiciels depuis des sources officielles et désinstalle proprement ce qui ne sert plus.',
      'Privilégie les logiciels libres (LibreOffice, Audacity, Firefox), les formats ouverts (.odt, .png, .pdf), un classement par dossiers et les favoris pour les sites du collège.',
    ],
    commonTraps: [
      {
        trap: 'Supprimer uniquement l’icône d’un logiciel sur le Bureau en pensant qu’il est désinstallé.',
        fix: 'Passe toujours par Paramètres → Applications → Désinstaller pour retirer proprement le programme.',
      },
      {
        trap: 'Tout enregistrer en vrac sur le Bureau sous le nom « Document1 ».',
        fix: 'Range chaque travail dans un dossier par matière (6e → Matière) avec un nom précis et daté.',
      },
      {
        trap: 'Cliquer sur « Suivant, Suivant, J’accepte » sans lire pendant l’installation d’un logiciel gratuit.',
        fix: 'Lis chaque écran d’installation pour refuser les barres d’outils ou logiciels publicitaires proposés en bonus.',
      },
    ],
  },
};
