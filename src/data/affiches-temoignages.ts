// Contenus éditoriaux de la page d'accueil.
// Chaque section ne s'affiche que si son tableau contient au moins un élément.

export interface Affiche {
  /** Chemin du visuel, ex. '/images/affiches/expo-2027.webp' (fichier déposé dans /public/images/affiches/) */
  src: string;
  /** Texte alternatif (accessibilité) */
  alt: string;
}

export interface Temoignage {
  /** Titre du texte (facultatif) */
  titre?: string;
  /** Texte du témoignage, un paragraphe par entrée */
  paragraphes: string[];
  /** Nom de l'auteur (facultatif) */
  auteur?: string;
  /** Qualité / fonction de l'auteur (facultatif) */
  qualite?: string;
}

export const affiches: Affiche[] = [
  // { src: '/images/affiches/affiche-1.webp', alt: 'Affiche — Le grand Mikado de la pensée humaine' },
];

export const temoignages: Temoignage[] = [
  {
    titre: 'Le grand Mikado de la pensée humaine',
    paragraphes: [
      '« Expressionnisme, minimalisme sont des mots qui vont très bien ensemble. »',
      'Malgré leur opposition entre abstraction, anonymat et expression personnelle, nous pourrions dire cela en chantant. Patrick Laumond a choisi de le dire et de l’illustrer au travers de son œuvre, baptisée « Le grand Mikado de la pensée humaine ».',
      'Cette conception artistique est bien sûr imprégnée du MétaHisme dont Patrick assume la paternité.',
      '« Le MétaHisme est une invitation à démultiplier les perspectives et à embrasser la complexité. C’est aussi une tentative d’élargissement des possibles. » écrit Marion Zilio, critique d’art et curatrice.',
      'Pour moi c’est avant tout l’expression d’un ami. Il est peu courant qu’un ami vous convie à l’imaginaire du vivant et son évolution sans limites. C’est en cela que Patrick se différencie. « Je suis passionné d’un monde en équilibre dans le déséquilibre », nous dit-il, en nous transportant dans un espace hors du temps, au milieu du tout, et de ce qui constitue le tout.',
      'J’ai comme beaucoup d’entre vous joué au Mikado. Je n’avais jamais imaginé que ce jeu d’adresse, à partir de baguettes, très simple dans ses règles, pouvait illustrer la pensée humaine. C’est la performance qu’a réalisée Patrick dans son œuvre. Au cœur d’un environnement blanc, brillant de richesse et de clarté, dépourvu de la moindre tache, où la pureté immaculée règne à la perfection, l’une des baguettes du jeu vient rompre la quiétude de ce majestueux équilibre et le destin de l’ordre établi.',
      'À la suite de cette percussion inattendue, par un des éléments, partie intégrante de l’œuvre, le rouge s’invite à la rencontre d’un blanc dominant installé en pleine sérénité. Par imprégnation surprise, il rompt l’équilibre établi d’un tableau limpide et maître de son avenir, en donnant naissance à un « autre jour ».',
      'Ainsi se bouleverse notre vie au quotidien ? L’imprévu serait-il le maître et l’artisan du devenir ?',
      'Comme beaucoup d’entre vous, j’ai illustré en tête ces réalités de la vie. J’ai revisité le drame d’un amour déséquilibré entre Boris et Veronica, « Quand passent les cigognes ». Tout semblait promis à un beau destin, quand l’appel à la guerre a changé cruellement le devenir des amoureux.',
      'Même les équilibres incontournables et réguliers de la vie de notre planète, ceux qui rythment inlassablement les mers et océans. Marées hautes, marées basses, caresses aux musiques harmonieuses sur le sable, les galets ou les rochers. Ce rituel semble imperturbable, interminable et cadencé à l’infini.',
      'Et pourtant ! Quand une éruption sous-marine survient, le tsunami rompt brutalement l’harmonie d’un environnement paisible et transforme les lieux avec violence et dévastation.',
      'Je laisse Patrick réagir : « Ce mec est complètement “con” ! Il écrit n’importe quoi ! »',
      'Ne soyez pas surpris de cette phrase. Ce pourrait être celle de l’artiste créateur de l’œuvre que nous admirons. Oui ! Bien sûr, il est lui aussi sujet à ces ruptures inattendues entre la sagesse, le calme, la sérénité et l’orage verbal qui étonne.',
      'C’est aussi pour cela qu’il est un ami que j’apprécie beaucoup. J’éprouve un grand plaisir à être à ses côtés aujourd’hui.',
      'Cette œuvre, j’aurais pu la décrire avec des mots qui dansent comme dans un poème. J’ai fait le choix de tenter de vous la faire aimer, au travers de ma perception d’un personnage attachant, haut en couleur et plein de talent dans le domaine de l’art et de la sensibilité humaine.',
      'Félicitations l’artiste ! Félicitations Patrick !',
    ],
    // TODO : nom de l’auteur du texte à confirmer avec Patrick
  },
];
