export interface PortfolioProject {
  title: string;
  category: string;
  description: string;
  contribution: string;
  tech: string[];
  github?: string;
  link?: string;
  image?: string;
  label?: string;
}

export const currentProject: PortfolioProject = {
  title: 'Ledgerly',
  category: 'Personal finance · PWA',
  label: 'Latest project · December 2026',
  description: 'A personal finance tracker for recording income, expenses, and transfers, with monthly cash-flow views, category budgets, accounts, recurring bills, and savings goals.',
  contribution: 'Built the installable React app with interactive charts, transaction and account management, phone-based sign-in, and CSV/JSON import and export. Data can use local SQLite, Supabase, or the PostgreSQL API backend.',
  tech: ['React', 'Vite', 'JavaScript', 'Material UI', 'SQLite', 'Supabase', 'PostgreSQL'],
  github: 'https://github.com/mkk-1817/expense-tracker',
  link:'https://expense-tracker-ui-896e.onrender.com/',
};

export const projects: PortfolioProject[] = [
  {
    title: 'Bracketeer', category: 'Tournament management',
    description: 'A full-stack tournament platform for sports and esports, with single- and double-elimination, round-robin, group-stage, Swiss, and ladder formats.',
    contribution: 'Built the Next.js web app and FastAPI service for teams, players, fixtures, score entry, automatic bracket progression, standings, and live WebSocket updates.',
    tech: ['Next.js', 'React', 'TypeScript', 'FastAPI', 'Python', 'MongoDB', 'WebSockets'],
    github: 'https://github.com/mkk-1817/tournament-app-main',
    link:'https://appbracketeer.netlify.app/',
  },
  {
    title: 'CricBid', category: 'Cricket · multiplayer auction',
    description: 'A multiplayer cricket auction app where a host creates a game room and participants join with a six-digit code to build their teams.',
    contribution: 'Built room creation and joining, host auction controls, timed bidding, player nominations, and team budget and roster tracking, backed by MongoDB.',
    tech: ['Next.js', 'React', 'TypeScript', 'MongoDB', 'Tailwind CSS'],
    github: 'https://github.com/mkk-1817/cricBid',
    link: 'https://cric-bid.vercel.app',
  },
  {
    title: 'AI Fitness Coach', category: 'AI · health & fitness',
    description: 'A personalized fitness app that generates workout plans, seven-day meal plans, and nutrition estimates from each user’s profile.',
    contribution: 'Built profile-driven AI plan generation with Groq, strict Zod schema checks, and a semantic review step. Plans are stored in Supabase, with local history for signed-out demo use.',
    tech: ['Next.js', 'TypeScript', 'Groq', 'Supabase', 'Zod', 'Tailwind CSS'],
    github: 'https://github.com/mkk-1817/ai-fitness-coach',
    link: 'https://aura-fit-ai.netlify.app/',
  },
  {
    title: 'YouTube Comments Sentiment Analysis', category: 'Data science · NLP',
    description: 'A Flask web app that analyzes comments from a YouTube video, summarizes audience sentiment, and visualizes common themes.',
    contribution: 'Built the YouTube Data API integration and sentiment-analysis workflow, with a word cloud, positive and negative comment highlights, and classification metrics.',
    tech: ['Python', 'Flask', 'YouTube Data API', 'TextBlob', 'WordCloud'],
    github: 'https://github.com/mkk-1817/Youtube-Comments-Sentiment-Analysis',
  },
 
  {
    title: 'Online Voting Portal', category: 'Full-stack application',
    description: 'An online voting application with multi-factor authentication and anonymous voting.',
    contribution: 'Developed voting and authentication features with React, Express, and MongoDB in a collaborative project.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/mkk-1817/Online-Voting-Portal',
    link: 'https://online-voting-portal.netlify.app/',
  },
  {
    title: 'Digital Land Registry', category: 'Full-stack application',
    description: 'A property registry with authentication, admin verification, and real-time auctions.',
    contribution: 'Implemented registry workflows and HMAC-SHA256 document integrity checks using Flask and MongoDB.',
    tech: ['Python', 'Flask', 'MongoDB'],
    github: 'https://github.com/mkk-1817/digital-land-registry',
  },
];
