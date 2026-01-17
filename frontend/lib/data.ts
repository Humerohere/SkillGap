
export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface Resource {
  title: string;
  url: string;
  type: 'Article' | 'Video' | 'Course' | 'Documentation';
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  description: string;
  difficulty: Difficulty;
  learningTime: string; // e.g., "20 hours", "2 weeks"
  resources: Resource[];
}

export interface Role {
  id: string;
  name: string;
  category: 'Frontend' | 'Backend' | 'Data' | 'Design' | 'Business' | 'Mobile' | 'DevOps';
  description: string;
  requiredSkillIds: string[];
  isPopular?: boolean;
  salaryRange?: string;
}

// --- MOCK DATA ---

export const SKILLS: Skill[] = [
  // Frontend
  {
    id: 'html',
    name: 'HTML5',
    category: 'Frontend',
    description: 'The standard markup language for documents designed to be displayed in a web browser.',
    difficulty: 'Beginner',
    learningTime: '1 week',
    resources: [
      { title: 'MDN Web Docs: HTML', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML', type: 'Documentation' },
      { title: 'freeCodeCamp HTML Course', url: 'https://www.freecodecamp.org/learn/2022/responsive-web-design/', type: 'Course' }
    ]
  },
  {
    id: 'css',
    name: 'CSS3',
    category: 'Frontend',
    description: 'Style sheet language used for describing the presentation of a document written in HTML.',
    difficulty: 'Beginner',
    learningTime: '2 weeks',
    resources: [
      { title: 'CSS-Tricks', url: 'https://css-tricks.com/', type: 'Article' },
      { title: 'Flexbox Froggy', url: 'https://flexboxfroggy.com/', type: 'Course' }
    ]
  },
  {
    id: 'js',
    name: 'JavaScript (ES6+)',
    category: 'Frontend',
    description: 'Programming language that enables interactive web pages.',
    difficulty: 'Intermediate',
    learningTime: '4-6 weeks',
    resources: [
      { title: 'JavaScript.info', url: 'https://javascript.info/', type: 'Documentation' },
      { title: 'Namaste JavaScript', url: 'https://www.youtube.com/playlist?list=PLlasXeu85E9cQ32gLCvAvr9vNaUccPVNP', type: 'Video' }
    ]
  },
  {
    id: 'react',
    name: 'React.js',
    category: 'Frontend',
    description: 'A JavaScript library for building user interfaces.',
    difficulty: 'Intermediate',
    learningTime: '3-4 weeks',
    resources: [
      { title: 'React Official Docs', url: 'https://react.dev/', type: 'Documentation' },
      { title: 'Epic React', url: 'https://epicreact.dev/', type: 'Course' }
    ]
  },
  {
    id: 'ts',
    name: 'TypeScript',
    category: 'Frontend',
    description: 'TypeScript is a strongly typed programming language that builds on JavaScript.',
    difficulty: 'Intermediate',
    learningTime: '2 weeks',
    resources: [
      { title: 'TypeScript Handbook', url: 'https://www.typescriptlang.org/docs/', type: 'Documentation' },
      { title: 'Total TypeScript', url: 'https://www.totaltypescript.com/', type: 'Course' }
    ]
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'Frontend',
    description: 'A utility-first CSS framework packed with classes.',
    difficulty: 'Beginner',
    learningTime: '3 days',
    resources: [
      { title: 'Tailwind CSS Docs', url: 'https://tailwindcss.com/docs', type: 'Documentation' }
    ]
  },
  
  // Backend
  {
    id: 'node',
    name: 'Node.js',
    category: 'Backend',
    description: 'JavaScript runtime built on Chrome\'s V8 JavaScript engine.',
    difficulty: 'Intermediate',
    learningTime: '3 weeks',
    resources: [
      { title: 'Node.js Docs', url: 'https://nodejs.org/en/docs/', type: 'Documentation' }
    ]
  },
  {
    id: 'express',
    name: 'Express.js',
    category: 'Backend',
    description: 'Fast, unopinionated, minimalist web framework for Node.js.',
    difficulty: 'Beginner',
    learningTime: '1 week',
    resources: [
      { title: 'Express Docs', url: 'https://expressjs.com/', type: 'Documentation' }
    ]
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Backend',
    description: 'A programming language that lets you work quickly and integrate systems more effectively.',
    difficulty: 'Beginner',
    learningTime: '3-4 weeks',
    resources: [
      { title: 'Python.org', url: 'https://www.python.org/', type: 'Documentation' }
    ]
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'Data',
    description: 'Standard language for storing, manipulating and retrieving data in databases.',
    difficulty: 'Intermediate',
    learningTime: '2 weeks',
    resources: [
      { title: 'SQLZoo', url: 'https://sqlzoo.net/', type: 'Course' }
    ]
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Data',
    description: 'A source-available cross-platform document-oriented database program.',
    difficulty: 'Intermediate',
    learningTime: '1 week',
    resources: [
      { title: 'MongoDB University', url: 'https://learn.mongodb.com/', type: 'Course' }
    ]
  },

  // Design
  {
    id: 'figma',
    name: 'Figma',
    category: 'Design',
    description: 'The collaborative interface design tool.',
    difficulty: 'Beginner',
    learningTime: '2 weeks',
    resources: [
      { title: 'Figma Learn', url: 'https://help.figma.com/hc/en-us', type: 'Documentation' }
    ]
  },
  {
    id: 'ui-principles',
    name: 'UI Design Principles',
    category: 'Design',
    description: 'Fundamental concepts of visual design including layout, color, and typography.',
    difficulty: 'Intermediate',
    learningTime: '4 weeks',
    resources: [
      { title: 'Refactoring UI', url: 'https://www.refactoringui.com/', type: 'Article' }
    ]
  },
  {
    id: 'ux-research',
    name: 'UX Research',
    category: 'Design',
    description: 'The systematic study of target users and their requirements.',
    difficulty: 'Advanced',
    learningTime: '6 weeks',
    resources: [
      { title: 'Nielsen Norman Group', url: 'https://www.nngroup.com/', type: 'Article' }
    ]
  },

  // Business / Product
  {
    id: 'agile',
    name: 'Agile Methodologies',
    category: 'Business',
    description: 'Iterative approach to project management and software development.',
    difficulty: 'Beginner',
    learningTime: '1 week',
    resources: [
      { title: 'Atlassian Agile Coach', url: 'https://www.atlassian.com/agile', type: 'Article' }
    ]
  },
  {
    id: 'data-analysis',
    name: 'Data Analysis',
    category: 'Data',
    description: 'Process of inspecting, cleansing, transforming, and modeling data.',
    difficulty: 'Intermediate',
    learningTime: '4-6 weeks',
    resources: [
      { title: 'Google Data Analytics', url: 'https://grow.google/certificates/data-analytics/', type: 'Course' }
    ]
  },
  {
    id: 'communication',
    name: 'Stakeholder Communication',
    category: 'Business',
    description: 'Effective exchange of information with project stakeholders.',
    difficulty: 'Intermediate',
    learningTime: 'Ongoing',
    resources: [
      { title: 'HBR Communication', url: 'https://hbr.org/topic/communication', type: 'Article' }
    ]
  }
];

export const ROLES: Role[] = [
  {
    id: 'frontend-dev',
    name: 'Frontend Developer',
    category: 'Frontend',
    description: 'Builds the client-side of web applications. Responsible for how the website looks and functions for the user.',
    requiredSkillIds: ['html', 'css', 'js', 'react', 'ts', 'tailwind', 'agile'],
    isPopular: true,
    salaryRange: '$70k - $120k'
  },
  {
    id: 'backend-dev',
    name: 'Backend Developer',
    category: 'Backend',
    description: 'Focuses on server-side logic, databases, and application integration.',
    requiredSkillIds: ['js', 'node', 'express', 'python', 'sql', 'mongodb', 'agile'],
    isPopular: true,
    salaryRange: '$80k - $130k'
  },
  {
    id: 'fullstack-dev',
    name: 'Full Stack Developer',
    category: 'Frontend',
    description: 'Comfortable working with both frontend and backend technologies.',
    requiredSkillIds: ['html', 'css', 'js', 'react', 'node', 'express', 'sql', 'mongodb'],
    isPopular: true,
    salaryRange: '$90k - $140k'
  },
  {
    id: 'ux-designer',
    name: 'UX Designer',
    category: 'Design',
    description: 'Designs the overall experience of a product, ensuring it is easy and enjoyable to use.',
    requiredSkillIds: ['figma', 'ui-principles', 'ux-research', 'communication', 'agile'],
    isPopular: true,
    salaryRange: '$75k - $125k'
  },
  {
    id: 'data-analyst',
    name: 'Data Analyst',
    category: 'Data',
    description: 'Collects, processes, and performs statistical analyses on data.',
    requiredSkillIds: ['sql', 'python', 'data-analysis', 'communication'],
    isPopular: false,
    salaryRange: '$65k - $100k'
  },
  {
    id: 'product-manager',
    name: 'Product Manager',
    category: 'Business',
    description: 'Identifies customer needs and larger business objectives that a product or feature will fulfill.',
    requiredSkillIds: ['agile', 'communication', 'data-analysis', 'ux-research'],
    isPopular: false,
    salaryRange: '$90k - $150k'
  }
];

