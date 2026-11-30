
import fs from 'node:fs';
import { GoogleGenAI } from '@google/genai';
import { createClient } from '@supabase/supabase-js';

// Load environment variables from .env.local
const envFile = fs.readFileSync('.env.local', 'utf8');

for (const line of envFile.split(/\r?\n/)) {
    const trimmed = line.trim();

    if (!trimmed || trimmed.startsWith('#')) continue;

    const separator = trimmed.indexOf('=');
    if (separator === -1) continue;

    const key = trimmed.slice(0, separator).trim();
    let value = trimmed.slice(separator + 1).trim();

    value = value.replace(/^["']|["']$/g, '');

    if (!process.env[key]) {
        process.env[key] = value;
    }
}

// Validate environment variables
const requiredVariables = [
    'GEMINI_API_KEY',
    'SUPABASE_URL',
    'SUPABASE_SERVICE_ROLE_KEY'
];

for (const variable of requiredVariables) {
    if (!process.env[variable]) {
        throw new Error(`Missing environment variable: ${variable}`);
    }
}

// Initialize clients
const genAI = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
);

const EMBEDDING_MODEL = 'gemini-embedding-2';
const EMBEDDING_DIMENSIONS = 1536;
const SOURCE = 'portfolio-seed';

// Portfolio knowledge base
const documents = [
    {
        title: 'Profile',
        category: 'profile',
        content: `
Noyad Jobert is a fourth-year Bachelor of Science in Information Technology
(BSIT) student at Aces Tagum College, Inc., Institute of Information and
Communications Technology, in Tagum City, Davao del Norte, Philippines.
He is currently completing his studies and expects to graduate in 2027.

His professional interests include Front-End Development, Full-Stack
Development, and UI/UX Design.

His portfolio tagline is:
"I turn ideas into interfaces - then make sure everything underneath
actually works."

He works with web and mobile technologies and is interested in building
functional, responsive, and user-friendly applications.

GitHub: https://github.com/nuyadjobert
Portfolio: https://nuyadjobert.vercel.app
`
    },
    {
        title: 'Education',
        category: 'education',
        content: `
Jobert is currently a fourth-year BSIT student at Aces Tagum College, Inc.,
Institute of Information and Communications Technology.
College period: 2023 to present.
Expected graduation: 2027.

He previously attended Kimamon National High School and Lunga-og
Elementary School.
`
    },
    {
        title: 'Technical Skills',
        category: 'skills',
        content: `
Jobert's programming languages include Java, PHP, JavaScript, TypeScript,
Dart, and Kotlin.

Web development technologies:
HTML5, CSS3, Angular, Laravel, and Tailwind CSS.

Mobile development:
Flutter and Dart.

Database:
MySQL.

Architecture and development concepts:
Model-View-Controller (MVC), component-based architecture, CRUD operations,
REST API integration, responsive web design, and database integration.

UI/UX design:
Figma, wireframing, prototyping, and user interface design.

Development tools:
Visual Studio Code, Android Studio, Git, GitHub, and Postman.
`
    },
    {
        title: 'Work Experience',
        category: 'experience',
        content: `
Jobert's work experience includes:

Gmall of Davao:
Position: Sales Associate.
Period: May 2019 to January 2023.

Chowking Abreeza:
Position: Service Crew.
Period: March 2023 to June 2023.

Minute Burger:
Position: Service Crew.
Period: November 2023 to November 2026.
He has already resigned from this position.

These work experiences helped him develop communication, teamwork,
customer service, and workplace skills.
`
    },
    {
        title: 'Award',
        category: 'achievement',
        content: `
Jobert received the UI/UX Designer of the Year award at ACES Tagum College
for School Year 2025-2026.
`
    },
    {
        title: 'TheobroTect Project',
        category: 'project',
        content: `
TheobroTect is an image-based cacao disease detection system designed
to help cacao farmers and the Municipal Agriculture Office (MAGRO)
identify cacao pod diseases and pests.

The system has a web application and an Android mobile application.

The project uses artificial intelligence and image classification
to identify conditions such as black pod disease, cacao pod borer,
mealybug, healthy cacao pods, and non-cacao images.

The selected model is EfficientNetV2B0, with a reported model accuracy
of 98.83% in the project's evaluation.

The project includes disease result display, GPS-related features,
and English and Filipino language support.

Technologies include Angular, TypeScript, Flutter, Dart, Figma,
and REST API integration.

Jobert's contribution focused on front-end development, Flutter
user interface implementation, API integration, disease result
presentation, GPS-related features, debugging, and UI testing.

Website: https://theobrotect.vercel.app
GitHub: https://github.com/nuyadjobert/TheobroTect
`
    },
    {
        title: 'Registrar Management System',
        category: 'project',
        content: `
The Registrar Management System is a registrar-focused management
application developed for Aces Tagum College.

It supports registrar operations involving programs, subjects,
sections, curricula, students, enrollments, document requests,
and grades.

It also supports academic documents such as Certificate of Registration
(COR) and Transcript of Records (TOR).

The system uses Angular for the front end, Laravel for the back end,
and MySQL for database management.

Jobert's responsibilities include Angular and Laravel integration,
REST API development and integration, Laravel controllers and routes,
authentication, database integration, and deployment.

The system is designed for registrar personnel and focuses on
organizing and simplifying academic records and registrar workflows.
`
    },
    {
        title: 'Minute Burger Inventory System',
        category: 'project',
        content: `
The Minute Burger Inventory and Cash Count System is a work-related
software project designed to support branch inventory and cash-count
operations.

Its features include shift-based inventory records, beginning and
ending inventory, carry-forward inventory values, denomination-based
cash counting, serial and denomination validation, and Head Crew review.

The application uses Angular for the front end, Laravel for the back end,
and MySQL for database management.

The project was still under development when Jobert described it
for his portfolio.
`
    },
    {
        title: 'Development and Design Interests',
        category: 'interests',
        content: `
Jobert is interested in front-end development, full-stack application
development, UI/UX design, responsive interfaces, REST API integration,
and web and mobile application development.

He enjoys transforming design ideas into functional interfaces
and connecting those interfaces to back-end services and databases.
`
    }
];

// Split long content into smaller searchable chunks
function chunkText(text, maxLength = 1200, overlap = 150) {
    const chunks = [];
    let start = 0;

    while (start < text.length) {
        let end = Math.min(start + maxLength, text.length);

        if (end < text.length) {
            const lastSpace = text.lastIndexOf(' ', end);

            if (lastSpace > start + 700) {
                end = lastSpace;
            }
        }

        const chunk = text.slice(start, end).trim();

        if (chunk) {
            chunks.push(chunk);
        }

        if (end >= text.length) break;

        start = end - overlap;
    }

    return chunks;
}

async function ingestPortfolio() {
    console.log('Starting portfolio data ingestion...');

    // Create searchable chunks
    const chunks = [];

    for (const document of documents) {
        const documentChunks = chunkText(document.content);

        documentChunks.forEach((content, index) => {
            chunks.push({
                content,
                metadata: {
                    source: SOURCE,
                    title: document.title,
                    category: document.category,
                    chunk_index: index
                }
            });
        });
    }

    console.log(`Prepared ${chunks.length} text chunks.`);

    // Generate embeddings using Gemini

    // Generate embeddings using Gemini
    const records = [];

    for (let i = 0; i < chunks.length; i++) {
        const item = chunks[i];

        console.log(
            `Generating Gemini embedding: ${i + 1} of ${chunks.length}...`
        );

        const embeddingResponse = await genAI.models.embedContent({
            model: EMBEDDING_MODEL,
            contents: item.content,
            config: {
                outputDimensionality: EMBEDDING_DIMENSIONS
            }
        });

        const values = embeddingResponse.embeddings?.[0]?.values;

        if (!values || values.length !== EMBEDDING_DIMENSIONS) {
            throw new Error(
                `Invalid embedding for chunk ${i + 1}. Expected ${EMBEDDING_DIMENSIONS} dimensions.`
            );
        }

        records.push({
            content: item.content,
            metadata: item.metadata,
            embedding: values
        });
    }

    console.log('All Gemini embeddings generated successfully.');


    console.log('All Gemini embeddings generated successfully.');

    // Remove previous records created by this ingestion script
    const { error: deleteError } = await supabase
        .from('portfolio_documents')
        .delete()
        .contains('metadata', { source: SOURCE });

    if (deleteError) {
        throw deleteError;
    }

    // Save new records in Supabase
    const { error: insertError } = await supabase
        .from('portfolio_documents')
        .insert(records);

    if (insertError) {
        throw insertError;
    }

    console.log('Portfolio data successfully saved to Supabase!');
    console.log(`Total documents inserted: ${records.length}`);
}

ingestPortfolio().catch(error => {
    console.error('Portfolio ingestion failed:', error.message);
    process.exitCode = 1;
});
