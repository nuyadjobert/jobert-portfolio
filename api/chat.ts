import type { VercelRequest, VercelResponse } from '@vercel/node';

/* ------------------------------------------------------------------ *
 *  KNOWLEDGE BASE
 *  Each entry = keywords that trigger it + the answer to send back.
 *  Edit the text, add new entries, or remove ones you don't need.
 *  Look for "TODO" and replace with your real details.
 * ------------------------------------------------------------------ */

interface Entry {
  id: string;
  keywords: string[];
  answer: string;
  boost?: number; // extra points when any keyword matches (for very specific entries)
  name?: string; // project name, used for "contribution" questions
  contribution?: string; // Jobert's own contribution to this project (fill in!)
}

const knowledge: Entry[] = [
  {
    id: 'greeting',
    keywords: ['hi', 'hello', 'hey', 'good morning', 'good afternoon', 'good evening'],
    answer:
      "Hi! I'm Lourd Zion, Jobert's portfolio assistant. Ask me about his skills, education, work experience, or projects.",
  },
  {
    id: 'thanks',
    keywords: ['thanks', 'thank you', 'salamat'],
    answer:
      "You're welcome! Feel free to ask anything else about Jobert's background, skills, or projects.",
  },
  {
    id: 'about-bot',
    boost: 5,
    keywords: [
      'made of', 'what are you', 'how do you work', 'how does this work',
      'how were you built', 'how are you built', 'who built you',
      'who made you', 'who created you', 'tech behind', 'powered by',
      'are you ai', 'are you a bot', 'are you a robot', 'are you real',
      'how does this chatbot work', 'what is this assistant',
      'what is this chatbot', 'ai assistant',
    ],
    answer:
      "I'm Lourd Zion, a portfolio chatbot created by Jobert. I'm not a large language model. I work from answers Jobert wrote himself, and I match your question to the best one using keywords.\n\n" +
      "I'm built with Angular and TypeScript on the front end, and a serverless function hosted on Vercel handles the matching. That's why I can only answer questions about Jobert's background, education, skills, work experience, and projects.",
  },
  {
    id: 'profile',
    keywords: [
      'who is jobert', 'about jobert', 'tell me about jobert', 'who is he',
      'about him', 'tell me about yourself', 'introduce yourself',
      'who are you', 'profile', 'background', 'interests',
    ],
    answer:
      "Jobert Noyad is an app and web developer based in Tagum City, Davao del Norte, Philippines.\n\n" +
      "He is interested in front-end development, full-stack application development, UI/UX design, responsive interfaces, REST API integration, and web and mobile application development.\n\n" +
      "He enjoys turning design ideas into functional interfaces and connecting them to back-end services and databases.",
  },
  {
    id: 'education',
    keywords: [
      'education', 'school', 'college', 'university', 'course', 'degree',
      'study', 'studying', 'student', 'graduate', 'graduation', 'bsit',
      'aces', 'aces tagum',
    ],
    answer:
      "Jobert is a fourth-year BSIT student at Aces Tagum College, Inc., Institute of Information and Communications Technology (2023 to present). His expected graduation is 2027.\n\n" +
      "He previously attended Kimamon National High School and Lunga-og Elementary School.",
  },
  {
    id: 'skills',
    keywords: [
      'skills', 'skill', 'technical skills', 'technologies', 'technology',
      'tech stack', 'stack', 'programming', 'programming languages',
      'languages', 'language use', 'languages use', 'language used', 'languages used',
      'language does he use', 'languages does he use', 'coding language', 'coding languages',
      'frameworks', 'framework', 'what can you do', 'what do you know',
      'java', 'php', 'javascript', 'typescript',
      'flutter', 'kotlin', 'dart', 'tailwind',
    ],
    // TODO: check the mobile line and add any other tools (databases, Figma, etc.)
    answer:
      "Jobert's technical skills:\n\n" +
      "- Programming languages: Java, PHP, JavaScript, TypeScript, Dart, Kotlin\n" +
      "- Web development: HTML5, CSS3, Angular, Laravel, Tailwind CSS\n" +
      "- Mobile development: Flutter and Kotlin\n" +
      "- Design: UI/UX design and prototyping",
  },
  {
    id: 'angular',
    keywords: [
      'projects with angular', 'project with angular', 'built with angular',
      'build with angular', 'build projects with angular', 'angular projects',
      'angular project', 'angular framework', 'use angular', 'uses angular',
      'using angular', 'experience with angular', 'work with angular',
      'worked with angular', 'angular experience', 'know angular',
      'angular', 'how about angular', 'what about angular',
    ],
    answer:
      "Yes, Angular is one of Jobert's main web frameworks. He used it, together with Laravel, to build:\n\n" +
      "- The Registrar Management System\n" +
      "- The Minute Burger Inventory System\n\n" +
      "This portfolio website is also built with Angular.",
  },
  {
    id: 'laravel',
    keywords: [
      'projects with laravel', 'project with laravel', 'built with laravel',
      'build with laravel', 'build projects with laravel', 'laravel projects',
      'laravel project', 'laravel framework', 'use laravel', 'uses laravel',
      'using laravel', 'experience with laravel', 'work with laravel',
      'worked with laravel', 'laravel experience', 'know laravel',
      'laravel', 'how about laravel', 'what about laravel',
    ],
    answer:
      "Yes, Laravel is one of Jobert's main back-end frameworks. He used it, together with Angular, to build:\n\n" +
      "- The Registrar Management System\n" +
      "- The Minute Burger Inventory System",
  },
  {
    id: 'experience',
    keywords: [
      'work experience', 'experience', 'employment', 'job', 'jobs',
      'work history', 'previous job', 'worked', 'career',
      'gmall', 'chowking', 'minute burger',
    ],
    answer:
      "Jobert's work experience:\n\n" +
      "- Gmall of Davao: Sales Associate (May 2019 to January 2023)\n" +
      "- Chowking Abreeza: Service Crew (March 2023 to June 2023)\n" +
      "- Minute Burger: Service Crew (November 2023 to November 2026). He has since resigned from this position.\n\n" +
      "These roles helped him develop communication, teamwork, customer service, and workplace skills.",
  },
  {
    id: 'contribution',
    boost: 10,
    keywords: [
      'contribution', 'contributions', 'contribute', 'contributed',
      'his role', 'role in', 'what did he do', 'responsibilities',
      'responsibility', 'part in',
    ],
    answer:
      "Jobert's role in each project:\n\n" +
      "- TheoBroTect: front-end developer for both the mobile app and the web version\n" +
      "- Registrar Management System: full-stack developer (Angular and Laravel)\n" +
      "- Minute Burger Inventory System: full-stack developer (Angular and Laravel)\n\n" +
      "Ask me about any of them for more details.",
  },
  {
    id: 'projects',
    keywords: [
      'projects', 'project', 'portfolio', 'what has he built', 'built',
      'systems', 'apps', 'applications', 'developed',
    ],
    // TODO: add short descriptions and tech used for each project
    answer:
      "Some of Jobert's projects:\n\n" +
      "- TheoBroTect: a cacao disease detection project for farmers\n" +
      "- Registrar Management System: a school registration and enrollment system\n" +
      "- Minute Burger Inventory System: an inventory and cash count system\n\n" +
      "Ask me about any of them for more details.",
  },
  {
    id: 'theobrotect',
    name: 'TheoBroTect',
    contribution:
      "In TheoBroTect, Jobert worked as the front-end developer, building the interfaces for both the mobile app and the web version.",
    keywords: ['theobrotect', 'theobortect', 'theobotect', 'theobrotec', 'cacao', 'cocoa', 'disease detection', 'cacao disease', 'farmers'],
    // TODO: add the technologies used, your role, and the project link
    answer:
      "TheoBroTect is a cacao disease detection project designed to help farmers identify diseases in their cacao crops.",
  },
  {
    id: 'registrar',
    name: 'the Registrar Management System',
    contribution:
      "In the Registrar Management System, Jobert worked as a full-stack developer. He handled both the front end (Angular) and the back end (Laravel).",
    keywords: [
      'registrar', 'registration', 'registration system', 'school registration',
      'enrollment', 'enrollment system', 'registrar management',
    ],
    // TODO: add the technologies used, your role, and the project link
    answer:
      "The Registrar Management System is a school registration and enrollment system built by Jobert using Angular and Laravel.",
  },
  {
    id: 'inventory',
    name: 'the Minute Burger Inventory System',
    contribution:
      "In the Minute Burger Inventory System, Jobert worked as a full-stack developer. He handled both the front end (Angular) and the back end (Laravel).",
    keywords: [
      'inventory', 'inventory system', 'minute burger inventory',
      'minute burger project', 'minute burger projects', 'minute burger system',
      'cash count', 'head crew',
    ],
    // TODO: add the technologies used, your role, and the project link
    answer:
      "The Minute Burger Inventory System is an inventory and cash count system designed for the store's crew and head crew, built by Jobert using Angular and Laravel.",
  },
  {
    id: 'contact',
    keywords: [
      'contact', 'email', 'reach', 'hire', 'hiring', 'available',
      'availability', 'resume', 'cv', 'phone', 'social', 'github', 'linkedin',
      'lets talk',
    ],
    // TODO: add your email / social links here if you want them shown
    answer:
      "You can get in touch with Jobert using the \"Let's Talk\" button or the Contact section on this page. You can also download his Résumé from the button at the top.",
  },
];

const defaultAnswer =
  "I'm not sure about your question, but I can tell you about Jobert's background, education, technical skills, work experience, and projects. Try asking something like \"What are his skills?\" or \"Tell me about his projects.\"";

const suggestions = ['Skills', 'Education', 'Work experience', 'Projects', 'Contact'];

/* ------------------------------------------------------------------ *
 *  MATCHING LOGIC (no need to edit below unless you want to tweak it)
 * ------------------------------------------------------------------ */

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Whole-word / whole-phrase matching: "java" will NOT match "javascript".
// Longer phrases score higher than single words.
function scoreEntry(paddedQuestion: string, entry: Entry): number {
  let total = 0;

  for (const keyword of entry.keywords) {
    const k = normalize(keyword);
    if (k && paddedQuestion.includes(` ${k} `)) {
      total += k.split(' ').length;
    }
  }

  return total > 0 ? total + (entry.boost ?? 0) : 0;
}

function findAnswer(question: string): string {
  const padded = ` ${normalize(question)} `;

  let best: Entry | null = null;
  let bestScore = 0;

  for (const entry of knowledge) {
    const score = scoreEntry(padded, entry);
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  if (!best) return defaultAnswer;

  // "What was his contribution to X?" -> answer for the project(s) named
  if (best.id === 'contribution') {
    const namedProjects = knowledge.filter(
      entry => entry.name && scoreEntry(padded, entry) > 0
    );

    if (namedProjects.length > 0) {
      return namedProjects
        .map(project =>
          project.contribution
            ? project.contribution
            : `I don't have details about Jobert's specific role in ${project.name} yet. Here's what I can tell you: ${project.answer}`
        )
        .join('\n\n');
    }
  }

  return best.answer;
}

/* ------------------------------------------------------------------ *
 *  RATE LIMIT (basic spam protection)
 *  Best-effort: serverless instances don't share memory, but this
 *  stops a single script from flooding one instance.
 * ------------------------------------------------------------------ */

const MAX_MESSAGE_LENGTH = 300;
const MAX_REQUESTS_PER_MINUTE = 20;

const hits = new Map<string, { count: number; start: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();

  // Clean up old entries so the map doesn't grow forever
  if (hits.size > 500) {
    for (const [key, value] of hits) {
      if (now - value.start > 60_000) hits.delete(key);
    }
  }

  const entry = hits.get(ip);

  if (!entry || now - entry.start > 60_000) {
    hits.set(ip, { count: 1, start: now });
    return false;
  }

  entry.count++;
  return entry.count > MAX_REQUESTS_PER_MINUTE;
}

export default function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      message: 'Method not allowed',
    });
  }

  const ip = String(req.headers['x-forwarded-for'] ?? 'unknown')
    .split(',')[0]
    .trim();

  if (isRateLimited(ip)) {
    return res.status(429).json({
      success: false,
      message: 'Too many messages. Please wait a minute and try again.',
    });
  }

  const { message } = req.body ?? {};

  if (
    typeof message !== 'string' ||
    !message.trim() ||
    message.length > MAX_MESSAGE_LENGTH
  ) {
    return res.status(400).json({
      success: false,
      message: `Please ask a question of up to ${MAX_MESSAGE_LENGTH} characters.`,
    });
  }

  const answer = findAnswer(message);

  // Shows up in Vercel -> Logs, so you can see which questions to add keywords for.
  if (answer === defaultAnswer) {
    console.log('Unmatched question:', message.slice(0, 200));
  }

  return res.status(200).json({
    success: true,
    answer,
    suggestions,
  });
}