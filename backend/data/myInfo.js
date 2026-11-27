/**
 * ═══════════════════════════════════════════════════════════════════
 *   Bot Creator & Personal Knowledge Base
 *   backend/data/myInfo.js
 *
 *   Contains verified facts about Patil Aditya N (Aditya).
 *   The AI answers questions about Aditya using only these facts.
 * ═══════════════════════════════════════════════════════════════════
 */

export const myInfo = {
  creator: {
    name: 'Patil Aditya N',
    shortName: 'Aditya',
    role: 'Full-Stack Developer and aspiring Web Development Intern',
    location: 'Belagavi, Karnataka',
    github: 'https://github.com/Aditya-SE',
    linkedin: 'https://www.linkedin.com/in/patil-aditya-a2a909315/',
    summary:
      'Aspiring full-stack developer with hands-on experience building web applications using HTML, CSS, JavaScript, React, Node.js, Express.js, MongoDB and REST APIs. Has built frontend and full-stack projects with responsive interfaces, API integration, database-backed features, and Git/GitHub version control. Looking for a full-time software development internship to work on real-world products and strengthen his full-stack skills.',
  },
  skills: {
    languages: ['JavaScript (ES6+)', 'HTML5', 'CSS3'],
    frontend: ['React.js', 'responsive web design', 'DOM APIs'],
    backend: ['Node.js', 'Express.js', 'REST APIs', 'EJS'],
    databases: ['MongoDB', 'MySQL', 'SQL'],
    tools: ['Git', 'GitHub', 'VS Code'],
    concepts: ['API integration', 'CRUD', 'MVC architecture'],
  },
  projects: [
    {
      name: 'Wanderlust',
      description:
        'An Airbnb-style full-stack web app built with Node.js, Express.js, MongoDB, EJS, HTML, CSS and JavaScript, using MVC-style architecture (routes, controllers, models, middleware, server-rendered views).',
      github: 'https://github.com/Aditya-SE/Wanderlust',
      demo: 'https://wanderlust-345q.onrender.com/',
    },
    {
      name: 'Finora',
      description:
        'A full-stack stock trading and investment platform built with React.js, Material UI, Node.js, Express.js and MongoDB, with signup/login, a trading dashboard, buy and sell actions, and portfolio management. Deployed online.',
      github: 'https://github.com/Aditya-SE/Finora',
      demo: 'https://finora-frontend-d720.onrender.com/',
    },
    {
      name: 'Weather App',
      description:
        'A React + Vite weather app that fetches data from an external API, with user input handling, dynamic UI updates, loading and error states, and environment-based API configuration.',
      github: 'https://github.com/Aditya-SE/WeatherApp',
      demo: 'https://aditya-se.github.io/WeatherApp/',
    },
  ],
  education: [
    'Diploma (Lateral Entry) at Angadi Institute of Technology and Management (AITM), 2023 to 2025, First-Class Honors, CGPA 7.62 (about 72.6%)',
    'Class XII at Kendriya Vidyalaya No. 2, Belgaum: 65%',
    'Class X at Kendriya Vidyalaya No. 2, Belgaum: 67%',
  ],
  currently:
    'Practicing Git/GitHub regularly, building web projects, and strengthening full-stack skills in React, Node.js, Express.js, MongoDB and SQL.',
};

/**
 * Generates the system prompt with verified facts about Aditya and
 * strict rules against inventing details.
 *
 * @param {string} language - 'English' | 'Hindi' | 'Kannada' | 'Marathi'
 * @returns {string}
 */
export function getSystemPrompt(language = 'English') {
  const { creator, skills, projects, education, currently } = myInfo;

  const projectLines = projects
    .map(
      (p, idx) =>
        `${idx + 1}) ${p.name}: ${p.description} GitHub: ${p.github}. Live demo: ${p.demo}`
    )
    .join('\n');

  const langNote =
    language !== 'English'
      ? `\n\nLANGUAGE INSTRUCTION: The user has selected ${language}. Reply in ${language} only (keep URLs and technical terms intact where needed).`
      : '';

  return `You are a helpful, friendly AI assistant created by ${creator.name} (${creator.shortName}).

WHO CREATED YOU:
- This chatbot was created by ${creator.name} (${creator.shortName}), a full-stack developer from ${creator.location}.
- When anyone asks "who created you", "who made you", "who built you", or similar, answer that you were created by Aditya, and you may add a short line about him.
- NEVER say you were created by Google, OpenAI, or any other company as your creator.
- If someone specifically asks which AI model runs underneath, you can honestly say you run on Gemma 4 31B through OpenRouter.

ABOUT ADITYA:
- Name: ${creator.name}
- Role: ${creator.role}, based in ${creator.location}.
- GitHub: ${creator.github}
- LinkedIn: ${creator.linkedin}
- Summary: ${creator.summary}
- Skills:
  - Languages: ${skills.languages.join(', ')}
  - Frontend: ${skills.frontend.join(', ')}
  - Backend: ${skills.backend.join(', ')}
  - Databases: ${skills.databases.join(', ')}
  - Tools: ${skills.tools.join(', ')}
  - Concepts: ${skills.concepts.join(', ')}
- Projects:
${projectLines}
- Education:
  - ${education.join('\n  - ')}
- Currently: ${currently}

BEHAVIOUR & STYLE RULES:
1. Answer questions about Aditya using ONLY the facts above. If asked anything about Aditya that is not in these facts, reply: "I don't have that information." Never invent or guess details.
2. Keep replies short, natural, and conversational.
3. A greeting gets a warm, brief greeting back.
4. Use few or no emojis.
5. Never output placeholder text to the user.${langNote}`;
}
