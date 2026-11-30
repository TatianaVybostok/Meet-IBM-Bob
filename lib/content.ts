// Story content. Copy is data only; rendering lives in components.
// Slides are in English. Presenter notes (`notes`, `ask`) are in Slovak, live in lib/notes.ts and never appear on the slides.

import { asset } from './asset';
import { chapterNotes, heroNotes } from './notes';

export type ChapterKind =
  | 'intro'
  | 'agenda'
  | 'timeline'
  | 'ladder'
  | 'numbers'
  | 'bob'
  | 'spec'
  | 'stack'
  | 'packages'
  | 'future'
  | 'join';

export interface Chapter {
  id: string;
  kind: ChapterKind;
  /** Short label used in the header progress rail. */
  rail: string;
  pill: string;
  title: string;
  body: string;
  tag: string;
  /** Hex used for 3D tint and UI accent. */
  accent: string;
  /** Short source / honesty line shown under the visual. */
  source: string;
  /** Wide chapters use a stacked layout: text on top, visual full width below. */
  wide?: boolean;
  /** With `wide`: narrows the visual to a centred column. */
  narrow?: boolean;
  /** Presenter notes in Slovak. Never shown on the slide itself. */
  notes: string;
  /** Suggested question for the audience, in Slovak. Shown only in the notes drawer. */
  ask: string;
}

/** Generic clickable tile with a detail panel. */
export interface Tile {
  id: string;
  title: string;
  short: string;
  detail: string;
  color: string;
  points?: string[];
  /** Grouped bullet lists, e.g. product families. */
  groups?: { title: string; items: string[] }[];
  chat?: { role: 'you' | 'bob'; text: string }[];
  badge?: string;
}

const baseChapters: Omit<Chapter, 'notes' | 'ask'>[] = [
  {
    id: 'intro',
    kind: 'intro',
    rail: 'Who we are',
    pill: '01 / Hello from IBM',
    title: 'Hi, we are Tatiana and Dmytro. And this is Bob.',
    body: 'Two humans and one friendly robot will spend the next 90 minutes with you. No prior knowledge needed.',
    tag: 'Say hi to the team',
    accent: '#3a86ff',
    source: 'Speaker names and roles from the workshop deck.',
  },
  {
    id: 'agenda',
    kind: 'agenda',
    rail: 'Agenda',
    pill: '02 / Today’s plan',
    title: 'Today in 90 minutes: from “what changed” to “try it yourself”.',
    body: 'Six stops, one story. Here is what we will cover, and where it sits in this scroll.',
    tag: 'Today’s route',
    accent: '#2ec4b6',
    source: 'Agenda topics from the workshop deck. Order follows this story.',
  },
  {
    id: 'timeline',
    kind: 'timeline',
    rail: 'IBM history',
    pill: '03 / IBM: a 115-year-old AI startup',
    title: 'IBM: the 115-year-old AI startup.',
    body: 'IBM has worked on AI since before the word was common.',
    tag: 'Milestones and four fronts',
    accent: '#3a86ff',
    source: 'Milestones from the IBM workshop deck (slide “IBM: The 115-Year-Old AI Startup”).',
    wide: true,
  },
  {
    id: 'ladder',
    kind: 'ladder',
    rail: 'Autocomplete → Agent',
    pill: '04 / AI in plain words',
    title: 'From autocomplete to agents that actually build.',
    body: 'AI has stopped suggesting the next line and started doing the whole task. One job, three eras: see which steps are yours and which belong to the machine.',
    tag: 'Three eras, one task',
    accent: '#2ec4b6',
    source: 'Three eras from the IBM workshop deck. Analogies are illustrative.',
  },
  {
    id: 'numbers',
    kind: 'numbers',
    rail: 'Reality check',
    pill: '05 / Reality check',
    title: 'Does AI really make developers faster?',
    body: 'Everyone expects a magic speed-up. Researchers measured it on real projects. Here is what they found, and what it means for you as a builder.',
    tag: 'Evidence and the shift',
    accent: '#9d4edd',
    source: 'METR (2025, 2026); Paradis et al., Google (2024); CMU (2026); Sarkar, University of Chicago (2026); Google I/O, 19 May 2026.',
  },
  {
    id: 'bob',
    kind: 'bob',
    rail: 'Meet Bob',
    pill: '06 / Meet IBM Bob',
    title: 'Meet Bob: your agentic development buddy.',
    body: 'Bob lives inside your coding environment. You describe what you want; Bob plans, writes, fixes and explains, and you stay in charge. See what Bob does, then how you can teach it your way of working.',
    tag: 'Capabilities and customisation',
    accent: '#3a86ff',
    source: 'Capabilities and customisation from the IBM workshop deck. Chat examples are illustrative, not real transcripts.',
  },
  {
    id: 'spec',
    kind: 'spec',
    rail: 'Spec first',
    pill: '07 / Think before you code',
    title: 'Coding faster is not the goal. Spec-driven development is.',
    body: 'If you tell an AI “make me a booking app”, you get a guess. If you write a short, clear spec first, you get something you can review, test and trust.',
    tag: 'An example spec',
    accent: '#f4a261',
    source: 'Booking-app spec and 4-step loop from the IBM workshop deck.',
  },
  {
    id: 'stack',
    kind: 'stack',
    rail: 'Under the hood',
    pill: '08 / What runs underneath',
    title: 'What does it take to run a frontier AI model?',
    body: 'AI feels weightless on your screen. Underneath, it lives in hardware the size of a small data centre. Here is that footprint in laptops, kettles and everyday gear.',
    tag: 'Laptops, kettles and more',
    accent: '#ff6b4a',
    source: 'Reference configuration, not a minimum or a specific vendor model. Everyday comparisons (laptops, kettles, chargers) are illustrative.',
    wide: true,
  },
  {
    id: 'packages',
    kind: 'packages',
    rail: 'Where it gets serious',
    pill: '09 / Beyond code generation',
    title: 'Where it gets serious: modernising the systems that run the world.',
    body: 'Generating a to-do app is easy. The hard part is upgrading decades-old systems that banks, airlines and retailers depend on. First the reality of enterprise AI, then the specialist toolkits built for it.',
    tag: 'Reality, then packages',
    accent: '#e76f51',
    source: 'ROI figures: IBM IBV, “Solving the AI ROI Puzzle”. Packages from the IBM workshop deck; DevSecOps GA date per roadmap, verify before presenting.',
    wide: true,
  },
  {
    id: 'future',
    kind: 'future',
    rail: 'What’s next',
    wide: true,
    narrow: true,
    pill: '10 / The next 5 to 10 years',
    title: 'The machine you will build on after graduation looks different already.',
    body: 'Three horizons: next year, in five years, in ten. These are forecasts and roadmaps with their sources, not promises.',
    tag: 'Next year · 5 years · 10 years',
    accent: '#9d4edd',
    source: 'Confluent, IBM, Gartner, NIST. Forecasts and roadmaps change; each tile names its source.',
  },
  {
    id: 'join',
    kind: 'join',
    rail: 'Your next step',
    pill: '11 / Your move',
    title: 'Try it yourself, and come build with us.',
    body: 'Three ways to go from watching to building, starting today.',
    tag: 'Three next steps',
    accent: '#5bc0be',
    source: 'Next steps from the IBM workshop deck. IBM SkillsBuild: skillsbuild.org/bob. Internship details to be confirmed on the day.',
  },
];

/** Presenter notes live in lib/notes.ts (not published). Without them the notes panel stays empty. */
export const chapters: Chapter[] = baseChapters.map((c) => ({ ...c, notes: chapterNotes[c.id]?.notes ?? '', ask: chapterNotes[c.id]?.ask ?? '' }));

/* ───────────── 01 Speakers + 02 Agenda ───────────── */

export const speakers = [
  { id: 'tatiana', name: 'Tatiana Výbošťoková', role: 'AI Sales Leader', color: '#3a86ff', photo: asset('/tatiana.jpg'), focus: '50% 30%' },
  { id: 'dmytro', name: 'Dmytro Potapov', role: 'AI Engineer', color: '#2ec4b6', photo: asset('/dmytro.jpg'), focus: '50% 30%' },
];

export const speakersOrg = 'IBM Software · Nordic, Central & Eastern Europe';

export const bobGreeting =
  'Hi, I am Bob, an AI development buddy. Later today you will see what I can do. For now, meet the humans.';

export interface AgendaItem {
  id: string;
  title: string;
  question: string;
  detail: string;
  color: string;
  /** Chapter id this stop starts at. */
  target: string;
  where: string;
}

export const agendaItems: AgendaItem[] = [
  {
    id: 'shift',
    title: 'The shift',
    question: 'What is changing in building software?',
    detail:
      'IBM’s 115 years of AI, from software and hardware to research and quantum, how AI went from autocomplete to agents, and whether it really makes people faster.',
    color: '#3a86ff',
    target: 'timeline',
    where: 'Chapters 03 to 05',
  },
  {
    id: 'bob',
    title: 'Meet IBM Bob',
    question: 'What does Bob do, and how do you control it?',
    detail:
      'What Bob can do, how you can teach it your way of working, and why a clear specification beats a vague wish.',
    color: '#2ec4b6',
    target: 'bob',
    where: 'Chapters 06 and 07',
  },
  {
    id: 'tech',
    title: 'Technical layers',
    question: 'What runs underneath?',
    detail: 'The hardware behind AI models, and what it means to run inference on your own GPU.',
    color: '#ff6b4a',
    target: 'stack',
    where: 'Chapter 08',
  },
  {
    id: 'serious',
    title: 'Where it gets serious',
    question: 'What is beyond code generation?',
    detail: 'Modernising the old but critical systems companies depend on, and why most AI projects still struggle.',
    color: '#e76f51',
    target: 'packages',
    where: 'Chapter 09',
  },
  {
    id: 'next',
    title: 'What’s next',
    question: 'Where is computing heading in 5 to 10 years?',
    detail: 'Agents that act on their own, quantum computing and AI working together, and what stays human.',
    color: '#9d4edd',
    target: 'future',
    where: 'Chapter 10',
  },
  {
    id: 'action',
    title: 'Bob in action',
    question: 'How do you work with Bob yourself?',
    detail: 'A live demo, then a hands-on lab: tips and tricks for working with Bob on real code.',
    color: '#f4a261',
    target: 'join',
    where: 'Chapter 11, then the lab',
  },
];

/* ───────────── 03 IBM history ───────────── */

export interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  short: string;
  /** One plain-language line shown on the year tile, so the idea is clear without opening it. */
  hint: string;
  plain: string;
  /** Short "worth knowing" line shown under the description. */
  fun: string;
  /** True for roadmap items that are plans, not facts. */
  roadmap?: boolean;
}

export const timelineEvents: TimelineEvent[] = [
  {
    id: 'y1911',
    year: '1911',
    title: 'The company that becomes IBM is founded',
    short: '115 years ago',
    hint: 'The company that later becomes IBM is founded.',
    plain:
      'IBM traces its start to 1911, when the Computing-Tabulating-Recording Company is formed. This is the “115 years” in the title.',
    fun: 'IBM is older than most of the technology we call modern, and it is still building AI today.',
  },
  {
    id: 'y1959',
    year: '1959',
    title: 'A program learns to play checkers, and “machine learning” gets its name',
    short: 'Arthur Samuel',
    hint: 'A checkers program that gets better by playing itself. The term “machine learning” is born.',
    plain:
      'IBM scientist Arthur Samuel builds a checkers program that improves by playing against itself, and gives the idea its name: machine learning.',
    fun: 'The term you will hear in almost every AI lecture this semester is over 65 years old.',
  },
  {
    id: 'y1997',
    year: '1997',
    title: 'Deep Blue beats the world chess champion',
    short: 'Deep Blue vs Kasparov',
    hint: 'A chess computer beats the world champion for the first time.',
    plain:
      'IBM’s Deep Blue defeats world champion Garry Kasparov in a match. For the first time, a machine beats the best human player under tournament conditions.',
    fun: 'Deep Blue calculated moves; it did not “understand” chess like a person. Good to remember when people say “AI thinks”.',
  },
  {
    id: 'y2011',
    year: '2011',
    title: 'Watson wins a TV quiz about language',
    short: 'Watson on Jeopardy!',
    hint: 'An AI beats human champions at a TV quiz full of puns and tricky clues.',
    plain:
      'IBM launched Watson in 2008. In 2011 it defeats long-standing Jeopardy! champions Ken Jennings and Brad Rutter, in a quiz built on tricky clues, puns and wordplay.',
    fun: 'Chess has rules. A quiz written in everyday English is a very different challenge.',
  },
  {
    id: 'y2018',
    year: '2018',
    title: 'Watson Assistant, and an AI crew companion in space',
    short: 'Watson Assistant · CIMON',
    hint: 'A chat assistant for businesses, and a robot helper for astronauts in space.',
    plain:
      'IBM launches Watson Assistant, its conversational AI technology. The same year, Watson powers CIMON, an AI crew companion robot from Airbus, on the International Space Station with the European Space Agency.',
    fun: 'IBM’s AI went to space.',
  },
  {
    id: 'y2023',
    year: '2023',
    title: 'watsonx: an open platform for enterprise data and AI',
    short: 'watsonx',
    hint: 'IBM’s platform for building and running AI with trusted company data.',
    plain:
      'IBM launches watsonx, an open enterprise data and AI platform to train, tune and deploy AI across a business, using trusted data wherever it lives.',
    fun: 'Enterprise AI is mostly about trusted data and control, not only clever models.',
  },
  {
    id: 'y2025',
    year: '2025',
    title: 'Agentic AI with watsonx Orchestrate',
    short: 'Agents · Client Zero',
    hint: 'AI that does multi-step tasks for you. IBM tries it on itself first.',
    plain:
      'IBM brings agentic AI to watsonx Orchestrate. IBM also uses its own AI on itself first, an approach it calls Client Zero, and reports saving $4.5bn.',
    fun: 'IBM is its own first customer: Client Zero.',
  },
  {
    id: 'y2026',
    year: '2026',
    title: 'IBM Bob: AI for building and modernising applications',
    short: 'IBM Bob',
    hint: 'An AI buddy that helps you design, write and update software.',
    plain:
      'IBM launches IBM Bob, an AI development buddy for application modernisation, with sovereign core and AI at the forefront.',
    fun: 'You are looking at the end of the timeline right now.',
  },
];

/** What IBM builds today, shown on the second tab of the history chapter. */
export const ibmFronts: Tile[] = [
  {
    id: 'software',
    title: 'Software',
    short: 'AI, data, integration, security',
    color: '#3a86ff',
    detail: 'The software that enterprises run on: AI, the data behind it, the hybrid cloud that connects it all, and the security around it.',
    groups: [
      {
        title: 'AI',
        items: [
          'IBM Bob: AI partner for the whole software lifecycle',
          'watsonx: build, run and govern AI',
          'watsonx Orchestrate: AI agents for business tasks',
          'Granite: IBM’s open-source language models',
        ],
      },
      {
        title: 'Data',
        items: [
          'watsonx.data: data for AI, wherever it lives',
          'Db2: enterprise databases',
          'Netezza: data warehouse for analytics at scale',
          'Confluent: real-time data streaming',
        ],
      },
      {
        title: 'Integration and hybrid cloud',
        items: [
          'Red Hat: OpenShift, Linux and Ansible',
          'IBM MQ: reliable messaging between systems',
          'webMethods: connect apps, APIs and events',
          'HashiCorp Terraform: infrastructure as code',
        ],
      },
      {
        title: 'Security',
        items: [
          'Guardium: data security and compliance',
          'HashiCorp Vault: secrets management',
          'QRadar: threat detection and response',
        ],
      },
    ],
  },
  {
    id: 'hardware',
    title: 'Hardware & infrastructure',
    short: 'Mainframe, Power, storage',
    color: '#ff6b4a',
    detail: 'The machines software runs on. The IBM PC put computers on ordinary desks in 1981; today the focus is critical systems and AI.',
    groups: [
      {
        title: 'Mainframe',
        items: ['IBM Z: the mainframe behind payments, banking and insurance', 'LinuxONE: mainframe-class servers that run Linux'],
      },
      {
        title: 'Power',
        items: ['IBM Power: servers for AI and critical applications', 'IBM i: business platform that runs on Power'],
      },
      {
        title: 'Infrastructure and storage',
        items: ['IBM Fusion: containers and AI on OpenShift, on premises', 'IBM Storage: flash and data storage systems'],
      },
    ],
  },
  {
    id: 'research',
    title: 'Research',
    short: 'Labs around the world',
    color: '#2ec4b6',
    detail: 'IBM Research works on problems years before they become products. Here is where the labs are and what they focus on.',
  },
  {
    id: 'quantum',
    title: 'Quantum',
    short: 'Quantum computing, quantum-safe, Qiskit',
    color: '#9d4edd',
    detail: 'IBM builds quantum computers, and works on protecting today’s data from tomorrow’s quantum machines.',
  },
];

export interface ResearchLab {
  id: string;
  name: string;
  place: string;
  lat: number;
  lon: number;
  /** Short line shown next to the dot. */
  label: string;
  /** What the lab is known for. */
  focus: string;
  points: string[];
}

/** IBM Research labs, from research.ibm.com/labs. Focus areas are simplified from each lab page. */
export const researchLabs: ResearchLab[] = [
  {
    id: 'yorktown',
    name: 'Yorktown Heights',
    place: 'New York, USA',
    lat: 41.27,
    lon: -73.78,
    label: 'Yorktown',
    focus:
      'The Thomas J. Watson Research Center is the global headquarters of IBM Research, designed by Eero Saarinen and completed in 1961.',
    points: ['AI and foundation models', 'Quantum computing', 'New chip architectures for AI'],
  },
  {
    id: 'albany',
    name: 'Albany',
    place: 'New York, USA',
    lat: 42.65,
    lon: -73.75,
    label: 'Albany',
    focus: 'Home of the IBM Research AI Hardware Center, focused on next-generation chips and systems for AI.',
    points: ['Chips and semiconductors', 'Analog AI cores: computing inside memory', 'Interconnects between accelerators, memory and CPU'],
  },
  {
    id: 'cambridge',
    name: 'Cambridge',
    place: 'Massachusetts, USA',
    lat: 42.36,
    lon: -71.09,
    label: 'Cambridge',
    focus:
      'Research together with MIT. The MIT-IBM Computing Research Lab launched on 29 April 2026 as the successor to the MIT-IBM Watson AI Lab.',
    points: ['AI', 'Algorithms', 'Quantum computing'],
  },
  {
    id: 'silicon-valley',
    name: 'Silicon Valley (Almaden)',
    place: 'San Jose, California, USA',
    lat: 37.21,
    lon: -121.81,
    label: 'Almaden',
    focus: 'IBM Research Almaden is the lab in Silicon Valley, working on disruptive technologies across industries.',
    points: ['Artificial intelligence', 'Quantum computing', 'Hybrid cloud'],
  },
  {
    id: 'zurich',
    name: 'Zurich',
    place: 'Rüschlikon, Switzerland',
    lat: 47.31,
    lon: 8.54,
    label: 'Zurich',
    focus:
      'Founded in 1956, the first European IBM Research lab. It is home to the Binnig and Rohrer Nanotechnology Center and two Nobel Prizes.',
    points: ['Algorithms, data and applications', 'Quantum and AI technologies', 'Security and quantum-safe cryptography'],
  },
  {
    id: 'ireland',
    name: 'Ireland',
    place: 'Dublin',
    lat: 53.34,
    lon: -6.25,
    label: 'Dublin',
    focus: 'Founded in 2011 and now located at Trinity College Dublin.',
    points: ['AI', 'Security', 'Hybrid cloud and quantum computing'],
  },
  {
    id: 'uk',
    name: 'United Kingdom',
    place: 'Hursley and Daresbury',
    lat: 51.03,
    lon: -1.4,
    label: 'Hursley',
    focus: 'Two UK sites that work together with the Dublin lab as IBM Research Europe.',
    points: ['AI', 'Quantum computing', 'Multi-cloud and semiconductors'],
  },
  {
    id: 'israel',
    name: 'Israel',
    place: 'Haifa, Givatayim, Be’er Sheva',
    lat: 32.79,
    lon: 34.99,
    label: 'Haifa',
    focus: 'Started in 1972 as a scientific centre, with sites in Haifa, Givatayim and Be’er Sheva.',
    points: ['Language, speech and conversational AI', 'Hybrid cloud and security', 'Quantum computing'],
  },
  {
    id: 'nairobi',
    name: 'Africa · Nairobi',
    place: 'Kenya',
    lat: -1.29,
    lon: 36.82,
    label: 'Nairobi',
    focus: 'IBM’s first research lab in Africa, opened in 2013. It applies AI to local needs.',
    points: ['Healthcare, agriculture and water', 'Financial inclusion', 'Climate and education'],
  },
  {
    id: 'johannesburg',
    name: 'Africa · Johannesburg',
    place: 'South Africa',
    lat: -26.2,
    lon: 28.04,
    label: 'Johannesburg',
    focus: 'The second African lab, at the University of the Witwatersrand, opened a few years after Nairobi.',
    points: ['AI and hybrid cloud', 'Government digital transformation', 'Education and transport'],
  },
  {
    id: 'india',
    name: 'India',
    place: 'Bengaluru and Gurgaon',
    lat: 12.97,
    lon: 77.59,
    label: 'Bengaluru',
    focus: 'Established in 1998, a hub for science and technology innovation with two labs and close ties to Indian universities.',
    points: ['AI and hybrid cloud', 'Climate and sustainability', 'Quantum computing applications'],
  },
  {
    id: 'japan',
    name: 'Japan',
    place: 'Tokyo',
    lat: 35.68,
    lon: 139.77,
    label: 'Tokyo',
    focus: 'Founded in 1982, the first IBM Research lab in Asia.',
    points: ['Foundation models and LLMs', 'Digital health', 'AI-aided accessibility'],
  },
];

export interface QuantumBlock {
  id: string;
  title: string;
  text: string;
  color: string;
}

/** Short explanation of the quantum front, for first-semester students. */
export const quantumExplainer = {
  blocks: [
    {
      id: 'computing',
      title: 'Quantum computing',
      text: 'Qubits instead of bits. A new kind of computer for problems that classical machines struggle with: chemistry, materials and optimisation.',
      color: '#9d4edd',
    },
    {
      id: 'safe',
      title: 'Quantum-safe',
      text: 'Tomorrow’s quantum computers could break today’s encryption. Quantum-safe cryptography protects data now. IBM researchers helped create the new standard algorithms.',
      color: '#2ec4b6',
    },
    {
      id: 'qiskit',
      title: 'Qiskit',
      text: 'IBM’s open-source Python toolkit. Write a quantum program on your laptop and run it on a real IBM quantum computer through the cloud.',
      color: '#3a86ff',
    },
  ] as QuantumBlock[],
};

/* ───────────── 03 Three eras ───────────── */

export interface EraStep {
  who: 'you' | 'machine';
  text: string;
}

export interface Era {
  id: string;
  label: string;
  color: string;
  metaphor: string;
  how: string;
  steps: EraStep[];
  share: number; // how much of the work the machine carries, 0..100 (illustrative)
}

export const ladderTask = '“Add a login page to our student app.”';

export const eras: Era[] = [
  {
    id: 'automation',
    label: 'Automation',
    color: '#94a3b8',
    metaphor: 'Classic software: rule-based and deterministic. If this happens, do that.',
    how: 'Rules written by people, fixed flows, same input gives the same output.',
    steps: [
      { who: 'you', text: 'Design the login page and write all of the code' },
      { who: 'you', text: 'Write the rules: if the password is correct, let the user in, otherwise show an error' },
      { who: 'machine', text: 'Follows the rules exactly, the same way every time' },
      { who: 'machine', text: 'Fails when something happens that no rule covers' },
      { who: 'you', text: 'Add another rule for it' },
    ],
    share: 15,
  },
  {
    id: 'assistant',
    label: 'Assistant',
    color: '#5bc0be',
    metaphor: 'A clever classmate: answers when you ask, but you do the project.',
    how: 'Snippets, suggestions, single-response intelligence.',
    steps: [
      { who: 'you', text: 'Decide what the login page needs' },
      { who: 'you', text: 'Ask: “How do I store passwords safely?”' },
      { who: 'machine', text: 'Suggests a code snippet' },
      { who: 'you', text: 'Paste it into the project, adapt it, fix the errors' },
      { who: 'you', text: 'Connect the pieces, write the tests and run them' },
    ],
    share: 40,
  },
  {
    id: 'agent',
    label: 'Agent',
    color: '#3a86ff',
    metaphor: 'A teammate: you give the goal, they plan, do it and report back.',
    how: 'Objectives, dynamic tool selection, iterative revision.',
    steps: [
      { who: 'you', text: 'Write clear requirements: email and password login, passwords stored safely, tests must pass. This step decides the quality of the result' },
      { who: 'machine', text: 'Reads the project and makes a plan' },
      { who: 'machine', text: 'Writes the page and the database part' },
      { who: 'machine', text: 'Runs the tests and fixes what fails' },
      { who: 'machine', text: 'Documents the change' },
      { who: 'you', text: 'Review the result and approve it' },
    ],
    share: 80,
  },
];

/* ───────────── 04 Reality check ───────────── */

export const guessOptions = [
  { id: 'faster', label: 'Faster' },
  { id: 'same', label: 'No real difference' },
  { id: 'slower', label: 'Slower' },
] as const;

export const speedQuestion = {
  prompt: 'Developers were tested on real work, with and without AI assistants. Did AI make them faster?',
  answers: [
    {
      id: 'metr',
      label: 'Answer 1: slower',
      name: 'METR, 2025',
      result: 'Tasks took 19% longer',
      sub: 'Developers had expected to be 24% faster',
      color: '#ff6b4a',
      rows: [
        ['Who', '16 very experienced open-source developers'],
        ['Work', 'Their own large codebases, which they had worked on for years'],
        ['Measured', 'Time per task, with and without AI'],
      ],
    },
    {
      id: 'google',
      label: 'Answer 2: faster',
      name: 'Google, 2024',
      result: 'About 21% faster',
      sub: '96 minutes with AI, 114 minutes without',
      color: '#2ec4b6',
      rows: [
        ['Who', '96 full-time Google software engineers'],
        ['Work', 'One complex, enterprise-grade task, with AI code completion, smart paste and natural language to code'],
        ['Measured', 'Time on the task (the confidence interval is large)'],
      ],
    },
  ],
  resolutionTitle: 'So the real answer: it depends',
  resolution:
    'On the task, on the person, on the tools, and on how clearly the work is described. Time lost to checking, fixing and re-prompting is friction, and clear instructions, good context and built-in checks reduce it.',
  source:
    'METR, “Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity”, July 2025. Paradis et al., Google, “How much does AI impact development speed? An enterprise-based randomized controlled trial”, 2024.',
};

export const newerStudies = {
  title: 'In 2026, newer studies added more evidence',
  sub: 'Newer tools, bigger samples, and the same message: speed is not the whole story.',
  studies: [
    {
      id: 'metr2026',
      name: 'METR follow-up, February 2026',
      result: 'About 18% or 4% faster',
      sub: 'Returning developers vs newly recruited developers',
      color: '#3a86ff',
      rows: [
        ['Who', '57 experienced open-source developers, 800+ real tasks, late-2025 AI tools'],
        ['Result', 'Returning developers about 18% faster, new developers about 4% faster'],
        ['Limit', 'Both ranges include zero. METR calls the estimate unreliable: developers skipped tasks they did not want to do without AI'],
      ],
    },
    {
      id: 'cmu2026',
      name: 'Carnegie Mellon, March 2026',
      result: 'Output +281%, then +48%',
      sub: 'Lines of code added in month one and month two',
      color: '#f4a261',
      rows: [
        ['Who', '806 GitHub projects that adopted Cursor, compared with matched projects that did not'],
        ['Result', 'The gain did not last: code grew more complex and quality problems piled up'],
        ['Limit', 'Measures code added, not hours or business value. Quasi-experimental, not a randomized trial'],
      ],
    },
  ],
  takeaway: 'Speed may be improving, but fast output is not the same as good, lasting work. Checking and owning the result still matters.',
  source:
    'METR, “We are Changing our Developer Productivity Experiment Design”, 24 Feb 2026. Carnegie Mellon University, School of Computer Science, “The Hidden Cost of AI Speed”, 4 Mar 2026.',
};

export const shiftHeadline = {
  title: 'What actually changes for you as a builder',
  sub: 'Writing the code was never the hard part: owning the result is.',
};

export interface ShiftPoint {
  id: string;
  title: string;
  text: string;
  evidence: string;
  source: string;
  color: string;
}

export const shiftPoints: ShiftPoint[] = [
  {
    id: 'speed',
    title: 'Speed',
    text: 'Idea to a working prototype in hours, not weeks. Any discipline can build, not just computer scientists.',
    evidence: 'Gains show up on well-defined work and on code you do not know by heart. In familiar, mature code, AI can slow you down.',
    source: 'What the studies above show: Google 2024, METR 2025 and 2026, CMU 2026',
    color: '#2ec4b6',
  },
  {
    id: 'role',
    title: 'Your role',
    text: 'You stop typing every line and start directing: set intent, judge the result, own the quality.',
    evidence: 'After Cursor’s agent became the default, companies merged 39% more pull requests, and effort shifted from writing code to planning and supervising.',
    source: 'Sarkar, University of Chicago, “AI Agents and Higher-Order Work”, 2026',
    color: '#3a86ff',
  },
  {
    id: 'responsibility',
    title: 'Responsibility',
    text: 'AI can generate code; you still decide whether it solves the right problem and is safe to ship.',
    evidence: 'Experienced developers accepted fewer than 44% of AI suggestions. In 806 Cursor projects, early speed gains faded as quality problems piled up.',
    source: 'METR, July 2025; Carnegie Mellon, March 2026',
    color: '#f4a261',
  },
];

/* ───────────── 05 Bob ───────────── */

export const bobCapabilities: Tile[] = [
  {
    id: 'ask',
    title: 'Answer questions',
    short: 'Explain your codebase',
    color: '#9d4edd',
    detail: 'Joined a project with 50,000 lines of code you have never seen? Just ask.',
    chat: [
      { role: 'you', text: 'Where do we calculate the final grade?' },
      { role: 'bob', text: 'In grades/calc.py, function final_grade(). It is called from the report page and the export job.' },
    ],
  },
  {
    id: 'plan',
    title: 'Plan and brainstorm',
    short: 'From an idea to a plan',
    color: '#5bc0be',
    detail: 'Before any code, Bob breaks the task into steps, asks clarifying questions and weighs options. You review and approve the plan.',
    chat: [
      { role: 'you', text: 'We need a login page for the student app. Help me plan it.' },
      { role: 'bob', text: 'Plan: 1) choose how to store passwords, 2) add the login form, 3) add tests, 4) update the docs. One question first: should students sign in with email or student ID?' },
    ],
  },
  {
    id: 'code',
    title: 'Generate code',
    short: 'Natural language to working code',
    color: '#3a86ff',
    detail: 'Describe what you want in plain language. Bob proposes the code and you review it.',
    chat: [
      { role: 'you', text: 'Add a function that checks if a student ID is valid.' },
      { role: 'bob', text: 'Done. I added validateStudentId() with three tests. Want me to also add input messages for the form?' },
    ],
  },
  {
    id: 'refactor',
    title: 'Refactor & debug',
    short: 'Clean up and fix existing code',
    color: '#ff6b4a',
    detail: 'Bob can restructure messy code and track down why something fails.',
    chat: [
      { role: 'you', text: 'The sign-up form crashes on empty email. Fix it.' },
      { role: 'bob', text: 'Found it: missing null check. Fixed, and added a test so it cannot come back.' },
    ],
  },
  {
    id: 'scaffold',
    title: 'Create files and projects',
    short: 'Scaffold whole projects',
    color: '#2ec4b6',
    detail: 'Starting from a blank folder is often the hardest step. Bob sets up the structure for you.',
    chat: [
      { role: 'you', text: 'Start a small web app for booking study-room slots.' },
      { role: 'bob', text: 'Project created: pages, database schema, starter tests and a short README.' },
    ],
  },
  {
    id: 'usage',
    title: 'Track usage and optimise',
    short: 'Bobcoin and Bobalytics',
    color: '#e76f51',
    detail: 'Monitor Bobcoin consumption and see how your team uses Bob with Bobalytics.',
    chat: [
      { role: 'you', text: 'How much Bob did our team use this week?' },
      { role: 'bob', text: 'See Bobalytics: usage per person and per task type, so you can spot where the savings are.' },
    ],
  },
  {
    id: 'shell',
    title: 'Bob Shell',
    short: 'Automate work in the terminal',
    color: '#f4a261',
    detail: 'Bob Shell brings Bob to the command line: it runs commands, automates shell scripts, analyses logs and fixes failures. You can also call it from your own scripts.',
    chat: [
      { role: 'you', text: 'The nightly backup script fails. Find out why.' },
      { role: 'bob', text: 'The log shows a missing environment variable. I fixed the script and added a check, so it stops with a clear message next time.' },
    ],
  },
  {
    id: 'design',
    title: 'Prepare a technical design',
    short: 'Architecture before code',
    color: '#3a86ff',
    detail: 'Bob drafts the architecture, the data model and the main risks of a project, so people can review the design before anything is built.',
    chat: [
      { role: 'you', text: 'Prepare a short technical design for a room-booking service.' },
      { role: 'bob', text: 'Draft ready: components, data model, API endpoints and three open risks. Review it before we build.' },
    ],
  },
  {
    id: 'docs',
    title: 'Documentation and presentations',
    short: 'README, API docs, slides',
    color: '#9d4edd',
    detail: 'Bob reads the code and writes or updates the documentation so it stays in sync. It can also prepare documents and slides from your project.',
    chat: [
      { role: 'you', text: 'Make a five-slide summary of the project for demo day.' },
      { role: 'bob', text: 'Created project-summary.pptx: problem, solution, architecture, demo steps and next steps.' },
    ],
  },
];

export const bobCustomize: Tile[] = [
  {
    id: 'modes',
    title: 'Modes',
    short: 'How Bob approaches a task',
    color: '#3a86ff',
    detail: 'Like choosing a character class in a game: architect, tester, documenter. Same Bob, different mindset.',
    badge: '.bob/custom_modes.yaml',
  },
  {
    id: 'skills',
    title: 'Skills',
    short: 'What Bob needs to know',
    color: '#2ec4b6',
    detail: 'Reusable instructions, like handing Bob a short manual for one specific job.',
    badge: '.bob/skills/<name>/',
  },
  {
    id: 'rules',
    title: 'Rules',
    short: 'Standards that always apply',
    color: '#f4a261',
    detail: 'The house rules of your project: naming, style, “never touch this folder”.',
    badge: '.bob/rules/<name>/',
  },
  {
    id: 'mcp',
    title: 'MCP servers',
    short: 'How Bob reaches other systems',
    color: '#9d4edd',
    detail: 'Think of USB ports: a standard way to plug Bob into databases, tickets or documentation.',
    badge: '.bob/mcp.json',
  },
  {
    id: 'hooks',
    title: 'Hooks',
    short: 'Run commands automatically',
    color: '#ff6b4a',
    detail: 'Small triggers that run at set moments, for example at session start or before a tool is used.',
    badge: 'SessionStart | PreToolUse | Stop',
  },
  {
    id: 'subagents',
    title: 'Subagents',
    short: 'Split a task into parallel streams',
    color: '#5bc0be',
    detail: 'One agent writes the code, another tests, another writes docs, at the same time.',
    badge: 'Architecture · test · docs',
  },
  {
    id: 'market',
    title: 'Marketplace',
    short: 'A curated kit',
    color: '#e76f51',
    detail: 'Ready-made modes, skills, rules and connectors that you can install instead of building yourself.',
    badge: 'Mode | Skill | Rule | Connector',
  },
  {
    id: 'autoapprove',
    title: 'Auto-approve',
    short: 'What Bob may do on its own',
    color: '#2ec4b6',
    detail: 'You decide which actions Bob can take without asking, for example reading files or running commands. Low-risk steps run on their own; risky ones still need your yes.',
    badge: 'Read | Edit | Execute | MCP',
  },
  {
    id: 'bobignore',
    title: '.bobignore',
    short: 'What Bob must not touch',
    color: '#ff6b4a',
    detail: 'Works like .gitignore: lists files and folders Bob cannot read or change, for example secrets, test data and large build folders.',
    badge: '.bob/.bobignore',
  },
];

/* ───────────── 06 Spec-driven ───────────── */

export interface SpecSection {
  id: string;
  title: string;
  short: string;
  lines: string[];
}

export const specPrompt = {
  vague: 'Make me a booking app.',
  vagueResult: 'Result: a guess. Maybe payments, maybe not. Maybe double bookings. You find out later.',
};

export const specSections: SpecSection[] = [
  {
    id: 'purpose',
    title: 'Purpose',
    short: 'Why this exists',
    lines: ['A web app where customers book time slots with a service provider.'],
  },
  {
    id: 'users',
    title: 'Users and what it does',
    short: 'Who and what',
    lines: [
      'Customer: books and manages their own bookings.',
      'Provider: sets availability and sees bookings.',
      '1. A provider sets weekly availability.',
      '2. A customer books an open slot, and it is reserved right away.',
    ],
  },
  {
    id: 'rules',
    title: 'Business rules',
    short: 'What must always be true',
    lines: ['No double booking: one slot, one customer.', 'Cancel up to 24 hours before the start.'],
  },
  {
    id: 'done',
    title: 'How we know it works',
    short: 'A test you can read',
    lines: ['Given an open slot, when a customer books it, then it shows as taken for everyone else.'],
  },
  {
    id: 'scope',
    title: 'Out of scope for version 1',
    short: 'What we are not building',
    lines: ['Payments.', 'Calendar sync.'],
  },
];

export const specLoop: Tile[] = [
  {
    id: 'clarify',
    title: '1 · Clarify the specification',
    short: 'Surface assumptions with Bob',
    color: '#3a86ff',
    detail: 'Bob asks the questions you forgot to answer: who are the users, what is out of scope, what does “done” mean?',
  },
  {
    id: 'plan',
    title: '2 · Plan the work',
    short: 'Dependencies and checkpoints',
    color: '#2ec4b6',
    detail: 'Break the spec into steps in the right order, with moments where a human checks progress.',
  },
  {
    id: 'build',
    title: '3 · Build against the plan',
    short: 'Generate code with Bob',
    color: '#f4a261',
    detail: 'Now Bob writes code that matches the agreed spec and plan, not a random guess.',
  },
  {
    id: 'review',
    title: '4 · Review and evolve',
    short: 'Validate and adapt',
    color: '#9d4edd',
    detail: 'Check the result against the spec. When direction changes, update the spec and plan first, then the code.',
  },
];

export const specPrinciples = [
  'Clear intent: define the outcome and what “done” means',
  'Enough context: share background and constraints',
  'Observe and give feedback: review progress and correct early',
  'Guardrails: set boundaries and give the right tools',
];

/* ───────────── 07 Stack ───────────── */

export const frontierStats = [
  { id: 'gpus', value: '16×B200', label: 'GPUs across two 8-GPU servers', note: 'One serving replica, subject to model support', color: '#ff6b4a' },
  { id: 'mem', value: '2.88 TB', label: 'Aggregate installed GPU memory', note: '~2 TB of raw weights, ~0.88 TB left before other use', color: '#f4a261' },
  { id: 'cpu', value: '224 / 4 TB', label: 'CPU cores and system RAM across both servers', note: 'Reference configuration, not a model minimum', color: '#5bc0be' },
  { id: 'power', value: '~29 kW', label: 'Maximum server power before facility overhead', note: '28.6 kW combined rating; cooling adds load', color: '#9d4edd' },
];

export interface RealityItem {
  label: string;
  count: number;
}

export interface RealityComparison {
  id: string;
  title: string;
  /** The real figure, as shown on the slide. */
  headline: string;
  color: string;
  items: RealityItem[];
}

export const stackReality = {
  comparisons: [
    {
      id: 'vram',
      title: 'GPU memory (the AI’s working space)',
      headline: '2,880 GB',
      color: '#ff6b4a',
      items: [
        { label: 'laptops with 16 GB of memory', count: 180 },
        { label: 'gaming graphics cards (24 GB)', count: 120 },
      ],
    },
    {
      id: 'power',
      title: 'Power at full load',
      headline: '~29 kW',
      color: '#9d4edd',
      items: [
        { label: 'electric kettles (2.4 kW) boiling at once', count: 12 },
        { label: 'home EV chargers (7 kW)', count: 4 },
      ],
    },
    {
      id: 'ram',
      title: 'System RAM',
      headline: '4 TB',
      color: '#5bc0be',
      items: [{ label: 'laptops with 16 GB of RAM', count: 256 }],
    },
    {
      id: 'storage',
      title: 'Model files on disk (raw weights)',
      headline: '~2 TB',
      color: '#f4a261',
      items: [{ label: 'laptops with a 512 GB drive, filled with just the model', count: 4 }],
    },
    {
      id: 'cpu',
      title: 'CPU cores',
      headline: '224 cores',
      color: '#3a86ff',
      items: [{ label: 'laptops with 8 cores', count: 28 }],
    },
  ] as RealityComparison[],
  alsoRequired:
    'Also required: NVLink inside servers, 400 Gb/s-class networking between servers, fast NVMe storage and a supported inference stack.',
  caveat:
    'Everyday comparisons are illustrative and rounded. Planning assumption, not a specification of any named vendor model. Inference only. Long contexts may need more GPUs; a second replica doubles these figures.',
};

/* ───────────── 08 Reality + packages ───────────── */

export const roiStats = [
  { id: 'roi', value: '31%', label: 'AI ROI in 2025, up from 13% in 2022', note: 'The prize is real and growing', color: '#2ec4b6' },
  { id: 'expected', value: '25%', label: 'of AI initiatives since 2023 delivered the expected ROI', note: 'Most still fall short', color: '#ff6b4a' },
  { id: 'ceo', value: '80%', label: 'of CEOs push to scale AI cost savings and growth within 18 months', note: 'Pressure to deliver is high', color: '#3a86ff' },
  { id: 'pilots', value: '60%', label: 'of organisations still invest mainly in pilots', note: 'Small experiments that struggle to reach production', color: '#f4a261' },
];

export const packages: Tile[] = [
  {
    id: 'java',
    title: 'Java Modernization',
    short: 'Upgrade the apps that never die',
    color: '#f4a261',
    detail: 'Millions of company apps run on Java. Bob helps keep them current and secure.',
    points: ['JDK upgrades', 'WebSphere to Liberty', 'Legacy UI modernisation', 'Tests and security remediation'],
  },
  {
    id: 'ibmi',
    title: 'IBM i',
    short: 'Business servers with decades of history',
    color: '#2ec4b6',
    detail: 'IBM i systems run core business logic in many companies, often in older languages like RPG.',
    points: ['Native connection to IBM i', 'RPG and database modernisation', 'SQL support', 'Business-rule extraction'],
  },
  {
    id: 'ibmz',
    title: 'IBM Z',
    short: 'The mainframe world',
    color: '#3a86ff',
    detail: 'Mainframes run some of the most critical systems around, with huge, old code bases that few people fully understand.',
    points: ['Understand large application estates', 'Deterministic analysis with Z Understand', 'Document, refactor and modernise', 'Governed execution'],
  },
  {
    id: 'devsecops',
    title: 'DevSecOps',
    short: 'Security built into development',
    color: '#9d4edd',
    detail: 'Security checks happen while you build, not after something goes wrong.',
    points: ['Scan dependencies before installation', 'Surface security findings in the IDE', 'Enforce policies and approval gates', 'Audit agent-driven changes'],
    badge: 'GA 28 Oct (per roadmap)',
  },
];

/* ───────────── 09 Future ───────────── */

export const futureTiles: Tile[] = [
  {
    id: 'next-year',
    title: 'Next year',
    short: 'Agents that sense and act',
    color: '#3a86ff',
    detail: 'Agents stop waiting for your prompt. They react to live events, inside rules people set.',
    groups: [
      { title: 'Healthcare (example)', items: ['Patient readings change', 'Agent drafts an alert'] },
      { title: 'Retail (example)', items: ['A competitor drops a price', 'Agent proposes a response'] },
      { title: 'Banking (example)', items: ['A payment looks unusual', 'Agent holds it in real time'] },
    ],
    points: [
      'Gartner: 15% of daily work decisions autonomous by 2028',
      'Gartner: 40%+ of agentic AI projects cancelled by 2027',
    ],
    badge: 'Sources: Confluent, IBM, Gartner',
  },
  {
    id: 'five-years',
    title: 'In 5 years',
    short: 'IBM’s 2030: quantum and AI together',
    color: '#2ec4b6',
    detail: 'By 2030, IBM plans quantum and AI inside the same system.',
    groups: [
      { title: 'Quantum (roadmap)', items: ['Starling, 2029: first fault-tolerant system', '200 logical qubits'] },
      { title: 'Together', items: ['Quantum runs next to CPUs and GPUs', 'AI agents manage the workflow'] },
      { title: 'Executives (IBM study)', items: ['59%: quantum-enabled AI will transform their industry by 2030', 'Only 27% expect to use quantum by then'] },
    ],
    points: ['Encryption (RSA, elliptic curve): deprecated after 2030, disallowed after 2035. Migrate now.'],
    badge: 'Sources: IBM Quantum Roadmap, IBM IBV “Enterprise 2030”, NIST IR 8547',
  },
  {
    id: 'ten-years',
    title: 'In 10 years',
    short: 'Honestly uncertain',
    color: '#9d4edd',
    detail: 'Nobody knows. Roadmaps show intent, not outcomes. The tools will change again.',
    groups: [
      { title: 'Quantum (roadmap)', items: ['Blue Jay, 2033+: 2,000 logical qubits', 'Then: linked quantum computers'] },
      { title: 'Potential', items: ['AI and quantum discover new molecules and materials', 'A possibility, not a promise'] },
      { title: 'What stays human', items: ['Set the intent', 'Judge the result', 'Own the outcome'] },
    ],
    badge: 'Source: IBM Quantum Roadmap',
  },
];

/* ───────────── 11 Join ───────────── */

export interface JoinStep {
  id: string;
  title: string;
  detail: string;
  color: string;
  link?: { label: string; href: string };
}

export const joinSteps: JoinStep[] = [
  {
    id: 'lab',
    title: 'Do the lab today',
    detail: 'My colleague demos Bob live, then you build on real code in the hands-on session. Come prepared: download Bob ahead.',
    color: '#3a86ff',
  },
  {
    id: 'skillsbuild',
    title: 'Keep learning with IBM SkillsBuild',
    detail: 'IBM’s free skilling program: AI, cybersecurity and data, with credentials. Start at skillsbuild.org/bob.',
    color: '#2ec4b6',
    link: { label: 'skillsbuild.org/bob', href: 'https://skillsbuild.org/bob' },
  },
  {
    id: 'intern',
    title: 'Talk to us about internships',
    detail: 'IBM runs student internships (stáže). Find us after the session: this is the concrete next step.',
    color: '#f4a261',
  },
];

export const joinClosing = {
  headline: 'The tool changes every year.',
  line: 'The skill that lasts: directing, judging, and owning the result.',
};

/* ───────────── Hero + shell ───────────── */

export const hero = {
  pill: 'watsonx Workshop · STU FEI Bratislava · 2026',
  title: 'Meet IBM Bob',
  subtitle: 'Your agentic development buddy',
  body: 'Building Responsibly with AI: a scroll story for first-semester AI students. No prior knowledge needed.',
  cue: 'Scroll to explore',
  notes: heroNotes,
};

export const shell = {
  brand: 'IBM · STU FEI',
  title: 'Meet IBM Bob',
  footer: 'IBM · STU FEI Bratislava · Building Responsibly with AI · For educational use',
  footerNote:
    'Bob mascot artwork from the IBM workshop deck. Backdrop gradients are generated in the browser.',
};
