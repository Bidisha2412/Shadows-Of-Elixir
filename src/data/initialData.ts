import {
  AuthorProfile,
  CuratedStory,
  FolioCollection,
  Manuscript,
  MentorAnalysis,
  VoiceAuthor,
} from '../types';

export const IMAGES = {
  logo: '/src/assets/images/elixr_calligraphic_x_logo.png',
  onboardingDesk: '/src/assets/images/onboarding_desk_vignette_1795907177656.jpg',
  solitudeLibrary: '/src/assets/images/editorial_solitude_library_1795907177557.jpg',
  copenhagenDesk: '/src/assets/images/copenhagen_winter_desk_1795907178109.jpg',
  japaneseMa: '/src/assets/images/japanese_ma_tearoom_1795907178215.jpg',
  elenaPortrait: '/src/assets/images/author_elena_portrait_1795907178590.jpg',
  botanicalStillLife: '/src/assets/images/botanical_notebook_stilllife_1795907179658.jpg',
};

export const INITIAL_PROMPTS = [
  {
    prompt: 'Describe a room you loved as a child without mentioning its objects.',
    guidance:
      'Focus purely on light, dust, drafts of air, reverberations, and the posture your body naturally held there.',
    estimatedMinutes: 12,
  },
  {
    prompt: 'Recall an evening twilight when nothing happened, yet everything shifted.',
    guidance:
      'Trace the change in temperature across the floorboards and the tone of a distant voice.',
    estimatedMinutes: 10,
  },
  {
    prompt: 'Write about a letter you drafted in thought but refused to commit to paper.',
    guidance:
      'Observe the cadence of unspoken sentences as you walked home through cold rain.',
    estimatedMinutes: 14,
  },
  {
    prompt: 'Detail the cadence of footsteps descending a familiar staircase in silence.',
    guidance:
      'Let the rhythm of the prose mirror the hesitation on the landing.',
    estimatedMinutes: 8,
  },
];

export const INITIAL_PROFILE: AuthorProfile = {
  name: 'Elena Rostova',
  role: 'Essayist & Narrative Non-Fiction Writer',
  location: 'Stockholm & Paris',
  bio: 'Exploring the tension between physical geography and domestic interiority. Words in The Atlantic, EliXR Review, and Archipelago.',
  avatar: IMAGES.elenaPortrait,
  daysOfPractice: 142,
  wordsCrafted: 48200,
  anthologiesCount: 4,
  pacing: 'Reflective',
  critiqueTone: 'Socratic',
  atmosphere: 'warm',
  fontSize: 'standard',
};

export const INITIAL_MANUSCRIPTS: Manuscript[] = [
  {
    id: 'ms-copenhagen',
    title: 'The Geometry of Winter Light in Copenhagen',
    genre: 'Personal Essay',
    folioId: 'folio-copenhagen',
    folioName: 'Copenhagen Notebooks',
    dateLabel: 'Wednesday, May 14',
    updatedLabel: 'Edited today at 09:42 AM',
    status: 'draft',
    privacy: 'Private Draft',
    progressPercent: 76,
    draftVersion: 'Draft v4.2',
    reflectionCount: 3,
    image: IMAGES.copenhagenDesk,
    imageCaption: 'Plate I — The Slant of Amber at Strandgade 14',
    pullQuote: '“We do not invent the hour; we merely grant it ink and an open window.”',
    pullQuoteSource: 'From the Copenhagen Fieldnotes',
    highlightedPhrase:
      'In Copenhagen, light does not simply enter a room; it negotiates with the fog, filtering through leaded glass until every surface acquires a quiet, muted luminescence.',
    craftNoteTitle: 'Craft Note · Sensory Cadence',
    craftNoteBody:
      '“Notice how ‘negotiates with the fog’ grants intentional volition to the season. The sensory texture feels grounded and architectural.”',
    paragraphs: [
      'The morning began with an unexpected slant of amber across the bleached ash floorboards. In Copenhagen, light does not simply enter a room; it negotiates with the fog, filtering through leaded glass until every surface acquires a quiet, muted luminescence.',
      'I had come here to write about silence, but the apartment had its own vocabulary of creaks, copper pipes humming in the walls, and the distant, measured cadence of bicycles cutting through slush in the courtyard below. Each sound became a measure of presence rather than intrusion.',
      'To surrender to the journal is to admit that time possesses grain. You run your thumb along the edge of the cotton rag page, feeling the deckle edge, wondering if the thought was ever truly yours or merely the resonance of the room demanding transcription.',
      'There is something inherently restorative in writing without the urge to persuade. The pen captures the pause before the kettle boils, the weight of wool against winter skin.',
    ],
  },
  {
    id: 'ms-departure',
    title: 'The Anatomy of Departure',
    genre: 'Personal Memoir',
    folioId: 'folio-mediterranean',
    folioName: 'Mediterranean Epistles',
    dateLabel: 'Saturday, May 10',
    updatedLabel: 'Edited 2h ago',
    status: 'draft',
    privacy: 'Private Draft',
    progressPercent: 62,
    draftVersion: 'Draft v2.8',
    reflectionCount: 3,
    paragraphs: [
      'There is a suitcase waiting on the linoleum, half packed with linen shirts and borrowed guilt. We leave things behind in pieces: a folded ticket inside a coat pocket, an unfinished conversation beside the dock, the weight of saltwater on wool.',
      'At dawn the ferry horn carried across the limestone harbor, low and unhurried, as though departing were merely another form of keeping still.',
    ],
  },
  {
    id: 'ms-kyoto',
    title: 'Notes on Kyoto Rain',
    genre: 'Haiku Cycle · Vignette',
    folioId: 'folio-kyoto',
    folioName: 'Kyoto Fieldnotes',
    dateLabel: 'Thursday, May 8',
    updatedLabel: 'Yesterday',
    status: 'draft',
    privacy: 'Private Draft',
    progressPercent: 35,
    draftVersion: 'Rough Fragment',
    reflectionCount: 1,
    paragraphs: [
      'The eaves at Gion drop singular pearls into shallow stone bowls. The cedar shingles darken one by one under early afternoon drizzle, like ink staining rough washi paper in an attic workshop.',
      'Nothing in the garden hurries to dry; even the moss accepts the afternoon as a slow distillation of mist.',
    ],
  },
  {
    id: 'ms-solitude-pub',
    title: 'The Architecture of Solitude',
    genre: 'Essays · Spatial Memory',
    folioId: 'folio-copenhagen',
    folioName: 'Copenhagen Notebooks',
    dateLabel: 'Spring Edition',
    updatedLabel: 'Autumn 2024',
    status: 'published',
    privacy: 'Ready for Review',
    draftVersion: 'Published',
    reflectionCount: 0,
    issueLabel: 'EliXR Review · Issue 41',
    seasonLabel: 'Autumn 2024',
    reads: 1840,
    highlights: 94,
    image: IMAGES.solitudeLibrary,
    imageCaption: 'Reading Room, Northern Archipelago',
    paragraphs: [
      'We do not write in a vacuum, but inside rooms whose silence carries its own peculiar weight. Monasteries, lighthouses, and the modern writer’s quiet desk all obey a hidden geometry of attention.',
      'The pitch of a ceiling and the coldness of morning floorboards insinuate themselves into our syntax long before we pick up the pen. To arrange a room for contemplation is already to compose the opening paragraph.',
    ],
  },
  {
    id: 'ms-letter-pub',
    title: 'Letter to a Young Essayist',
    genre: 'Craft & Form',
    folioId: 'folio-mediterranean',
    folioName: 'Mediterranean Epistles',
    dateLabel: 'Spring 2024',
    updatedLabel: 'Spring 2024',
    status: 'published',
    privacy: 'Ready for Review',
    draftVersion: 'Published',
    reflectionCount: 0,
    issueLabel: 'EliXR Review · Issue 39',
    seasonLabel: 'Spring 2024',
    reads: 3120,
    highlights: 186,
    paragraphs: [
      'Advice on patience, typography, and discarding the unnecessary ornament. Wait until the memory cools slightly before naming its emotion; warmth belongs in the texture of the noun, never in the urgency of the adjective.',
    ],
  },
  {
    id: 'ms-linen-stone',
    title: 'Memory in Linen and Stone',
    genre: 'Material Culture · Paris',
    folioId: 'folio-mediterranean',
    folioName: 'Mediterranean Epistles',
    dateLabel: 'Vol. 42',
    updatedLabel: 'Winter 2024',
    status: 'published',
    privacy: 'Ready for Review',
    draftVersion: 'Published',
    reflectionCount: 0,
    issueLabel: 'Quarterly Essay · Vol. 42',
    seasonLabel: 'Winter 2024',
    reads: 2450,
    highlights: 142,
    paragraphs: [
      'Traces left behind in antique textiles and limestone walkways across Île Saint-Louis, where personal archives outlive generations. Every worn threshold holds the quiet arithmetic of returning footsteps.',
    ],
  },
];

export const INITIAL_FOLIOS: FolioCollection[] = [
  {
    id: 'folio-copenhagen',
    name: 'Copenhagen Notebooks',
    description: 'Nordic design, solitary harbors, winter light.',
    essayCount: 6,
    updatedLabel: 'Updated 2d ago',
    icon: 'folder_special',
    accent: 'primary',
  },
  {
    id: 'folio-mediterranean',
    name: 'Mediterranean Epistles',
    description: 'Aegean salt, epistolary fragments, sunlit limestone.',
    essayCount: 4,
    updatedLabel: 'Updated May 10',
    icon: 'auto_stories',
    accent: 'secondary',
  },
  {
    id: 'folio-kyoto',
    name: 'Kyoto Fieldnotes',
    description: 'Shoji shadows, rain on cedar shingles, quiet tea rooms.',
    essayCount: 3,
    updatedLabel: 'Updated May 8',
    icon: 'book_2',
    accent: 'primary',
  },
];

export const INITIAL_STORIES: CuratedStory[] = [
  {
    id: 'story-solitude',
    title: 'The Architecture of Solitude: How Quiet Spaces Shape Prose',
    author: 'Clara Beauchamp',
    authorRole: 'Contributing Fellow',
    authorInitials: 'CB',
    category: 'Personal Essays',
    readTime: '8 Min Read',
    badge: 'Essay of the Day',
    excerpt:
      'We do not write in a vacuum, but inside rooms whose silence carries its own peculiar weight. The pitch of a ceiling and the coldness of morning floorboards insinuate themselves into our syntax long before we pick up the pen.',
    fullText: [
      'We do not write in a vacuum, but inside rooms whose silence carries its own peculiar weight. The pitch of a ceiling and the coldness of morning floorboards insinuate themselves into our syntax long before we pick up the pen.',
      'In the north wing of an old coastal house, morning arrives sideways through tall arched panes. Dust motes turn slowly in the amber shaft, reminding the writer that stillness is never empty—it is populated by slow attention.',
      'When Gaston Bachelard wrote of intimate immensity, he understood that a walnut desk placed three paces from a window is not merely furniture; it is an instrument for measuring inner weather.',
    ],
    image: IMAGES.solitudeLibrary,
    bookmarked: false,
    isFeatured: true,
    highlightsCount: 312,
  },
  {
    id: 'story-didion',
    title: 'On Joan Didion’s Sentence Cadence',
    author: 'Marcus Vance',
    authorRole: 'The Modern Essay',
    authorInitials: 'MV',
    category: 'The Craft of Writing',
    readTime: '5 min read',
    excerpt:
      'How parataxis, repeated proper nouns, and deliberate pauses create an unmistakable rhythm of detached clarity.',
    fullText: [
      'Notice how Didion refuses the easy bridge of subordinating conjunctions. Two clauses stand side by side like stones on a dry wall, leaving the reader to feel the gravity between them.',
      'Her notebooks were never depositories of finished wisdom; they were instruments for keeping faith with the physical detail before memory softened it into sentiment.',
    ],
    image: IMAGES.botanicalStillLife,
    bookmarked: true,
    highlightsCount: 194,
  },
  {
    id: 'story-anthropocene',
    title: 'Poetry in the Anthropocene',
    author: 'Yuna Lin',
    authorRole: 'Translated from Mandarin',
    authorInitials: 'YL',
    category: 'Poetry & Prose',
    readTime: '4 min read',
    excerpt:
      'Pressed botanicals, shifting frost lines, and how contemporary lyric verse names what is quietly disappearing.',
    fullText: [
      'To press a fern between cotton-rag pages is to acknowledge both preservation and fragility. Contemporary ecological verse borrows this patience: it observes without spectacle.',
      'In the margins of her field notebook, Lin records dates of first bloom beside fragments of classical Tang prosody, letting centuries converse across a single leaf.',
    ],
    image: IMAGES.onboardingDesk,
    bookmarked: false,
    highlightsCount: 128,
  },
  {
    id: 'story-notebooks',
    title: 'Why We Return to Hand-Bound Notebooks in a Digital Century',
    author: 'Arthur Pendelton',
    authorRole: 'Book Arts Historian',
    authorInitials: 'AP',
    category: 'Cultural Critique',
    readTime: '6 min read',
    excerpt:
      'The visceral resistance of cotton-rag paper offers a sanctuary against algorithmic anxiety and transient thought.',
    fullText: [
      'Every stroke of fountain-pen nib against linen tooth slows the hand down to the speed of genuine reflection. Unlike an infinite scroll, a sewn signature of sixteen pages imposes humane boundaries.',
      'When ink dries into sepia, the page remembers hesitation—the tiny pause where the nib rested while the mind searched for the truest verb.',
    ],
    image: IMAGES.botanicalStillLife,
    bookmarked: false,
    highlightsCount: 240,
  },
  {
    id: 'story-scent',
    title: 'The Language of Scent: Writing What Cannot Be Photographed',
    author: 'Camille Moreau',
    authorRole: 'Staff Pick',
    authorInitials: 'CM',
    category: 'Personal Essays',
    readTime: '10 min read',
    badge: 'Staff Pick',
    excerpt:
      'Olfactory metaphors resist digital reproduction, creating an intimate communion between prose and olfactory memory.',
    fullText: [
      'A photograph can archive the amber glass flask, the dried lavender stem, and the slant of late afternoon sun, yet it remains powerless before the aroma of crushed bergamot and damp wool.',
      'Only prose—patient, associative, rooted in the body—can summon a vanished autumn afternoon by naming the resin on a pine door.',
    ],
    image: IMAGES.onboardingDesk,
    bookmarked: false,
    highlightsCount: 165,
  },
  {
    id: 'story-trieste',
    title: 'A Winter in Trieste: On James Joyce’s Coffee and Notebooks',
    author: 'Leo Sterling',
    authorRole: 'Literary Travelogue',
    authorInitials: 'LS',
    category: 'Literary Fiction',
    readTime: '7 min read',
    excerpt:
      'Wandering the windblown Adriatic port where exile was transformed into the symphonic cadence of Dubliners.',
    fullText: [
      'When the Bora wind sweeps down from the limestone plateau into Piazza Unità, one understands why the cafes of Trieste became warm sanctuaries of ink and conversation.',
      'Over marble tables stained with espresso rings, exile ceases to be absence and becomes a sharper lens on home.',
    ],
    image: IMAGES.copenhagenDesk,
    bookmarked: false,
    highlightsCount: 148,
  },
];

export const MA_ANTHOLOGY_ESSAYS = [
  'I. Shoji Shadows & The Interval of Breath — Kenji Morita',
  'II. Typographic Silence on Cotton Rag — Elena Rostova',
  'III. The Unfinished Tea Bowl — Haruki Sato',
  'IV. Listening to Timber Settle at Dusk — Clara Beauchamp',
  'V. White Space as Narrative Gravity — Julian Vane',
  'VI. Marginalia on Returning Home — Mira Thorne',
];

export const INITIAL_AUTHORS: VoiceAuthor[] = [
  {
    id: 'auth-elena',
    name: 'Elena Rostova',
    discipline: 'Narrative Non-Fiction',
    bio: "Author of 'The Cartography of Solitude'. Chronicler of northern coasts.",
    avatar: IMAGES.elenaPortrait,
    following: true,
  },
  {
    id: 'auth-julian',
    name: 'Julian Vane',
    discipline: 'Aesthetics & Form',
    bio: 'Writing on quiet architecture, typography history, and tactile book arts.',
    avatar: IMAGES.copenhagenDesk,
    following: false,
  },
  {
    id: 'auth-mira',
    name: 'Mira Thorne',
    discipline: 'Lyric Poetry',
    bio: 'Prize-winning lyricist exploring translation, myth, and seasonal decay.',
    avatar: IMAGES.botanicalStillLife,
    following: false,
  },
];

export const DEFAULT_MENTOR_ANALYSIS: MentorAnalysis = {
  resonanceLabel: 'High Resonance',
  voiceAssessment:
    'Exceptional musicality in the tricolon phrasing (“creaks, copper pipes humming... cadence of bicycles”). The acoustic pacing pulls the reader inward with calm dignity.',
  targetPhrase: 'cutting through slush',
  suggestedPhrase: 'parting the slush',
  tuningRationale:
    'grants tighter sensory resonance and tactile resistance against the bicycle tires.',
  sensoryTitle: 'Deepen Sensory Texture',
  sensorySubtitle: 'Tactile grounding in early morning',
  sensoryPrompt:
    'The sound is vividly rendered. Would introducing the tactile chill of damp wool or the faint smell of cooling radiator iron heighten the solitude?',
  sensorySeeds: ['Cold enamel bath', 'Damp wool scarf', 'Linseed floorwax'],
  metaphorTitle: 'Unpack the Metaphor of ‘Silence’',
  metaphorSubtitle: 'Thematic tension in Chapter IV',
  metaphorQuestion:
    'Silence is framed as an expectation broken by mechanical life. Is the silence you seek an escape, or an honest confrontation?',
  marginaliaPrompts: [
    {
      prompt:
        'What object did you deliberately leave behind when you packed the brown leather suitcase?',
      effect: 'Ignites concrete regret',
    },
    {
      prompt:
        'Introduce an unresolved, spoken question from a stranger at the bakery counter.',
      effect: 'Breaks the internal monologue',
    },
  ],
};
