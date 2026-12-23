/*
 * The chatbot's message list: keywords -> answer.
 * To teach it something new, add an entry. Whole words and phrases match
 * ("java" does not match "javascript"); longer phrases score higher.
 * `boost` makes a specific entry win over a general one.
 */
export interface Response {
  keywords: string[];
  answer: string;
  boost?: number;
}

export const DEFAULT_ANSWER =
  "I don't have an answer for that yet. Try asking about Jobert's skills, projects, work experience, education, how he works, or how to contact him.";

export const RESPONSES: Response[] = [
  {
    keywords: ['hi', 'hello', 'hey', 'good morning', 'good afternoon', 'good evening', 'kumusta'],
    answer: "Hi! I'm Lourd Zion, Jobert's portfolio assistant. Ask me about his skills, projects, or work experience.",
  },
  {
    keywords: ['thanks', 'thank you', 'salamat'],
    answer: "You're welcome! Ask me anything else about Jobert.",
  },
  {
    boost: 5,
    keywords: ['what are you', 'who made you', 'who built you', 'are you ai', 'are you a bot', 'are you real', 'how do you work', 'chatbot'],
    answer: "I'm Lourd Zion, a portfolio chatbot Jobert built. I'm not an AI model: I match your question to answers he prepared.",
  },
  {
    keywords: ['who is jobert', 'about jobert', 'about him', 'who is he', 'introduce', 'profile', 'background', 'who are you', 'yourself'],
    answer:
      'Jobert Noyad is a full-stack web app developer based in Tagum City, Davao del Norte, Philippines.\n\n' +
      'He builds web and mobile apps, from the interface and UI/UX design to the back end and database.',
  },
  {
    boost: 3,
    keywords: ['how does he work', 'how he works', 'work process', 'process', 'workflow', 'approach'],
    answer:
      'How Jobert works:\n\n' +
      '1. Understand: learn who will use it and what they need.\n' +
      '2. Design: shape the layout and flow first.\n' +
      '3. Build: connect the interface to the back end and database.\n' +
      '4. Test and refine: check the details, then ship.',
  },
  {
    keywords: ['skills', 'skill', 'tech stack', 'stack', 'technologies', 'technology', 'programming', 'languages', 'language', 'frameworks', 'tools'],
    answer:
      "Jobert's tech stack:\n\n" +
      '- Languages: TypeScript, JavaScript, HTML, CSS, Dart, Kotlin, Java, Rust, PHP\n' +
      '- Front end: Angular, React, Flutter, Tailwind CSS, Bootstrap\n' +
      '- Back end: Laravel, REST API, MySQL, PostgreSQL, MVC architecture\n' +
      '- Tools: VS Code, Android Studio, GitHub, Figma',
  },
  {
    boost: 2,
    keywords: ['angular'],
    answer: 'Yes, Jobert uses Angular. He used it for the TheobroTect web app and the Registrar Information System, and this portfolio is built with it.',
  },
  {
    boost: 2,
    keywords: ['react', 'reactjs'],
    answer: 'Yes, Jobert uses React. It is part of the Minute Burger Management System, together with Laravel and Rust.',
  },
  {
    boost: 2,
    keywords: ['rust'],
    answer: 'Yes, Jobert uses Rust. It is part of the Minute Burger Management System, together with Laravel and React.',
  },
  {
    boost: 2,
    keywords: ['laravel', 'php'],
    answer: 'Yes, Jobert uses Laravel and PHP. Laravel is part of the Minute Burger Management System, and the Registrar Information System has a Laravel back end deployed on Railway.',
  },
  {
    boost: 2,
    keywords: ['postgresql', 'postgres', 'postgre', 'mysql', 'database', 'databases'],
    answer: 'Jobert works with MySQL and PostgreSQL databases.',
  },
  {
    boost: 2,
    keywords: ['flutter', 'dart', 'mobile', 'android'],
    answer: 'Jobert builds mobile apps with Flutter. TheobroTect has an Android app he worked on.',
  },
  {
    boost: 2,
    keywords: ['ui ux', 'ui', 'ux', 'design', 'figma', 'award', 'achievement', 'certificate'],
    answer: 'Jobert does UI/UX design and prototyping. He was named UI/UX Designer of the Year by Aces Tagum College, Inc. on April 15, 2026.',
  },
  {
    keywords: ['projects', 'project', 'portfolio', 'what has he built', 'built', 'developed', 'systems', 'apps'],
    answer:
      "Jobert's featured projects:\n\n" +
      '- TheobroTect: cacao disease detection for web and Android\n' +
      '- Registrar Information System: student records and enrollment\n' +
      '- Minute Burger Management System: shift inventory and cash counts\n\n' +
      'Ask me about any of them.',
  },
  {
    boost: 6,
    keywords: ['theobrotect', 'theobortect', 'cacao', 'cocoa', 'disease detection'],
    answer: 'TheobroTect detects cacao plant diseases from photos, on web and Android. Jobert was a full-stack developer on the team.',
  },
  {
    boost: 6,
    keywords: ['registrar', 'enrollment', 'registration'],
    answer: 'The Registrar Information System keeps student records, enrollment, grades and document requests in one place. Jobert was the full-stack developer, with an Angular front end and a Laravel back end deployed on Railway.',
  },
  {
    boost: 6,
    keywords: ['minute burger', 'inventory', 'cash count', 'head crew'],
    answer: 'The Minute Burger Management System records shift inventory and cash counts for Head Crew review. Jobert built it with Laravel, React and Rust.',
  },
  {
    keywords: ['work experience', 'experience', 'employment', 'job', 'jobs', 'work history', 'career', 'worked', 'gmall', 'chowking'],
    answer:
      "Jobert's work experience:\n\n" +
      '- Gmall of Davao: Sales Associate (May 2019 to January 2023)\n' +
      '- Chowking Abreeza: Service Crew (March 2023 to June 2023)\n' +
      '- Minute Burger: Service Crew (November 2023 to November 2026)\n\n' +
      'He has also built TheobroTect, a registrar system, and the Minute Burger system.',
  },
  {
    keywords: ['education', 'school', 'college', 'university', 'course', 'degree', 'study'],
    answer:
      'Education:\n\n' +
      '- Aces Tagum College, Inc.: BS Information Technology (2023 to present)\n' +
      '- Kimamon National High School\n' +
      '- Lunga-og Elementary School',
  },
  {
    keywords: ['contact', 'email', 'reach', 'hire', 'hiring', 'available', 'resume', 'cv', 'github', 'facebook', 'social', 'lets talk'],
    answer: 'You can reach Jobert through the Contact section (email, GitHub, Facebook), or open his Résumé from the button at the top.',
  },
];
