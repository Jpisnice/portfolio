export const profile = {
  name: 'Janardhan Polle',
  headline: 'I build developer tools people actually use.',
  intro: 'Full stack developer in Goa, working where web engineering meets applied AI. My open-source MCP server has 3,000+ GitHub stars.',
  about: 'I like shipping real software: AI developer tooling, data-heavy interfaces and whatever new stack the problem calls for.',
  history: [
    ['Application Developer, Isymply', 'August 2025 to now', 'Data-dense grids with filtering, sorting, inline editing and undo/redo.'],
    ['Full Stack Development Intern, Codanto', 'July to August 2024', 'Built and deployed web applications end to end with Next.js and Node.js.'],
    ['BE Information Technology, Goa College of Engineering', '2021 to 2025', 'CGPA 7.6']
  ],
  skills: 'TypeScript, Rust, Python, Go, Next.js, React, Node.js, Bun, Docker, Model Context Protocol and LLM fine-tuning.',
  certificates: ['The Joy of Computing Using Python, NPTEL', 'Generative AI for Everyone, DeepLearning.AI', 'Google AI-ML Virtual Internship, AICTE'],
  more: [
    ['spamfilter', 'A Naive Bayes email spam classifier in Go.', 'https://github.com/Jpisnice/spamfilter'],
    ['FinetuneGemma3n', 'Google’s Gemma 3n fine-tuned on FineTome-100k.', 'https://github.com/Jpisnice/FinetuneGemma3n']
  ],
  github: 'https://github.com/Jpisnice',
  linkedin: 'https://linkedin.com/in/janardhan-polle-4b0b4a158',
  email: 'janardhanpolle26@gmail.com'
};

export const projects = [
  { title: 'shadcn/ui MCP server', problem: '3,000+ stars and 300+ forks on GitHub.', built: 'Gives AI coding assistants shadcn/ui v4 components and demos for React, Svelte 5, Vue and React Native. Cached GitHub access, SSE, Docker, and an npx install.', link: 'https://github.com/Jpisnice/shadcn-ui-mcp-server', bg: '#2415ff', ink: '#ffffff' },
  { title: 'PolygenS', problem: 'Melody generation you can edit by hand.', built: 'A Next.js piano roll and note grid over an Elysia and Bun backend, with OAuth/JWT and signed Cloud Storage uploads.', link: 'https://github.com/Jpisnice', bg: '#ff4a1c', ink: '#000000' },
  { title: 'db-manager', problem: 'Three databases, one terminal.', built: 'A Rust terminal UI that creates and manages PostgreSQL, MySQL and Redis containers through Docker.', link: 'https://github.com/Jpisnice/db-manager', bg: '#eaff00', ink: '#000000' }
];
