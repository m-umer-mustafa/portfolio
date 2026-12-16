export type LineId = 'models' | 'web';

export interface Metric {
  value: string;
  label: string;
}

export interface Project {
  id: string;
  line: LineId;
  name: string;
  /** Short name for the map label */
  short: string;
  dates: string;
  kind: string;
  summary: string;
  details: string[];
  metric?: Metric;
  extraMetrics?: Metric[];
  stack: string[];
  links: { code?: string; live?: string };
  /** A short silent loop recorded on the live site (or in the app), shown in the project's card */
  preview?: { video: string; poster: string; label?: string };
}

const preview = (id: string, label?: string) => ({ video: `/previews/${id}.webm`, poster: `/previews/${id}.webp`, label });

export const person = {
  name: 'Muhammad Omer Mustafa',
  role: 'Full-stack and AI/ML engineer',
  city: 'Islamabad',
  email: 'muhammadomermustafa@gmail.com',
  phoneDisplay: '+92 302 238 8940',
  phoneHref: 'tel:+923022388940',
  whatsapp: 'https://wa.me/923022388940',
  github: 'https://github.com/m-umer-mustafa',
  linkedin: 'https://www.linkedin.com/in/muhammad-omer-mustafa-935150265/',
  resume: '/resume/resume.pdf',
  // the owner's portrait (IMG_2202~2.jpg), head-centred square crop at 800px
  photo: '/omer.jpg',
};

export const lines: Record<LineId, { name: string; blurb: string }> = {
  models: {
    name: 'Models line',
    blurb: 'Machine learning, NLP and LLM work',
  },
  web: {
    name: 'Web line',
    blurb: 'Full-stack web apps',
  },
};

export const projects: Project[] = [
  {
    id: 'predictpd',
    line: 'models',
    name: 'PredictPD+',
    short: 'PredictPD+',
    dates: 'Sep 2025 – May 2026',
    kind: 'Final year project',
    summary:
      "Forecasts how Parkinson's disease progresses from longitudinal protein and peptide biomarkers.",
    details: [
      'A mixed ensemble of Elastic Net, Random Forest and XGBoost predicts short-term UPDRS-III motor scores.',
      'SHAP explanations show clinicians which biomarkers drive each forecast.',
    ],
    metric: { value: '34.61%', label: 'SMAPE on short-term UPDRS-III' },
    stack: ['Python', 'XGBoost', 'LightGBM', 'scikit-learn', 'SHAP'],
    links: {},
  },
  {
    id: 'redactor',
    line: 'models',
    name: 'Redactor',
    short: 'Redactor',
    dates: 'Feb – Mar 2026',
    kind: 'Desktop app',
    summary:
      'A free, open-source PyQt6 app that finds and redacts personal data in PDF and DOCX files, fully offline.',
    details: [
      'Microsoft Presidio and spaCy detect names, SSNs, IBANs and other sensitive entities.',
      'You review each file as a page: untick what should stay, select anything the model missed, then save a clean copy with a JSON audit log.',
    ],
    metric: { value: '85%', label: 'entity-level recall' },
    extraMetrics: [{ value: '0.5', label: 'pages per second' }],
    stack: ['Python', 'PyQt6', 'spaCy', 'Microsoft Presidio'],
    links: { code: 'https://github.com/m-umer-mustafa/redactor' },
    preview: preview('redactor', 'The Redactor · Windows app'),
  },
  {
    id: 'commerce-llm',
    line: 'models',
    name: 'Multilingual Conversational Commerce LLM',
    short: 'Commerce LLM',
    dates: 'Oct – Nov 2025',
    kind: 'LLM backend',
    summary:
      'A shopping assistant backend that talks to customers in Roman Urdu and English.',
    details: [
      'Llama-3.2 and Alif 1.0 answer from a RAG pipeline over live product data.',
      'A FAISS memory layer keeps multi-turn context; an async API lets admins generate automation scripts in plain language.',
    ],
    metric: { value: '2', label: 'languages: Roman Urdu and English' },
    stack: ['Python', 'Llama-3.2', 'LangChain', 'FAISS', 'RAG'],
    links: { code: 'https://github.com/m-umer-mustafa/ecommerce_chatbot' },
  },
  {
    id: 'multimodal-rag',
    line: 'models',
    name: 'Multimodal RAG and Semantic Search',
    short: 'Multimodal RAG',
    dates: 'Oct – Nov 2025',
    kind: 'Retrieval system',
    summary:
      'Searches products by text and image, then answers with a small quantised LLM.',
    details: [
      'FAISS, Sentence-BERT and CLIP retrieve across text and images.',
      'A BERT cross-encoder trained on Amazon ESCI re-ranks results; a 4-bit Phi-3.5-mini answers with chain-of-thought prompting.',
    ],
    metric: { value: '0.940', label: 'NDCG@5 for product ranking' },
    extraMetrics: [
      { value: '0.847', label: 'MAP' },
      { value: '0.91', label: 'Recall@5' },
    ],
    stack: ['Python', 'PyTorch', 'FAISS', 'Sentence-BERT', 'CLIP'],
    links: {},
  },
  {
    id: 'urdu-llm',
    line: 'models',
    name: 'Urdu Poetry Language Models',
    short: 'Urdu poetry LMs',
    dates: 'Sep – Oct 2025',
    kind: 'Research',
    summary:
      'Compares RNN, LSTM and Transformer models for generating Urdu poetry, a low-resource language.',
    details: [
      'Trained on 121,716 sequences with ablations across 9 model and optimiser configurations.',
      'Weighs training speed against validation loss for each architecture.',
    ],
    metric: { value: '496.69', label: 'lowest perplexity reached' },
    extraMetrics: [{ value: '121,716', label: 'training sequences' }],
    stack: ['Python', 'PyTorch', 'TensorFlow', 'Transformers', 'LSTM'],
    links: {},
  },
  {
    id: 'mockmate',
    line: 'models',
    name: 'MockMate',
    short: 'MockMate',
    dates: 'Dec 2026',
    kind: 'AI interview coach, MERN',
    summary:
      'A voice mock interviewer that asks questions aloud, listens, and scores each answer against a rubric for the role.',
    details: [
      'Sentence-embedding similarity over sliding windows plus rubric cues measures what an answer covered; delivery checks count filler words, pace and STAR structure.',
      'Optional Claude feedback uses structured JSON output and falls back cleanly when no key is set.',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Transformers.js', 'Web Speech API', 'Claude API'],
    links: { code: 'https://github.com/m-umer-mustafa/mockmate', live: 'https://mockmate-uavp.onrender.com' },
    preview: preview('mockmate'),
  },
  {
    id: 'margin',
    line: 'models',
    name: 'Margin',
    short: 'Margin',
    dates: 'Dec 2026',
    kind: 'RAG study notebook, MERN',
    summary:
      'Upload your PDFs, ask questions, and get answers that cite the exact page, then study with flashcards.',
    details: [
      'Hybrid retrieval fuses BM25 and vector search with reciprocal rank fusion; answers stream over server-sent events.',
      'Flashcards come from your own material and are scheduled with SM-2 spaced repetition.',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Transformers.js', 'RAG'],
    links: { code: 'https://github.com/m-umer-mustafa/margin', live: 'https://margin-vs4t.onrender.com' },
    preview: preview('margin'),
  },
  {
    id: 'triageboard',
    line: 'web',
    name: 'TriageBoard',
    short: 'TriageBoard',
    dates: 'Dec 2026',
    kind: 'Real-time MERN app with AI',
    summary:
      'A Kanban board that triages issues as you type and updates live for everyone on it.',
    details: [
      'Sentence embeddings suggest labels and a priority with its reason, flag likely duplicates and power semantic search in a command palette.',
      'Socket.IO rooms carry card moves, presence and an activity feed; drag and drop uses fractional ranks so a move is one write.',
    ],
    stack: ['MongoDB', 'Express', 'React 19', 'Node.js', 'Socket.IO', 'Transformers.js', 'dnd-kit'],
    links: { code: 'https://github.com/m-umer-mustafa/triageboard', live: 'https://triageboard.onrender.com' },
    preview: preview('triageboard'),
  },
  {
    id: 'spendlens',
    line: 'web',
    name: 'Spendlens',
    short: 'Spendlens',
    dates: 'Dec 2026',
    kind: 'MERN app with AI',
    summary:
      'An expense tracker that reads receipts and answers questions about your spending in plain English.',
    details: [
      'tesseract.js OCR and a parser pull out merchant, date, total and items; a categoriser learns from your corrections.',
      'Questions compile to Zod-validated MongoDB aggregation pipelines scoped to the signed-in user; auth uses bcrypt and httpOnly JWT cookies.',
    ],
    stack: ['MongoDB', 'Express', 'React 19', 'Node.js', 'tesseract.js', 'Zod'],
    links: { code: 'https://github.com/m-umer-mustafa/spendlens', live: 'https://spendlens-j4jz.onrender.com' },
    preview: preview('spendlens'),
  },
  {
    id: 'nearword',
    line: 'web',
    name: 'Nearword',
    short: 'Nearword',
    dates: 'Dec 2026',
    kind: 'Real-time multiplayer game',
    summary:
      'A word game where guesses score by meaning, played live with friends or as a daily puzzle.',
    details: [
      'Server-side sentence embeddings score how close each guess is to the secret word.',
      'Socket.IO rooms keep the server in charge of rounds and scores; daily results are stored in MongoDB.',
    ],
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'Socket.IO', 'Transformers.js'],
    links: { code: 'https://github.com/m-umer-mustafa/nearword', live: 'https://nearword-ijua.onrender.com' },
    preview: preview('nearword'),
  },
  {
    id: 'reconnect',
    line: 'web',
    name: 'ReConnect',
    short: 'ReConnect',
    dates: 'Jan 2026, rebuilt Dec 2026',
    kind: 'Full-stack app',
    summary:
      'A campus lost-and-found laid out as a wall of lockers: post what you found or lost, and claim it through a check by the poster.',
    details: [
      'Supabase auth, row-level security and realtime notifications; contact details unlock only for the approved claimer.',
      'Claims, approvals and hand-overs each notify the people involved; photos are compressed in the browser before upload.',
    ],
    metric: { value: 'Live', label: 'on Vercel' },
    extraMetrics: [{ value: '4', label: 'related tables' }],
    stack: ['React 18', 'TypeScript', 'Supabase', 'TanStack Query', 'Radix UI'],
    links: {
      code: 'https://github.com/m-umer-mustafa/ReConnect-lost-and-found',
      live: 'https://re-connect-lost-and-found.vercel.app',
    },
    preview: preview('reconnect'),
  },
  {
    id: 'den',
    line: 'web',
    name: 'DEN Internships',
    short: 'DEN internship',
    dates: 'Jul – Sep 2025',
    kind: 'Full Stack Developer Intern, remote',
    summary:
      'Built and deployed full-stack web apps with React 18, TypeScript and Tailwind CSS on Vercel.',
    details: [
      'Started the first versions of ReConnect and Pakistan Pulse (now Roznamcha) here, later grown into personal projects.',
      'Also shipped an e-commerce storefront, a to-do app, an advanced calculator and a portfolio site.',
    ],
    metric: { value: '6+', label: 'apps shipped' },
    stack: ['React 18', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Vercel'],
    links: {},
  },
  {
    id: 'roznamcha',
    line: 'web',
    name: 'Roznamcha',
    short: 'Roznamcha',
    dates: 'Jun 2025, rebuilt Dec 2026',
    kind: 'News reader',
    summary:
      "Pakistan's papers pinned to a news-stall line: Dawn, Express Tribune, Business Recorder and BBC World, read in Pakistan time.",
    details: [
      'A Vercel function fetches and merges four RSS feeds with retries, so one paper going down never blanks the page.',
      'The wire sorts every story into Urdu-labelled desks with search; a pull cord switches between day and night.',
    ],
    metric: { value: 'Live', label: 'on Vercel' },
    stack: ['React 18', 'TypeScript', 'TanStack Query', 'Vercel Functions', 'RSS'],
    links: {
      code: 'https://github.com/m-umer-mustafa/roznamcha',
      live: 'https://roznamcha-news.vercel.app',
    },
    preview: preview('roznamcha'),
  },
];

export const route = [
  {
    when: '2019 – 2021',
    title: 'Pre-engineering',
    place: 'Punjab Group of Colleges, Gujranwala',
  },
  {
    when: '2022 – 2026',
    title: 'BS Computer Science',
    place: 'FAST NUCES Islamabad, graduated',
  },
  {
    when: 'Jul – Sep 2025',
    title: 'Full Stack Developer Intern',
    place: 'DEN Internships, remote',
  },
  {
    when: 'Now',
    title: 'Available for work',
    place: 'On-site or hybrid in Islamabad, or remote',
  },
];

export const toolkit: { group: string; line: LineId | 'both'; items: string[] }[] = [
  {
    group: 'Machine learning',
    line: 'models',
    items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'XGBoost', 'LightGBM', 'SHAP', 'Explainable AI'],
  },
  {
    group: 'LLMs and NLP',
    line: 'models',
    items: ['Hugging Face Transformers', 'Transformers.js', 'PEFT and LoRA fine-tuning', 'RAG pipelines', 'LangChain', 'Claude API', 'spaCy', 'Microsoft Presidio'],
  },
  {
    group: 'Web and backend',
    line: 'web',
    items: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Node.js', 'Express.js', 'Socket.IO', 'TanStack Query', 'REST APIs', 'JWT auth'],
  },
  {
    group: 'Data',
    line: 'both',
    items: ['PostgreSQL', 'Supabase', 'MySQL', 'MongoDB', 'FAISS'],
  },
  {
    group: 'Languages',
    line: 'both',
    items: ['Python', 'TypeScript', 'C/C++', 'Java', 'C#', 'MASM 32-bit Assembly'],
  },
  {
    group: 'Compute and tools',
    line: 'both',
    items: ['CUDA', 'TensorRT', 'Docker', 'Git', 'GitHub Actions', 'PyQt6', 'Vercel'],
  },
];

export const interests = [
  'Computer vision: recognition, detection and segmentation',
  'LLM engineering: LoRA fine-tuning and retrieval',
  'High-performance computing with CUDA',
  'Scalable React and TypeScript products',
];
