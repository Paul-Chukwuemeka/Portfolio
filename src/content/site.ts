export type SkillGroup = {
  label: string;
  items: string[];
};

export type ExperienceEntry = {
  company: string;
  role: string;
  dates: string;
  detail: string;
};

export type Site = {
  name: string;
  role: string;
  location: string;
  email: string;
  github: string;
  resumePath: string;
  availability: string;
  intro: string[];
  skillGroups: SkillGroup[];
  experience: ExperienceEntry[];
  education: string;
};

export const site: Site = {
  name: 'Paul Chukwuemeka',
  role: 'Mobile and web engineer',
  location: 'Lagos, Nigeria (UTC+1)',
  email: 'paulchukwuemeka22@gmail.com',
  github: 'https://github.com/Paul-Chukwuemeka',
  resumePath: '/resume',
  availability: 'Open to mobile and web roles.',
  intro: [
    'I build mobile and web products end to end: Flutter and React Native apps, and the Next.js services and admin tools behind them.',
    'I care about work that ships, stays fast on a slow connection, and holds up when real people use it.',
  ],
  skillGroups: [
    {
      label: 'Mobile',
      items: ['Flutter/Dart', 'React Native (Expo)', 'Material 3'],
    },
    {
      label: 'Web',
      items: [
        'React 19',
        'Next.js',
        'TypeScript',
        'JavaScript',
        'Tailwind CSS',
        'Node.js',
        'Express',
      ],
    },
    {
      label: 'Data',
      items: ['PostgreSQL', 'SQL', 'MongoDB', 'Prisma', 'Drift/SQLite'],
    },
    {
      label: 'Quality',
      items: ['Playwright', 'unit testing', 'GitHub Actions CI'],
    },
  ],
  experience: [
    {
      company: 'Fixxir',
      role: 'Full-Stack Developer',
      dates: '2024 to present',
      detail:
        'Build and ship a 36-page internal admin platform for a repair and sales marketplace, covering quoting, payments, inventory, logistics and analytics.',
    },
    {
      company: 'Early Bell',
      role: 'Full-Stack Development Instructor',
      dates: 'Oct 2024 to Jul 2026',
      detail:
        'Taught React and Node.js to beginner and intermediate students, and ran code reviews, debugging sessions and assessments.',
    },
    {
      company: 'DinnyTech',
      role: 'Software Engineer',
      dates: '2019 to 2024',
      detail:
        'Diagnosed software and hardware failures from system logs and kernel panics, and wrote the knowledge base the team used to standardise troubleshooting.',
    },
  ],
  education:
    'BSc Computer Science, University of the People. In progress, started August 2024.',
};
