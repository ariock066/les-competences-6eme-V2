import { EXERCISES, type ExerciseQuestion } from './exercises.ts';

/**
 * 10 questions complémentaires de niveau 6e pour le Domaine 5 (5 sur 5.1, 5 sur 5.2)
 * afin que l'évaluation complète du Domaine 5 comporte 40 questions uniques (30 + 10).
 */
export const EVAL_EXTRA_EXERCISES: ExerciseQuestion[] = [
  // =========================================================================
  // 5.1 RÉSOUDRE DES PROBLÈMES TECHNIQUES (5 questions complémentaires)
  // =========================================================================
  {
    id: 'q-eval-51-16',
    competency: '5.1',
    type: 'scenario',
    context: 'Connexion Wi-Fi bloquée sur une tablette ou un portable',
    prompt:
      'Sur ta tablette à la maison, aucune page web ne s’ouvre alors que l’icône Wi-Fi affiche un point d’exclamation. Que vérifies-tu en premier ?',
    options: [
      'Que le mode Avion n’est pas activé et que tu es bien connecté au bon réseau Wi-Fi de la maison',
      'Que la luminosité de l’écran est au maximum',
      'Que le dossier Téléchargements contient au moins un PDF',
      'Que le clavier virtuel est bien en majuscules',
    ],
    correctIndex: 0,
    explanation:
      'Un mode Avion activé par erreur ou une connexion à un mauvais réseau coupe l’accès Internet. Vérifier le statut réseau et relancer le Wi-Fi résout souvent le souci.',
  },
  {
    id: 'q-eval-51-17',
    competency: '5.1',
    type: 'qcm',
    context: 'Écran d’ordinateur portable complètement noir au démarrage',
    prompt:
      'Tu appuies sur le bouton d’allumage d’un ordinateur portable en salle de technologie, mais rien ne s’affiche. Quel réflexe simple appliques-tu avant d’appeler le professeur ?',
    options: [
      'Vérifier que la batterie n’est pas vide en branchant le chargeur sur la prise secteur et en contrôlant le voyant lumineux',
      'Appuyer très fort au milieu de la dalle de l’écran',
      'Secouer le portable pour réveiller le disque dur',
      'Débrancher toutes les prises de la salle informatique',
    ],
    correctIndex: 0,
    explanation:
      'Une batterie totalement déchargée est la cause la plus fréquente d’un portable qui ne s’allume pas : on vérifie d’abord l’alimentation électrique et le voyant de charge.',
  },
  {
    id: 'q-eval-51-18',
    competency: '5.1',
    type: 'boolean',
    context: 'Décrire clairement un problème technique',
    prompt:
      'Vrai ou Faux : Pour obtenir de l’aide rapidement auprès du professeur ou du technicien, dire uniquement « ça marche pas » suffit largement.',
    options: ['Vrai', 'Faux'],
    correctIndex: 1,
    explanation:
      'C’est faux ! Pour diagnostiquer vite, il faut préciser quel appareil/logiciel est utilisé, ce que tu essayais de faire et quel message exact s’est affiché à l’écran.',
  },
  {
    id: 'q-eval-51-19',
    competency: '5.1',
    type: 'scenario',
    context: 'Clé USB non reconnue sur un poste du collège',
    prompt:
      'Tu branches ta clé USB sur un ordinateur du CDI, mais elle n’apparaît pas dans l’explorateur de fichiers. Quelle vérification logique fais-tu d’abord ?',
    options: [
      'Vérifier que la clé est bien enfoncée dans le bon sens et tester un autre port USB de l’ordinateur',
      'Formater immédiatement le disque dur de l’ordinateur du CDI',
      'Renommer tous les fichiers du Bureau en .usb',
      'Éteindre le vidéoprojecteur de la salle',
    ],
    correctIndex: 0,
    explanation:
      'Un port USB usé ou une clé mal enfoncée explique souvent l’absence de détection. Tester un autre port USB permet d’identifier tout de suite si le problème vient du port ou de la clé.',
  },
  {
    id: 'q-eval-51-20',
    competency: '5.1',
    type: 'qcm',
    context: 'Imprimante qui refuse d’imprimer un exposé',
    prompt:
      'Tu lances l’impression de ton exposé, mais rien ne sort de l’imprimante. Quel indice matériel vérifies-tu en premier sur l’imprimante ?',
    options: [
      'Qu’elle est allumée, qu’il y a du papier dans le bac et qu’aucun voyant d’erreur ou bourrage papier ne clignote',
      'Que ton exposé contient au moins quatre polices différentes',
      'Que le fond d’écran de ton ordinateur est blanc',
      'Que le microphone du casque audio est branché',
    ],
    correctIndex: 0,
    explanation:
      'Avant de relancer 10 fois l’impression (ce qui crée une file d’attente géante), on contrôle l’alimentation de l’imprimante, le bac à papier et les voyants d’alerte.',
  },

  // =========================================================================
  // 5.2 ÉVOLUER DANS UN ENVIRONNEMENT NUMÉRIQUE (5 questions complémentaires)
  // =========================================================================
  {
    id: 'q-eval-52-16',
    competency: '5.2',
    type: 'qcm',
    context: 'Comprendre le rôle du système d’exploitation',
    prompt:
      'Quel est le rôle principal du système d’exploitation (comme Linux, Windows ou macOS) sur un ordinateur ?',
    options: [
      'Faire le lien entre le matériel (écran, clavier, mémoire) et tes logiciels pour que tu puisses tout utiliser',
      'Corriger automatiquement tes fautes d’orthographe en histoire',
      'Remplacer la prise électrique quand il n’y a plus de courant',
      'Créer des affiches publicitaires sur Internet',
    ],
    correctIndex: 0,
    explanation:
      'Le système d’exploitation (OS) est le chef d’orchestre de l’appareil : il gère les fichiers, le matériel, les sessions utilisateurs et le lancement des applications.',
  },
  {
    id: 'q-eval-52-17',
    competency: '5.2',
    type: 'scenario',
    context: 'Libérer de l’espace disque devenu presque plein',
    prompt:
      'Ton ordinateur affiche un avertissement « Espace disque presque saturé ». Quelle action propre et sans danger permet de récupérer de la place ?',
    options: [
      'Trier le dossier Téléchargements, supprimer les anciens fichiers inutiles en double et vider la Corbeille',
      'Supprimer les dossiers système qui s’appellent « System32 » ou « usr »',
      'Changer la langue du clavier en anglais',
      'Débrancher la souris et le câble Ethernet',
    ],
    correctIndex: 0,
    explanation:
      'Les doublons, vidéos oubliées dans Téléchargements et fichiers restés dans la Corbeille occupent souvent des gigaoctets inutiles. On ne supprime jamais les dossiers du système.',
  },
  {
    id: 'q-eval-52-18',
    competency: '5.2',
    type: 'boolean',
    context: 'Mises à jour et sécurité du système',
    prompt:
      'Vrai ou Faux : Ignorer toutes les mises à jour de son système et de son navigateur pendant plusieurs années n’a aucune conséquence sur la sécurité.',
    options: ['Vrai', 'Faux'],
    correctIndex: 1,
    explanation:
      'C’est faux ! Les mises à jour corrigent des failles de sécurité découvertes récemment et améliorent la compatibilité des logiciels.',
  },
  {
    id: 'q-eval-52-19',
    competency: '5.2',
    type: 'scenario',
    context: 'Passer d’un ordinateur à un autre avec ses documents',
    prompt:
      'Tu as commencé un texte sur l’ordinateur du collège et tu veux le finir à la maison sans clé USB. Quel service de ton environnement numérique utilises-tu ?',
    options: [
      'L’espace de stockage en ligne (porte-documents ou cloud) de l’ENT sécurisé par ton identifiant',
      'L’historique des pages visitées sur le navigateur du CDI',
      'Le papier collé sur l’écran de la salle informatique',
      'La Corbeille de l’ordinateur du collège',
    ],
    correctIndex: 0,
    explanation:
      'Déposer son fichier dans le porte-documents (cloud) de l’ENT permet de le retrouver immédiatement depuis n’importe quel poste connecté avec son compte personnel.',
  },
  {
    id: 'q-eval-52-20',
    competency: '5.2',
    type: 'qcm',
    context: 'Choisir le bon outil selon la tâche scolaire',
    prompt:
      'Pour calculer automatiquement la moyenne des températures relevées pendant un mois en SVT et tracer un graphique, quel type de logiciel ouvres-tu ?',
    options: [
      'Un tableur (comme LibreOffice Calc)',
      'Un logiciel de montage audio (comme Audacity)',
      'Un éditeur de retouche photo (comme GIMP)',
      'Un lecteur vidéo (comme VLC)',
    ],
    correctIndex: 0,
    explanation:
      'Choisir le bon outil dans son environnement numérique fait gagner beaucoup de temps : un tableur est conçu pour les tableaux de nombres, les formules et les graphiques.',
  },
];

export const ALL_EVALUATION_EXERCISES: ExerciseQuestion[] = [
  ...EXERCISES,
  ...EVAL_EXTRA_EXERCISES,
];
