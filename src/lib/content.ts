export const profile = {
  name: 'Janardhan Polle',
  headline: 'I build developer tools people actually use.',
  intro: 'Full stack developer in Goa, working where web engineering meets applied AI. My open-source MCP server has 3,000+ GitHub stars.',
  about: 'I like shipping real software. Lately that means a job-hunting agent, a Game Boy emulator in Rust, a daily puzzle and AI developer tooling.',
  history: [
    ['Application Developer, Isymply', 'August 2025 to now', 'Data-dense grids with filtering, sorting, inline editing and undo/redo.'],
    ['Full Stack Development Intern, Codanto', 'July to August 2024', 'Built and deployed web applications end to end with Next.js and Node.js.'],
    ['BE Information Technology, Goa College of Engineering', '2021 to 2025', 'CGPA 7.6']
  ],
  skills: 'TypeScript, Rust, Python, Go, Next.js, React, Node.js, Bun, Docker, Model Context Protocol and LLM fine-tuning.',
  certificates: ['The Joy of Computing Using Python, NPTEL', 'Generative AI for Everyone, DeepLearning.AI', 'Google AI-ML Virtual Internship, AICTE'],
  more: [
    ['PolygenS', 'Melody generation with an editable piano roll.', 'https://github.com/Jpisnice'],
    ['db-manager', 'A Rust terminal UI for database containers.', 'https://github.com/Jpisnice/db-manager'],
    ['spamfilter', 'A Naive Bayes email spam classifier in Go.', 'https://github.com/Jpisnice/spamfilter'],
    ['FinetuneGemma3n', 'Google’s Gemma 3n fine-tuned on FineTome-100k.', 'https://github.com/Jpisnice/FinetuneGemma3n']
  ],
  github: 'https://github.com/Jpisnice',
  linkedin: 'https://linkedin.com/in/janardhan-polle-4b0b4a158',
  email: 'janardhanpolle26@gmail.com'
};

export const projects = [
  { id: 'mcp', title: 'shadcn/ui MCP server', hook: 'Your AI assistant reads the real component, not its memory of it.',
    text: 'An MCP server that hands coding assistants live shadcn/ui v4 source, demos, blocks and metadata, with caching that respects GitHub’s rate limits.',
    facts: [['3,000+', 'GitHub stars'], ['4', 'frameworks'], ['1-click', 'Claude Desktop install']],
    link: 'https://github.com/Jpisnice/shadcn-ui-mcp-server', bg: '#2415ff', ink: '#ffffff' },
  { id: 'job', title: 'jobagent', hook: 'It does the hunting. You keep the Submit button.',
    text: 'Searches every morning, scores each posting against your profile, drafts the application and fills the form in your own Chrome. Sending needs your approval twice.',
    facts: [['13', 'job sources'], ['2', 'approvals before sending'], ['Daily', 'email digest']],
    link: 'https://github.com/Jpisnice/jobagent', bg: '#ff4a1c', ink: '#000000' },
  { id: 'gb', title: 'Game Boy emulator', hook: 'A 1989 handheld, rebuilt one instruction at a time.',
    text: 'Writing the CPU in Rust: registers, flags, arithmetic, logic and load operations, each checked by tests. Still in progress.',
    facts: [['Rust', 'from scratch'], ['10', '8-bit ALU operations'], ['WIP', 'memory comes next']],
    link: 'https://github.com/Jpisnice/gameboy', bg: '#eaff00', ink: '#000000' },
  { id: 'sixty', title: 'Sixty4', hook: 'Six tiles, one target, a new puzzle every day.',
    text: 'Merge tiles to hit the number. Rarer solutions earn a bonus the next day. It works offline, and the server replays every answer before scoring it.',
    facts: [['114 KB', 'of JavaScript, gzipped'], ['94–99', 'Lighthouse mobile'], ['Offline', 'ready']],
    link: 'https://sixty4-livid.vercel.app', bg: '#ffb3df', ink: '#000000' },
  { id: 'mem', title: 'BetterMem', hook: 'Retrieval that knows whether you want to go deeper or wider.',
    text: 'A Python library that walks a topic graph according to intent, instead of returning only the nearest vectors.',
    facts: [['5', 'intents, from deepen to clarify'], ['2nd', 'order Markov transitions'], ['Python', 'library']],
    link: 'https://github.com/Jpisnice/betterMem', bg: '#000000', ink: '#eaff00' }
];