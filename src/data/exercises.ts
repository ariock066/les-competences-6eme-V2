import type { CompetencyId } from './curriculum.ts';

export type QuestionType = 'qcm' | 'boolean' | 'scenario' | 'order';

export interface BaseQuestion {
  id: string;
  competency: CompetencyId;
  type: QuestionType;
  context: string;
  prompt: string;
  explanation: string;
}

export interface ChoiceQuestion extends BaseQuestion {
  type: 'qcm' | 'boolean' | 'scenario';
  options: string[];
  correctIndex: number;
}

export interface OrderQuestion extends BaseQuestion {
  type: 'order';
  items: string[];
  /** Indices of `items` in the expected top-to-bottom order */
  correctOrder: number[];
}

export type ExerciseQuestion = ChoiceQuestion | OrderQuestion;

export const EXERCISES: ExerciseQuestion[] = [
  // =========================================================================
  // 1.1 MENER UNE RECHERCHE ET UNE VEILLE D'INFORMATION (15 questions)
  // =========================================================================
  {
    id: 'q-11-1',
    competency: '1.1',
    type: 'scenario',
    context: 'Formuler une requête efficace pour un exposé',
    prompt:
      'Tu fais un exposé sur la vie quotidienne dans la Rome antique. Quelle recherche dans un moteur donne les résultats les plus pertinents ?',
    options: [
      '« vie quotidienne Rome antique collège »',
      '« bonjour j ai besoin d infos sur comment vivaient les gens à Rome il y a longtemps merci »',
      '« Rome »',
      '« histoire du monde entier »',
    ],
    correctIndex: 0,
    explanation:
      'Une requête efficace utilise 3 à 5 mots-clés précis sans mots de politesse ni phrases inutiles : « Rome » seul est trop large et une longue phrase dilue la recherche.',
  },
  {
    id: 'q-11-2',
    competency: '1.1',
    type: 'qcm',
    context: 'Utiliser les guillemets dans un moteur de recherche',
    prompt:
      'À quoi sert le fait de placer une expression entre guillemets, comme "réchauffement climatique" ?',
    options: [
      'À chercher exactement ces mots dans cet ordre précis sur la page',
      'À traduire automatiquement toute la page en anglais',
      'À imprimer le site web sans les publicités',
      'À bloquer l’accès aux sites payants',
    ],
    correctIndex: 0,
    explanation:
      'Les guillemets ("...") imposent au moteur de recherche de ne retenir que les pages où ces mots exacts apparaissent ensemble dans cet ordre.',
  },
  {
    id: 'q-11-3',
    competency: '1.1',
    type: 'scenario',
    context: 'Exclure un mot parasite avec l’opérateur moins',
    prompt:
      'En SVT, tu cherches des informations sur le félin « jaguar », mais tu tombes surtout sur des publicités de voitures. Que tapes-tu ?',
    options: [
      'jaguar animal -voiture',
      'jaguar +voiture',
      'jaguar *prix',
      'non voiture jaguar pas auto',
    ],
    correctIndex: 0,
    explanation:
      'Le signe moins collé devant un mot (-voiture) demande au moteur d’exclure toutes les pages contenant ce mot parasite.',
  },
  {
    id: 'q-11-4',
    competency: '1.1',
    type: 'qcm',
    context: 'Cibler un organisme officiel avec site:',
    prompt:
      'Tu veux chercher un dossier sur le système solaire uniquement sur le site officiel du CNES (cnes.fr). Quelle requête est correcte ?',
    options: [
      'système solaire site:cnes.fr',
      'système solaire sans:cnes.fr',
      'cnes.fr=système solaire',
      'email:cnes.fr système solaire',
    ],
    correctIndex: 0,
    explanation:
      'L’opérateur « site:nomdusite » restreint les résultats d’un moteur de recherche au seul domaine choisi, ce qui est très utile pour cibler une source fiable.',
  },
  {
    id: 'q-11-5',
    competency: '1.1',
    type: 'boolean',
    context: 'Lire les premiers résultats d’un moteur de recherche',
    prompt:
      'Vrai ou faux : le premier lien affiché tout en haut d’un moteur de recherche avec la mention « Sponsorisé » est toujours la source la plus fiable pour un devoir.',
    options: ['Vrai', 'Faux'],
    correctIndex: 1,
    explanation:
      'Faux ! Un lien « Sponsorisé » ou « Annonce » est une publicité payée pour apparaître en premier. Il faut lire l’adresse URL et descendre vers les résultats naturels fiables.',
  },
  {
    id: 'q-11-6',
    competency: '1.1',
    type: 'qcm',
    context: 'Reconnaître un domaine institutionnel fiable',
    prompt:
      'Pour vérifier une règle officielle sur la scolarité ou l’orientation en France, quelle adresse URL inspire le plus confiance ?',
    options: [
      'https://www.education.gouv.fr/calendrier-scolaire',
      'http://astuces-college-gratuit-2026.biz/promo',
      'https://rumeurs-eleves-buzz.xyz/article',
      'http://tout-savoir-vite-99.info/test',
    ],
    correctIndex: 0,
    explanation:
      'Le domaine « .gouv.fr » est réservé aux sites officiels du gouvernement français : c’est une source fiable et vérifiée.',
  },
  {
    id: 'q-11-7',
    competency: '1.1',
    type: 'scenario',
    context: 'Vérifier une information étonnante vue sur un réseau social',
    prompt:
      'Une courte vidéo sur un réseau social affirme qu’on a découvert des dinosaures vivants hier dans les Alpes. Quel réflexe dois-tu avoir ?',
    options: [
      'Vérifier qui a publié la vidéo et recouper l’info sur au moins deux médias ou sites scientifiques sérieux',
      'La recopier immédiatement dans ton exposé de SVT pour surprendre la classe',
      'La partager à tout ton groupe d’amis parce qu’elle a déjà 100 000 vues',
      'Croire que c’est vrai uniquement si les commentaires disent « Incroyable ! »',
    ],
    correctIndex: 0,
    explanation:
      'Le nombre de vues ou de likes ne prouve jamais la vérité d’une information : il faut remonter à la source d’origine et croiser avec des sites scientifiques ou médias reconnus.',
  },
  {
    id: 'q-11-8',
    competency: '1.1',
    type: 'qcm',
    context: 'Critères d’évaluation d’une page web',
    prompt:
      'Lequel de ces 4 indices te permet de vérifier la fiabilité d’un article documentaire ?',
    options: [
      'Identifier l’auteur ou l’organisme, la date de publication et les sources citées',
      'Compter le nombre de couleurs différentes dans le titre',
      'Vérifier si la page contient beaucoup de publicités clignotantes',
      'Regarder si la police d’écriture est très grosse',
    ],
    correctIndex: 0,
    explanation:
      'La fiabilité repose sur Qui (auteur/éditeur sérieux), Quand (date récente ou à jour) et Comment (sources et preuves vérifiables).',
  },
  {
    id: 'q-11-9',
    competency: '1.1',
    type: 'qcm',
    context: 'Comprendre ce qu’est une veille d’information',
    prompt:
      'Qu’appelle-t-on « mener une veille d’information » sur un sujet ?',
    options: [
      'Suivre régulièrement les nouveautés d’un thème grâce à des outils choisis (favoris, flux RSS, lettres d’info)',
      'Rester éveillé toute la nuit devant un écran',
      'Faire une seule recherche puis fermer son ordinateur pour toute l’année',
      'Supprimer tous ses marque-pages chaque vendredi',
    ],
    correctIndex: 0,
    explanation:
      'La veille d’information sert à rester informé dans la durée sur un sujet précis en recevant ou consultant automatiquement les nouveaux articles fiables.',
  },
  {
    id: 'q-11-10',
    competency: '1.1',
    type: 'scenario',
    context: 'Utiliser les outils du CDI',
    prompt:
      'Au collège, quel outil spécialisé du CDI te permet de trouver des livres, revues et sites déjà vérifiés par le professeur documentaliste ?',
    options: [
      'Le portail documentaire du CDI (e-sidoc)',
      'Le bloc-notes Windows',
      'Une messagerie de jeu vidéo',
      'Le calculateur du tableur',
    ],
    correctIndex: 0,
    explanation:
      'Le portail e-sidoc du CDI rassemble les livres du collège et des ressources numériques fiables sélectionnées pour les élèves.',
  },
  {
    id: 'q-11-11',
    competency: '1.1',
    type: 'boolean',
    context: 'Citer ses sources dans un exposé',
    prompt:
      'Vrai ou faux : pour indiquer d’où vient une information à la fin d’un exposé, écrire simplement « Source : Google » est suffisant et précis.',
    options: ['Vrai', 'Faux'],
    correctIndex: 1,
    explanation:
      'Faux ! Google (ou Qwant) est un moteur de recherche, pas l’auteur du document. Il faut citer le titre, le nom du vrai site ou livre (ex. « Vikidia », « Muséum mnhn.fr ») et la date de consultation.',
  },
  {
    id: 'q-11-12',
    competency: '1.1',
    type: 'qcm',
    context: 'Outil de veille sans algorithme publicitaire',
    prompt:
      'Quel outil technique permet de regrouper automatiquement les nouveaux articles de plusieurs sites ou blogs scolaires fiables au même endroit ?',
    options: [
      'Un flux RSS lu dans un agrégateur',
      'Un logiciel de dessin bitmap',
      'Une clé USB sans connexion',
      'Un câble HDMI',
    ],
    correctIndex: 0,
    explanation:
      'Un flux RSS diffuse la liste des nouveaux articles publiés par un site ; un agrégateur rassemble ces flux sans publicité ni tri caché.',
  },
  {
    id: 'q-11-13',
    competency: '1.1',
    type: 'scenario',
    context: 'Filtrer une recherche d’image pour un exposé',
    prompt:
      'Tu cherches une photo libre de droits sur un moteur de recherche d’images pour illustrer une affiche du collège. Quel filtre utilises-tu ?',
    options: [
      'Le filtre « Droits d’usage / Licences Creative Commons »',
      'Le filtre « Taille miniature »',
      'Le filtre « Noir et blanc uniquement »',
      'Le filtre « Sans titre »',
    ],
    correctIndex: 0,
    explanation:
      'Le filtre « Droits d’usage » (ou licences libres / Creative Commons) aide à trouver des images réutilisables légalement en citant l’auteur.',
  },
  {
    id: 'q-11-14',
    competency: '1.1',
    type: 'boolean',
    context: 'Distinguer fait, opinion et publicité',
    prompt:
      'Vrai ou faux : un test « sponsorisé » écrit par un créateur payé par une marque pour vanter un produit est une source neutre et objective.',
    options: ['Vrai', 'Faux'],
    correctIndex: 1,
    explanation:
      'Faux : un contenu sponsorisé est financé pour promouvoir un produit ; ce n’est pas une information neutre ni indépendante.',
  },
  {
    id: 'q-11-15',
    competency: '1.1',
    type: 'order',
    context: 'Méthode complète de recherche fiable en 6e',
    prompt:
      'Remets dans le bon ordre les 4 étapes pour mener une recherche sérieuse pour un exposé :',
    items: [
      'Définir son besoin et choisir 3 à 5 mots-clés précis (avec guillemets ou filtres si besoin)',
      'Repérer et ouvrir des sites fiables en écartant les liens sponsorisés',
      'Vérifier auteur, date et recouper l’information avec au moins une deuxième source',
      'Reformuler les idées avec ses propres mots et noter la source complète',
    ],
    correctOrder: [0, 1, 2, 3],
    explanation:
      'On commence par formuler la requête, on trie les résultats, on vérifie et recoupe la fiabilité, puis on reformule en citant la vraie source.',
  },

  // =========================================================================
  // 1.2 GÉRER DES DONNÉES (15 questions)
  // =========================================================================
  {
    id: 'q-12-1',
    competency: '1.2',
    type: 'qcm',
    context: 'Classer les unités de taille mémoire',
    prompt:
      'Parmi ces trois tailles de fichiers, laquelle représente la plus grande quantité de données ?',
    options: [
      '2 Go (giga-octets)',
      '500 Mo (méga-octets)',
      '800 Ko (kilo-octets)',
      '950 octets',
    ],
    correctIndex: 0,
    explanation:
      'L’ordre croissant des unités est octet < Ko < Mo < Go. 2 Go valent environ 2 000 Mo, donc beaucoup plus que 500 Mo ou 800 Ko.',
  },
  {
    id: 'q-12-2',
    competency: '1.2',
    type: 'scenario',
    context: 'Organiser ses documents de 6e',
    prompt:
      'Où vaut-il mieux ranger ton exposé d’histoire et ton TP de SVT pour ne pas les perdre sur ton ordinateur ?',
    options: [
      'Dans une arborescence « College_6e > Histoire » et « College_6e > SVT »',
      'Tous mélangés en vrac sur le Bureau avec les raccourcis de jeux',
      'Dans le dossier « Corbeille » pour les garder au chaud',
      'Sans dossier, laissés dans « Téléchargements » sous le nom « fichier(4) »',
    ],
    correctIndex: 0,
    explanation:
      'Une arborescence hiérarchique par année puis par matière permet de retrouver chaque fichier immédiatement et évite le désordre.',
  },
  {
    id: 'q-12-3',
    competency: '1.2',
    type: 'qcm',
    context: 'Choisir un nom de fichier clair',
    prompt:
      'Lequel de ces noms de fichiers respecte le mieux les bonnes pratiques pour un devoir rendu sur l’ENT ?',
    options: [
      '2026-12_Histoire_Rome_Camille_6B.pdf',
      'Sans titre 1 (2) final FINAL.pdf',
      'mon devoir ??? *vite*.pdf',
      'aaaaa.pdf',
    ],
    correctIndex: 0,
    explanation:
      'Date, matière, sujet, prénom et classe, sans caractères interdits (?, *) : le professeur et l’élève identifient le fichier sans même l’ouvrir.',
  },
  {
    id: 'q-12-4',
    competency: '1.2',
    type: 'boolean',
    context: 'Attention aux extensions de fichiers',
    prompt:
      'Vrai ou faux : pour transformer un document texte « devoir.odt » en fichier PDF, il suffit de le renommer à la main en « devoir.pdf ».',
    options: ['Vrai', 'Faux'],
    correctIndex: 1,
    explanation:
      'Faux ! Renommer l’extension ne convertit pas le contenu interne du fichier : le logiciel n’arrivera plus à l’ouvrir. Il faut utiliser « Exporter en PDF ».',
  },
  {
    id: 'q-12-5',
    competency: '1.2',
    type: 'qcm',
    context: 'Comprendre un chemin d’accès',
    prompt:
      'Que désigne le chemin « Documents / College_6e / Maths / Geometrie / Exercice1.odt » ?',
    options: [
      'Le fichier Exercice1.odt rangé dans le sous-dossier Geometrie, lui-même dans Maths, dans College_6e',
      'Cinq fichiers séparés copiés sur cinq clés USB',
      'Une formule de calcul du tableur',
      'L’adresse IP d’un site internet',
    ],
    correctIndex: 0,
    explanation:
      'Un chemin d’accès décrit la suite des dossiers emboîtés depuis le dossier parent jusqu’au fichier final.',
  },
  {
    id: 'q-12-6',
    competency: '1.2',
    type: 'scenario',
    context: 'Retrouver un devoir sur le poste du collège',
    prompt:
      'Tu as enregistré ton travail il y a 5 minutes dans ton ordinateur, mais tu as oublié dans quel sous-dossier tu l’as mis. Comment le retrouver rapidement ?',
    options: [
      'Utiliser la barre de recherche du gestionnaire de fichiers ou trier par « Date de modification » récente',
      'Tout recommencer à zéro sur un nouveau fichier',
      'Débrancher la prise de l’écran pour réinitialiser la mémoire',
      'Vider la Corbeille pour faire de la place',
    ],
    correctIndex: 0,
    explanation:
      'La recherche par mot-clé ou le tri par date de modification récente affiche tout de suite les derniers fichiers enregistrés et leur dossier.',
  },
  {
    id: 'q-12-7',
    competency: '1.2',
    type: 'qcm',
    context: 'Comparer stockage local et stockage en ligne (cloud)',
    prompt:
      'Quel est le principal avantage du stockage en ligne (cloud / porte-documents de l’ENT) par rapport au disque dur de l’ordinateur de la maison ?',
    options: [
      'Retrouver son fichier aussi bien depuis le collège que depuis chez soi via Internet',
      'Pouvoir ouvrir les fichiers sans jamais avoir de compte ni d’électricité',
      'Rendre automatiquement toutes les photos privées publiques sur Internet',
      'Multiplier par 100 la vitesse du processeur',
    ],
    correctIndex: 0,
    explanation:
      'Le cloud stocke le document sur des serveurs accessibles par Internet, ce qui évite d’oublier sa clé USB à la maison.',
  },
  {
    id: 'q-12-8',
    competency: '1.2',
    type: 'boolean',
    context: 'Protéger ses données sur une clé USB',
    prompt:
      'Vrai ou faux : il vaut mieux cliquer sur « Éjecter » avant de retirer une clé USB pour éviter d’endommager un fichier en cours d’écriture.',
    options: ['Vrai', 'Faux'],
    correctIndex: 0,
    explanation:
      'Vrai ! L’éjection logicielle termine proprement toutes les opérations d’enregistrement en attente avant que tu débranches la clé.',
  },
  {
    id: 'q-12-9',
    competency: '1.2',
    type: 'scenario',
    context: 'Appliquer une règle simple de sauvegarde',
    prompt:
      'Tu travailles depuis trois semaines sur un grand diaporama de technologie. Quelle habitude évite de tout perdre en cas de panne ou de perte de clé USB ?',
    options: [
      'Garder le fichier à deux endroits séparés (sur l’ordinateur ET dans le porte-documents ENT ou sur une clé USB)',
      'Le laisser uniquement sur la clé USB dans sa trousse sans autre copie',
      'Ne jamais appuyer sur Enregistrer avant le tout dernier jour',
      'Le laisser dans la Corbeille pour le cacher',
    ],
    correctIndex: 0,
    explanation:
      'Une vraie sauvegarde signifie avoir au moins deux copies sur deux supports différents : si l’un casse ou est perdu, l’autre reste intact.',
  },
  {
    id: 'q-12-10',
    competency: '1.2',
    type: 'qcm',
    context: 'Comprendre une base de données au collège',
    prompt:
      'Dans le catalogue du CDI (e-sidoc), chaque livre possède un Titre, un Auteur, une Cote et un statut Disponible. Comment appelle-t-on ce système organisé de fiches structurées ?',
    options: [
      'Une base de données',
      'Un fichier image bitmap',
      'Un lecteur audio MP3',
      'Un pare-feu réseau',
    ],
    correctIndex: 0,
    explanation:
      'Une base de données range des milliers de fiches (enregistrements) ayant exactement les mêmes champs (Titre, Auteur, Cote…) pour retrouver un livre en une seconde.',
  },
  {
    id: 'q-12-11',
    competency: '1.2',
    type: 'qcm',
    context: 'Reconnaître l’extension d’un format de données tabulaires',
    prompt:
      'Quelle extension correspond à un fichier de données en tableau simple, très utilisé pour échanger des données entre tableurs et bases de données ?',
    options: ['.csv', '.mp4', '.mp3', '.png'],
    correctIndex: 0,
    explanation:
      'Un fichier .csv (Comma-Separated Values) stocke un tableau de données en texte brut séparées par des virgules ou points-virgules.',
  },
  {
    id: 'q-12-12',
    competency: '1.2',
    type: 'scenario',
    context: 'Gérer le dossier Téléchargements',
    prompt:
      'Ton dossier « Téléchargements » contient 140 fichiers mélangés depuis septembre. Quel est le meilleur réflexe pour faire du tri ?',
    options: [
      'Déplacer les documents utiles dans les bons dossiers de matières et supprimer les vieux fichiers d’installation inutiles',
      'Tout sélectionner et tout supprimer sans regarder ce qu’il y a dedans',
      'Créer un dossier « Téléchargements 2 » et recommencer pareil',
      'Renommer tous les fichiers en « aaa1 », « aaa2 »',
    ],
    correctIndex: 0,
    explanation:
      'On trie « Téléchargements » régulièrement : les fichiers utiles vont dans l’arborescence par matière, et les doublons ou installateurs déjà utilisés sont supprimés.',
  },
  {
    id: 'q-12-13',
    competency: '1.2',
    type: 'boolean',
    context: 'Différence entre copier et créer un raccourci',
    prompt:
      'Vrai ou faux : si tu mets seulement un raccourci (icône avec une petite flèche) sur ta clé USB au lieu du vrai fichier, tu pourras quand même ouvrir ton exposé sur un autre ordinateur.',
    options: ['Vrai', 'Faux'],
    correctIndex: 1,
    explanation:
      'Faux ! Un raccourci n’est qu’un pointeur vers le fichier resté sur le premier ordinateur. Pour l’emmener ailleurs, il faut copier le vrai fichier.',
  },
  {
    id: 'q-12-14',
    competency: '1.2',
    type: 'qcm',
    context: 'Rôle des champs dans un système d’information scolaire',
    prompt:
      'Dans une base de données du CDI, pourquoi sépare-t-on le champ « Auteur » du champ « Titre » et du champ « Année » ?',
    options: [
      'Pour pouvoir trier ou rechercher précisément par auteur, par titre ou par date',
      'Pour rendre le fichier dix fois plus lourd en méga-octets',
      'Pour empêcher les élèves de trouver les bandes dessinées',
      'Uniquement pour changer la couleur du texte',
    ],
    correctIndex: 0,
    explanation:
      'Découper chaque information dans son propre champ permet au logiciel d’effectuer des recherches exactes et des tris rapides.',
  },
  {
    id: 'q-12-15',
    competency: '1.2',
    type: 'order',
    context: 'De l’enregistrement brut au rangement sécurisé',
    prompt:
      'Classe dans l’ordre logique ces 4 étapes pour bien gérer un nouveau devoir important :',
    items: [
      'Créer le dossier de la matière dans son arborescence « College_6e »',
      'Enregistrer le fichier avec un nom clair (ex. Date_Matiere_Sujet_Prenom)',
      'Travailler régulièrement en sauvegardant avec Ctrl + S',
      'Copier une sauvegarde sur un second support (ENT / cloud ou clé USB éjectée proprement)',
    ],
    correctOrder: [0, 1, 2, 3],
    explanation:
      'On prépare le bon dossier, on nomme clairement le document, on sauvegarde pendant le travail puis on sécurise une deuxième copie.',
  },

  // =========================================================================
  // 1.3 TRAITER DES DONNÉES (15 questions)
  // =========================================================================
  {
    id: 'q-13-1',
    competency: '1.3',
    type: 'qcm',
    context: 'Identifier l’adresse d’une cellule dans un tableur',
    prompt:
      'Dans un tableur, comment note-t-on la cellule située à l’intersection de la colonne C et de la ligne 5 ?',
    options: ['C5', '5C', 'C-5', 'L5C3'],
    correctIndex: 0,
    explanation:
      'L’adresse (référence) d’une cellule commence toujours par la lettre de la colonne suivie du numéro de la ligne : C5.',
  },
  {
    id: 'q-13-2',
    competency: '1.3',
    type: 'qcm',
    context: 'Comprendre une plage de cellules',
    prompt:
      'Dans une formule de tableur, que signifie la notation « B2:B7 » ?',
    options: [
      'Toutes les cellules de B2 jusqu’à B7 incluses (B2, B3, B4, B5, B6, B7)',
      'Uniquement les deux cellules B2 et B7',
      'Une division entre B2 et B7',
      'Une erreur de saisie',
    ],
    correctIndex: 0,
    explanation:
      'Les deux points « : » indiquent une plage continue regroupant toutes les cellules comprises entre la première et la dernière.',
  },
  {
    id: 'q-13-3',
    competency: '1.3',
    type: 'scenario',
    context: 'Saisir proprement des données numériques',
    prompt:
      'Tu veux additionner les distances parcourues au cross dans la colonne B. Comment dois-tu saisir les nombres dans les cellules B2 à B10 ?',
    options: [
      'Mettre « Distance (m) » dans l’en-tête B1 et taper uniquement les nombres (ex. 1200) dans B2:B10',
      'Écrire « 1200 mètres environ » dans chaque cellule',
      'Écrire toutes les distances séparées par des virgules dans la seule case B2',
      'Ajouter un point d’exclamation après chaque nombre',
    ],
    correctIndex: 0,
    explanation:
      'Le tableur ne peut calculer que sur de vrais nombres : une seule donnée par cellule, et l’unité placée dans le titre de la colonne (ou en format numérique).',
  },
  {
    id: 'q-13-4',
    competency: '1.3',
    type: 'qcm',
    context: 'Écrire une formule de somme',
    prompt:
      'Quelle formule écrite en B6 additionne automatiquement les valeurs des cellules B2 à B5 ?',
    options: [
      '=SOMME(B2:B5)',
      'SOMME(B2:B5)',
      '=TOTAL(B2+B5)',
      '=MOYENNE(B2:B5)',
    ],
    correctIndex: 0,
    explanation:
      'Toute formule commence par « = », et la fonction « SOMME(plage) » additionne toutes les cellules de B2 à B5. Sans « = », le tableur n’effectue aucun calcul.',
  },
  {
    id: 'q-13-5',
    competency: '1.3',
    type: 'boolean',
    context: 'Avantage des références de cellules dans une formule',
    prompt:
      'Vrai ou faux : si tu écris « =MOYENNE(C2:C6) » au lieu de taper le résultat à la main, la moyenne se recalcule toute seule dès que tu modifies une note dans C4.',
    options: ['Vrai', 'Faux'],
    correctIndex: 0,
    explanation:
      'Vrai ! C’est toute la puissance du tableur : les formules liées aux cellules mettent automatiquement les résultats à jour dès qu’une donnée change.',
  },
  {
    id: 'q-13-6',
    competency: '1.3',
    type: 'qcm',
    context: 'Trouver la plus grande valeur automatiquement',
    prompt:
      'Tu as les températures relevées toute la semaine de D2 à D8. Quelle formule affiche automatiquement la température la plus élevée ?',
    options: [
      '=MAX(D2:D8)',
      '=MIN(D2:D8)',
      '=MOYENNE(D2:D8)',
      '=NB(D2:D8)',
    ],
    correctIndex: 0,
    explanation:
      'La fonction =MAX(plage) renvoie la valeur maximale (la plus grande), tandis que =MIN(plage) renvoie la plus petite.',
  },
  {
    id: 'q-13-7',
    competency: '1.3',
    type: 'scenario',
    context: 'Trier un tableau sans décaler les élèves',
    prompt:
      'Tu as la colonne A avec les prénoms et la colonne B avec les scores. Si tu veux classer du meilleur score au plus bas sans mélanger les prénoms, que fais-tu ?',
    options: [
      'Sélectionner ensemble les colonnes A et B (tout le tableau) puis lancer un tri décroissant sur la colonne B',
      'Sélectionner uniquement la colonne B et la trier toute seule',
      'Tout supprimer et recopier à la main dans l’ordre',
      'Trier la colonne A par ordre alphabétique',
    ],
    correctIndex: 0,
    explanation:
      'Si on trie seulement la colonne B, les prénoms ne bougent pas et chaque élève reçoit le score d’un autre ! Il faut toujours trier tout le tableau ensemble.',
  },
  {
    id: 'q-13-8',
    competency: '1.3',
    type: 'qcm',
    context: 'Différence entre trier et filtrer',
    prompt:
      'Dans le tableau des résultats de tous les élèves de 6e, à quoi sert l’outil « Filtrer » ?',
    options: [
      'À afficher temporairement uniquement les lignes qui répondent à un critère (ex. Classe = 6e A) sans rien effacer',
      'À supprimer définitivement les lignes qui ne t’intéressent pas',
      'À transformer tous les nombres en texte',
      'À changer le nom des onglets',
    ],
    correctIndex: 0,
    explanation:
      'Un filtre masque provisoirement les autres lignes pour analyser une catégorie précise, tout en conservant l’ensemble des données intactes.',
  },
  {
    id: 'q-13-9',
    competency: '1.3',
    type: 'scenario',
    context: 'Choisir le bon graphique : évolution dans le temps',
    prompt:
      'En SVT, tu as mesuré la taille d’une plante tous les 2 jours pendant un mois. Quel type de graphique montre le mieux cette évolution au fil du temps ?',
    options: [
      'Une courbe (graphique en lignes)',
      'Un graphique circulaire (camembert)',
      'Un tableau vide sans axes',
      'Une carte mentale',
    ],
    correctIndex: 0,
    explanation:
      'La courbe (graphique en lignes) est le choix idéal pour suivre une grandeur qui évolue au cours du temps.',
  },
  {
    id: 'q-13-10',
    competency: '1.3',
    type: 'scenario',
    context: 'Choisir le bon graphique : répartition en pourcentages',
    prompt:
      'Pour l’enquête « Comment viennent les élèves de 6e au collège ? » (à pied 40 %, en bus 35 %, à vélo 15 %, en voiture 10 %), quel graphique représente clairement les parts d’un total de 100 % ?',
    options: [
      'Un graphique circulaire (en secteurs)',
      'Un graphique en nuage de points aléatoire',
      'Un graphique sans titre ni légende',
      'Une frise chronologique historique',
    ],
    correctIndex: 0,
    explanation:
      'Le diagramme circulaire (secteurs) montre immédiatement la part de chaque catégorie dans un ensemble dont la somme vaut 100 %.',
  },
  {
    id: 'q-13-11',
    competency: '1.3',
    type: 'qcm',
    context: 'Éléments indispensables d’un graphique lisible',
    prompt:
      'Qu’est-ce qui est obligatoire pour qu’un graphique d’enquête soit compréhensible par le lecteur ?',
    options: [
      'Un titre précis, le nom et l’unité des axes (ou pourcentages) et une légende claire',
      'Au moins 12 couleurs fluo différentes et des effets 3D penchés',
      'Supprimer les chiffres sur les axes pour que ce soit plus joli',
      'Écrire uniquement « Graphique 1 » comme titre',
    ],
    correctIndex: 0,
    explanation:
      'Sans titre clair, unités d’axes et légende, personne ne peut comprendre ce que mesure le graphique.',
  },
  {
    id: 'q-13-12',
    competency: '1.3',
    type: 'boolean',
    context: 'Repérer un graphique trompeur',
    prompt:
      'Vrai ou faux : sur un diagramme en barres, faire démarrer l’axe vertical à 90 au lieu de 0 peut exagérer visuellement une toute petite différence entre deux barres.',
    options: ['Vrai', 'Faux'],
    correctIndex: 0,
    explanation:
      'Vrai ! Un axe tronqué qui ne commence pas à zéro donne l’illusion qu’une barre est 5 fois plus grande qu’une autre alors que l’écart réel est minuscule.',
  },
  {
    id: 'q-13-13',
    competency: '1.3',
    type: 'scenario',
    context: 'Contrôler la vraisemblance d’un résultat',
    prompt:
      'Tu calcules la moyenne de quatre notes sur 20 (11, 14, 15, 12) et le tableur affiche « 52 ». Quelle erreur as-tu sûrement faite ?',
    options: [
      'Tu as utilisé la formule =SOMME(...) au lieu de =MOYENNE(...)',
      'L’ordinateur est cassé pour les nombres pairs',
      'Tu as utilisé un graphique en barres au lieu d’une courbe',
      'Il fallait écrire les notes en lettres',
    ],
    correctIndex: 0,
    explanation:
      '11+14+15+12 = 52 : c’est la somme, pas la moyenne ! Une moyenne doit toujours être comprise entre la note minimale (11) et la note maximale (15).',
  },
  {
    id: 'q-13-14',
    competency: '1.3',
    type: 'qcm',
    context: 'Traiter des données avec une requête ou un formulaire d’enquête',
    prompt:
      'Tu as recueilli 90 réponses à un questionnaire numérique sur les loisirs des 6e. À quoi sert une requête ou un comptage automatique (« NB.SI ») ?',
    options: [
      'À compter et regrouper sans erreur combien d’élèves ont choisi chaque réponse',
      'À modifier les réponses des élèves qui ne te plaisent pas',
      'À effacer les résultats dès que 10 élèves ont répondu',
      'À changer le fond d’écran du CDI',
    ],
    correctIndex: 0,
    explanation:
      'Les fonctions de comptage et requêtes de calcul analysent rapidement des dizaines ou milliers de réponses sans erreur humaine de comptage.',
  },
  {
    id: 'q-13-15',
    competency: '1.3',
    type: 'order',
    context: 'Chaîne complète de traitement de données d’enquête',
    prompt:
      'Remets dans le bon ordre les 4 étapes pour traiter les résultats d’un sondage de classe dans un tableur :',
    items: [
      'Saisir les données proprement (en-têtes sur la ligne 1, une valeur par cellule)',
      'Ajouter des formules automatiques (=SOMME, =MOYENNE) et trier ou filtrer si besoin',
      'Générer le graphique adapté avec titre, unités et axe démarrant à 0',
      'Vérifier la logique des chiffres et rédiger une phrase d’interprétation',
    ],
    correctOrder: [0, 1, 2, 3],
    explanation:
      'On structure d’abord le tableau, on applique formules/tris/filtres, on trace un graphique lisible puis on vérifie et interprète les résultats.',
  },

  // =========================================================================
  // 2.1 INTERAGIR (15 questions)
  // =========================================================================
  {
    id: 'q-21-1',
    competency: '2.1',
    type: 'scenario',
    context: 'Rendre un devoir numérique à un professeur',
    prompt:
      'Tu dois envoyer ton exposé d’histoire en pièce jointe à ta professeure avant vendredi. Quel moyen de communication est le plus adapté ?',
    options: [
      'La messagerie de l’ENT (ou l’e-mail scolaire) avec un objet clair et un texte poli',
      'Un commentaire public sous une vidéo du collège',
      'Un SMS rapide à 23 h 30 disant « tiens mon truc »',
      'Une publication ouverte sur un réseau social de divertissement',
    ],
    correctIndex: 0,
    explanation:
      'La messagerie de l’ENT ou l’e-mail scolaire est conçue pour les échanges formels avec les professeurs, garde une trace claire et gère proprement les pièces jointes.',
  },
  {
    id: 'q-21-2',
    competency: '2.1',
    type: 'qcm',
    context: 'Rédiger un e-mail scolaire clair',
    prompt:
      'Lequel de ces objets d’e-mail aide le mieux ton professeur de SVT à comprendre immédiatement ton message ?',
    options: [
      '6e B — Question sur le schéma de la cellule (Inès Bernard)',
      'Salut !!!',
      'Urgent réponds vite stp',
      'Devoir',
    ],
    correctIndex: 0,
    explanation:
      'Un bon objet précise ta classe, le sujet exact et éventuellement ton nom, sans formule familière ni fausse urgence.',
  },
  {
    id: 'q-21-3',
    competency: '2.1',
    type: 'qcm',
    context: 'Utiliser les champs À, Cc et Cci dans un e-mail',
    prompt:
      'Tu envoies un e-mail d’invitation à 35 parents d’élèves pour la kermesse du collège, sans vouloir montrer les adresses e-mail de chacun à tout le monde. Où mets-tu leurs adresses ?',
    options: [
      'Dans le champ Cci (Copie conforme invisible)',
      'Dans le champ À (Destinataire principal)',
      'Dans le champ Cc (Copie conforme visible)',
      'Dans l’objet du message',
    ],
    correctIndex: 0,
    explanation:
      'Le champ Cci masque les adresses des destinataires entre eux : c’est indispensable pour protéger la vie privée lors d’un envoi groupé.',
  },
  {
    id: 'q-21-4',
    competency: '2.1',
    type: 'scenario',
    context: 'Erreur fréquente avant de cliquer sur « Envoyer »',
    prompt:
      'Tu viens d’écrire « Bonjour Madame, veuillez trouver ci-joint mon devoir » dans ton e-mail. Que dois-tu vérifier impérativement avant de cliquer sur Envoyer ?',
    options: [
      'Que le fichier du devoir a bien été attaché via l’icône trombone et qu’il s’agit de la bonne version',
      'Que le fond de la fenêtre est de couleur rose',
      'Que tu as bien écrit toute la phrase en majuscules',
      'Que tu as cliqué sur « Répondre à tous » pour envoyer aussi à toute la classe',
    ],
    correctIndex: 0,
    explanation:
      'Oublier la pièce jointe annoncée est le piège le plus courant ! Vérifier le trombone et le nom du fichier évite d’avoir à renvoyer un deuxième mail.',
  },
  {
    id: 'q-21-5',
    competency: '2.1',
    type: 'boolean',
    context: 'Utiliser le bouton « Répondre à tous »',
    prompt:
      'Vrai ou Faux : Si ton professeur envoie une information à toute la classe de 6e C et que tu as juste une question personnelle sur ta note, tu dois cliquer sur « Répondre à tous ».',
    options: ['Vrai', 'Faux'],
    correctIndex: 1,
    explanation:
      'C’est faux ! Une question personnelle ne concerne que l’expéditeur : il faut utiliser « Répondre » (et non « Répondre à tous ») pour ne pas inonder la boîte de tes 28 camarades.',
  },
  {
    id: 'q-21-6',
    competency: '2.1',
    type: 'qcm',
    context: 'Règles de politesse et de lisibilité dans un message (nétiquette)',
    prompt:
      'Sur un tchat ou dans un e-mail, que signifie généralement le fait d’écrire une phrase ENTIÈREMENT EN MAJUSCULES ?',
    options: [
      'Que l’on crie ou que l’on est très en colère, ce qui peut paraître agressif',
      'Que le texte est automatiquement traduit en anglais',
      'Que le message est chiffré et plus sécurisé',
      'Que l’on est particulièrement poli et calme',
    ],
    correctIndex: 0,
    explanation:
      'Selon la nétiquette, tout écrire en majuscules équivaut à hurler et rend le texte plus difficile à lire. Utilise minuscules et ponctuation normale.',
  },
  {
    id: 'q-21-7',
    competency: '2.1',
    type: 'scenario',
    context: 'Bonne conduite pendant une visioconférence de classe',
    prompt:
      'Tu rejoins une visioconférence avec 20 élèves et ton professeur. Quel est le tout premier réflexe audio à adopter en arrivant ?',
    options: [
      'Couper ton micro (mode muet) tant que tu n’as pas la parole, et utiliser un casque si possible',
      'Laisser ton micro ouvert au maximum pendant que tu manges un biscuit',
      'Envoyer 15 messages « coucouuuuu » à la seconde dans le tchat',
      'Couper le micro du professeur à sa place',
    ],
    correctIndex: 0,
    explanation:
      'Couper son micro évite les bruits parasites et l’écho pour tout le groupe. On utilise l’icône « Lever la main » pour demander la parole.',
  },
  {
    id: 'q-21-8',
    competency: '2.1',
    type: 'qcm',
    context: 'Demander la parole pendant une visio',
    prompt:
      'Pendant une visioconférence où un camarade présente son exposé, tu veux poser une question sans l’interrompre brutalement. Que fais-tu ?',
    options: [
      'Tu cliques sur le bouton « Lever la main » (ou tu écris poliment ta question dans le tchat quand c’est le moment)',
      'Tu allumes ton micro en criant « STOP j’ai une question ! »',
      'Tu partages ton écran par-dessus son diaporama',
      'Tu raccroches puis tu rappelles cinq fois de suite',
    ],
    correctIndex: 0,
    explanation:
      'L’outil « Lever la main » prévient proprement l’animateur sans couper la parole à la personne qui présente.',
  },
  {
    id: 'q-21-9',
    competency: '2.1',
    type: 'scenario',
    context: 'Choisir entre message écrit, audio et visioconférence',
    prompt:
      'Avec deux camarades, vous devez répéter votre présentation orale d’anglais et voir défiler les diapositives ensemble depuis chez vous à 17 h. Quel outil convient le mieux ?',
    options: [
      'Une visioconférence avec partage d’écran pour voir le diaporama et s’entendre à l’oral',
      'Un e-mail envoyé une fois par semaine sans jamais se parler',
      'Un commentaire anonyme sur un forum public',
      'Un fichier image sans texte envoyé par fax',
    ],
    correctIndex: 0,
    explanation:
      'La visioconférence (communication synchrone avec voix et partage d’écran) permet de répéter un oral en temps réel comme si vous étiez dans la même pièce.',
  },
  {
    id: 'q-21-10',
    competency: '2.1',
    type: 'boolean',
    context: 'Respecter le rythme des autres et le droit à la déconnexion',
    prompt:
      'Vrai ou Faux : Si ton camarade ne répond pas dans les 30 secondes à ton message sur un tchat à 21 h 30, il est correct de lui envoyer dix « ??? Réponds !! » à la suite.',
    options: ['Vrai', 'Faux'],
    correctIndex: 1,
    explanation:
      'C’est faux ! Chacun a le droit de faire autre chose, de se reposer ou de couper ses écrans le soir. Harceler de notifications est impoli.',
  },
  {
    id: 'q-21-11',
    competency: '2.1',
    type: 'qcm',
    context: 'Différence entre champ Cc et champ Cci',
    prompt:
      'Quelle est la différence entre « Cc » (Copie conforme) et « Cci » (Copie conforme invisible) dans un e-mail ?',
    options: [
      'En Cc, tous les destinataires voient les adresses des autres ; en Cci, les adresses restent cachées entre elles',
      'Cc permet d’envoyer des vidéos et Cci uniquement du texte',
      'Cc envoie le message demain et Cci tout de suite',
      'Il n’y a aucune différence entre les deux',
    ],
    correctIndex: 0,
    explanation:
      'Cc met une personne en copie visible par tous ; Cci la met en copie cachée afin de préserver la confidentialité des adresses.',
  },
  {
    id: 'q-21-12',
    competency: '2.1',
    type: 'scenario',
    context: 'Préparer son espace avant d’activer sa caméra en visioconférence',
    prompt:
      'Avant d’allumer ta webcam pour une visioconférence depuis ta chambre ou ton salon, que vérifies-tu ?',
    options: [
      'Que l’arrière-plan est rangé et ne montre ni informations personnelles ni membre de la famille à son insu',
      'Que la fenêtre est ouverte face au soleil pour que ton visage soit tout noir à contre-jour',
      'Que l’adresse de ta maison et ton mot de passe collés au mur sont bien lisibles',
      'Que la caméra filme le plafond plutôt que toi',
    ],
    correctIndex: 0,
    explanation:
      'Soigner le cadrage, la lumière (face à toi, pas dans le dos) et l’arrière-plan protège ta vie privée et celle de ta famille.',
  },
  {
    id: 'q-21-13',
    competency: '2.1',
    type: 'scenario',
    context: 'Réagir à un message suspect reçu d’un camarade',
    prompt:
      'Tu reçois soudain un message d’un copain sur une messagerie avec un lien étrange disant : « Regarde vite ta photo cachée ici !! ». Que fais-tu ?',
    options: [
      'Tu ne cliques pas sur le lien et tu préviens ton copain (et un adulte) par un autre moyen car son compte est peut-être piraté',
      'Tu cliques tout de suite et tu tapes ton mot de passe si le site le demande',
      'Tu transfères ce lien suspect à tous les élèves de ta classe',
      'Tu désinstalles ton navigateur web',
    ],
    correctIndex: 0,
    explanation:
      'Les comptes piratés envoient souvent de faux liens pièges aux amis de la victime. Ne clique jamais sans vérification !',
  },
  {
    id: 'q-21-14',
    competency: '2.1',
    type: 'qcm',
    context: 'Éviter les malentendus à l’écrit',
    prompt:
      'Pourquoi faut-il relire un message écrit (e-mail ou tchat) avec attention avant de l’envoyer à un camarade ou un professeur ?',
    options: [
      'Parce qu’à l’écrit on n’entend pas le ton de la voix : une phrase trop sèche ou une blague mal tournée peut être mal comprise',
      'Parce qu’un message non relu s’efface automatiquement au bout de 5 secondes',
      'Parce que le clavier inverse toutes les lettres après 18 h',
      'Uniquement pour compter le nombre exact de voyelles',
    ],
    correctIndex: 0,
    explanation:
      'À l’écrit, les expressions du visage et le ton amical disparaissent : relire permet d’éviter les malentendus, fautes gênantes et formulations blessantes.',
  },
  {
    id: 'q-21-15',
    competency: '2.1',
    type: 'order',
    context: 'Envoi d’un message officiel sur l’ENT au professeur principal',
    prompt: 'Classe ces 4 étapes dans l’ordre logique pour préparer et envoyer un e-mail scolaire :',
    items: [
      'Relire son texte, vérifier la pièce jointe puis cliquer sur « Envoyer »',
      'Choisir le bon destinataire dans « À » et rédiger un objet court et précis',
      'Écrire une formule de politesse et signer avec son prénom, son nom et sa classe',
      'Saluer poliment puis expliquer sa question ou sa demande en phrases claires',
    ],
    correctOrder: [1, 3, 2, 0],
    explanation:
      'On sélectionne d’abord le destinataire et l’objet, on rédige le corps du message après une salutation, on conclut avec politesse et signature, puis on relit et vérifie la pièce jointe avant d’envoyer.',
  },

  // =========================================================================
  // 2.2 PARTAGER ET PUBLIER (15 questions)
  // =========================================================================
  {
    id: 'q-22-1',
    competency: '2.2',
    type: 'qcm',
    context: 'Comprendre la portée d’une publication en ligne',
    prompt:
      'Quelle est la principale différence entre envoyer un message privé à un ami et publier un article ou un commentaire sur un blog public ?',
    options: [
      'En public, n’importe qui sur Internet peut lire, copier ou enregistrer ton contenu, même si tu l’effaces plus tard',
      'En public, le texte s’efface tout seul au bout de 10 minutes',
      'En privé, le message coûte plus cher en électricité qu’en public',
      'Il n’y a aucune différence : tout le monde voit tes messages privés',
    ],
    correctIndex: 0,
    explanation:
      'Une publication sur un espace public est accessible largement et peut être capturée ou relayée par d’autres : il faut donc réfléchir avant de cliquer sur « Publier ».',
  },
  {
    id: 'q-22-2',
    competency: '2.2',
    type: 'scenario',
    context: 'Rumeur circulant sur les réseaux sociaux',
    prompt:
      'Un camarade t’envoie une image trouvée sur un réseau social qui affirme : « Tous les collèges ferment jeudi prochain à cause d’une nouvelle loi ! ». Que fais-tu avant de la repartager ?',
    options: [
      'Tu vérifies l’auteur, la date et tu contrôles sur une source officielle (ENT, site du ministère ou média sérieux)',
      'Tu la partages tout de suite sur le groupe de classe pour prévenir tout le monde avant de vérifier',
      'Tu la publies sur le blog du collège avec « TROP BIEN !!! »',
      'Tu la crois immédiatement parce que l’image contient de gros titres rouges',
    ],
    correctIndex: 0,
    explanation:
      'Relayer une information non vérifiée propage les fausses nouvelles (infox). Croiser avec une source officielle ou fiable est le réflexe de base.',
  },
  {
    id: 'q-22-3',
    competency: '2.2',
    type: 'qcm',
    context: 'Fonctionnement d’un blog scolaire ou CMS',
    prompt:
      'Dans un CMS (Système de Gestion de Contenu, comme le blog du CDI), à quoi sert le statut « Brouillon » ou « En attente de relecture » ?',
    options: [
      'À rédiger et faire corriger son article par un professeur avant qu’il soit visible par le public',
      'À effacer automatiquement toutes les photos de l’article',
      'À bloquer l’ordinateur des lecteurs',
      'À publier l’article uniquement la nuit pendant 3 secondes',
    ],
    correctIndex: 0,
    explanation:
      'Le brouillon permet de préparer, relire et vérifier les droits des médias avec l’enseignant avant la mise en ligne publique.',
  },
  {
    id: 'q-22-4',
    competency: '2.2',
    type: 'qcm',
    context: 'Indices d’une information peu fiable à ne pas relayer',
    prompt:
      'Lequel de ces indices doit particulièrement t’alerter sur la fiabilité d’un article ou d’un post avant de le partager ?',
    options: [
      'Absence d’auteur identifié, aucune source citée, date absente ou titre choc jouant sur la peur/colère',
      'L’article cite des livres documentaires et est daté de cette semaine',
      'L’article est publié sur le site officiel d’un musée national',
      'L’article comporte des paragraphes structurés avec des illustrations légendées',
    ],
    correctIndex: 0,
    explanation:
      'Les fausses informations manquent souvent d’auteur sérieux, de preuves vérifiables ou cherchent à provoquer une réaction émotionnelle immédiate.',
  },
  {
    id: 'q-22-5',
    competency: '2.2',
    type: 'boolean',
    context: 'Droit à l’image lors d’une publication',
    prompt:
      'Vrai ou Faux : Sur le blog public du collège, tu peux publier librement la photo de trois camarades prise pendant la sortie scolaire sans vérifier s’ils (et leurs parents) sont d’accord.',
    options: ['Vrai', 'Faux'],
    correctIndex: 1,
    explanation:
      'C’est faux ! Même dans un cadre scolaire, le droit à l’image exige l’autorisation écrite des parents (pour les mineurs) et l’accord de la personne photographiée.',
  },
  {
    id: 'q-22-6',
    competency: '2.2',
    type: 'scenario',
    context: 'Laisser un commentaire constructif sous le travail d’un camarade',
    prompt:
      'Tu lis l’article publié par un élève de 6e sur le blog du collège et tu remarques que sa carte est un peu petite pour être lue. Quel commentaire est le plus constructif ?',
    options: [
      '« Super article très clair ! Tu pourrais peut-être agrandir un peu la carte pour qu’on lise mieux les noms de villes. »',
      '« C’est nul on voit rien change tout ton blog. »',
      '« First !! preums !! »',
      'Poster 10 émojis qui pleurent de rire sans rien expliquer',
    ],
    correctIndex: 0,
    explanation:
      'Un commentaire constructif commence par ce qui est réussi, reste poli et donne un conseil précis et utile pour progresser.',
  },
  {
    id: 'q-22-7',
    competency: '2.2',
    type: 'qcm',
    context: 'Utiliser correctement un forum d’entraide en ligne',
    prompt:
      'Avant de créer un nouveau sujet pour poser une question sur un forum informatique ou scolaire, quel est le premier bon réflexe ?',
    options: [
      'Utiliser la barre de recherche du forum pour vérifier si quelqu’un n’a pas déjà posé la même question et obtenu la réponse',
      'Poster cinq fois la même question dans cinq rubriques différentes',
      'Écrire uniquement « AIDEZ-MOI SVP » sans expliquer le problème',
      'Insulter les modérateurs si personne ne répond en 1 minute',
    ],
    correctIndex: 0,
    explanation:
      'Chercher d’abord évite les doublons sur le forum et te fait souvent trouver la solution immédiatement.',
  },
  {
    id: 'q-22-8',
    competency: '2.2',
    type: 'scenario',
    context: 'Citer un article ou une illustration déjà existante',
    prompt:
      'Pour illustrer un billet sur le site du club nature, tu reprends un graphique trouvé sur un site scientifique autorisant le partage (CC BY). Que dois-tu obligatoirement ajouter ?',
    options: [
      'Le nom de l’auteur, le titre/source du document et la licence (crédit)',
      'Ton propre prénom en faisant croire que tu as dessiné le graphique',
      'Rien du tout puisque tu l’as trouvé gratuitement sur Google',
      'Uniquement la couleur dominante du graphique',
    ],
    correctIndex: 0,
    explanation:
      'Même quand une œuvre est librement réutilisable (Creative Commons), citer son créateur et la source est obligatoire et respecte son travail (éviter le plagiat).',
  },
  {
    id: 'q-22-9',
    competency: '2.2',
    type: 'qcm',
    context: 'Rôle de la modération sur les plateformes et blogs',
    prompt:
      'À quoi sert la « modération a priori » activée par le professeur sur les commentaires d’un blog de classe ?',
    options: [
      'À relire et valider chaque commentaire avant qu’il devienne visible publiquement sur la page',
      'À traduire automatiquement le commentaire en chinois',
      'À changer le mot de passe de tous les élèves',
      'À supprimer tout le blog au bout de deux jours',
    ],
    correctIndex: 0,
    explanation:
      'La modération a priori évite que des propos blessants, hors-sujet ou des données personnelles n’apparaissent publiquement sur le site du collège.',
  },
  {
    id: 'q-22-10',
    competency: '2.2',
    type: 'scenario',
    context: 'Réagir face à une publication haineuse ou violente en ligne',
    prompt:
      'Tu vois passer une vidéo contenant des insultes graves contre un camarade sur une plateforme publique. Comment réagis-tu ?',
    options: [
      'Tu ne la partages surtout pas, tu fais une capture pour preuve, tu utilises le bouton « Signaler » et tu préviens un adulte',
      'Tu la repartages à tes amis en écrivant « Regardez comme c’est honteux ! »',
      'Tu commentes en insultant l’auteur encore plus fort',
      'Tu cliques sur « J’aime » pour suivre la suite de la dispute',
    ],
    correctIndex: 0,
    explanation:
      'Partager ou commenter une publication malveillante augmente sa diffusion ! Il faut la signaler et alerter un adulte sans la relayer.',
  },
  {
    id: 'q-22-11',
    competency: '2.2',
    type: 'boolean',
    context: 'Vérifier une vieille information remise en circulation',
    prompt:
      'Vrai ou Faux : Une photo réelle prise il y a cinq ans dans un autre pays peut être republiée aujourd’hui avec une fausse légende pour tromper les internautes.',
    options: ['Vrai', 'Faux'],
    correctIndex: 0,
    explanation:
      'C’est vrai ! Sortir une vraie image de son contexte (autre lieu, autre date) est une technique très fréquente de désinformation. Il faut toujours vérifier la date et l’origine.',
  },
  {
    id: 'q-22-12',
    competency: '2.2',
    type: 'qcm',
    context: 'Comprendre ce qu’est un CMS',
    prompt:
      'Que permet de faire un CMS (Système de Gestion de Contenu, comme WordPress ou l’outil blog de l’ENT) ?',
    options: [
      'Créer, mettre en forme et publier des articles et médias sur un site web sans devoir programmer tout le code à la main',
      'Réparer une prise électrique cassée dans la classe',
      'Bloquer le clavier d’un ordinateur à distance',
      'Augmenter la mémoire RAM de sa tablette',
    ],
    correctIndex: 0,
    explanation:
      'Un CMS fournit une interface simple pour rédiger des pages, ajouter des images, gérer les brouillons et publier sur un site web.',
  },
  {
    id: 'q-22-13',
    competency: '2.2',
    type: 'scenario',
    context: 'Relire son propre texte avant publication publique',
    prompt:
      'Tu as rédigé un compte rendu de la visite du musée pour le site officiel du collège. Que dois-tu vérifier en plus de l’orthographe avant la mise en ligne ?',
    options: [
      'Qu’il n’y a aucune information personnelle sensible (numéro de téléphone, adresse d’élève), que les sources sont citées et que les photos sont autorisées',
      'Que le texte contient au moins 12 couleurs fluo différentes',
      'Que tu as bien mis le mot de passe du Wi-Fi du collège dans l’article',
      'Que le fichier pèse plus de 200 Mo',
    ],
    correctIndex: 0,
    explanation:
      'Avant toute publication publique, on contrôle vie privée, droit à l’image, exactitude des faits, orthographe et citation des sources.',
  },
  {
    id: 'q-22-14',
    competency: '2.2',
    type: 'qcm',
    context: 'Différence entre fait vérifié et opinion personnelle',
    prompt:
      'Dans un article du journal du collège, laquelle de ces deux phrases est un fait vérifiable plutôt qu’une simple opinion ?',
    options: [
      '« Le club éco-délégués a collecté 42 kg de vieux cahiers entre septembre et décembre. »',
      '« La cantine du jeudi est vraiment la meilleure de tout l’univers ! »',
      '« Ce roman d’aventure est franchement trop long pour rien. »',
      '« Tous les élèves préfèrent le mardi au vendredi. »',
    ],
    correctIndex: 0,
    explanation:
      'Un fait repose sur une donnée mesurable et vérifiable ; une opinion exprime un goût ou un jugement personnel (qui doit être présenté comme tel).',
  },
  {
    id: 'q-22-15',
    competency: '2.2',
    type: 'order',
    context: 'Vérifier et publier un billet sur le blog du CDI',
    prompt: 'Ordonne ces 4 étapes du processus de publication responsable sur un blog scolaire :',
    items: [
      'Soumettre l’article pour relecture au professeur documentaliste avant la mise en ligne',
      'Vérifier les faits, citer les sources et demander les autorisations de droit à l’image',
      'Rédiger le brouillon avec un titre clair et des images légendées (avec texte alternatif)',
      'Suivre avec respect les commentaires des lecteurs après publication',
    ],
    correctOrder: [1, 2, 0, 3],
    explanation:
      'On vérifie d’abord informations, sources et droits, on rédige le brouillon illustré dans le CMS, on fait valider par l’enseignant pour publier, puis on reste attentif aux commentaires.',
  },

  // =========================================================================
  // 2.3 COLLABORER (15 questions)
  // =========================================================================
  {
    id: 'q-23-1',
    competency: '2.3',
    type: 'scenario',
    context: 'Co-écrire un dossier d’histoire à trois élèves',
    prompt:
      'Trois élèves doivent rédiger ensemble un dossier sur les châteaux forts depuis chez eux. Quelle méthode évite le mieux les doublons et fichiers perdus ?',
    options: [
      'Créer un document partagé unique dans l’espace cloud du collège (ou pad collaboratif) où chacun travaille dans sa partie',
      'S’envoyer chacun 15 pièces jointes par e-mail nommées « expose_final_v1 », « final_v2 », « final_v3 »',
      'Écrire chacun sur papier puis prendre des photos floues au téléphone',
      'Demander à un seul élève de tout faire pendant que les deux autres regardent',
    ],
    correctIndex: 0,
    explanation:
      'Un document collaboratif unique sur un espace partagé permet de co-éditer au même endroit sans mélanger plusieurs versions concurrentes.',
  },
  {
    id: 'q-23-2',
    competency: '2.3',
    type: 'qcm',
    context: 'Régler les permissions de partage sur un document en ligne',
    prompt:
      'Tu veux que ta professeure puisse relire ton brouillon et noter des conseils dans la marge sans modifier directement ton texte. Quel droit d’accès lui attribues-tu ?',
    options: [
      'Peut commenter (ou Mode Suggestion)',
      'Propriétaire unique avec suppression totale',
      'Lien public « Tout Internet peut modifier »',
      'Aucun partage',
    ],
    correctIndex: 0,
    explanation:
      'Le droit « Peut commenter » (ou « Suggestion ») permet d’écrire des remarques utiles dans la marge tout en gardant le texte d’origine intact.',
  },
  {
    id: 'q-23-3',
    competency: '2.3',
    type: 'scenario',
    context: 'Désaccord sur un paragraphe dans un document partagé',
    prompt:
      'Tu relis la partie rédigée par ton camarade sur le document partagé et tu penses qu’une date est inexacte. Quelle est la bonne attitude collaborative ?',
    options: [
      'Sélectionner la date et ajouter un « Commentaire » poli (ou utiliser le mode Suggestion) pour en discuter avec lui',
      'Tout effacer en silence sans rien dire',
      'Supprimer le camarade de la liste des partages pour travailler seul',
      'Écrire en gros lettres rouges « FAUX NUL » au milieu de sa page',
    ],
    correctIndex: 0,
    explanation:
      'Collaborer dans le respect consiste à utiliser les commentaires ou le suivi des modifications pour proposer une amélioration sans effacer le travail d’autrui sans accord.',
  },
  {
    id: 'q-23-4',
    competency: '2.3',
    type: 'qcm',
    context: 'Réparer une suppression accidentelle dans un éditeur en ligne',
    prompt:
      'Catastrophe : un coéquipier vient d’effacer par erreur deux pages complètes de votre exposé collaboratif et a fermé l’onglet ! Comment tout récupérer ?',
    options: [
      'Ouvrir « Historique des versions » et restaurer la version enregistrée juste avant la suppression',
      'Tout retaper de mémoire depuis la première ligne',
      'Changer d’ordinateur dans une autre salle',
      'Renommer le fichier en .jpg',
    ],
    correctIndex: 0,
    explanation:
      'Les éditeurs collaboratifs en ligne conservent un historique détaillé des versions horodatées avec le nom de chaque auteur : on peut revenir en arrière en quelques clics.',
  },
  {
    id: 'q-23-5',
    competency: '2.3',
    type: 'boolean',
    context: 'Co-édition en direct (synchrone)',
    prompt:
      'Vrai ou Faux : Dans un éditeur collaboratif en ligne, plusieurs élèves peuvent travailler en même temps sur le même document et voir chacun leurs curseurs de couleur différente.',
    options: ['Vrai', 'Faux'],
    correctIndex: 0,
    explanation:
      'C’est vrai ! Chaque participant connecté dispose d’un curseur coloré avec son nom ou pseudo, ce qui permet d’écrire simultanément sans se gêner.',
  },
  {
    id: 'q-23-6',
    competency: '2.3',
    type: 'qcm',
    context: 'Comprendre le « suivi des modifications »',
    prompt:
      'Dans un traitement de texte, à quoi sert la fonction « Suivi des modifications » (ou « Enregistrer les modifications ») ?',
    options: [
      'À afficher en couleur chaque mot ajouté ou supprimé afin que l’équipe puisse ensuite « Accepter » ou « Refuser » chaque changement',
      'À modifier automatiquement la couleur de fond toutes les minutes',
      'À empêcher d’enregistrer le document sur une clé USB',
      'À compter le nombre d’heures passées sur Internet',
    ],
    correctIndex: 0,
    explanation:
      'Le suivi des modifications garde une trace transparente de toutes les relectures et laisse le dernier mot au groupe ou à l’auteur.',
  },
  {
    id: 'q-23-7',
    competency: '2.3',
    type: 'scenario',
    context: 'Diffuser le document terminé aux autres élèves de la classe',
    prompt:
      'Votre fiche de révision collaborative est terminée et relue. Vous voulez que tous les élèves de 6e puissent la consulter sans risquer qu’un élève modifie ou efface une phrase par mégarde. Quel droit donnez-vous à la classe ?',
    options: [
      'Lecture seule (Peut consulter)',
      'Édition complète (Peut modifier)',
      'Droits d’administrateur pour tout le monde',
      'Suppression du document pour tout le monde',
    ],
    correctIndex: 0,
    explanation:
      'Le droit « Lecture seule » protège le document final contre toute modification involontaire tout en permettant sa consultation et son impression.',
  },
  {
    id: 'q-23-8',
    competency: '2.3',
    type: 'qcm',
    context: 'Nommer manuellement des versions quand on travaille hors ligne',
    prompt:
      'Si tu dois enregistrer plusieurs copies successives d’un projet hors ligne sur une clé USB, quelle convention de nommage est la plus claire pour ton groupe ?',
    options: [
      'Expose_Volcans_v1_Leo.odt, puis Expose_Volcans_v2_relecture.odt',
      'Sans titre.odt, Sans titre (1).odt, azerty.odt',
      'VRAI_FINAL_DEFINITIF_DERNIER_2.odt',
      'Document_du_mardi.odt à écraser chaque jour sans numéro',
    ],
    correctIndex: 0,
    explanation:
      'Indiquer le sujet, le numéro de version (`v1`, `v2`) et l’auteur ou l’étape permet à toute l’équipe de reconnaître instantanément le dernier fichier.',
  },
  {
    id: 'q-23-9',
    competency: '2.3',
    type: 'scenario',
    context: 'Répartir le travail d’un projet de technologie en groupe',
    prompt:
      'Vous êtes quatre sur un projet qui dure trois semaines. Quel outil numérique aide le mieux à savoir chaque jour qui fait quoi et ce qui est déjà fini ?',
    options: [
      'Un tableau partagé de suivi des tâches (Tâche / Responsable / Date limite / État : À faire, En cours, Terminé)',
      'Tout garder uniquement dans sa tête sans rien noter',
      'Écrire toutes les idées en vrac dans un seul énorme paragraphe sans titre',
      'Attendre la veille au soir pour se répartir les rôles',
    ],
    correctIndex: 0,
    explanation:
      'Un tableau partagé simple (Kanban ou tableur de suivi) rend visibles l’avancement et les responsabilités de chacun.',
  },
  {
    id: 'q-23-10',
    competency: '2.3',
    type: 'boolean',
    context: 'Sécurité des liens de partage collaboratif',
    prompt:
      'Vrai ou Faux : Activer « Toute personne possédant le lien peut modifier » et copier ce lien sur un forum public est une bonne façon de faire travailler son binôme de 6e.',
    options: ['Vrai', 'Faux'],
    correctIndex: 1,
    explanation:
      'C’est faux ! N’importe quel inconnu tombant sur ce lien pourrait effacer votre travail ou écrire des contenus inappropriés. Invite nommément uniquement les comptes de ton groupe.',
  },
  {
    id: 'q-23-11',
    competency: '2.3',
    type: 'scenario',
    context: 'Travail hors ligne et risque de conflit de versions',
    prompt:
      'Tu n’as pas Internet ce week-end, alors que ton camarade va continuer à modifier votre diaporama partagé en ligne. Que fais-tu pour éviter un conflit de version ?',
    options: [
      'Tu rédiges uniquement ta partie sur un fichier séparé et tu préviens ton camarade, puis tu l’intègres dans le document commun dès que tu retrouves Internet',
      'Tu télécharges tout le diaporama et lundi tu écrases tout ce que ton camarade a fait ce week-end',
      'Tu demandes à ton camarade de supprimer son compte ENT',
      'Tu changes le titre de toutes ses diapositives',
    ],
    correctIndex: 0,
    explanation:
      'Travailler temporairement sur ta propre section à part puis l’intégrer ensemble évite d’écraser les modifications faites en ligne entre-temps.',
  },
  {
    id: 'q-23-12',
    competency: '2.3',
    type: 'qcm',
    context: 'Gérer les commentaires une fois une erreur corrigée',
    prompt:
      'Dans un document collaboratif, ton camarade a laissé un commentaire « Pense à ajouter la légende sous la photo ». Tu viens d’ajouter la légende. Que fais-tu du commentaire ?',
    options: [
      'Tu cliques sur « Résoudre » (ou tu réponds « Fait ! » avant de le clore) pour garder la marge propre',
      'Tu supprimes toute la photo pour faire disparaître le commentaire',
      'Tu crées 5 nouveaux commentaires vides à côté',
      'Tu passes le document en noir sur fond noir',
    ],
    correctIndex: 0,
    explanation:
      'Marquer un commentaire comme « Résolu » garde une trace dans l’historique tout en nettoyant les remarques déjà traitées.',
  },
  {
    id: 'q-23-13',
    competency: '2.3',
    type: 'scenario',
    context: 'Harmoniser un document écrit à plusieurs mains',
    prompt:
      'À la fin de votre rédaction à trois sur le document partagé, une partie est écrite en Comic Sans bleu et une autre en Arial vert. Quelle dernière étape collaborative rend le dossier impeccable ?',
    options: [
      'Désigner un relecteur final qui applique les mêmes styles de titres et la même police à tout le document avant l’export PDF',
      'Laisser trois styles différents pour montrer qui a écrit quoi',
      'Tout mettre en italique gris très clair',
      'Imprimer deux pages sur trois seulement',
    ],
    correctIndex: 0,
    explanation:
      'Une relecture d’harmonisation (polices, styles Titre 1 / Titre 2, orthographe) donne de la cohérence à un travail collectif.',
  },
  {
    id: 'q-23-14',
    competency: '2.3',
    type: 'qcm',
    context: 'Avantage du cloud scolaire (ENT / Nextcloud) pour collaborer',
    prompt:
      'Pourquoi utiliser l’espace partagé officiel de l’ENT ou d’un cloud éducatif recommandé par le collège pour vos documents de groupe ?',
    options: [
      'Parce que tous les élèves de la classe y ont déjà accès, que les versions sont sauvegardées et que les données restent protégées dans un cadre scolaire',
      'Parce qu’il permet d’afficher des publicités entre chaque paragraphe',
      'Parce qu’il supprime automatiquement les documents tous les vendredis',
      'Parce qu’il oblige chaque élève à payer un abonnement mensuel',
    ],
    correctIndex: 0,
    explanation:
      'L’ENT ou le cloud académique respecte les données personnelles des élèves et permet de partager directement avec les camarades et professeurs.',
  },
  {
    id: 'q-23-15',
    competency: '2.3',
    type: 'order',
    context: 'Réaliser un exposé collaboratif en groupe de 3',
    prompt: 'Ordonne ces 4 étapes de collaboration dans le bon ordre logique :',
    items: [
      'Relire ensemble avec les commentaires/suggestions puis exporter en PDF en lecture seule',
      'Créer un document partagé dans le dossier de l’ENT et donner le droit « Édition » aux 3 membres',
      'Répartir les parties et les échéances dans un tableau de tâches commun',
      'Rédiger chacun sa partie dans le document commun en utilisant le suivi des modifications pour se corriger',
    ],
    correctOrder: [1, 2, 3, 0],
    explanation:
      'On crée d’abord l’espace partagé avec les bons droits, on répartit les rôles, on co-écrit et relit via commentaires/suggestions, puis on finalise et partage en lecture seule ou PDF.',
  },

  // =========================================================================
  // 2.4 S'INSÉRER DANS LE MONDE NUMÉRIQUE (15 questions)
  // =========================================================================
  {
    id: 'q-24-1',
    competency: '2.4',
    type: 'qcm',
    context: 'Comprendre ce qu’est l’identité numérique',
    prompt:
      'De quels éléments est composée ton « identité numérique » sur Internet ?',
    options: [
      'De ce que tu publies volontairement, des traces techniques enregistrées par les sites et de ce que les autres publient à ton sujet',
      'Uniquement de ton numéro de carte de cantine au collège',
      'Seulement du fond d’écran de ton téléphone',
      'Uniquement de tes résultats en course à pied en EPS',
    ],
    correctIndex: 0,
    explanation:
      'L’identité numérique rassemble tes traces volontaires (profil, posts), tes traces involontaires (cookies, clics) et les traces laissées par d’autres (photos de groupe, résultats publiés).',
  },
  {
    id: 'q-24-2',
    competency: '2.4',
    type: 'scenario',
    context: 'Identifier une trace numérique laissée par d’autres',
    prompt:
      'Ton club de basket publie sur son site web la photo de l’équipe victorieuse avec ton prénom et ton nom en légende. De quel type de trace s’agit-il ?',
    options: [
      'D’une trace laissée par d’autres personnes (trace subie ou héritée) qui participe à ton identité numérique',
      'D’un fichier temporaire invisible dans la Corbeille',
      'D’une panne du vidéoprojecteur',
      'D’une trace qui disparaît automatiquement au bout de 24 heures',
    ],
    correctIndex: 0,
    explanation:
      'Même sans rien poster soi-même, d’autres personnes (associations, amis, journal local) peuvent créer des traces publiques liées à ton nom.',
  },
  {
    id: 'q-24-3',
    competency: '2.4',
    type: 'qcm',
    context: 'Choisir un pseudonyme sûr et sérieux',
    prompt:
      'Tu crées un compte sur un jeu en ligne ou un forum de passionnés accessible à des inconnus. Quel pseudonyme est le plus adapté pour protéger ta vie privée et ton image ?',
    options: [
      'CometeBleue_42 (original, neutre et sans donnée personnelle)',
      'EmmaMartin_6C_Toulouse_2014',
      'MonAdresse_12RueDesLilas',
      'Un mot vulgaire ou moqueur contre un camarade',
    ],
    correctIndex: 0,
    explanation:
      'Un bon pseudonyme sur un espace public est respectueux et ne révèle ni ton nom réel, ni ta classe, ni ta ville, ni ton année de naissance.',
  },
  {
    id: 'q-24-4',
    competency: '2.4',
    type: 'boolean',
    context: 'Anonymat et responsabilité face à la loi',
    prompt:
      'Vrai ou Faux : Utiliser un pseudonyme sur un réseau ou un forum empêche totalement la police ou la justice d’identifier l’auteur en cas d’insultes graves ou de harcèlement.',
    options: ['Vrai', 'Faux'],
    correctIndex: 1,
    explanation:
      'C’est faux ! Un pseudonyme te protège des regards inconnus, mais n’offre jamais d’impunité légale : la justice peut remonter jusqu’au titulaire de la connexion.',
  },
  {
    id: 'q-24-5',
    competency: '2.4',
    type: 'scenario',
    context: 'Surveiller et piloter son e-réputation',
    prompt:
      'Comment vérifier ce qu’un inconnu, un futur maître de stage ou un lycée peut découvrir à ton sujet en tapant ton nom sur Internet ?',
    options: [
      'Rechercher de temps en temps ton prénom et ton nom sur un moteur de recherche (en navigation privée, avec un parent) et faire le tri dans tes anciens profils',
      'Ne jamais regarder et poster encore plus de photos en mode public',
      'Changer d’écran d’ordinateur',
      'Écrire ton mot de passe sur ta page d’accueil',
    ],
    correctIndex: 0,
    explanation:
      'Vérifier son propre nom (« ego-surfing » accompagné d’un parent) permet de repérer d’anciennes informations indésirables et de garder le contrôle de son image.',
  },
  {
    id: 'q-24-6',
    competency: '2.4',
    type: 'qcm',
    context: 'Adapter sa présentation selon le contexte',
    prompt:
      'Dans quel espace numérique dois-tu utiliser ton vrai prénom et ton vrai nom plutôt qu’un pseudonyme fantaisiste ?',
    options: [
      'Sur l’ENT du collège ou pour envoyer un devoir à ton professeur',
      'Dans un jeu vidéo multijoueur face à des inconnus',
      'Dans les commentaires d’une vidéo de jeux sur YouTube',
      'Sur un forum public de bricolage',
    ],
    correctIndex: 0,
    explanation:
      'Sur les plateformes officielles et scolaires (ENT, messagerie d’établissement), ton identité réelle permet à tes enseignants et camarades de te reconnaître.',
  },
  {
    id: 'q-24-7',
    competency: '2.4',
    type: 'qcm',
    context: 'Liberté d’expression et limites légales en ligne',
    prompt:
      'Que signifie la liberté d’expression sur Internet en France ?',
    options: [
      'On a le droit d’exprimer son opinion avec respect, mais la loi interdit les injures, la diffamation, les propos haineux et le cyberharcèlement',
      'On a le droit de tout dire, y compris insulter ou menacer quelqu’un si on met « humour » à la fin',
      'Seuls les adultes de plus de 40 ans ont le droit d’écrire sur Internet',
      'Il est interdit de donner un avis différent sur un film ou un livre',
    ],
    correctIndex: 0,
    explanation:
      'La liberté d’expression est un droit précieux qui s’exerce dans le respect des personnes et de la loi.',
  },
  {
    id: 'q-24-8',
    competency: '2.4',
    type: 'scenario',
    context: 'Connaître le droit à l’effacement (droit à l’oubli)',
    prompt:
      'Une ancienne page publique d’un site affiche encore une vieille photo de toi que tu ne veux plus voir apparaître dans les résultats de recherche. Quel droit légal (RGPD) tes parents peuvent-ils exercer pour toi ?',
    options: [
      'Le droit à l’effacement (droit à l’oubli), en demandant la suppression au responsable du site puis à la CNIL si besoin',
      'Le droit de pirater le serveur du site web',
      'Le droit d’impression illimitée',
      'Aucun droit n’existe dès qu’une photo est mise en ligne',
    ],
    correctIndex: 0,
    explanation:
      'En Europe (RGPD), toute personne — et particulièrement les mineurs — dispose d’un droit à l’effacement de ses données personnelles et photos.',
  },
  {
    id: 'q-24-9',
    competency: '2.4',
    type: 'boolean',
    context: 'Impact à long terme de la présence en ligne',
    prompt:
      'Vrai ou Faux : Des messages moqueurs ou des photos gênantes publiés en mode public au collège peuvent nuire plusieurs années plus tard lors d’une recherche de stage, d’école ou d’emploi.',
    options: ['Vrai', 'Faux'],
    correctIndex: 0,
    explanation:
      'C’est vrai ! Beaucoup d’établissements ou d’employeurs consultent ce qui est public en ligne. Construire dès le collège une présence propre et positive te protège.',
  },
  {
    id: 'q-24-10',
    competency: '2.4',
    type: 'scenario',
    context: 'Agir en citoyen positif dans le monde numérique',
    prompt:
      'Quelle action montre une participation citoyenne positive et utile d’un élève de 6e sur Internet ?',
    options: [
      'Participer avec sa classe à la rédaction d’un article vérifié sur Vikidia ou relayer les actions de tri des éco-délégués sur le site du collège',
      'Créer de faux comptes pour voter 20 fois au sondage de la radio locale',
      'Poster des rumeurs sur les professeurs pour amuser ses abonnés',
      'Copier les devoirs tout faits sur un forum sans rien apprendre',
    ],
    correctIndex: 0,
    explanation:
      'Contribuer à un projet culturel, solidaire ou éducatif vérifié développe tes compétences citoyennes et valorise ton parcours.',
  },
  {
    id: 'q-24-11',
    competency: '2.4',
    type: 'qcm',
    context: 'Organisme de protection des données en France',
    prompt:
      'Quel organisme public français veille sur la protection de nos données personnelles et de notre vie privée numérique ?',
    options: [
      'La CNIL (Commission nationale de l’informatique et des libertés)',
      'La fédération internationale de tennis de table',
      'Le constructeur de ton écran d’ordinateur',
      'Un créateur anonyme de vidéos de jeux',
    ],
    correctIndex: 0,
    explanation:
      'La CNIL informe les citoyens (y compris les collégiens avec des guides dédiés) et sanctionne les sites qui ne respectent pas le RGPD.',
  },
  {
    id: 'q-24-12',
    competency: '2.4',
    type: 'scenario',
    context: 'Traces involontaires lors de la navigation',
    prompt:
      'Tu n’as rien publié aujourd’hui sur ton téléphone, pourtant des publicités pour des chaussures de foot apparaissent partout après tes recherches. Comment est-ce possible ?',
    options: [
      'À cause de tes traces involontaires (historique de clics et cookies publicitaires qui suivent ta navigation)',
      'Parce que ta souris lit dans tes pensées',
      'Parce que ton camarade a imprimé une affiche',
      'Parce que l’écran a été nettoyé ce matin',
    ],
    correctIndex: 0,
    explanation:
      'Nos recherches et clics laissent des traces techniques involontaires utilisées pour le ciblage publicitaire si l’on ne refuse pas les cookies traceurs.',
  },
  {
    id: 'q-24-13',
    competency: '2.4',
    type: 'qcm',
    context: 'Construire une présence en ligne positive dès le collège',
    prompt:
      'Qu’appelle-t-on « soigner sa présence en ligne positive » ?',
    options: [
      'Garder sa vie privée protégée tout en mettant en avant, quand on publie, des projets sérieux et valorisants (exposés, journal scolaire, club)',
      'Poster 50 selfies publics par jour pour avoir le plus d’abonnés inconnus possible',
      'Supprimer tous les navigateurs web de tous les ordinateurs',
      'Écrire uniquement dans des groupes secrets sans jamais rien créer',
    ],
    correctIndex: 0,
    explanation:
      'Maîtriser sa présence en ligne, ce n’est pas disparaître d’Internet : c’est choisir ce qu’on montre en public (qualité, respect, projets) et ce qu’on garde privé.',
  },
  {
    id: 'q-24-14',
    competency: '2.4',
    type: 'scenario',
    context: 'Réagir quand un ami te mentionne (tag) sur une photo gênante',
    prompt:
      'Un camarade vient de publier une photo de toi grimace en gros plan sur un compte public en ajoutant ton prénom et ton nom. Que fais-tu ?',
    options: [
      'Tu lui demandes calmement de retirer la photo (et ton identification), et si besoin tu signales et demandes l’aide de tes parents',
      'Tu prends une photo encore plus embarrassante de lui pour te venger en public',
      'Tu laisses faire en pensant que tu n’as aucun droit sur ton image',
      'Tu likes la photo pour ne pas paraître vexé',
    ],
    correctIndex: 0,
    explanation:
      'Tu as le droit de refuser qu’une image de toi soit publiée : demander calmement le retrait puis faire appel aux parents/modérateurs est la démarche citoyenne et efficace.',
  },
  {
    id: 'q-24-15',
    competency: '2.4',
    type: 'order',
    context: 'Prendre en main son identité numérique de collégien responsable',
    prompt: 'Ordonne ces 4 actions dans l’ordre logique pour maîtriser ta présence en ligne :',
    items: [
      'Contribuer positivement à des projets valorisants (journal du collège, projets citoyens) dans le respect de la loi',
      'Rechercher son nom avec un parent pour faire le bilan des traces déjà publiques',
      'Adapter ses comptes (nom réel sur l’ENT scolaire, pseudonyme neutre et réglages privés sur les loisirs)',
      'Demander l’effacement ou la mise en privé des anciennes publications gênantes ou non autorisées',
    ],
    correctOrder: [1, 3, 2, 0],
    explanation:
      'On commence par faire l’état des lieux des traces existantes, on nettoie ou sécurise ce qui pose problème, on règle proprement pseudos et confidentialité selon les contextes, puis on participe positivement.',
  },

  // =========================================================================
  // 3.1 DÉVELOPPER DES DOCUMENTS TEXTUELS (15 questions)
  // =========================================================================
  {
    id: 'q-31-1',
    competency: '3.1',
    type: 'qcm',
    context: 'Exposé d’histoire sur l’Égypte antique',
    prompt:
      'Pour que les titres de tes parties se distinguent clairement et permettent de créer un sommaire automatique, que dois-tu faire ?',
    options: [
      'Appliquer les styles de titres du logiciel (Titre 1, Titre 2…)',
      'Écrire les titres tout en majuscules avec une couleur différente à chaque fois',
      'Souligner tous les titres et ajouter trois points d’exclamation',
      'Changer simplement la taille de police à la main à chaque page',
    ],
    correctIndex: 0,
    explanation:
      'Les styles de titres (Titre 1, Titre 2…) créent une vraie hiérarchie logique dans le document : le logiciel reconnaît la structure et peut générer un sommaire automatiquement.',
  },
  {
    id: 'q-31-2',
    competency: '3.1',
    type: 'boolean',
    context: 'Mise en forme d’une fiche de révision en français',
    prompt:
      'Vrai ou Faux : Sur un document lu à l’écran, souligner tous les mots importants est la meilleure façon de les mettre en valeur.',
    options: ['Vrai', 'Faux'],
    correctIndex: 1,
    explanation:
      'C’est faux ! Sur un écran ou une page web, le soulignement fait penser à un lien cliquable. Il vaut mieux utiliser le gras avec modération pour les mots-clés.',
  },
  {
    id: 'q-31-3',
    competency: '3.1',
    type: 'scenario',
    context: 'Préparation d’un exposé oral de 4 minutes en géographie',
    prompt:
      'Tu dois présenter devant la classe la ville de Tokyo à l’oral, avec quelques photos et mots-clés projetés au tableau. Quel outil est le plus adapté ?',
    options: [
      'Un logiciel de présentation (diaporama)',
      'Un tableur avec des formules de calcul',
      'Un long texte de 4 pages rédigé dans un traitement de texte',
      'Un éditeur audio pour enregistrer la musique de fond',
    ],
    correctIndex: 0,
    explanation:
      'Le diaporama (Impress, PowerPoint…) est conçu pour accompagner un oral : quelques mots-clés lisibles de loin et de grandes illustrations, sans noyer le public sous des phrases longues.',
  },
  {
    id: 'q-31-4',
    competency: '3.1',
    type: 'order',
    context: 'Organisation d’un dossier documentaire sur l’eau au CDI',
    prompt:
      'Remets ces éléments du haut vers le bas pour respecter une bonne hiérarchie documentaire :',
    items: [
      'Sous-titre de partie (Titre 2 : « Le trajet de la pluie »)',
      'Titre principal du dossier (Titre : « Le cycle de l’eau »)',
      'Liste à puces détaillant les 3 étapes clés',
      'Titre de grande partie (Titre 1 : « 1. Les sources d’eau »)',
    ],
    correctOrder: [1, 3, 0, 2],
    explanation:
      'On part toujours du plus général vers le plus précis : d’abord le Titre principal du document, puis le Titre 1 (grande partie), ensuite le Titre 2 (sous-partie) et enfin la liste à puces qui détaille le contenu.',
  },
  {
    id: 'q-31-5',
    competency: '3.1',
    type: 'qcm',
    context: 'Rédaction d’un compte-rendu de sortie en SVT',
    prompt:
      'Combien de polices de caractères différentes est-il conseillé d’utiliser dans un même devoir pour qu’il reste clair et agréable à lire ?',
    options: [
      '1 ou 2 polices maximum (une pour les titres, une pour le texte)',
      'Au moins 5 polices différentes pour montrer qu’on sait utiliser le logiciel',
      'Une police différente à chaque nouveau paragraphe',
      'Uniquement des polices fantaisies difficiles à déchiffrer',
    ],
    correctIndex: 0,
    explanation:
      'Limiter le document à 1 ou 2 polices lisibles donne une allure soignée et évite de fatiguer les yeux du lecteur.',
  },
  {
    id: 'q-31-6',
    competency: '3.1',
    type: 'scenario',
    context: 'Révision d’un chapitre d’histoire sur la Grèce antique',
    prompt:
      'Tu veux rassembler toutes tes idées de manière visuelle avec des branches qui partent d’un mot central avant de rédiger ton exposé. Quel outil choisis-tu ?',
    options: [
      'Une carte mentale (mind map)',
      'Un logiciel de montage vidéo',
      'Un lecteur de musique',
      'Un logiciel de retouche photo',
    ],
    correctIndex: 0,
    explanation:
      'La carte mentale permet d’organiser visuellement ses idées en arborescence autour d’un thème central avant de passer à la rédaction.',
  },
  {
    id: 'q-31-7',
    competency: '3.1',
    type: 'boolean',
    context: 'Article pour le blog du club lecture',
    prompt:
      'Vrai ou Faux : Écrire tout un paragraphe en MAJUSCULES facilite la lecture sur un écran.',
    options: ['Vrai', 'Faux'],
    correctIndex: 1,
    explanation:
      'C’est faux ! Les lettres en majuscules ont toutes la même hauteur, ce qui ralentit l’œil et donne l’impression de crier. Garde les majuscules pour le début des phrases et les noms propres.',
  },
  {
    id: 'q-31-8',
    competency: '3.1',
    type: 'qcm',
    context: 'Rédaction d’une fiche de lecture en français',
    prompt:
      'Dans un texte en français, à quoi sert principalement la mise en forme italique ?',
    options: [
      'À indiquer le titre d’un livre, d’un film ou un mot étranger',
      'À écrire les adresses e-mail en plus gros',
      'À remplacer la ponctuation à la fin des phrases',
      'À décorer les marges de la page',
    ],
    correctIndex: 0,
    explanation:
      'L’italique est une mise en forme utile qui signale les titres d’œuvres (ex. Le Petit Prince) ou les mots issus d’une autre langue.',
  },
  {
    id: 'q-31-9',
    competency: '3.1',
    type: 'scenario',
    context: 'Journal du collège publié sur l’ENT',
    prompt:
      'Tu veux publier une interview du principal avec des liens cliquables vers la page du club sport et celle du CDI. Quel type de document produis-tu ?',
    options: [
      'Une page web ou un article sur l’ENT',
      'Une feuille imprimée sans aucun lien',
      'Une diapositive unique remplie de petits caractères',
      'Un fichier son sans texte',
    ],
    correctIndex: 0,
    explanation:
      'La page web (ou l’article sur l’ENT) est faite pour la lecture en ligne et permet d’insérer des liens hypertextes cliquables pour naviguer entre les pages.',
  },
  {
    id: 'q-31-10',
    competency: '3.1',
    type: 'qcm',
    context: 'Préparation d’une recette en cours d’anglais',
    prompt:
      'Tu dois présenter une liste de 6 ingrédients et les 5 étapes de la recette. Quelle mise en forme rend la lecture la plus rapide ?',
    options: [
      'Une liste à puces pour les ingrédients et une liste numérotée pour les étapes',
      'Un seul bloc de texte sans retour à la ligne',
      'Des mots séparés par vingt espaces tapés à la main',
      'Du texte jaune clair sur fond blanc',
    ],
    correctIndex: 0,
    explanation:
      'Les puces conviennent aux éléments sans ordre précis (ingrédients), tandis que la liste numérotée indique clairement l’ordre chronologique des étapes.',
  },
  {
    id: 'q-31-11',
    competency: '3.1',
    type: 'boolean',
    context: 'Mise en page d’un dossier de technologie',
    prompt:
      'Vrai ou Faux : Pour centrer un titre, il vaut mieux appuyer 25 fois sur la barre d’espace plutôt que d’utiliser le bouton « Centrer » du logiciel.',
    options: ['Vrai', 'Faux'],
    correctIndex: 1,
    explanation:
      'C’est faux ! Mettre plein d’espaces à la main casse l’alignement dès qu’on change la taille du texte ou qu’on ouvre le fichier ailleurs. Utilise toujours les boutons d’alignement ou les styles.',
  },
  {
    id: 'q-31-12',
    competency: '3.1',
    type: 'qcm',
    context: 'Rédaction d’un rapport d’expérience en physique-chimie',
    prompt:
      'Quelle combinaison de couleurs assure la meilleure lisibilité pour du texte courant ?',
    options: [
      'Un texte sombre (noir ou gris très foncé) sur un fond clair (blanc ou cassé)',
      'Un texte gris clair sur un fond blanc',
      'Un texte bleu vif sur un fond rouge vif',
      'Un texte vert fluo sur une photo très chargée',
    ],
    correctIndex: 0,
    explanation:
      'Un fort contraste entre le texte et le fond (texte très sombre sur fond uni clair) permet à tout le monde, y compris aux personnes ayant des difficultés visuelles, de lire sans effort.',
  },
  {
    id: 'q-31-13',
    competency: '3.1',
    type: 'scenario',
    context: 'Travail de rédaction d’un conte en français',
    prompt:
      'Tu as écrit 3 pages d’histoire et tu veux passer à la page suivante pour écrire la fin sans ajouter 30 appuis sur la touche Entrée. Que dois-tu insérer ?',
    options: [
      'Un saut de page (Ctrl + Entrée)',
      'Une trentaine de lignes vides avec la touche Entrée',
      'Une image blanche grande comme une page',
      'Un changement de couleur du texte',
    ],
    correctIndex: 0,
    explanation:
      'Le saut de page place proprement le début de la suite en haut de la page suivante, même si tu ajoutes ou retires des phrases avant.',
  },
  {
    id: 'q-31-14',
    competency: '3.1',
    type: 'order',
    context: 'Étapes pour réaliser un dossier écrit soigné en 6e',
    prompt:
      'Classe ces 4 étapes dans l’ordre logique de création d’un document textuel réussi :',
    items: [
      'Relire, corriger les fautes et vérifier que la mise en forme reste sobre',
      'Lister et organiser ses idées principales au brouillon ou en carte mentale',
      'Appliquer les styles de titres (Titre 1, Titre 2) et aérer avec des paragraphes',
      'Saisir le contenu du texte dans le traitement de texte',
    ],
    correctOrder: [1, 3, 2, 0],
    explanation:
      'On commence par organiser ses idées, puis on rédige le texte au kilomètre, on applique ensuite les styles de hiérarchie, et on termine par la relecture finale.',
  },
  {
    id: 'q-31-15',
    competency: '3.1',
    type: 'boolean',
    context: 'Création d’un diaporama pour la classe',
    prompt:
      'Vrai ou Faux : Sur une diapositive destinée à un exposé oral, il faut copier-coller des paragraphes entiers pour pouvoir tout lire mot à mot au tableau.',
    options: ['Vrai', 'Faux'],
    correctIndex: 1,
    explanation:
      'C’est faux ! Si tu mets tout ton texte à l’écran, le public lit la diapositive au lieu de t’écouter. Affiche plutôt des mots-clés courts et garde tes explications pour l’oral.',
  },

  // =========================================================================
  // 3.2 DÉVELOPPER DES DOCUMENTS MULTIMÉDIA (15 questions)
  // =========================================================================
  {
    id: 'q-32-1',
    competency: '3.2',
    type: 'qcm',
    context: 'Article pour le blog du collège après une sortie au musée',
    prompt:
      'Tu ajoutes la photo d’un fossile sur le blog. Pourquoi dois-tu remplir le champ « texte alternatif » (alt) ?',
    options: [
      'Pour que les personnes malvoyantes utilisant un lecteur d’écran sachent ce que montre l’image',
      'Pour augmenter automatiquement la résolution de la photo',
      'Pour empêcher les autres élèves de télécharger la photo',
      'Pour ajouter de la musique quand on passe la souris sur la photo',
    ],
    correctIndex: 0,
    explanation:
      'Le texte alternatif décrit l’image avec des mots simples. Il est lu à voix haute par les outils d’accessibilité et s’affiche aussi si la connexion est trop lente pour charger l’image.',
  },
  {
    id: 'q-32-2',
    competency: '3.2',
    type: 'boolean',
    context: 'Affiche pour le tournoi de handball du collège',
    prompt:
      'Vrai ou Faux : Si une image trouvée sur internet est très petite mais que je l’étire pour remplir toute la page A4, elle restera nette à l’impression.',
    options: ['Vrai', 'Faux'],
    correctIndex: 1,
    explanation:
      'C’est faux ! Agrandir une image de faible résolution la rend floue et « pixelisée » (on voit des petits carrés). Il faut choisir dès le départ une image de bonne qualité.',
  },
  {
    id: 'q-32-3',
    competency: '3.2',
    type: 'scenario',
    context: 'Tutoriel numérique pour aider les 6e à utiliser l’ENT',
    prompt:
      'Tu veux montrer exactement où cliquer pour envoyer un message sur l’ENT, sans afficher tes autres onglets personnels ni ta messagerie privée. Quelle action est la plus adaptée ?',
    options: [
      'Faire une capture d’écran ciblée (ou recadrer la capture) autour du bouton utile, puis ajouter une flèche et une légende',
      'Prendre ton écran en photo avec un téléphone à contre-jour sans recadrer',
      'Laisser toute la fenêtre ouverte avec tes notes personnelles visibles sur le côté',
      'Écrire uniquement « Cliquez en haut » sans aucune image',
    ],
    correctIndex: 0,
    explanation:
      'Une capture d’écran ciblée et recadrée protège ta vie privée, reste nette et guide immédiatement le lecteur grâce à une légende claire.',
  },
  {
    id: 'q-32-4',
    competency: '3.2',
    type: 'order',
    context: 'Intégration d’une photo libre trouvée sur Wikimedia Commons dans un diaporama',
    prompt:
      'Classe ces étapes dans l’ordre logique pour intégrer proprement une image dans ta présentation :',
    items: [
      'Ajouter une légende et citer le nom de l’auteur + la licence sous la photo',
      'Vérifier que la photo a une bonne résolution et que sa licence autorise le partage',
      'Insérer la photo dans la diapositive et la redimensionner en gardant ses proportions',
      'Rédiger un texte alternatif clair décrivant ce que l’on voit sur la photo',
    ],
    correctOrder: [1, 2, 0, 3],
    explanation:
      'On commence par vérifier la qualité et les droits avant de télécharger, puis on insère et ajuste l’image sans la déformer, on ajoute la légende avec le crédit, et on pense au texte alternatif pour l’accessibilité.',
  },
  {
    id: 'q-32-5',
    competency: '3.2',
    type: 'qcm',
    context: 'Redimensionnement d’une photo de monument historique',
    prompt:
      'Tu veux réduire la taille d’une photo dans ton traitement de texte sans écraser ni étirer le monument. Quelle poignée dois-tu utiliser ?',
    options: [
      'Une poignée dans un coin (en gardant les proportions)',
      'Uniquement la poignée du haut pour l’aplatir',
      'Uniquement la poignée de droite pour l’élargir',
      'Aucune, il faut couper la photo au hasard',
    ],
    correctIndex: 0,
    explanation:
      'Tirer sur une poignée d’angle conserve le rapport entre la largeur et la hauteur : l’image reste naturelle et non déformée.',
  },
  {
    id: 'q-32-6',
    competency: '3.2',
    type: 'boolean',
    context: 'Recherche d’illustrations pour un exposé de géographie',
    prompt:
      'Vrai ou Faux : Toutes les images affichées dans les résultats de Google Images sont libres de droits et peuvent être utilisées sans citer l’auteur.',
    options: ['Vrai', 'Faux'],
    correctIndex: 1,
    explanation:
      'C’est faux ! Un moteur de recherche affiche des images provenant de tout le web, dont la plupart sont protégées par le droit d’auteur. Utilise des banques libres (Wikimedia Commons, Pixabay…) et cite l’auteur.',
  },
  {
    id: 'q-32-7',
    competency: '3.2',
    type: 'scenario',
    context: 'Podcast enregistré en cours d’anglais',
    prompt:
      'Ton groupe a enregistré une interview audio de 2 minutes, mais les 5 premières secondes ne contiennent que des bruits de chaise avant que vous ne parliez. Que fais-tu dans le logiciel de montage audio ?',
    options: [
      'Couper (rogner) les 5 secondes de bruit au début avant d’exporter le fichier',
      'Augmenter le volume au maximum pour couvrir les bruits de chaise',
      'Tout recommencer depuis le début même si la suite est parfaite',
      'Ajouter un effet écho très fort sur toute la piste',
    ],
    correctIndex: 0,
    explanation:
      'Un logiciel d’édition audio (comme Audacity) permet de couper facilement les silences ou bruits parasites au début et à la fin pour obtenir un enregistrement propre.',
  },
  {
    id: 'q-32-8',
    competency: '3.2',
    type: 'qcm',
    context: 'Choix d’un texte alternatif (« alt ») sur le site du collège',
    prompt:
      'Tu publies la photo d’un robot construit en technologie. Quel texte alternatif est le plus pertinent ?',
    options: [
      '« Petit robot à quatre roues avec un capteur vert posé sur une table de technologie »',
      '« IMG_20261202_1432.jpg »',
      '« Photo prise avec mon téléphone »',
      '« Cliquez ici pour voir une super image »',
    ],
    correctIndex: 0,
    explanation:
      'Un bon texte alternatif décrit concrètement ce que montre la photo en une phrase simple, sans répéter « photo de » ou « IMG_... ».',
  },
  {
    id: 'q-32-9',
    competency: '3.2',
    type: 'qcm',
    context: 'Affiche pour la fête des sciences du collège',
    prompt:
      'Ton affiche contient déjà 10 photos collées les unes sur les autres et du texte écrit en tout petit par-dessus. Quel conseil améliore le plus l’équilibre texte/média ?',
    options: [
      'Ne garder que 1 ou 2 visuels forts et laisser des zones vides pour que le texte respire',
      'Ajouter 4 GIF animés supplémentaires dans les coins',
      'Mettre le texte en blanc sans ombre par-dessus une photo claire',
      'Supprimer le titre et la date pour faire de la place aux images',
    ],
    correctIndex: 0,
    explanation:
      'Moins d’images mais mieux choisies, avec de l’espace autour du texte, permettent au lecteur de comprendre immédiatement le message de l’affiche.',
  },
  {
    id: 'q-32-10',
    competency: '3.2',
    type: 'boolean',
    context: 'Vidéo de présentation d’un livre au CDI',
    prompt:
      'Vrai ou Faux : Ajouter des sous-titres à une courte vidéo aide non seulement les personnes sourdes ou malentendantes, mais aussi ceux qui regardent sans le son.',
    options: ['Vrai', 'Faux'],
    correctIndex: 0,
    explanation:
      'C’est vrai ! Les sous-titres rendent la vidéo accessible à tous (élèves malentendants, personnes dans un endroit calme ou bruyant) et renforcent la compréhension.',
  },
  {
    id: 'q-32-11',
    competency: '3.2',
    type: 'scenario',
    context: 'Schéma d’expérience en physique-chimie',
    prompt:
      'Tu prends en photo ton montage électrique sur la paillasse, mais on voit aussi les trousses de tes voisins tout autour. Quelle retouche simple améliore ton image ?',
    options: [
      'Recadrer la photo pour ne garder que le circuit électrique au centre',
      'Passer toute l’image en noir et blanc très sombre',
      'Flouter le circuit électrique au centre',
      'Tourner la photo à l’envers',
    ],
    correctIndex: 0,
    explanation:
      'Le recadrage supprime les éléments inutiles autour du sujet et attire immédiatement l’attention sur l’expérience.',
  },
  {
    id: 'q-32-12',
    competency: '3.2',
    type: 'qcm',
    context: 'Insertion d’une image trouvée sur Wikimedia Commons',
    prompt:
      'Sous la photo libre que tu insères dans ton exposé, quelles informations forment un bon crédit ?',
    options: [
      'Le titre ou la description, le nom de l’auteur, la source et le nom de la licence (ex. CC BY)',
      'Uniquement « Trouvé sur Internet »',
      'Uniquement l’adresse https://www.google.fr',
      'Le modèle de ton ordinateur',
    ],
    correctIndex: 0,
    explanation:
      'Un crédit complet indique qui a créé l’image, où elle a été trouvée et sous quelle licence elle est partagée. « Internet » ou « Google » ne sont pas des sources.',
  },
  {
    id: 'q-32-13',
    competency: '3.2',
    type: 'boolean',
    context: 'Publication de photos d’une sortie scolaire',
    prompt:
      'Vrai ou Faux : Je peux publier librement sur un blog public la photo en gros plan du visage d’un camarade sans lui demander ni à ses parents.',
    options: ['Vrai', 'Faux'],
    correctIndex: 1,
    explanation:
      'C’est faux ! Chacun possède un droit à l’image : pour publier la photo reconnaissable d’un élève mineur, il faut obligatoirement l’autorisation de ses responsables légaux (et son accord).',
  },
  {
    id: 'q-32-14',
    competency: '3.2',
    type: 'scenario',
    context: 'Diaporama de SVT sur les oiseaux du jardin',
    prompt:
      'Tu hésites entre deux illustrations : une belle photo floue de moineau prise de très loin et un schéma net et légendé montrant les parties du bec et des ailes. Laquelle choisis-tu pour expliquer le vol ?',
    options: [
      'Le schéma net et légendé, car il montre précisément les informations utiles au cours',
      'La photo floue, parce qu’elle prend moins de place',
      'Aucune image, en écrivant « Imaginez un oiseau »',
      'Une image de dinosaure pour faire joli',
    ],
    correctIndex: 0,
    explanation:
      'La pertinence du média est essentielle : une image doit aider à comprendre le sujet, pas seulement remplir un espace.',
  },
  {
    id: 'q-32-15',
    competency: '3.2',
    type: 'order',
    context: 'Préparation d’une courte vidéo de présentation du club théâtre',
    prompt:
      'Remets dans l’ordre les 4 étapes pour produire une vidéo claire et publiable :',
    items: [
      'Ajouter les sous-titres et un générique de fin citant les musiques libres utilisées',
      'Écrire un court plan (qui parle, dans quel ordre, quel décor)',
      'Monter les meilleurs passages au logiciel et couper les hésitations',
      'Filmer dans un endroit calme et bien éclairé en tenant la caméra stable',
    ],
    correctOrder: [1, 3, 2, 0],
    explanation:
      'On prépare d’abord son plan, puis on tourne dans de bonnes conditions de son et de lumière, ensuite on fait le montage, et enfin on ajoute sous-titres et crédits.',
  },

  // =========================================================================
  // 3.3 ADAPTER LES DOCUMENTS À LEUR FINALITÉ & LICENCES (15 questions)
  // =========================================================================
  {
    id: 'q-33-1',
    competency: '3.3',
    type: 'scenario',
    context: 'Rendu d’un dossier de technologie sur l’ENT',
    prompt:
      'Ton dossier est terminé. Tu veux l’envoyer à ton professeur pour qu’il puisse le lire ou l’imprimer sans que les images se déplacent ni que la police change. Quel format choisis-tu ?',
    options: [
      'Le format .pdf',
      'Le format .mp3',
      'Le format .odt ou .docx',
      'Le format .wav',
    ],
    correctIndex: 0,
    explanation:
      'Le format PDF fige la mise en page : quel que soit l’ordinateur ou l’imprimante utilisé par le professeur, ton document reste exactement comme tu l’as préparé.',
  },
  {
    id: 'q-33-2',
    competency: '3.3',
    type: 'qcm',
    context: 'Illustration du journal du collège publiée en ligne',
    prompt:
      'Tu trouves une superbe illustration de planète marquée « CC BY-NC ». Que signifie cette licence Creative Commons ?',
    options: [
      'Tu peux la réutiliser gratuitement à condition de citer l’auteur (BY) et de ne pas en faire un usage commercial (NC)',
      'Tu peux la vendre sur des t-shirts sans rien dire à l’auteur',
      'Il est strictement interdit de la montrer dans un exposé de classe',
      'Tu dois payer 5 euros à chaque fois que tu l’ouvres',
    ],
    correctIndex: 0,
    explanation:
      'Dans les licences Creative Commons : BY (Attribution) impose de citer l’auteur, et NC (Non Commercial) interdit de vendre ou d’utiliser l’œuvre pour gagner de l’argent.',
  },
  {
    id: 'q-33-3',
    competency: '3.3',
    type: 'boolean',
    context: 'Travail en binôme sur un exposé de SVT',
    prompt:
      'Vrai ou Faux : Si mon camarade doit encore modifier le texte et ajouter une partie ce soir, je dois lui envoyer le fichier en PDF plutôt qu’en .odt ou .docx.',
    options: ['Vrai', 'Faux'],
    correctIndex: 1,
    explanation:
      'C’est faux ! Pour travailler à plusieurs et modifier facilement le texte, il faut partager un format modifiable (.odt, .docx ou document partagé en ligne). On exporte en PDF seulement à la toute fin.',
  },
  {
    id: 'q-33-4',
    competency: '3.3',
    type: 'order',
    context: 'Comprendre la liberté de réutilisation des œuvres numériques',
    prompt:
      'Classe ces 4 statuts du PLUS libre (aucune condition) au PLUS restrictif (interdiction de copier sans accord) :',
    items: [
      'Tous droits réservés (Droit d’auteur classique : accord obligatoire avant de copier)',
      'CC BY-NC-ND (Citer l’auteur, pas de commerce, pas de modification)',
      'CC0 / Domaine public (Réutilisation totalement libre sans condition)',
      'CC BY (Réutilisation et modification possibles en citant l’auteur)',
    ],
    correctOrder: [2, 3, 1, 0],
    explanation:
      'Le domaine public (CC0) est le plus ouvert, suivi de CC BY (il suffit de citer l’auteur), puis CC BY-NC-ND (qui ajoute des restrictions sur le commerce et les modifications), et enfin « Tous droits réservés » qui interdit toute copie sans autorisation.',
  },
  {
    id: 'q-33-5',
    competency: '3.3',
    type: 'qcm',
    context: 'Découverte d’une icône « CC BY-SA » sur un schéma de géographie',
    prompt:
      'Que signifie la mention « SA » (Share Alike) dans la licence Creative Commons CC BY-SA ?',
    options: [
      'Si tu modifies et partages le schéma, tu dois le diffuser sous la même licence CC BY-SA',
      'Le document est réservé uniquement aux élèves de sixième A',
      'Il est interdit d’imprimer le document sur papier',
      'Tu dois supprimer le nom de l’auteur d’origine',
    ],
    correctIndex: 0,
    explanation:
      'SA signifie « Partage dans les mêmes conditions » : toute création dérivée doit garder la même licence libre pour rester partageable avec les autres.',
  },
  {
    id: 'q-33-6',
    competency: '3.3',
    type: 'scenario',
    context: 'Impression d’une fiche de cours en noir et blanc à l’imprimante du collège',
    prompt:
      'Ton affiche colorée va être photocopiée en noir et blanc pour toute la classe. Quel réglage vérifies-tu avant d’imprimer ?',
    options: [
      'Que les textes et graphiques restent bien contrastés même en niveaux de gris (sans couleur pâle illisible)',
      'Que le fichier pèse au moins 500 Mo',
      'Que les liens internet restent cliquables sur la feuille papier',
      'Que des animations vidéo se lancent au milieu de la feuille',
    ],
    correctIndex: 0,
    explanation:
      'Adapter un document à l’impression noir et blanc impose de tester la lisibilité des couleurs transformées en gris et d’éviter les éléments réservés à l’écran (liens bruts, vidéos).',
  },
  {
    id: 'q-33-7',
    competency: '3.3',
    type: 'qcm',
    context: 'Partage d’un diaporama modifiable entre camarades',
    prompt:
      'Tu travailles avec LibreOffice Impress et ton binôme utilise aussi un logiciel de présentation. Quel format reste modifiable ?',
    options: [
      '.odp ou .pptx',
      '.pdf',
      '.jpg',
      '.mp4',
    ],
    correctIndex: 0,
    explanation:
      'Les formats .odp (OpenDocument Presentation) et .pptx sont des formats de diaporama modifiables, alors que .pdf, .jpg ou .mp4 figent le résultat.',
  },
  {
    id: 'q-33-8',
    competency: '3.3',
    type: 'boolean',
    context: 'Logo transparent pour le site web du club robotique',
    prompt:
      'Vrai ou Faux : Le format .png est adapté pour un logo ou un schéma avec des traits nets et un fond transparent, tandis que .jpg convient surtout aux photographies.',
    options: ['Vrai', 'Faux'],
    correctIndex: 0,
    explanation:
      'C’est vrai ! Le PNG garde les contours bien nets et gère la transparence (idéal pour logos et captures), tandis que le JPG compresse efficacement les photos.',
  },
  {
    id: 'q-33-9',
    competency: '3.3',
    type: 'scenario',
    context: 'Musique de fond pour un diaporama du collège',
    prompt:
      'Tu télécharges une musique libre sous licence « CC BY-ND ». Peux-tu la découper et la remixer avec ta voix par-dessus ?',
    options: [
      'Non, car « ND » (No Derivatives) interdit de modifier ou transformer l’œuvre',
      'Oui, parce que ND veut dire « Nouveau Document »',
      'Oui, si tu mets le volume plus bas',
      'Non, il est même interdit de l’écouter',
    ],
    correctIndex: 0,
    explanation:
      'ND signifie « Pas de modification » : tu peux diffuser la musique entière telle quelle en citant l’auteur (BY), mais tu n’as pas le droit de la remixer ou la couper.',
  },
  {
    id: 'q-33-10',
    competency: '3.3',
    type: 'qcm',
    context: 'Projection d’un support devant 28 élèves',
    prompt:
      'Tu prépares une présentation qui sera projetée sur le tableau numérique de la classe. Quelle taille de police minimum garantit la lecture au dernier rang ?',
    options: [
      'Au moins 24 points pour le texte courant et davantage pour les titres',
      '8 points pour faire rentrer toute la leçon sur une seule vue',
      '10 points en gris très clair',
      'La même taille qu’un livre de poche (11 points)',
    ],
    correctIndex: 0,
    explanation:
      'Pour une projection en salle de classe, il faut une grande taille de police (24 pt minimum) et peu de texte par diapositive.',
  },
  {
    id: 'q-33-11',
    competency: '3.3',
    type: 'boolean',
    context: 'Mise en ligne d’un album photo sur le site du collège',
    prompt:
      'Vrai ou Faux : Envoyer 25 photos brutes de 12 Mo chacune sur une page web ralentit le chargement pour les familles qui consultent sur téléphone.',
    options: ['Vrai', 'Faux'],
    correctIndex: 0,
    explanation:
      'C’est vrai ! Pour le web, il faut réduire et compresser les images afin que la page s’ouvre rapidement même avec une connexion mobile lente.',
  },
  {
    id: 'q-33-12',
    competency: '3.3',
    type: 'scenario',
    context: 'Création d’un règlement intérieur du club échecs mis à jour chaque mois',
    prompt:
      'Ce document change souvent au fil de l’année et doit être facilement lu sur ordinateur, tablette et smartphone. Quel format principal facilites-tu ?',
    options: [
      'Une page web sur l’ENT (mise à jour immédiate et lecture adaptée à tous les écrans)',
      'Une photo floue d’une feuille écrite au feutre',
      'Un fichier audio de 10 minutes',
      'Une archive compressée .zip avec 15 fichiers différents',
    ],
    correctIndex: 0,
    explanation:
      'Pour un contenu mis à jour régulièrement et consulté sur différents écrans (diffusion multicanale), une page web/ENT reste toujours à jour et lisible.',
  },
  {
    id: 'q-33-13',
    competency: '3.3',
    type: 'qcm',
    context: 'Publication d’une fiche de révision écrite par un élève',
    prompt:
      'Un site affiche : « Œuvre dans le domaine public (CC0) ». Qu’as-tu le droit de faire ?',
    options: [
      'La copier, l’adapter et la partager librement, même sans obligation légale de citer l’auteur (même si citer reste poli)',
      'La lire uniquement pendant 24 heures',
      'Demander un mot de passe payant à la mairie',
      'L’ouvrir seulement sur un téléphone',
    ],
    correctIndex: 0,
    explanation:
      'CC0 / Domaine public signifie que le créateur a renoncé à ses restrictions ou que les droits ont expiré : l’œuvre est réutilisable librement par tous.',
  },
  {
    id: 'q-33-14',
    competency: '3.3',
    type: 'scenario',
    context: 'Affiche papier + publication sur l’ENT pour la collecte solidaire',
    prompt:
      'Tu as créé une affiche. Pour l’imprimer chez le documentaliste ET la partager en miniature sur l’ENT, quels deux formats exportes-tu à partir de ton fichier source ?',
    options: [
      'Un .pdf pour l’impression papier et un .png/.jpg léger pour l’ENT',
      'Un .mp3 pour l’imprimante et un .wav pour l’ENT',
      'Un fichier .exe pour les deux usages',
      'Uniquement le fichier brouillon non enregistré',
    ],
    correctIndex: 0,
    explanation:
      'C’est la diffusion multicanale : on garde le fichier source modifiable, et on exporte en .pdf pour imprimer proprement et en .png/.jpg léger pour afficher sur le web.',
  },
  {
    id: 'q-33-15',
    competency: '3.3',
    type: 'order',
    context: 'Cycle de vie d’un exposé collaboratif jusqu’au rendu final',
    prompt:
      'Place ces 4 actions dans le bon ordre chronologique :',
    items: [
      'Exporter le document final en .pdf pour l’envoyer au professeur sur l’ENT',
      'Conserver le fichier source (.odt / .docx) dans son dossier personnel en cas de correction future',
      'Travailler à deux sur un fichier modifiable (.odt / .docx) en ajoutant textes et crédits',
      'Vérifier la mise en page finale (titres, marges, images nettes) avant export',
    ],
    correctOrder: [2, 3, 0, 1],
    explanation:
      'On collabore d’abord sur le fichier modifiable, on vérifie la mise en page, on exporte en PDF figé pour le rendu, tout en conservant le fichier source modifiable.',
  },

  // =========================================================================
  // 4.1 SÉCURISER L'ENVIRONNEMENT NUMÉRIQUE (15 questions)
  // =========================================================================
  {
    id: 'q-41-1',
    competency: '4.1',
    type: 'qcm',
    context: 'Création de ton compte sur l’ENT du collège',
    prompt:
      'Quel mot de passe est le plus robuste pour protéger ton compte contre les piratages ?',
    options: [
      'Une phrase de passe longue comme « J3Mange!2PommesVertes » (≥ 12 caractères variés)',
      'Ton prénom suivi de ton année de naissance, par exemple « Leo2014 »',
      'Le mot « motdepasse123 » pour ne jamais l’oublier',
      'La date d’anniversaire de ta petite sœur : « 14052018 »',
    ],
    correctIndex: 0,
    explanation:
      'Un mot de passe solide doit contenir au moins 12 caractères mélangeant majuscules, minuscules, chiffres et symboles, sans informations faciles à deviner comme ton prénom ou ta date de naissance.',
  },
  {
    id: 'q-41-2',
    competency: '4.1',
    type: 'boolean',
    context: 'Gestion de plusieurs comptes en ligne',
    prompt:
      'Vrai ou Faux : Si ton mot de passe est très long et compliqué, tu peux utiliser exactement le même pour ton ENT, ta messagerie et tous tes jeux vidéo.',
    options: ['Vrai', 'Faux'],
    correctIndex: 1,
    explanation:
      'C’est faux ! Si un seul site subit une fuite de données, des pirates testent aussitôt ce mot de passe sur tous tes autres comptes. Il faut un mot de passe unique par service important.',
  },
  {
    id: 'q-41-3',
    competency: '4.1',
    type: 'qcm',
    context: 'Réglages de sécurité d’un compte important',
    prompt:
      'À quoi sert la « double authentification » (2FA) proposée sur les comptes sécurisés ?',
    options: [
      'À ajouter une deuxième vérification (code temporaire ou validation sur téléphone) en plus du mot de passe',
      'À se connecter automatiquement deux fois plus vite sans taper de mot de passe',
      'À autoriser deux camarades à utiliser le même compte en même temps',
      'À doubler la vitesse de téléchargement des devoirs sur l’ENT',
    ],
    correctIndex: 0,
    explanation:
      'La double authentification protège ton compte même si quelqu’un découvre ton mot de passe : sans le second code temporaire, l’intrus reste bloqué.',
  },
  {
    id: 'q-41-4',
    competency: '4.1',
    type: 'scenario',
    context: 'Réception d’un message alarmant sur ton téléphone',
    prompt:
      'Tu reçois un SMS : « URGENT : votre compte scolaire sera supprimé dans 2 heures. Cliquez sur http://ent-verif-6e.xyz pour confirmer votre mot de passe. » Que fais-tu ?',
    options: [
      'Tu ne cliques pas sur le lien, tu préviens un adulte et tu passes uniquement par le site officiel du collège',
      'Tu cliques vite pour sauver tes devoirs avant que les 2 heures ne passent',
      'Tu réponds au SMS en envoyant ton identifiant et ton mot de passe',
      'Tu transfères ce SMS à toute ta classe pour qu’ils se connectent dessus',
    ],
    correctIndex: 0,
    explanation:
      'C’est un message d’hameçonnage (phishing) : il utilise l’urgence et une fausse adresse web pour voler ton mot de passe. Il ne faut jamais cliquer ni saisir ses identifiants depuis ce lien.',
  },
  {
    id: 'q-41-5',
    competency: '4.1',
    type: 'qcm',
    context: 'Navigation sur un site web',
    prompt:
      'Quel indice dans la barre d’adresse du navigateur montre que les échanges entre ton appareil et le site sont chiffrés ?',
    options: [
      'L’adresse commence par « https:// » (avec un « s » comme sécurisé)',
      'Le site affiche un grand fond vert fluo et des étoiles',
      'L’adresse se termine obligatoirement par « .jeu »',
      'Le mot « GRATUIT » est écrit en majuscules dans le titre',
    ],
    correctIndex: 0,
    explanation:
      'Le protocole « https:// » chiffre les données qui circulent entre ton navigateur et le serveur du site, empêchant qu’on intercepte facilement tes identifiants.',
  },
  {
    id: 'q-41-6',
    competency: '4.1',
    type: 'qcm',
    context: 'Entretien de la tablette ou de l’ordinateur familial',
    prompt:
      'Pourquoi est-il important d’installer régulièrement les mises à jour du système et des logiciels ?',
    options: [
      'Pour corriger les failles de sécurité avant que des pirates ou virus ne les exploitent',
      'Uniquement pour changer la couleur des icônes sur le bureau',
      'Pour supprimer tous tes fichiers personnels et faire de la place',
      'Pour désactiver automatiquement l’antivirus',
    ],
    correctIndex: 0,
    explanation:
      'Les mises à jour comblent des failles techniques découvertes après la sortie des logiciels et renforcent la protection contre les attaques.',
  },
  {
    id: 'q-41-7',
    competency: '4.1',
    type: 'boolean',
    context: 'Connexion à Internet en déplacement',
    prompt:
      'Vrai ou Faux : Sur un réseau Wi-Fi public ouvert (gare, restaurant rapide sans mot de passe), il est sans danger de se connecter à tous ses comptes personnels et de cocher « Rester connecté ».',
    options: ['Vrai', 'Faux'],
    correctIndex: 1,
    explanation:
      'C’est faux ! Un Wi-Fi public ouvert est peu sécurisé : sur ce type de réseau, on évite d’accéder aux comptes importants et on ne coche jamais « Rester connecté ».',
  },
  {
    id: 'q-41-8',
    competency: '4.1',
    type: 'qcm',
    context: 'Installation d’une nouvelle application de retouche photo',
    prompt:
      'Pour éviter d’installer un logiciel malveillant (virus), où dois-tu télécharger tes applications ?',
    options: [
      'Uniquement sur les boutiques officielles (App Store, Google Play) ou les sites officiels des éditeurs',
      'Sur n’importe quel lien envoyé dans un commentaire vidéo promettant la version payante gratuite',
      'En cliquant sur une fenêtre publicitaire clignotante « Votre PC est lent, téléchargez ceci »',
      'En ouvrant une pièce jointe « jeu_gratuit.exe » reçue d’un inconnu',
    ],
    correctIndex: 0,
    explanation:
      'Les logiciels « piratés » gratuits et les pièces jointes inconnues cachent très souvent des virus ou des logiciels espions. Passe toujours par les sources officielles.',
  },
  {
    id: 'q-41-9',
    competency: '4.1',
    type: 'scenario',
    context: 'Fin du cours au CDI sur un ordinateur partagé',
    prompt:
      'La cloche sonne à la fin de la séance au CDI alors que tu es connecté à ton ENT. Quel est le bon réflexe avant de partir ?',
    options: [
      'Te déconnecter de l’ENT et fermer ta session informatique',
      'Éteindre uniquement l’écran avec le bouton sans fermer ta session',
      'Laisser la page ouverte pour gagner du temps au prochain élève',
      'Noter ton mot de passe sur un post-it collé sous le clavier',
    ],
    correctIndex: 0,
    explanation:
      'Éteindre l’écran ne déconnecte pas la session ! Le prochain élève qui allumera l’écran accéderait directement à ton compte ENT et à tes documents.',
  },
  {
    id: 'q-41-10',
    competency: '4.1',
    type: 'qcm',
    context: 'Prévention de la perte de données avant un rendu',
    prompt:
      'Tu as passé trois heures sur ton exposé d’histoire. Comment éviter de tout perdre si ta clé USB se casse ou se perd dans ton cartable ?',
    options: [
      'Conserver au moins une deuxième copie sur ton ordinateur à la maison ou sur ton espace ENT',
      'Renommer le fichier en lettres majuscules pour le rendre plus résistant',
      'Laisser la clé USB branchée en permanence sur l’ordinateur du collège',
      'Envoyer la clé USB par la poste à ton professeur',
    ],
    correctIndex: 0,
    explanation:
      'Une clé USB transportée tous les jours peut facilement se perdre ou tomber en panne. Sauvegarde toujours une copie sur un second support (ordinateur ou ENT).',
  },
  {
    id: 'q-41-11',
    competency: '4.1',
    type: 'qcm',
    context: 'Rôle des outils de défense de l’ordinateur',
    prompt:
      'Quelle est la différence principale entre un antivirus et un pare-feu (firewall) ?',
    options: [
      'L’antivirus détecte et bloque les fichiers malveillants ; le pare-feu contrôle les connexions réseau entrantes et sortantes',
      'L’antivirus nettoie l’écran avec du produit et le pare-feu refroidit le clavier',
      'Le pare-feu sert à écrire des textes et l’antivirus sert à monter des vidéos',
      'Ils ne servent qu’aux professeurs et sont inutiles pour les collégiens',
    ],
    correctIndex: 0,
    explanation:
      'L’antivirus inspecte les programmes et fichiers sur l’appareil, tandis que le pare-feu surveille le trafic réseau pour bloquer les intrusions.',
  },
  {
    id: 'q-41-12',
    competency: '4.1',
    type: 'scenario',
    context: 'Pièce jointe inattendue par e-mail',
    prompt:
      'Tu reçois un e-mail d’un expéditeur inconnu contenant une pièce jointe nommée « Facture_cadeau.zip » ou « Photo.exe ». Que dois-tu faire ?',
    options: [
      'Ne pas l’ouvrir, ne pas la télécharger et supprimer le message (ou le signaler comme indésirable)',
      'L’ouvrir vite pour voir si c’est vraiment une photo',
      'La copier sur la clé USB du collège pour l’ouvrir sur un poste de la classe',
      'Répondre pour demander ce qu’il y a dedans',
    ],
    correctIndex: 0,
    explanation:
      'Les fichiers compressés ou exécutables (.exe, .bat, .zip) provenant d’inconnus sont une technique classique pour installer un virus ou un rançongiciel.',
  },
  {
    id: 'q-41-13',
    competency: '4.1',
    type: 'boolean',
    context: 'Partage des mots de passe entre amis',
    prompt:
      'Vrai ou Faux : Donner ton mot de passe ENT à ton meilleur ami est sans risque s’il te promet de ne le dire à personne.',
    options: ['Vrai', 'Faux'],
    correctIndex: 1,
    explanation:
      'C’est faux ! Un mot de passe est strictement personnel. Même sans mauvaise intention, ton ami peut se faire pirater son appareil ou faire une erreur sous ton identité.',
  },
  {
    id: 'q-41-14',
    competency: '4.1',
    type: 'scenario',
    context: 'Incident suspect sur un compte personnel',
    prompt:
      'Tu te rends compte que tu as tapé ton mot de passe sur un faux site piège et que ton compte vient peut-être d’être piraté. Que fais-tu en premier ?',
    options: [
      'Tu préviens aussitôt tes parents/un adulte et tu changes ton mot de passe depuis un appareil sûr',
      'Tu éteins l’écran et tu n’en parles à personne en espérant que le pirate oublie',
      'Tu crées un deuxième compte avec exactement le même mot de passe',
      'Tu attends deux semaines avant de vérifier si quelque chose a disparu',
    ],
    correctIndex: 0,
    explanation:
      'En cas de piratage, il faut réagir immédiatement sans craindre d’en parler à un adulte : changer le mot de passe depuis un appareil sain stoppe l’intrusion.',
  },
  {
    id: 'q-41-15',
    competency: '4.1',
    type: 'order',
    context: 'Réagir efficacement face à un e-mail suspect de hameçonnage',
    prompt: 'Classe ces 4 actions dans le bon ordre logique :',
    items: [
      'Vérifier l’adresse exacte de l’expéditeur et repérer les signes d’urgence ou de piège',
      'Aller soi-même sur le site officiel (sans passer par le lien du message) pour vérifier son compte',
      'S’arrêter avant de cliquer sur le lien ou la pièce jointe',
      'Supprimer ou signaler le message frauduleux (et prévenir un adulte si on a un doute)',
    ],
    correctOrder: [2, 0, 1, 3],
    explanation:
      'On commence par bloquer son geste (ne pas cliquer), on inspecte l’expéditeur, on vérifie directement sur le site officiel si besoin, puis on supprime/signale.',
  },

  // =========================================================================
  // 4.2 PROTÉGER LES DONNÉES PERSONNELLES ET LA VIE PRIVÉE (15 questions)
  // =========================================================================
  {
    id: 'q-42-1',
    competency: '4.2',
    type: 'qcm',
    context: 'Identifier ce que protège la loi (RGPD)',
    prompt:
      'Parmi ces informations, laquelle N’EST PAS une donnée personnelle permettant d’identifier quelqu’un ?',
    options: [
      'Le nombre de départements qu’il y a en France (101)',
      'Ton numéro de téléphone portable',
      'Une photo nette de ton visage devant le portail du collège',
      'Ton nom, ton prénom et ta classe réunis sur un profil public',
    ],
    correctIndex: 0,
    explanation:
      'Une donnée personnelle identifie une personne directement (nom, photo) ou indirectement (téléphone, adresse, identifiant). Une information générale de géographie ne désigne personne.',
  },
  {
    id: 'q-42-2',
    competency: '4.2',
    type: 'scenario',
    context: 'Inscription sur un nouveau jeu vidéo en ligne',
    prompt:
      'Le jeu te demande de choisir un pseudonyme visible par tous les joueurs dans le monde. Quel choix protège le mieux ta vie privée ?',
    options: [
      '« PandaAstral47 » (un pseudo inventé sans aucun indice réel)',
      '« InesMartin_6C_CollegeJaurès »',
      '« Ines2014_Lyon69003 »',
      'Ton adresse e-mail complète avec ton nom de famille',
    ],
    correctIndex: 0,
    explanation:
      'Un bon pseudonyme ne révèle ni ton vrai nom, ni ton âge exact, ni ton collège, ni ta ville.',
  },
  {
    id: 'q-42-3',
    competency: '4.2',
    type: 'boolean',
    context: 'Gestion des traces numériques',
    prompt:
      'Vrai ou Faux : Si tu supprimes une photo 5 minutes après l’avoir postée en mode public, il est absolument impossible qu’elle existe encore ailleurs sur Internet.',
    options: ['Vrai', 'Faux'],
    correctIndex: 1,
    explanation:
      'C’est faux ! Durant ces 5 minutes, quelqu’un a pu faire une capture d’écran, l’enregistrer ou la partager. Réfléchis toujours avant de publier.',
  },
  {
    id: 'q-42-4',
    competency: '4.2',
    type: 'qcm',
    context: 'Paramètres de confidentialité d’un compte personnel',
    prompt:
      'Quelle est la différence entre un compte réglé en mode « Public » et un compte en mode « Privé » ?',
    options: [
      'En mode Privé, seules les personnes que tu as acceptées peuvent voir tes publications',
      'En mode Privé, tes publications disparaissent de ton téléphone au bout de 10 secondes',
      'En mode Public, l’application est gratuite et en mode Privé il faut payer tous les mois',
      'Il n’y a aucune différence, c’est juste une décoration dans les réglages',
    ],
    correctIndex: 0,
    explanation:
      'Le mode « Privé » limite l’accès à tes contenus et informations aux seuls amis ou abonnés que tu as validés manuellement.',
  },
  {
    id: 'q-42-5',
    competency: '4.2',
    type: 'scenario',
    context: 'Autorisations demandées par une application mobile',
    prompt:
      'Tu installes une simple application de calculatrice gratuite sur ta tablette, et elle te demande d’accéder à ta position GPS, à ton micro et à tout ton carnet de contacts. Que dois-tu faire ?',
    options: [
      'Refuser ces autorisations inutiles (et choisir une calculatrice sans pistage avec tes parents)',
      'Tout accepter sans lire pour pouvoir faire une addition plus vite',
      'Laisser l’accès aux contacts mais entrer un faux numéro de téléphone',
      'Désinstaller l’antivirus de la tablette pour ne plus voir la question',
    ],
    correctIndex: 0,
    explanation:
      'Une calculatrice n’a besoin ni de ta position, ni de ton micro, ni de tes contacts. Refuse toujours les autorisations qui n’ont aucun lien avec la fonction de l’application.',
  },
  {
    id: 'q-42-6',
    competency: '4.2',
    type: 'qcm',
    context: 'Bandeau d’information sur un site web',
    prompt:
      'À quoi servent les « cookies publicitaires » (traceurs) que certains sites proposent d’accepter ?',
    options: [
      'À suivre les pages que tu visites sur différents sites pour afficher des publicités ciblées selon ton profil',
      'À réparer automatiquement les fautes d’orthographe de tes exposés',
      'À protéger ton ordinateur contre les pannes de batterie',
      'À améliorer gratuitement la résolution de ton écran',
    ],
    correctIndex: 0,
    explanation:
      'Contrairement aux cookies techniques nécessaires au fonctionnement (comme rester connecté à l’ENT), les cookies publicitaires pistent ta navigation pour la publicité.',
  },
  {
    id: 'q-42-7',
    competency: '4.2',
    type: 'qcm',
    context: 'Choix devant un bandeau de cookies lors d’une recherche pour le collège',
    prompt:
      'Un site d’actualités affiche un bandeau avec les boutons « Tout accepter », « Paramétrer » et « Continuer sans accepter ». Que choisis-tu pour protéger ta vie privée ?',
    options: [
      'Cliquer sur « Continuer sans accepter » (ou refuser les cookies publicitaires dans Paramétrer)',
      'Cliquer sur « Tout accepter » pour que le bandeau revienne plus souvent',
      'Donner ton numéro de téléphone dans le champ de recherche',
      'Fermer l’ordinateur sans jamais plus ouvrir de site web',
    ],
    correctIndex: 0,
    explanation:
      'Les sites web doivent permettre de refuser les traceurs publicitaires aussi facilement que de les accepter. Cliquer sur « Continuer sans accepter » protège ta navigation.',
  },
  {
    id: 'q-42-8',
    competency: '4.2',
    type: 'scenario',
    context: 'Sortie scolaire de la classe de 6e',
    prompt:
      'Tu as pris une photo très réussie où l’on voit bien le visage de trois camarades en train de rire pendant la sortie. Peux-tu la publier librement sur un réseau social ?',
    options: [
      'Non, il faut d’abord l’accord de chaque camarade et l’autorisation de ses responsables légaux (droit à l’image)',
      'Oui, parce que c’est toi qui as appuyé sur le bouton de l’appareil photo',
      'Oui, si tu écris « Photo sans méchanceté » en légende',
      'Oui, à condition de mettre des émojis à côté de la photo',
    ],
    correctIndex: 0,
    explanation:
      'Prendre une photo ne donne pas le droit de la diffuser ! Chaque personne — et pour un élève mineur, ses parents — dispose d’un droit à l’image.',
  },
  {
    id: 'q-42-9',
    competency: '4.2',
    type: 'boolean',
    context: 'Réglage de la localisation sur un smartphone',
    prompt:
      'Vrai ou Faux : Publier des photos avec la géolocalisation activée peut permettre à des inconnus de repérer l’adresse exacte de ta maison ou de ton collège.',
    options: ['Vrai', 'Faux'],
    correctIndex: 0,
    explanation:
      'C’est vrai ! Les photos peuvent contenir des coordonnées GPS invisibles (métadonnées) ou afficher le lieu exact. Désactive la géolocalisation des photos sur les réseaux.',
  },
  {
    id: 'q-42-10',
    competency: '4.2',
    type: 'qcm',
    context: 'Modèle économique des services gratuits en ligne',
    prompt:
      'Pourquoi beaucoup d’applications ou de réseaux sociaux sont-ils gratuits à l’inscription ?',
    options: [
      'Parce qu’ils collectent des données sur tes goûts et ton activité pour vendre de la publicité ciblée',
      'Parce que les serveurs informatiques fonctionnent sans électricité ni salariés',
      'Parce que c’est obligatoire dans la loi pour tous les jeux vidéo',
      'Parce que l’argent est envoyé automatiquement par l’imprimante du collège',
    ],
    correctIndex: 0,
    explanation:
      'Lorsque tu utilises un service gratuit financé par la pub, tes données personnelles et ton attention servent à financer l’entreprise.',
  },
  {
    id: 'q-42-11',
    competency: '4.2',
    type: 'qcm',
    context: 'Règles légales en France pour les jeunes sur les réseaux sociaux',
    prompt:
      'En France, à partir de quel âge un jeune peut-il consentir seul au traitement de ses données pour s’inscrire sur un réseau social (sans autorisation parentale) ?',
    options: [
      '15 ans (majorité numérique en France : avant 15 ans, l’accord des parents est obligatoire)',
      '6 ans, dès l’entrée au CP',
      '10 ans, à condition d’avoir un téléphone',
      'Il n’y a aucune limite d’âge en France',
    ],
    correctIndex: 0,
    explanation:
      'En France, la majorité numérique est fixée à 15 ans. En classe de 6e (11–12 ans), l’autorisation des responsables légaux est indispensable.',
  },
  {
    id: 'q-42-12',
    competency: '4.2',
    type: 'scenario',
    context: 'Envoi d’une capture d’écran pour demander de l’aide',
    prompt:
      'Tu veux montrer un problème d’affichage sur l’ENT à un camarade grâce à une capture d’écran, mais la liste des messages privés et des noms d’autres élèves apparaît sur le côté. Que fais-tu ?',
    options: [
      'Tu recadres la capture uniquement sur le message d’erreur (ou tu floutes les noms) avant de l’envoyer',
      'Tu envoies toute l’image telle quelle puisque le problème est au milieu',
      'Tu ajoutes les numéros de téléphone de tes camarades sur l’image',
      'Tu publies la capture entière sur un forum public sur Internet',
    ],
    correctIndex: 0,
    explanation:
      'Recadrer une capture d’écran autour de la zone utile protège ta vie privée et celle des camarades dont le nom apparaît à l’écran.',
  },
  {
    id: 'q-42-13',
    competency: '4.2',
    type: 'qcm',
    context: 'Institution de protection des données en France',
    prompt:
      'Quel organisme français veille au respect du RGPD et aide les citoyens à protéger leurs données personnelles (et propose aussi le droit à l’effacement pour les mineurs) ?',
    options: [
      'La CNIL (Commission nationale de l’informatique et des libertés)',
      'La Fédération française de football',
      'Le service des objets trouvés de la mairie',
      'L’éditeur d’un jeu vidéo en ligne',
    ],
    correctIndex: 0,
    explanation:
      'La CNIL est l’autorité indépendante chargée en France de protéger les données personnelles et d’aider notamment les jeunes à faire supprimer des contenus gênants.',
  },
  {
    id: 'q-42-14',
    competency: '4.2',
    type: 'boolean',
    context: 'Surveillance de ses propres traces en ligne',
    prompt:
      'Vrai ou Faux : Rechercher de temps en temps son nom ou son pseudonyme dans un moteur de recherche avec ses parents permet de vérifier quelles informations publiques circulent sur soi.',
    options: ['Vrai', 'Faux'],
    correctIndex: 0,
    explanation:
      'C’est vrai ! Vérifier régulièrement ses traces publiques (avec un adulte) aide à contrôler son e-réputation et à demander la suppression d’informations indésirables si nécessaire.',
  },
  {
    id: 'q-42-15',
    competency: '4.2',
    type: 'order',
    context: 'Régler un nouveau compte numérique avant de l’utiliser',
    prompt: 'Ordonne ces 4 étapes dans le bon ordre chronologique :',
    items: [
      'Vérifier avec un adulte l’âge requis et si l’application est vraiment utile',
      'Régler la confidentialité du profil sur « Privé » et couper la géolocalisation inutile',
      'Choisir un pseudonyme neutre sans nom réel ni collège, avec un mot de passe unique',
      'Publier uniquement des contenus respectueux de soi et des autres',
    ],
    correctOrder: [0, 2, 1, 3],
    explanation:
      'On demande d’abord l’avis d’un adulte, on crée un compte avec pseudo neutre et mot de passe robuste, on paramètre la confidentialité en Privé avant de commencer à publier.',
  },

  // =========================================================================
  // 4.3 PROTÉGER LA SANTÉ, LE BIEN-ÊTRE ET L'ENVIRONNEMENT (15 questions)
  // =========================================================================
  {
    id: 'q-43-1',
    competency: '4.3',
    type: 'qcm',
    context: 'Prévenir la fatigue visuelle pendant les devoirs sur écran',
    prompt:
      'Que recommande la règle « 20-20-20 » pour reposer ses yeux devant un écran ?',
    options: [
      'Toutes les 20 minutes, regarder au loin (à environ 6 m / 20 pieds) pendant 20 secondes',
      'Travailler 20 heures d’affilée puis dormir 20 minutes',
      'Approcher le nez à 20 millimètres de l’écran toutes les 20 secondes',
      'Augmenter la luminosité de 20 % toutes les 20 minutes',
    ],
    correctIndex: 0,
    explanation:
      'Fixer un écran de près fatigue les muscles des yeux. Regarder au loin pendant 20 secondes toutes les 20 minutes détend la vue.',
  },
  {
    id: 'q-43-2',
    competency: '4.3',
    type: 'qcm',
    context: 'Posture et ergonomie au bureau de la maison',
    prompt:
      'Quelle installation est la meilleure pour éviter les douleurs au dos et à la nuque quand tu rédiges un dossier sur ordinateur ?',
    options: [
      'Assis le dos droit sur une chaise, pieds à plat au sol, haut de l’écran à hauteur des yeux',
      'Allongé sur le ventre sur le lit avec l’écran posé contre l’oreiller',
      'Affalé sur le canapé avec la tête complètement penchée vers les genoux',
      'Debout dans le noir complet pendant deux heures sans pause',
    ],
    correctIndex: 0,
    explanation:
      'Une bonne ergonomie (dos soutenu, pieds au sol, écran à hauteur des yeux dans une pièce éclairée) évite les tensions du cou et du dos.',
  },
  {
    id: 'q-43-3',
    competency: '4.3',
    type: 'boolean',
    context: 'Utilisation des écrans le soir et qualité du sommeil',
    prompt:
      'Vrai ou Faux : Regarder des vidéos au lit juste avant de dormir ne gêne pas le sommeil si on baisse un peu le son.',
    options: ['Vrai', 'Faux'],
    correctIndex: 1,
    explanation:
      'C’est faux ! La lumière bleue de l’écran retarde la sécrétion de l’hormone du sommeil et le contenu garde le cerveau excité. Il faut couper les écrans environ 1 heure avant de dormir.',
  },
  {
    id: 'q-43-4',
    competency: '4.3',
    type: 'qcm',
    context: 'Écoute de musique ou de podcasts avec un casque',
    prompt:
      'Comment protéger ton audition quand tu écoutes de la musique ou un cours audio avec des écouteurs ?',
    options: [
      'Garder le volume modéré (environ 60 % maximum) et faire des pauses régulières sans casque',
      'Mettre le volume à 100 % pour couvrir tous les bruits du bus',
      'Dormir toute la nuit avec la musique au maximum dans les oreilles',
      'Enfoncer un seul écouteur très fort pour compenser l’autre oreille',
    ],
    correctIndex: 0,
    explanation:
      'Un volume trop fort et prolongé abîme de manière irréversible les cellules de l’oreille interne. Garde un volume modéré et accorde du repos à tes oreilles.',
  },
  {
    id: 'q-43-5',
    competency: '4.3',
    type: 'scenario',
    context: 'Réaction face à des moqueries répétées sur un groupe en ligne',
    prompt:
      'Un élève reçoit tous les soirs des moqueries et montages méchants sur un groupe de messagerie. En tant que témoin ou victime, que faut-il faire ?',
    options: [
      'Ne pas relayer, faire des captures d’écran comme preuves, bloquer et prévenir des adultes ou le 3018',
      'Répondre avec encore plus d’insultes pour se défendre tout seul',
      'Supprimer tous les messages sans faire de capture et n’en parler à personne',
      'Mettre un pouce bleu (« j’aime ») pour ne pas se faire remarquer',
    ],
    correctIndex: 0,
    explanation:
      'Face au cyberharcèlement, il ne faut jamais rester seul ni liker/relayer : conserve les preuves par capture d’écran, bloque les comptes et alerte tes parents, le collège ou le 3018.',
  },
  {
    id: 'q-43-6',
    competency: '4.3',
    type: 'qcm',
    context: 'Numéro d’aide contre les violences numériques',
    prompt:
      'Quel numéro national gratuit, anonyme et confidentiel en France accompagne les jeunes victimes ou témoins de cyberharcèlement ?',
    options: [
      'Le 3018',
      'Le 118 218',
      'Le 3630',
      'Le 0800-JEUX',
    ],
    correctIndex: 0,
    explanation:
      'Le 3018 est le numéro officiel gratuit et confidentiel en France dédié aux jeunes face au harcèlement et aux violences numériques (par téléphone ou via l’application 3018).',
  },
  {
    id: 'q-43-7',
    competency: '4.3',
    type: 'qcm',
    context: 'Le numérique au service de l’inclusion scolaire',
    prompt:
      'Comment un outil numérique aide-t-il concrètement un élève dyslexique ou malvoyant à mieux suivre un cours ?',
    options: [
      'Grâce à la synthèse vocale (lecture à voix haute), au zoom, au contraste adapté ou aux polices lisibles',
      'En supprimant toutes les lettres et en les remplaçant par des sons aléatoires',
      'En réduisant la taille du texte à 5 pt pour économiser l’écran',
      'En bloquant le clavier pour empêcher d’écrire',
    ],
    correctIndex: 0,
    explanation:
      'Les fonctions d’accessibilité (synthèse vocale, réglage des polices, espacement, contraste, sous-titres) favorisent l’inclusion et le confort d’apprentissage pour tous.',
  },
  {
    id: 'q-43-8',
    competency: '4.3',
    type: 'boolean',
    context: 'Attention et notifications sur smartphone ou tablette',
    prompt:
      'Vrai ou Faux : Désactiver les notifications non essentielles pendant les devoirs aide à mieux se concentrer et à finir son travail plus vite.',
    options: ['Vrai', 'Faux'],
    correctIndex: 0,
    explanation:
      'C’est vrai ! Chaque sonnerie ou bannière coupe la concentration du cerveau. Activer le mode « Ne pas déranger » pendant les devoirs améliore l’efficacité et libère du temps de loisir.',
  },
  {
    id: 'q-43-9',
    competency: '4.3',
    type: 'qcm',
    context: 'Cycle de vie d’un équipement numérique',
    prompt:
      'Quelle étape de la vie d’un smartphone ou d’un ordinateur pollue le plus l’environnement (extraction de métaux, énergie, eau) ?',
    options: [
      'Sa fabrication (extraction des minerais rares et assemblage en usine)',
      'Le fait d’avoir un fond d’écran bleu plutôt que vert',
      'L’envoi de deux messages texte par jour',
      'Le nettoyage de l’écran avec un chiffon microfibre',
    ],
    correctIndex: 0,
    explanation:
      'Environ les trois quarts de l’impact écologique d’un appareil viennent de sa fabrication ! C’est pourquoi garder ses appareils longtemps ou choisir du reconditionné est si efficace.',
  },
  {
    id: 'q-43-10',
    competency: '4.3',
    type: 'qcm',
    context: 'Geste de sobriété numérique le plus efficace',
    prompt:
      'Ton téléphone fonctionne encore très bien, mais un nouveau modèle vient de sortir. Quel geste protège le plus la planète ?',
    options: [
      'Garder ton téléphone actuel plusieurs années et le réparer si la batterie faiblit',
      'Acheter un téléphone neuf tous les ans et jeter l’ancien dans un tiroir',
      'Changer de coque en plastique toutes les semaines',
      'Acheter deux téléphones neufs pour en avoir un de secours dans le sac',
    ],
    correctIndex: 0,
    explanation:
      'Allonger la durée de vie de ses équipements (protection, réparation, achat reconditionné) est le geste écologique n°1 dans le numérique.',
  },
  {
    id: 'q-43-11',
    competency: '4.3',
    type: 'scenario',
    context: 'Écouter de la musique pendant que tu révises ta leçon',
    prompt:
      'Tu veux écouter tes chansons préférées sur Internet tout en révisant. Quelle façon consomme le moins d’énergie sur le réseau et les data centers ?',
    options: [
      'Écouter en flux audio seul (ou fichier déjà téléchargé) plutôt que de lancer la vidéo en 4K en arrière-plan',
      'Lancer le clip vidéo en très haute définition 4K en 5G avec la luminosité au maximum',
      'Ouvrir la vidéo sur trois appareils en même temps dans la même pièce',
      'Laisser tourner la vidéo toute la nuit en boucle quand tu dors',
    ],
    correctIndex: 0,
    explanation:
      'La vidéo en haute définition transporte des centaines de fois plus de données que l’audio seul. Couper l’image inutile et préférer le Wi-Fi réduit la consommation énergétique.',
  },
  {
    id: 'q-43-12',
    competency: '4.3',
    type: 'qcm',
    context: 'Connexion à la maison entre Wi-Fi et réseau mobile',
    prompt:
      'Lorsque tu es chez toi à côté de la box Internet, quel mode de connexion consomme le moins d’énergie sur les réseaux ?',
    options: [
      'Le Wi-Fi (ou le câble Ethernet) plutôt que la 4G/5G',
      'La 4G/5G avec le Bluetooth allumé en plus',
      'Les deux en même temps pour aller deux fois plus loin',
      'Le réseau mobile en itinérance internationale',
    ],
    correctIndex: 0,
    explanation:
      'Transmettre des données en Wi-Fi ou par câble Ethernet consomme beaucoup moins d’électricité que de passer par les antennes relais 4G/5G.',
  },
  {
    id: 'q-43-13',
    competency: '4.3',
    type: 'scenario',
    context: 'Fin de vie d’une vieille souris cassée ou d’un téléphone hors d’usage',
    prompt:
      'Ta vieille souris filaire ou ton ancien chargeur est définitivement hors service et irréparable. Où dois-tu le jeter ?',
    options: [
      'Dans un point de collecte dédié aux déchets électroniques (bac DEEE en magasin ou déchetterie)',
      'Dans la poubelle ordinaire de la cuisine avec les épluchures',
      'Dans la poubelle jaune des emballages en carton',
      'Par la fenêtre dans le caniveau de la rue',
    ],
    correctIndex: 0,
    explanation:
      'Les équipements électriques et électroniques (DEEE) contiennent des substances polluantes et des métaux précieux recyclables : ils vont obligatoirement en borne de collecte dédiée.',
  },
  {
    id: 'q-43-14',
    competency: '4.3',
    type: 'boolean',
    context: 'Économie d’énergie à la maison et au collège',
    prompt:
      'Vrai ou Faux : Éteindre complètement l’ordinateur et l’écran le soir (au lieu de les laisser en veille toute la nuit) évite un gaspillage inutile d’électricité.',
    options: ['Vrai', 'Faux'],
    correctIndex: 0,
    explanation:
      'C’est vrai ! Un appareil en veille continue de consommer de l’électricité toute la nuit. L’éteindre ou couper la multiprise économise de l’énergie et préserve les composants.',
  },
  {
    id: 'q-43-15',
    competency: '4.3',
    type: 'order',
    context: 'Une soirée équilibrée et responsable pour un élève de 6e',
    prompt: 'Classe ces 4 étapes de la fin d’après-midi jusqu’au coucher dans l’ordre logique :',
    items: [
      'Poser téléphone et tablette dans le salon au moins 1 h avant de dormir pour lire ou se détendre',
      'Faire ses devoirs sur bureau bien éclairé avec le mode « Ne pas déranger » et une pause visuelle toutes les 20 min',
      'Éteindre complètement l’ordinateur et la multiprise après avoir sauvegardé son travail',
      'S’endormir sereinement dans une chambre sans écran ni notification',
    ],
    correctOrder: [1, 2, 0, 3],
    explanation:
      'On travaille concentré avec une bonne posture et des pauses, on sauvegarde et on éteint l’ordinateur, on coupe les écrans 1 h avant le coucher, puis on dort dans le calme.',
  },

  // =========================================================================
  // 5.1 RÉSOUDRE DES PROBLÈMES TECHNIQUES (15 questions)
  // =========================================================================
  {
    id: 'q-51-1',
    competency: '5.1',
    type: 'qcm',
    context: 'En salle informatique avant de commencer ton travail',
    prompt:
      'L’ordinateur devant toi ne s’allume pas quand tu appuies sur le bouton Marche. Que vérifies-tu EN PREMIER ?',
    options: [
      'Que les câbles d’alimentation sont bien branchés et que la multiprise ou l’interrupteur est allumé',
      'Tu ouvres le boîtier de l’ordinateur avec une règle en plastique pour regarder dedans',
      'Tu appuies 50 fois très vite sur la barre d’espace du clavier',
      'Tu formates la clé USB d’un camarade sur le poste voisin',
    ],
    correctIndex: 0,
    explanation:
      'En dépannage, on vérifie toujours d’abord les éléments simples et physiques : prise branchée, multiprise allumée et câble d’alimentation bien enfoncé, sans jamais démonter le matériel.',
  },
  {
    id: 'q-51-2',
    competency: '5.1',
    type: 'qcm',
    context: 'Application bloquée pendant la création d’un diaporama',
    prompt:
      'Ton logiciel de présentation ne répond plus du tout (« Ne répond pas ») alors que le reste de l’ordinateur fonctionne encore. Quelle solution propre évite de perdre le contrôle ?',
    options: [
      'Ouvrir le Gestionnaire des tâches (Ctrl + Maj + Échap) pour fermer uniquement le logiciel figé',
      'Arracher la prise électrique du mur pendant que l’ordinateur tourne',
      'Laisser l’ordinateur sans jamais y toucher jusqu’à la semaine suivante',
      'Supprimer le dossier Mes Documents pour alléger la souris',
    ],
    correctIndex: 0,
    explanation:
      'Le Gestionnaire des tâches (ou Forcer à quitter sur Mac) permet de fermer uniquement l’application bloquée sans couper brutalement l’ordinateur.',
  },
  {
    id: 'q-51-3',
    competency: '5.1',
    type: 'boolean',
    context: 'Connexion Wi-Fi impossible sur une tablette ou un portable',
    prompt:
      'Vrai ou Faux : Si aucune page Internet ne charge alors que la box fonctionne pour les autres, vérifier si le « Mode Avion » a été activé par erreur est un bon réflexe.',
    options: ['Vrai', 'Faux'],
    correctIndex: 0,
    explanation:
      'C’est vrai ! Le Mode Avion coupe toutes les connexions sans fil (Wi-Fi et Bluetooth). Le désactiver rétablit immédiatement la connexion.',
  },
  {
    id: 'q-51-4',
    competency: '5.1',
    type: 'scenario',
    context: 'Téléchargement d’une fiche d’exercices depuis l’ENT',
    prompt:
      'Tu viens de télécharger le PDF de ton devoir de maths, mais tu ne le vois pas sur le Bureau. Où dois-tu regarder en priorité pour le retrouver ?',
    options: [
      'Dans le dossier « Téléchargements » (ou via la barre de recherche du gestionnaire de fichiers)',
      'Dans les paramètres du fond d’écran',
      'Sous le tapis de souris de l’ordinateur',
      'Il faut forcément refaire le téléchargement 10 fois de suite',
    ],
    correctIndex: 0,
    explanation:
      'Par défaut, les navigateurs web rangent tous les fichiers récupérés en ligne dans le dossier « Téléchargements ». La barre de recherche par nom ou extension (« .pdf ») aide aussi à le retrouver vite.',
  },
  {
    id: 'q-51-5',
    competency: '5.1',
    type: 'scenario',
    context: 'Suppression accidentelle d’un document texte',
    prompt:
      'Tu as supprimé par erreur ton exposé de SVT sur ton ordinateur. Avant de tout réécrire, où peux-tu le récupérer en deux clics ?',
    options: [
      'Dans la Corbeille : clic droit sur le fichier puis « Restaurer »',
      'En éteignant puis en rallumant l’écran avec le bouton',
      'En changeant la luminosité du clavier',
      'En ouvrant une nouvelle page blanche vide dans le navigateur',
    ],
    correctIndex: 0,
    explanation:
      'Tant que la Corbeille n’a pas été vidée, un fichier supprimé s’y trouve encore et peut être remis exactement à sa place d’origine grâce à « Restaurer ».',
  },
  {
    id: 'q-51-6',
    competency: '5.1',
    type: 'qcm',
    context: 'Débranchement d’une clé USB après enregistrement',
    prompt:
      'Pourquoi faut-il toujours cliquer sur « Éjecter en toute sécurité » avant de retirer une clé USB de l’ordinateur ?',
    options: [
      'Pour s’assurer que toutes les écritures de fichiers sont bien terminées et éviter d’abîmer ou perdre tes devoirs',
      'Pour nettoyer les virus du clavier automatiquement',
      'Pour doubler la capacité mémoire de la clé USB',
      'Pour éteindre la lampe du bureau en même temps',
    ],
    correctIndex: 0,
    explanation:
      'Si l’ordinateur finit encore d’écrire un fichier en arrière-plan quand tu tires la clé, le document peut devenir illisible (corrompu). L’éjection sécurisée évite ce risque.',
  },
  {
    id: 'q-51-7',
    competency: '5.1',
    type: 'scenario',
    context: 'Problème audio pendant un exposé en classe',
    prompt:
      'Tu lances ton podcast sur l’ordinateur de la classe mais aucun son ne sort des enceintes, alors que la barre de lecture avance bien. Que vérifies-tu ?',
    options: [
      'Que le son n’est pas en mode « Muet » et que la bonne sortie audio (haut-parleurs, pas un casque Bluetooth) est sélectionnée',
      'Que la police de ton titre est bien en gras et en bleu',
      'Que le câble de la souris est bien branché sur l’imprimante',
      'Que la fenêtre du navigateur est réduite en tout petit',
    ],
    correctIndex: 0,
    explanation:
      'Très souvent, le son est simplement coupé (Muet) ou envoyé vers une autre sortie (casque branché, Bluetooth ou écran HDMI sans enceintes).',
  },
  {
    id: 'q-51-8',
    competency: '5.1',
    type: 'qcm',
    context: 'Projection d’un diaporama au tableau',
    prompt:
      'Tu as branché le câble HDMI du vidéoprojecteur à l’ordinateur, mais le tableau reste bleu ou vide. Quel raccourci clavier Windows permet de choisir le mode « Dupliquer » ?',
    options: [
      'Touche Windows + P',
      'Ctrl + A',
      'Alt + F4',
      'Maj + Retour arrière',
    ],
    correctIndex: 0,
    explanation:
      'Le raccourci Windows + P (P pour Projecteur) ouvre le menu permettant de choisir « Dupliquer » (même image sur le PC et au tableau) ou « Étendre ».',
  },
  {
    id: 'q-51-9',
    competency: '5.1',
    type: 'scenario',
    context: 'Connexion à ton compte ENT au collège',
    prompt:
      'L’ENT affiche « Identifiant ou mot de passe incorrect » alors que tu es sûr de taper le bon mot de passe. Quel détail matériel très fréquent dois-tu contrôler sur le clavier ?',
    options: [
      'Si la touche « Verr Maj » (Caps Lock) est activée ou si le pavé numérique (Verr Num) est éteint',
      'Si l’écran est bien incliné à 90 degrés',
      'Si le tapis de souris est bien centré',
      'Si le bouton de volume est à 50 %',
    ],
    correctIndex: 0,
    explanation:
      'Les mots de passe distinguent minuscules et majuscules ! Une touche Verr Maj allumée par mégarde transforme toutes les lettres en majuscules.',
  },
  {
    id: 'q-51-10',
    competency: '5.1',
    type: 'boolean',
    context: 'Stockage saturé sur une tablette ou un ordinateur',
    prompt:
      'Vrai ou Faux : Lorsque la mémoire de stockage d’un appareil est pleine à 100 %, l’appareil peut ralentir fortement et bloquer l’enregistrement de nouveaux fichiers ou mises à jour.',
    options: ['Vrai', 'Faux'],
    correctIndex: 0,
    explanation:
      'C’est vrai ! Le système d’exploitation a besoin d’espace libre pour fonctionner. Vider la Corbeille et supprimer les gros fichiers inutiles règle souvent ces ralentissements.',
  },
  {
    id: 'q-51-11',
    competency: '5.1',
    type: 'scenario',
    context: 'Impression d’un travail au CDI',
    prompt:
      'Tu as cliqué sur « Imprimer », mais rien ne sort de l’imprimante devant toi. Quelle vérification fais-tu sur l’ordinateur avant de cliquer 10 fois de plus sur Imprimer ?',
    options: [
      'Vérifier que la bonne imprimante est sélectionnée (et non « Enregistrer en PDF » ou une autre salle) puis regarder la file d’attente',
      'Cliquer 15 fois de suite sur Imprimer pour forcer la machine',
      'Débrancher toutes les imprimantes du CDI',
      'Changer la couleur du texte en jaune clair',
    ],
    correctIndex: 0,
    explanation:
      'Cliquer 10 fois crée 10 impressions à la suite dès que le souci (mauvaise imprimante choisie, bac sans papier, file en pause) est réglé !',
  },
  {
    id: 'q-51-12',
    competency: '5.1',
    type: 'qcm',
    context: 'Page web qui s’affiche mal dans le navigateur',
    prompt:
      'Un site éducatif affiche une erreur bizarre ou une mise en page cassée dans ton navigateur habituel. Que peux-tu tester pour savoir d’où vient le problème ?',
    options: [
      'Actualiser la page (F5 / Ctrl + R), vider le cache ou ouvrir la page dans un autre navigateur web',
      'Supprimer tous tes devoirs de français',
      'Débrancher la box Internet de tout l’immeuble',
      'Redessiner la page à la main sur Paint',
    ],
    correctIndex: 0,
    explanation:
      'Actualiser, vider le cache ou tester un second navigateur permet de vérifier rapidement si le blocage vient d’un fichier temporaire périmé ou d’une extension du navigateur.',
  },
  {
    id: 'q-51-13',
    competency: '5.1',
    type: 'scenario',
    context: 'Demander de l’aide au professeur ou au référent numérique',
    prompt:
      'Malgré tes vérifications, un logiciel du collège affiche une fenêtre d’erreur technique et bloque ton travail. Que prépares-tu pour aider l’adulte qui va intervenir ?',
    options: [
      'Une capture d’écran (ou note précise) du message d’erreur et l’explication claire de ce que tu faisais avant la panne',
      'Tu fermes la fenêtre d’erreur tout de suite et tu dis juste « Ça marche pas » sans précision',
      'Tu essaies de démonter le clavier avec un stylo',
      'Tu changes de place sans rien dire à personne',
    ],
    correctIndex: 0,
    explanation:
      'Le texte exact du message d’erreur et les étapes qui ont provoqué la panne donnent immédiatement la clé du problème à la personne qui dépanne.',
  },
  {
    id: 'q-51-14',
    competency: '5.1',
    type: 'boolean',
    context: 'Sécurité matérielle en salle de classe',
    prompt:
      'Vrai ou Faux : Si l’ordinateur du collège chauffe ou fait un bruit anormal, un élève de 6e doit ouvrir lui-même l’arrière de la tour pour réparer le ventilateur.',
    options: ['Vrai', 'Faux'],
    correctIndex: 1,
    explanation:
      'C’est faux ! Pour ta sécurité (risque électrique) et pour ne pas abîmer le matériel du collège, il faut prévenir immédiatement le professeur ou le référent technique.',
  },
  {
    id: 'q-51-15',
    competency: '5.1',
    type: 'order',
    context: 'Démarche méthodique face à un souci technique sur ton poste',
    prompt: 'Classe ces 4 étapes de dépannage dans le bon ordre logique :',
    items: [
      'Si le blocage persiste, noter ou capturer le message d’erreur pour demander de l’aide à un adulte ou au CDI',
      'Vérifier les éléments physiques simples (alimentation, batterie, câbles, mode Avion/Wi-Fi)',
      'Observer précisément le problème (aucune image, pas de son, logiciel figé, erreur réseau)',
      'Fermer l’application bloquée proprement ou redémarrer l’appareil après sauvegarde',
    ],
    correctOrder: [2, 1, 3, 0],
    explanation:
      'On observe d’abord le symptôme, on vérifie les branchements et le réseau, on relance proprement le logiciel ou l’appareil, et on sollicite de l’aide avec les infos précises si besoin.',
  },

  // =========================================================================
  // 5.2 ÉVOLUER DANS UN ENVIRONNEMENT NUMÉRIQUE (15 questions)
  // =========================================================================
  {
    id: 'q-52-1',
    competency: '5.2',
    type: 'qcm',
    context: 'Comprendre les composants de ton environnement de travail',
    prompt:
      'Quel est le rôle principal d’un système d’exploitation (comme Windows, macOS, Linux, Android ou iOS) ?',
    options: [
      'Gérer le matériel, les fichiers, l’écran et permettre de lancer les applications',
      'Uniquement afficher l’heure en haut de l’écran',
      'Remplacer la prise électrique murale par une batterie infinie',
      'Corriger automatiquement les exercices de mathématiques à ta place',
    ],
    correctIndex: 0,
    explanation:
      'Le système d’exploitation (OS) est le programme central qui fait le lien entre le matériel (processeur, disque, clavier, écran) et toutes tes applications.',
  },
  {
    id: 'q-52-2',
    competency: '5.2',
    type: 'qcm',
    context: 'Branchement d’une nouvelle imprimante ou webcam à la maison',
    prompt:
      'Comment s’appelle le petit programme qui permet au système d’exploitation de dialoguer avec un matériel précis (imprimante, carte graphique, scanner) ?',
    options: [
      'Un pilote (ou driver)',
      'Un sommaire automatique',
      'Un cookie publicitaire',
      'Un diaporama',
    ],
    correctIndex: 0,
    explanation:
      'Un pilote (driver) joue le rôle de traducteur entre le système d’exploitation et un périphérique matériel spécifique.',
  },
  {
    id: 'q-52-3',
    competency: '5.2',
    type: 'scenario',
    context: 'Réglage du clavier pendant la rédaction d’un exposé',
    prompt:
      'Tu tapes la lettre « A » sur ton clavier mais un « Q » apparaît à l’écran, et les chiffres demandent d’appuyer différemment. Que vient-il de se passer et comment le corriger ?',
    options: [
      'Le clavier est passé en disposition anglaise (QWERTY) ; il faut rebasculer la langue du clavier en Français (AZERTY)',
      'Le clavier est définitivement cassé et il faut le jeter',
      'L’écran est à l’envers et il faut retourner l’ordinateur',
      'Le traitement de texte a inventé une langue secrète',
    ],
    correctIndex: 0,
    explanation:
      'En France on utilise la disposition AZERTY. Un raccourci involontaire (Alt+Maj ou Win+Espace) peut basculer en QWERTY ; il suffit de reselectionner « FRA » dans la barre des tâches.',
  },
  {
    id: 'q-52-4',
    competency: '5.2',
    type: 'qcm',
    context: 'Raccourcis clavier utiles dans tous les logiciels',
    prompt:
      'Tu viens de supprimer une phrase importante par erreur dans ton devoir. Quel raccourci clavier universel permet d’annuler immédiatement la dernière action ?',
    options: [
      'Ctrl + Z (ou Cmd + Z sur Mac)',
      'Ctrl + P',
      'Ctrl + S',
      'Échap + Suppr',
    ],
    correctIndex: 0,
    explanation:
      'Ctrl + Z annule la dernière action dans presque tous les logiciels ! C’est l’un des raccourcis les plus utiles à connaître dès la 6e.',
  },
  {
    id: 'q-52-5',
    competency: '5.2',
    type: 'scenario',
    context: 'Installer un logiciel gratuit pour faire du montage audio',
    prompt:
      'Tu veux installer Audacity à la maison avec tes parents pour monter un podcast d’anglais. Quelle est la démarche la plus sûre ?',
    options: [
      'Le télécharger depuis la logithèque/boutique officielle ou le site web officiel de l’éditeur, en lisant chaque étape',
      'Cliquer sur le premier gros bouton vert « TÉLÉCHARGER ICI » d’une publicité sur un blog inconnu',
      'Installer trois barres d’outils bonus proposées par un site de téléchargement tiers',
      'Demander un fichier inconnu envoyé par un inconnu sur un chat de jeu',
    ],
    correctIndex: 0,
    explanation:
      'Télécharger depuis la source officielle (boutique ou site de l’éditeur) et lire attentivement les écrans d’installation évite les logiciels publicitaires et virus.',
  },
  {
    id: 'q-52-6',
    competency: '5.2',
    type: 'boolean',
    context: 'Suppression d’une application devenue inutile',
    prompt:
      'Vrai ou Faux : Mettre à la corbeille l’icône d’un logiciel qui était sur le Bureau suffit à désinstaller complètement ce logiciel de l’ordinateur.',
    options: ['Vrai', 'Faux'],
    correctIndex: 1,
    explanation:
      'C’est faux ! L’icône sur le Bureau n’est qu’un simple raccourci. Pour désinstaller proprement le programme et libérer l’espace, il faut passer par Paramètres → Applications → Désinstaller.',
  },
  {
    id: 'q-52-7',
    competency: '5.2',
    type: 'qcm',
    context: 'Choix d’outils numériques selon ses besoins et ses valeurs',
    prompt:
      'Qu’est-ce qui caractérise un « logiciel libre » (comme LibreOffice, Firefox, GIMP ou Audacity) ?',
    options: [
      'Son code est ouvert, on peut l’utiliser, le partager gratuitement et sans publicité intrusive',
      'Il ne fonctionne que pendant 7 jours gratuits avant de demander une carte bancaire',
      'Il supprime tous tes fichiers au bout d’un mois',
      'Il est réservé uniquement aux élèves qui ont plus de 18 ans',
    ],
    correctIndex: 0,
    explanation:
      'Un logiciel libre respecte les utilisateurs : gratuit à utiliser, code transparent vérifiable, sans pistage commercial caché ni abonnement forcé.',
  },
  {
    id: 'q-52-8',
    competency: '5.2',
    type: 'qcm',
    context: 'Compatibilité durable des documents créés au collège',
    prompt:
      'Pourquoi privilégier des formats ouverts (comme .odt, .png, .pdf) plutôt qu’un format fermé lié à une seule marque payante ?',
    options: [
      'Pour que n’importe quel camarade ou professeur puisse ouvrir et relire ton travail avec différents logiciels gratuits, même dans plusieurs années',
      'Pour empêcher tes professeurs d’ouvrir ton devoir',
      'Pour que le fichier pèse 100 fois plus lourd sur le disque dur',
      'Pour changer automatiquement la langue du texte en latin',
    ],
    correctIndex: 0,
    explanation:
      'Les formats ouverts reposent sur des règles publiques : ils garantissent la liberté de choix du logiciel et la durabilité de tes documents.',
  },
  {
    id: 'q-52-9',
    competency: '5.2',
    type: 'scenario',
    context: 'Organisation des devoirs sur l’ordinateur et l’ENT',
    prompt:
      'Comment organiser tes dossiers dès le début de l’année de 6e pour retrouver instantanément n’importe quel devoir ?',
    options: [
      'Créer une arborescence claire : Documents → College_6e → Matière (Maths, Histoire, SVT…), avec des noms de fichiers explicites',
      'Tout poser en vrac sur le Bureau sous les noms « Nouveau1 », « Nouveau2 », « SansTitre »',
      'Tout enregistrer dans la Corbeille pour ne pas encombrer le dossier Documents',
      'Mélanger les photos de vacances et les exercices d’anglais sans aucun sous-dossier',
    ],
    correctIndex: 0,
    explanation:
      'Une arborescence par année puis par matière, associée à des noms de fichiers clairs (ex. Expose_Rome_6B.odt), permet de ne jamais perdre un travail.',
  },
  {
    id: 'q-52-10',
    competency: '5.2',
    type: 'scenario',
    context: 'Accès rapide et sûr aux sites du collège',
    prompt:
      'Quelle bonne habitude dans ton navigateur te permet d’accéder en un clic à l’ENT et au portail du CDI sans risquer de cliquer sur un faux lien piège ?',
    options: [
      'Enregistrer les sites officiels dans tes Favoris / Marque-pages (Ctrl + D)',
      'Retaper « collège » dans un moteur de recherche publicitaire à chaque fois',
      'Écrire ton mot de passe ENT dans la barre de recherche publique',
      'Ouvrir 30 onglets différents et ne jamais fermer l’ordinateur de l’année',
    ],
    correctIndex: 0,
    explanation:
      'Les favoris (marque-pages) mènent directement à l’adresse officielle vérifiée : c’est plus rapide et cela protège contre les faux sites d’hameçonnage.',
  },
  {
    id: 'q-52-11',
    competency: '5.2',
    type: 'boolean',
    context: 'Installation de logiciels sur les postes du collège',
    prompt:
      'Vrai ou Faux : Sur un ordinateur du collège ou du CDI, les comptes élèves n’ont généralement pas le droit d’installer librement des logiciels afin de préserver la sécurité et la stabilité du réseau.',
    options: ['Vrai', 'Faux'],
    correctIndex: 0,
    explanation:
      'C’est vrai ! Les droits d’administration sont réservés aux responsables informatiques de l’établissement pour garantir que tous les postes restent sûrs, propres et fonctionnels pour chaque classe.',
  },
  {
    id: 'q-52-12',
    competency: '5.2',
    type: 'qcm',
    context: 'Adaptation à l’interface d’un nouveau logiciel',
    prompt:
      'Tu ouvres un nouveau logiciel de retouche d’image que tu ne connais pas encore. Quel bouton symbolisé par une roue dentée (engrenage) sert presque toujours à la même chose dans tous les outils ?',
    options: [
      'Ouvrir les « Paramètres » ou « Réglages » pour personnaliser l’outil',
      'Supprimer définitivement le disque dur',
      'Imprimer 100 copies du bureau',
      'Couper le Wi-Fi de la maison',
    ],
    correctIndex: 0,
    explanation:
      'Les icônes universelles (engrenage = Paramètres, loupe = Rechercher, flèche courbe = Annuler) te permettent de te repérer rapidement dans n’importe quel nouveau logiciel.',
  },
  {
    id: 'q-52-13',
    competency: '5.2',
    type: 'scenario',
    context: 'Confort d’utilisation personnalisé pour un collégien',
    prompt:
      'Le texte des menus et des pages web te paraît trop petit sur ton écran et te fatigue les yeux en fin d’après-midi. Que peux-tu configurer dans ton environnement ?',
    options: [
      'Agrandir la taille du texte / le zoom d’affichage dans les paramètres du système ou du navigateur (et activer le thème adapté)',
      'Coller ton visage à 5 cm de l’écran pendant deux heures',
      'Baisser la résolution au minimum jusqu’à rendre tout flou',
      'Écrire uniquement tout en majuscules rouges',
    ],
    correctIndex: 0,
    explanation:
      'Adapter les paramètres d’affichage (taille de texte, zoom Ctrl + « + », luminosité, thème clair/sombre) rend l’environnement confortable sans fatiguer la vue.',
  },
  {
    id: 'q-52-14',
    competency: '5.2',
    type: 'qcm',
    context: 'Découvrir une fonctionnalité inconnue dans un logiciel',
    prompt:
      'Comment savoir rapidement à quoi sert un bouton inconnu dans la barre d’outils d’un logiciel sans risquer de tout casser ?',
    options: [
      'Laisser le pointeur de la souris immobile 1 seconde dessus pour lire l’infobulle (ou consulter le menu Aide / F1)',
      'Cliquer au hasard sur tous les boutons du menu en fermant les yeux',
      'Éteindre l’ordinateur et ne plus jamais ouvrir ce logiciel',
      'Télécharger une autre application inconnue pour la remplacer',
    ],
    correctIndex: 0,
    explanation:
      'La plupart des interfaces modernes affichent une infobulle explicative au survol de la souris (et un menu Aide complet accessible avec F1).',
  },
  {
    id: 'q-52-15',
    competency: '5.2',
    type: 'order',
    context: 'Préparer proprement son environnement de travail numérique en début d’année',
    prompt: 'Ordonne ces 4 actions dans le bon ordre logique :',
    items: [
      'Créer des dossiers clairs par matière (6e → Histoire, SVT, Français…) et enregistrer l’ENT dans les favoris',
      'Adapter les réglages de confort (langue clavier AZERTY, taille de texte, thème clair/sombre)',
      'Vérifier les mises à jour du système d’exploitation et de sécurité sur l’appareil familial',
      'Installer avec un adulte les logiciels utiles (ex. LibreOffice) depuis leurs sites officiels',
    ],
    correctOrder: [2, 1, 3, 0],
    explanation:
      'On s’assure d’abord que le système est à jour, on règle son confort visuel et le clavier, on installe proprement les logiciels utiles depuis les sources officielles, puis on organise dossiers et favoris.',
  },
];
