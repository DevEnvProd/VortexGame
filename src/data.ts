import { Category, Article, GamingSetupItem } from './types';

export const CATEGORIES: Category[] = [
  {
    id: 'lifestyle',
    title: 'Vortex Lifestyle',
    shortDescription: 'Explore the daily culture, setups, and ergonomics of modern digital athletes.',
    iconName: 'Gamepad2',
    accentColor: 'from-violet-500 to-indigo-600',
  },
  {
    id: 'rpg',
    title: 'RPG & Narratives',
    shortDescription: 'Immerse yourself in complex worldbuilding, story arcs, and character progression.',
    iconName: 'Compass',
    accentColor: 'from-amber-500 to-orange-600',
  },
  {
    id: 'esports',
    title: 'Competitive Esports',
    shortDescription: 'Reflex training, tactical theory, and high-performance hardware strategies.',
    iconName: 'Swords',
    accentColor: 'from-rose-500 to-red-600',
  },
  {
    id: 'indie',
    title: 'Indie Gems',
    shortDescription: 'Uncover innovative mechanics, striking pixel art, and solo-developer masterpieces.',
    iconName: 'Sparkles',
    accentColor: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'casino',
    title: 'Casino News',
    shortDescription: "Explore expert guides, game mechanics, and updates on Malaysia's leading Winbox platform.",
    iconName: 'Coins',
    accentColor: 'from-cyan-500 to-blue-600',
  },
];

export const LIFESTYLE_ARTICLES: Article[] = [
  {
    id: 'life-1',
    title: 'Designing the Ultimate Ergonomic Station',
    excerpt: 'How monitor height, chair lumbar support, and desk layout directly affect your cognitive endurance and wrist health.',
    readTime: '6 min read',
    category: 'lifestyle',
    publishedDate: 'June 28, 2026',
    content: [
      'The modern gaming lifestyle is as much about physical longevity as it is about in-game skill. Long gaming sessions require an environment that supports natural body mechanics to prevent fatigue and repetitive strain injuries.',
      'A true ergonomic station starts with the chair. High-quality lumbar support that fits the natural S-curve of your spine is essential. Your knees should be at a 90-degree angle with feet flat on the floor, and armrests adjusted so your shoulders remain relaxed.',
      'Next is screen placement. The top line of your monitor should be at or slightly below eye level, tilted back 10 to 20 degrees. This reduces neck strain and helps prevent eye fatigue. Position the display roughly an arm’s length away (20 to 30 inches).',
      'Lastly, the keyboard and mouse layout must allow your forearms to remain parallel to the floor, wrists straight. Implementing these minor physical adjustments elevates your focus, permitting peak cognitive performance across hours of deep play.',
    ],
  },
  {
    id: 'life-2',
    title: 'The Psychology of Flow State in Play',
    excerpt: 'Unlocking optimal performance through deep focus, structured challenges, and immediate sensory feedback.',
    readTime: '5 min read',
    category: 'lifestyle',
    publishedDate: 'June 25, 2026',
    content: [
      'Have you ever lost all track of time while playing, reacting to obstacles with effortless precision? This is the "flow state" — a psychological phenomenon coined by Mihaly Csikszentmihalyi, where action and awareness merge.',
      'In gaming, flow occurs when there is a perfect balance between the player’s skill level and the difficulty of the challenge. If a game is too easy, it leads to boredom; if it is too hard, it causes frustration. A well-designed game sits right on this "flow channel".',
      'Immediate feedback loops are key to maintaining this state. Every visual flare, sound cue, and haptic rumble reinforces your actions, creating a satisfying loop of decision, action, and reaction.',
      'To actively cultivate flow in your daily life, eliminate external distractions. Turn off notifications, use noise-canceling headphones, and approach your gaming session with a clear, singular goal. This mental discipline translates directly into academic and professional focus.',
    ],
  },
  {
    id: 'life-3',
    title: 'Nutrition and Cognition for Modern Gamers',
    excerpt: 'Fueling your brain for rapid decision-making, sustained visual attention, and physical endurance.',
    readTime: '4 min read',
    category: 'lifestyle',
    publishedDate: 'June 20, 2026',
    content: [
      'The cliché of the gamer fueled by sugary energy drinks and processed snacks is rapidly disappearing. Professional esports players and dedicated enthusiasts now treat their bodies like fine-tuned instruments.',
      'Sustained mental focus relies on steady blood glucose levels. High-sugar snacks trigger rapid spikes followed by severe crashes, destroying reflex times and decision-making accuracy. Instead, opt for complex carbohydrates and healthy fats.',
      'Hydration is arguably the most critical variable. Even mild dehydration (1-2% body weight loss) impairs short-term memory, arithmetic ability, and motor coordination. Keep a thermal flask of fresh water at your desk at all times.',
      'Incorporate omega-3 fatty acids (found in walnuts and fish) and antioxidants (berries) into your daily diet to support neuroplasticity. When you feed your brain the correct fuels, your reactions stay crisp and your tilt-tolerance increases dramatically.',
    ],
  },
];

export const CATEGORY_ARTICLES: Record<string, Article[]> = {
  rpg: [
    {
      id: 'rpg-1',
      title: 'The Art of Interactive World-Building',
      excerpt: 'How narrative designers craft believable, breathing ecosystems that respond to player agency and moral ambiguity.',
      readTime: '7 min read',
      category: 'rpg',
      publishedDate: 'June 27, 2026',
      content: [
        'Role-playing games represent the peak of interactive storytelling. Unlike traditional media, RPGs allow players to step into the shoes of a protagonist and actively co-author the narrative arc.',
        'Great world-building is not just about writing volumes of lore; it is about "environmental storytelling". A ruined fortress, a scattered journal, or the sudden silence of local wildlife can convey history far more effectively than blocks of text.',
        'Player agency is the cornerstone of the genre. When a game offers choices that lack a clear "right" or "wrong" answer — presenting instead deep moral gray areas — the player becomes emotionally invested in the consequences.',
        'This reciprocity between the world and the player creates a profound sense of presence. The digital realm ceases to be a background and becomes an active participant in your personal journey.',
      ],
    },
    {
      id: 'rpg-2',
      title: 'The Evolution of Character Progression',
      excerpt: 'From rigid stat-sheets to dynamic, fluid skill trees that adapt to your spontaneous playstyle.',
      readTime: '5 min read',
      category: 'rpg',
      publishedDate: 'June 18, 2026',
      content: [
        'The early days of RPGs were heavily bound by tabletop mechanics: rigid classes, strict dice rolls, and linear leveling. Today, character progression is an elegant dance of player choice and immediate feedback.',
        'Modern RPGs favor dynamic leveling structures, such as skill-use progression (improving skills by actually using them) and interconnected hybrid talent trees. This permits players to organic craft "spellsword" or "stealth-archer" archetypes without being locked into a single rigid path.',
        'Progression serves a psychological purpose: it fulfills our innate desire for competence and growth. Watching a character evolve from a fragile wanderer into an unstoppable force is incredibly satisfying, serving as a powerful metaphor for our personal developmental goals.',
      ],
    },
  ],
  esports: [
    {
      id: 'esports-1',
      title: 'The Physics of Aim Training & Reflexes',
      excerpt: 'Breaking down spatial recall, mouse sensitivity, and the neurobiology of muscle memory in tactical shooters.',
      readTime: '6 min read',
      category: 'esports',
      publishedDate: 'June 26, 2026',
      content: [
        'In high-stakes competitive gaming, a millisecond is the difference between victory and defeat. Mastering aim is not just about instinct; it is a complex intersection of physics, biomechanics, and neurology.',
        'Consistent aim relies on muscle memory — or more accurately, motor learning. When you practice specific movements, your brain strengthens neural pathways (myelination), allowing the movement to transition from conscious effort to automatic execution.',
        'Setting the ideal mouse sensitivity is paramount. Most professional players use low-sensitivity configurations (measured in eDPI) because it engages the large muscle groups of the shoulder and forearm, which have a higher density of motor units than the wrist.',
        'By stabilizing your posture and maintaining a uniform mouse grip (palm, claw, or fingertip), you eliminate physical variables, allowing your spatial memory to map perfectly to the visual coordinates of your high-refresh-rate monitor.',
      ],
    },
    {
      id: 'esports-2',
      title: 'Team Dynamics and Shotcalling in High Pressure',
      excerpt: 'How elite competitive rosters maintain clear communication channels and execute split-second tactical rotations.',
      readTime: '5 min read',
      category: 'esports',
      publishedDate: 'June 15, 2026',
      content: [
        'Individual mechanical skill can carry you far, but in professional esports, communication is the ultimate multiplier. An average team with perfect synchronization will consistently defeat a team of uncoordinated superstars.',
        'Elite teams employ specialized communication roles, such as the In-Game Leader (IGL) who makes macro-strategic decisions, and dedicated support shotcallers who feed real-time micro-scouting data.',
        'Under intense pressure, traditional communication breaks down. Highly trained teams adopt strict "comms discipline" — stripping away adjectives, repeating key location coordinates, and keeping voice channels quiet unless sharing actionable intel.',
        'Trust is the silent foundation of this system. When a call is made, every member must execute it immediately without hesitation. A bad plan executed together has a higher chance of success than five split-second individual plans.',
      ],
    },
  ],
  indie: [
    {
      id: 'indie-1',
      title: 'The Rise of Minimalist Pixel Art',
      excerpt: 'How modern indie developers utilize visual constraints to evoke powerful nostalgia and deep atmospheric moods.',
      readTime: '5 min read',
      category: 'indie',
      publishedDate: 'June 24, 2026',
      content: [
        'In an era of hyper-realistic 3D graphics, many of the most critically acclaimed games are rendered in low-resolution pixel art. This is not just a budget constraint; it is a powerful artistic choice.',
        'Pixel art leverages a psychological concept known as "closure". By presenting abstracted, simplified figures, the game invites the player’s imagination to fill in the details. The visual simplicity makes the experience feel deeply personal and timeless.',
        'Color theory is the secret weapon of the pixel artist. Limited palettes (such as 16-color or 32-color sets) create cohesive, evocative atmospheres that immediately establish the mood — whether it is a lonely alien planet or a cozy medieval tavern.',
        'By decoupling games from the chase for graphical realism, indie developers redirect their focus onto unique mechanics, rich sound design, and emotional storytelling, proving that art is defined by its constraints.',
      ],
    },
    {
      id: 'indie-2',
      title: 'Solo Developers and the Power of Personal Games',
      excerpt: 'Exploring how singular creative visions bypass corporate committees to deliver raw, emotionally resonant experiences.',
      readTime: '6 min read',
      category: 'indie',
      publishedDate: 'June 12, 2026',
      content: [
        'Some of the industry’s most monumental titles were built not by studios of hundreds, but by single individuals working in their bedrooms. These developers take immense creative risks that large publishers simply cannot afford.',
        'A solo creator has complete unity of vision. The music, the writing, the code, and the art are perfectly integrated because they spring from a single mind. This produces games with a highly distinct, authentic "authorial voice".',
        'These games often tackle personal themes — grief, mental health, systemic isolation, or simple childhood wonder. They remind us that video games are a profound, interactive medium of human expression capable of connecting us at the deepest levels.',
      ],
    },
  ],
};

export const SETUP_ITEMS: GamingSetupItem[] = [
  {
    id: 's-1',
    name: 'Lumbar-Support Mesh Task Chair',
    type: 'furniture',
    description: 'Ensures optimal spinal curvature and temperature regulation during intense visual training sessions.',
    rating: 4.8,
  },
  {
    id: 's-2',
    name: '240Hz Fast-IPS 1ms Monitor',
    type: 'hardware',
    description: 'Provides ultra-crisp motion clarity and minimal input latency, essential for high-tier tactical shooters.',
    rating: 4.9,
  },
  {
    id: 's-3',
    name: 'Hall-Effect Magnetic Keyboard',
    type: 'hardware',
    description: 'Features rapid trigger rapid actuation keys, allowing instantaneous response loops for counter-strafing.',
    rating: 4.7,
  },
  {
    id: 's-4',
    name: 'Visual Aim Practice Suite',
    type: 'software',
    description: 'A customizable 3D simulator to calibrate hand-eye coordination, muscle memory, and target tracking.',
    rating: 4.6,
  },
];
