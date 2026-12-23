import type { EducationItem, ExperienceItem, Project } from '../models/portfolio.model.js';

export const PROFILE = {
  name: 'Noyad Jobert',
  role: 'Full-Stack Developer · Web App Developer · UI/UX Designer',
  location: 'Tagum City, Davao del Norte, Philippines',
  tagline: 'I turn ideas into interfaces — then make sure everything underneath actually works.',
  bio:
    'Full-stack web app developer based in Tagum City. ' +
    'I care most about how an interface feels to use — the layout, the flow, the small details that make ' +
    'something intuitive — and I make sure everything behind it holds up just as well. That balance, ' +
    'crafting the experience first and building the structure to support it, is what drives how I approach every project.',
  email: 'jobertnoyad93@gmail.com',
  github: 'https://github.com/nuyadjobert',
  facebook: 'https://www.facebook.com/jobert.nuyad',
  photo: 'assets/jobert-portrait.jpg',
};

export const JOURNEY = [
  {
    label: 'Started',
    text: 'Curious about what makes an app feel right to use — not just how it looks, but how it responds.',
  },
  {
    label: 'Building',
    text: 'Learned by building for both web and mobile, always starting from how something should feel before worrying about how it works underneath.',
  },
  {
    label: 'Now',
    text: 'Building full-stack web apps from interface to database — focused on shipping products that people actually find easy to use.',
  },
];

export const SKILLS = {
  Languages: [
    'TypeScript',
    'JavaScript',
    'HTML',
    'CSS',
    'Dart',
    'Kotlin',
    'Java',
    'Rust',
    'PHP',
  ],

  Frontend: [
    'Angular',
    'React',
    'Flutter',
    'Tailwind CSS',
    'Bootstrap',

  ],

  Backend: [
    'Laravel',
    'REST API',
    'MySQL',
    'MVC Architecture',
  ],

  Tools: [
    'VS Code',
    'Android Studio',
    'GitHub',
    'Figma',
  ],
};

export const PROJECTS: Project[] = [
  {
    name: 'TheobroTect',
    image: 'assets/theobrotect.png',

    description:
      'Image detector that helps identify cacao plant diseases from photos — built so farmers and researchers can get a faster first read in the field.',

    role: 'Full-Stack Developer · Team project',
    category: 'Web & Mobile Application',
    year: '2026',

    link: 'https://theobrotect.vercel.app',
    apk: 'https://github.com/nuyadjobert/TheobroTect/releases/download/v1.0.4/TheobroTect-v1.0.4.apk',
    repo: 'https://github.com/nuyadjobert/TheobroTect',

    background:
      'TheobroTect is a cacao-focused project that uses image-based detection to help users identify possible cacao diseases and conditions. It provides web and mobile application experiences.',

    problem:
      'Identifying cacao diseases and pests can be difficult without access to timely identification support. Users need a convenient way to examine cacao-related images and understand the detection results.',

    solution:
      'TheobroTect provides image-based detection through its applications, presenting the identified result to help users make an initial assessment.',

    objectives: [
      'Provide an accessible way to submit cacao-related images for detection.',
      'Present detection results in a clear and understandable format.',
      'Make the system accessible through web and Android applications.'
    ],

    features: [
      {
        title: 'Image-Based Detection',
        description:
          'Allows users to submit images for the system to analyze and return a detection result.'
      },
      {
        title: 'Cacao Condition Classification',
        description:
          'Supports the identification of black pod disease, cacao pod borer, mealybug, healthy cacao, and non-cacao images.'
      },
      {
        title: 'Detection Result Display',
        description:
          'Presents the detection output to help users understand the identified cacao condition.'
      }
    ],

    applications: [
      {
        name: 'Web Application',
        description:
          'The web version provides browser-based access to TheobroTect.',
        images: [
          'assets/T-1.png',
          'assets/T-2.png',
          'assets/T-3.png',
          'assets/T-4.png',
        ],
        technologies: [
          { name: 'Angular', icon: 'devicon-angular-plain colored' },
          { name: 'TypeScript', icon: 'devicon-typescript-plain colored' }
        ]
      },
      {
        name: 'Android Application',
        description:
          'The mobile version provides Android access to the cacao image detection system.',
        images: [
          'assets/TM-1.png',
          'assets/TM-2.png',
          'assets/TM-3.png',
          'assets/TM-4.png',
          'assets/TM-5.png',
        ],
        technologies: [
          { name: 'Flutter', icon: 'devicon-flutter-plain colored' },
          { name: 'Dart', icon: 'devicon-dart-plain colored' }
        ]
      }
    ],

    architecture:
      'The project includes web and mobile application clients.',

    contributions: [
      'Developed front-end screens for the mobile application.',
      'Worked on UI/UX design and the presentation of detection results.',
      'Collaborated with the team during application development.'
    ],

    tech: [
      { name: 'Angular', icon: 'devicon-angular-plain colored' },
      { name: 'TypeScript', icon: 'devicon-typescript-plain colored' },
      { name: 'Flutter', icon: 'devicon-flutter-plain colored' },
      { name: 'Dart', icon: 'devicon-dart-plain colored' },
      { name: 'UI/UX', icon: 'devicon-figma-plain colored' }
    ],

    featured: true
  },
  {
    name: 'Registrar Information System',
    image: 'assets/registrar.png',

    description:
      'A web-based registrar system that centralizes student records, enrollment, grades, and document requests, helping school staff process records faster and with fewer errors.',

    role: 'Full-Stack Developer',
    category: 'Web Application',
    year: '2026',

    links: [
      { label: 'Frontend Repository', url: 'https://github.com/nuyadjobert/registrar-frontend' },
      { label: 'Backend Repository (PHP)', url: 'https://github.com/nuyadjobert/Registrar_module1' }
    ],

    background:
      'The registrar office keeps a school\'s academic records: student profiles, enrollment, grades, and official documents such as transcripts and certificates. This system digitizes those tasks into a single secure platform, so staff can find, update, and release records without digging through paper files or scattered spreadsheets.',

    problem:
      'Handling records by hand is slow and error-prone. Searching for a student file takes time, data is duplicated across files, and document requests pile up in long queues. Without a central system, it is also hard to track the status of a request or produce accurate reports.',

    solution:
      'The system stores all records in one database with fast search and role-based access. Staff can manage student profiles, process enrollment, encode grades, and handle document requests from a single dashboard, while reports are generated from the same data.',

    objectives: [
      'Centralize student records in one secure, searchable system.',
      'Reduce the time needed to process enrollment and document requests.',
      'Minimize data entry errors and duplicate records.',
      'Provide clear dashboards and reports for registrar staff.',
      'Restrict access to sensitive records through role-based permissions.'
    ],

    features: [
      {
        title: 'Student Records',
        description: 'Create, search, and update student profiles with academic history in one place.'
      },
      {
        title: 'Enrollment Management',
        description: 'Process enrollment per semester, assign subjects, and track enrollment status.'
      },
      {
        title: 'Grades & Transcripts',
        description: 'Encode and review grades, then prepare transcripts from the stored records.'
      },
      {
        title: 'Document Requests',
        description: 'Receive and track requests for certificates and other documents from pending to released.'
      },
      {
        title: 'Dashboard & Reports',
        description: 'View live summaries of enrollment and requests, and generate reports for printing or review.'
      },
      {
        title: 'User Roles & Security',
        description: 'Separate access for admins and staff, with login protection for sensitive data.'
      }
    ],

    applications: [
      {
        name: 'Web Application',
        description:
          'The registrar portal gives staff a dashboard, student record management, and request tracking in a clean browser-based interface.',
        images: [
          'assets/R-1.png',
          'assets/R-2.png',
          'assets/R-3.png',
          'assets/R-4.png'
        ],
        technologies: [
          { name: 'Angular', icon: 'devicon-angular-plain colored' },
          { name: 'TypeScript', icon: 'devicon-typescript-plain colored' }
        ]
      }
    ],

    architecture:
      'The system follows a client-server design. An Angular single-page application provides the user interface and communicates with a PHP backend over HTTP. The backend handles authentication, validation, and business logic, and stores data in a MySQL database.',

    contributions: [
      'Designed and built the user interface, including the dashboard and record management screens.',
      'Implemented the main modules: student records, enrollment, and document requests.',
      'Built forms with validation to keep the encoded data accurate.',
      'Set up login and role-based access for secure use.',
      'Tested the system and fixed issues found during use.'
    ],

    tech: [
      { name: 'Angular', icon: 'devicon-angular-plain colored' },
      { name: 'TypeScript', icon: 'devicon-typescript-plain colored' },
      { name: 'PHP', icon: 'devicon-php-plain colored' },
      { name: 'MySQL', icon: 'devicon-mysql-original colored' }
    ],

    featured: true
  },

  {
    name: 'Minute Burger Management System',
    image: 'assets/mb-1.jpg',

    description:
      'A branch-based inventory and cash management system for daily store operations. Crew members record shift inventory and cash counts, while Head Crew members review and verify the submitted records.',

    role: 'Full-Stack Developer',
    category: 'Inventory & Cash Management System',
    year: '2026',

    links: [
      { label: 'Frontend Repository', url: 'https://github.com/nuyadjobert/Mb-frontend' },
      { label: 'Backend Repository (Laravel)', url: 'https://github.com/nuyadjobert/Mb-backend' }
    ],

    background:
      'Minute Burger stores handle daily inventory movement and cash transactions across multiple shifts. Monitoring these records manually makes it hard to keep inventory balances accurate, track sales, and verify cash collections. This system provides a centralized digital platform for recording and reviewing daily branch operations.',

    problem:
      'Manual inventory and cash recording leads to calculation errors, inconsistent shift records, duplicate or incorrect entries, and weak accountability. Previous shift balances also have to be carried into the next shift, which is difficult to monitor by hand.',

    solution:
      'The system digitizes inventory and cash counting through a branch-based platform. Crew members record beginning inventory, deliveries, outgoing quantities, ending inventory, usage, orders, and sales per shift, and submit denomination-based cash counts with serial number validation. Head Crew members review inventory records and verify cash count submissions.',

    objectives: [
      'Digitize daily inventory recording and shift monitoring.',
      'Improve accuracy in calculating inventory usage and remaining stock.',
      'Maintain inventory continuity between consecutive shifts.',
      'Provide structured cash count recording with serial number validation.',
      'Allow Head Crew members to review and verify submitted records.',
      'Improve accountability and monitoring of branch operations.'
    ],

    features: [
      {
        title: 'Shift-Based Inventory',
        description:
          'Record beginning inventory, deliveries, outgoing quantities, ending inventory, usage, total orders, and sales for each shift.'
      },
      {
        title: 'Automatic Inventory Carry-Over',
        description:
          'Use the previous shift\'s ending inventory as the next shift\'s beginning inventory to keep daily records continuous.'
      },
      {
        title: 'Inventory Validation',
        description:
          'Apply quantity and divisor validation to prevent invalid inventory entries and incorrect calculations.'
      },
      {
        title: 'Inventory Correction',
        description:
          'Support corrections that require a reason, so every adjustment is on record.'
      },
      {
        title: 'Cash Count Management',
        description:
          'Record cash denominations from ₱1,000 bills down to ₱1 coins, including serial numbers for applicable denominations.'
      },
      {
        title: 'Serial Number Validation',
        description:
          'Check for empty, duplicate, and repeated serial numbers across denominations before submission.'
      },
      {
        title: 'Cash Summary',
        description:
          'Calculate total cash, expenses, and net cash to support end-of-shift reconciliation.'
      },
      {
        title: 'Head Crew Verification',
        description:
          'Let authorized Head Crew members review inventory entries and verify submitted cash counts.'
      },
      {
        title: 'Branch-Based Records',
        description:
          'Organize records by branch, crew, shift, and record date.'
      }
    ],

    applications: [
      {
        name: 'Web Application',
        description:
          'A responsive web platform where crew and Head Crew members manage shift inventory, record cash counts, and review daily branch operations.',
        images: [
          'assets/mb-1.jpg',
          'assets/mb-2.png',
          'assets/mb-3.png',
          'assets/mb-4.png',
          'assets/mb-5.png',
          'assets/mb-6.png',
          'assets/mb-7.png',
          'assets/mb-8.png',
          'assets/mb-9.png',
          'assets/mb-10.png',
          'assets/mb-11.png'
        ],
        technologies: [
          { name: 'Laravel', icon: 'devicon-laravel-original colored' },
          { name: 'React', icon: 'devicon-react-original colored' },
          { name: 'Rust', icon: 'devicon-rust-original' }
        ]
      }
    ],

    architecture:
      'The system is built with Laravel, React and Rust. It keeps branch, inventory and cash count records, and role-based access controls what crew, Head Crew and administrators can do.',

    contributions: [
      'Designed and developed the React interface for inventory and cash count workflows.',
      'Developed the backend functionality using Laravel.',
      'Implemented shift-based inventory recording and automatic inventory carry-over.',
      'Developed inventory quantity validation and correction workflows.',
      'Implemented denomination-based cash counting and serial number validation.',
      'Developed Head Crew inventory checking and verification workflows.',
      'Integrated frontend components with backend API endpoints.',
      'Tested inventory calculations, cash count validation, and shift-based operations.'
    ],

    tech: [
      { name: 'Laravel', icon: 'devicon-laravel-original colored' },
      { name: 'React', icon: 'devicon-react-original colored' },
      { name: 'Rust', icon: 'devicon-rust-original' }
    ],

    featured: true
  }
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    org: 'TheobroTect · Team project',
    role: 'Full-Stack Developer',
    period: '2026',
    bullets: [
      'Built the Flutter front end for an image-based cacao disease detector used by the team.',
      'Translated detection results into screens that are readable in the field, not just in a lab demo.',
      'Collaborated with the team on UI/UX decisions from first layout through the shipped repository.',
    ],
  },
  {
    org: 'Registrar Module · Web project',
    role: 'Full-Stack / Module Developer',
    period: '2026',
    bullets: [
      'Implemented the registrar front-end for campus record workflows.',
      'Delivered the companion PHP registrar module that powers the server-side process.',
    ],
  },
    {
    org: 'Minute Burger Management System · Side-work project',
    role: 'Full-Stack Developer',
    period: '2026',
    bullets: [
      'Built the React interface for shift-based inventory and cash count workflows.',
      'Developed the Laravel back end behind inventory carry-over and cash validation.',
      'Implemented Head Crew review and verification of submitted records.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    level: 'College',
    school: 'Aces Tagum College, Inc.',
    credential: 'Bachelor of Science in Information Technology',
    period: '2023 — Present',
    note: 'Institute of Information and Communications Technology',
  },
  {
    level: 'Senior High School',
    school: 'Kimamon National High School', // fill in actual school name
    credential: 'ICT Strand', // adjust to actual strand
    period: '2018-2019', // e.g. '2019 — 2021'
  },
  {
    level: 'Junior High School',
    school: 'Kimamon National High School', // fill in actual school name
    credential: '',
    period: '2016-2017', // e.g. '2015 — 2019'
  },
  {
    level: 'Elementary',
    school: 'Lunga-og Elementary School', // fill in actual school name
    credential: '',
    period: '2014-2015', // e.g. '2009 — 2015'
  },
];

export const ACHIEVEMENTS: string[] = [
  'UI/UX Designer of the Year — Aces Tagum College, Inc., April 15, 2026',
];

export const AWARD_IMAGE = 'assets/uiux-award.jpg';

/** Jobs before and alongside study. Used by the chatbot. */
export const WORK_HISTORY = [
  { org: 'Gmall of Davao', role: 'Sales Associate', period: 'May 2019 to January 2023' },
  { org: 'Chowking Abreeza', role: 'Service Crew', period: 'March 2023 to June 2023' },
  { org: 'Minute Burger', role: 'Service Crew', period: 'November 2023 to November 2026 (resigned)' },
];

/** Shown in the About section and given to the chatbot. */
export const HOW_I_WORK = [
  { title: 'Understand', text: 'Learn who will use it and what they need to get done.' },
  { title: 'Design', text: 'Shape the layout and flow first, so it feels right to use.' },
  { title: 'Build', text: 'Connect the interface to the back end and database.' },
  { title: 'Test & refine', text: 'Check the details, fix what gets in the way, then ship.' },
];
