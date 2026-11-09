// Méthode HC v0.3 : dimensions de la contribution humaine et pondération par secteur.
// Source de référence : docs/methodologie.md. Garder les deux en cohérence.

const s = (fr, en) => ({ fr, en })

export const FAMILIES = [
  { id: 'A', name: s('Concevoir', 'Design') },
  { id: 'B', name: s('Diriger', 'Direct') },
  { id: 'C', name: s('Réaliser', 'Make') },
  { id: 'D', name: s('Finaliser', 'Finish') },
]

export const DIMENSIONS = [
  {
    id: 'D1', family: 'A',
    name: s('Intention et conception initiale', 'Intent and initial design'),
    short: s('Intention', 'Intent'),
    def: s('Le choix du sujet, du propos, de la forme et des contraintes de l’œuvre.', 'Choosing the subject, purpose, form and constraints of the work.'),
    observe: s('note d’intention, dossier de développement, premières versions datées', 'statement of intent, development file, early dated versions'),
  },
  {
    id: 'D2', family: 'A',
    name: s('Écriture et narration', 'Writing and narrative'),
    short: s('Écriture', 'Writing'),
    def: s('Scénario, dialogues, textes, structure narrative, narrative design.', 'Script, dialogue, text, narrative structure, narrative design.'),
    observe: s('versions successives, part du texte final écrite ou réécrite par des personnes', 'successive drafts, share of the final text written or rewritten by people'),
  },
  {
    id: 'D3', family: 'A',
    name: s('Recherche et documentation', 'Research and documentation'),
    short: s('Recherche', 'Research'),
    def: s('Le travail d’enquête, de référence et de vérification qui nourrit l’œuvre.', 'The investigation, reference and fact-checking work behind the piece.'),
    observe: s('sources, repérages, entretiens, relecture par des spécialistes', 'sources, scouting, interviews, review by specialists'),
  },
  {
    id: 'D4', family: 'B',
    name: s('Direction artistique', 'Art direction'),
    short: s('Direction artistique', 'Art direction'),
    def: s('Définir et maintenir une identité visuelle, sonore ou interactive cohérente.', 'Defining and keeping a consistent visual, sound or interactive identity.'),
    observe: s('bible graphique, chartes, retours de direction, critères de rejet', 'art bible, style guides, direction notes, rejection criteria'),
  },
  {
    id: 'D5', family: 'B',
    name: s('Sélection et arbitrage', 'Selection and judgement'),
    short: s('Sélection', 'Selection'),
    def: s('Les choix parmi des alternatives : prises, variantes, propositions générées, versions.', 'Choosing among alternatives: takes, variants, generated proposals, versions.'),
    observe: s('volume examiné, critères de choix, traces des rejets', 'volume reviewed, selection criteria, record of rejections'),
  },
  {
    id: 'D6', family: 'C',
    name: s('Création graphique et modélisation', 'Visual creation and modelling'),
    short: s('Création graphique', 'Visual creation'),
    def: s('Dessin, peinture, modélisation, texturing, rigging, maquette.', 'Drawing, painting, modelling, texturing, rigging, physical models.'),
    observe: s('fichiers sources natifs, calques, historiques, métadonnées de provenance', 'native source files, layers, histories, provenance metadata'),
  },
  {
    id: 'D7', family: 'C',
    name: s('Composition et réalisation', 'Composition and execution'),
    short: s('Réalisation', 'Execution'),
    def: s('Mise en scène, cadrage, prise de vue, interprétation, voix, mise en page, level design, programmation des systèmes.', 'Staging, framing, shooting, performance, voice, layout, level design, systems programming.'),
    observe: s('feuilles de service, contrats, prototypes, enregistrements, historique du code', 'call sheets, contracts, prototypes, recordings, code history'),
  },
  {
    id: 'D8', family: 'C',
    name: s('Transformation des productions générées', 'Reworking generated output'),
    short: s('Transformation', 'Reworking'),
    def: s('Le travail humain appliqué à des contenus générés pour les intégrer à l’œuvre. Sans objet si rien n’est généré.', 'Human work applied to generated content to fit it into the work. Not applicable if nothing is generated.'),
    observe: s('écart entre sortie brute et version finale, itérations, retouches', 'gap between raw output and final version, iterations, retouching'),
  },
  {
    id: 'D9', family: 'D',
    name: s('Montage et finition', 'Editing and finishing'),
    short: s('Montage', 'Editing'),
    def: s('Assemblage final, rythme, étalonnage, mixage, intégration, mise au point.', 'Final assembly, pacing, grading, mixing, integration, polish.'),
    observe: s('versions de montage, notes de finition, tests', 'edit versions, finishing notes, tests'),
  },
  {
    id: 'D10', family: 'D',
    name: s('Contrôle qualité et validation', 'Quality control and approval'),
    short: s('Validation', 'Approval'),
    def: s('Relecture, tests, responsabilité de publier. Presque toujours humaine, donc peu pondérée.', 'Review, testing, responsibility for release. Almost always human, so weighted low.'),
    observe: s('procédures de validation, signataires, rapports de test', 'approval procedures, signatories, test reports'),
  },
]

// Poids : 3 déterminant, 2 important, 1 secondaire. Hypothèses à tester.
const SECTORS = [
  { id: 'film', name: s('Cinéma', 'Film') },
  { id: 'animation', name: s('Animation', 'Animation') },
  { id: 'games', name: s('Jeu vidéo', 'Games') },
  { id: 'illustration', name: s('Illustration et BD', 'Illustration, comics') },
  { id: 'photo', name: s('Photographie', 'Photography') },
  { id: 'design', name: s('Design graphique', 'Graphic design') },
  { id: 'ads', name: s('Publicité', 'Advertising') },
  { id: 'architecture', name: s('Architecture', 'Architecture') },
]

const row = (film, animation, games, illustration, photo, design, ads, architecture) =>
  ({ film, animation, games, illustration, photo, design, ads, architecture })

export const SECTOR_WEIGHTS = {
  sectors: SECTORS,
  weights: {
    D1: row(3, 3, 3, 3, 3, 3, 3, 3),
    D2: row(3, 3, 2, 2, 1, 1, 2, 1),
    D3: row(1, 1, 1, 1, 2, 2, 2, 3),
    D4: row(2, 3, 3, 3, 2, 3, 3, 2),
    D5: row(2, 2, 2, 2, 3, 2, 2, 2),
    D6: row(1, 3, 3, 3, 1, 3, 2, 2),
    D7: row(3, 2, 3, 3, 3, 2, 2, 3),
    D8: row(2, 2, 2, 2, 2, 2, 2, 2),
    D9: row(3, 2, 1, 1, 2, 1, 3, 1),
    D10: row(1, 1, 1, 1, 1, 1, 1, 1),
  },
}
