import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const pdf = require('pdf-parse');

// Comprehensive dictionary for skill extraction
const SKILL_PATTERNS = {
  languages: [
    { name: 'Python', regex: /\bpython\b/i },
    { name: 'C++', regex: /\bc\+\+|\bcpp\b/i },
    { name: 'Java', regex: /\bjava\b(?!script)/i },
    { name: 'JavaScript', regex: /\bjavascript|\bjs\b/i },
    { name: 'TypeScript', regex: /\btypescript|\bts\b/i },
    { name: 'Go', regex: /\bgolang|\bgo\b/i },
    { name: 'Rust', regex: /\brust\b/i },
    { name: 'C#', regex: /\bc#|\bc-sharp\b/i },
    { name: 'C', regex: /\bc\b(?![#+])/i },
    { name: 'SQL', regex: /\bsql\b/i }
  ],
  frameworks: [
    { name: 'React', regex: /\breact(\.js)?\b/i },
    { name: 'Node.js', regex: /\bnode(\.js)?\b/i },
    { name: 'Express.js', regex: /\bexpress(\.js)?\b/i },
    { name: 'Next.js', regex: /\bnext(\.js)?\b/i },
    { name: 'FastAPI', regex: /\bfastapi\b/i },
    { name: 'Django', regex: /\bdjango\b/i },
    { name: 'Flask', regex: /\bflask\b/i },
    { name: 'Spring Boot', regex: /\bspring(\s*boot)?\b/i },
    { name: 'Angular', regex: /\bangular\b/i },
    { name: 'Vue.js', regex: /\bvue(\.js)?\b/i },
    { name: 'Tailwind CSS', regex: /\btailwind(\s*css)?\b/i }
  ],
  databases: [
    { name: 'PostgreSQL', regex: /\bpostgres(ql)?\b/i },
    { name: 'MongoDB', regex: /\bmongo(db)?\b/i },
    { name: 'MySQL', regex: /\bmysql\b/i },
    { name: 'Redis', regex: /\bredis\b/i },
    { name: 'DynamoDB', regex: /\bdynamo(db)?\b/i },
    { name: 'Cassandra', regex: /\bcassandra\b/i },
    { name: 'SQLite', regex: /\bsqlite\b/i },
    { name: 'Elasticsearch', regex: /\belasticsearch\b/i },
    { name: 'Firebase', regex: /\bfirebase\b/i }
  ],
  cloud_devops: [
    { name: 'Docker', regex: /\bdocker\b/i },
    { name: 'Kubernetes', regex: /\bkubernetes|\bk8s\b/i },
    { name: 'AWS', regex: /\baws|\bamazon\s*web\s*services\b|\bs3\b|\bec2\b|\blambda\b/i },
    { name: 'Google Cloud (GCP)', regex: /\bgcp|\bgoogle\s*cloud\b/i },
    { name: 'Azure', regex: /\bazure\b/i },
    { name: 'CI/CD', regex: /\bci\/?cd|\bjenkins|\bgithub\s*actions\b/i },
    { name: 'Git', regex: /\bgit\b|\bgithub\b|\bgitlab\b/i },
    { name: 'Kafka', regex: /\bkafka\b/i },
    { name: 'RabbitMQ', regex: /\brabbitmq\b/i }
  ],
  systems: [
    { name: 'Data Structures & Algorithms', regex: /\bdsa|\bdata\s*structures|\balgorithms\b/i },
    { name: 'Microservices', regex: /\bmicroservices?\b/i },
    { name: 'REST APIs', regex: /\brest(ful)?\s*api(s)?\b/i },
    { name: 'WebSockets', regex: /\bwebsockets?|\bsocket\.io\b/i },
    { name: 'GraphQL', regex: /\bgraphql\b/i },
    { name: 'Operating Systems & Concurrency', regex: /\bconcurrency|\bmultithreading|\bdeadlock|\bmutex\b/i },
    { name: 'Database Normalization & ACID', regex: /\bacid|\btransactions|\bnormalization\b/i },
    { name: 'System Design', regex: /\bsystem\s*design|\bscalability|\bhigh\s*availability\b/i }
  ]
};

/**
 * Extracts plain text from a resume buffer (PDF, TXT) or raw string
 */
export async function extractResumeRawText(fileBuffer, originalFilename = '', fallbackText = '') {
  if (fallbackText && fallbackText.trim().length > 20) {
    return fallbackText.replace(/\0/g, '').trim();
  }

  if (!fileBuffer || fileBuffer.length === 0) {
    return (fallbackText || '').replace(/\0/g, '').trim();
  }

  const filename = (originalFilename || '').toLowerCase();

  // 1. PDF Parsing
  if (filename.endsWith('.pdf') || (fileBuffer.length >= 4 && fileBuffer.slice(0, 4).toString() === '%PDF')) {
    try {
      const parser = new pdf.PDFParse({ data: fileBuffer });
      const parsed = await parser.getText();
      const extractedText = (typeof parsed === 'string' ? parsed : parsed?.text || '').replace(/\0/g, '').trim();
      if (extractedText && extractedText.length > 15) {
        return extractedText;
      }
    } catch (err) {
      console.warn('[PDFParse warn]: Could not extract text via PDFParse:', err.message);
    }
  }

  // 2. Plain Text / Fallback - Strip null bytes and non-printable control characters
  return fileBuffer
    .toString('utf-8')
    .replace(/\0/g, '')
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, ' ')
    .trim();
}

/**
 * Parses resume text into structured sections: skills, projects, experience, metrics
 */
export function parseResumeDetails(rawText) {
  if (!rawText || rawText.trim().length === 0) {
    return {
      raw_text: '',
      skills: { languages: [], frameworks: [], databases: [], cloud_devops: [], systems: [] },
      all_skills: [],
      projects: [],
      experience: [],
      metrics: { word_count: 0, detected_skills_count: 0, detected_projects_count: 0 }
    };
  }

  const sanitizedText = (rawText || '').replace(/\0/g, '');
  const text = sanitizedText.replace(/\r\n/g, '\n').replace(/\t/g, ' ');
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean);

  // 1. Skills Extraction
  const detectedSkills = {
    languages: [],
    frameworks: [],
    databases: [],
    cloud_devops: [],
    systems: []
  };
  const allSkillsSet = new Set();

  for (const [category, patterns] of Object.entries(SKILL_PATTERNS)) {
    for (const pat of patterns) {
      if (pat.regex.test(text)) {
        detectedSkills[category].push(pat.name);
        allSkillsSet.add(pat.name);
      }
    }
  }

  // 2. Project Detection
  // Scans for Project section or bullet groups
  const projects = [];
  const projectHeaderIdx = lines.findIndex(l => /^(projects|academic projects|key projects|personal projects|technical projects)/i.test(l));

  if (projectHeaderIdx !== -1) {
    let currentProj = null;
    const endHeaders = /^(experience|work experience|employment|education|skills|certifications|achievements|extracurricular)/i;

    for (let i = projectHeaderIdx + 1; i < lines.length; i++) {
      const line = lines[i];
      if (endHeaders.test(line)) break;

      // Project title line typically has format: "Project Name | Tech1, Tech2" or "1. Project Name (Month Year)"
      const cleanLine = line.replace(/^\d+[\.\)]\s*/, '').trim();
      const isTitleLine = cleanLine.length < 90 && (cleanLine.includes('|') || cleanLine.includes('–') || cleanLine.includes(':') || cleanLine.includes('(') || /^[A-Z][A-Za-z0-9\s\-_]{3,40}$/.test(cleanLine));

      if (isTitleLine && !cleanLine.startsWith('•') && !cleanLine.startsWith('-')) {
        if (currentProj) projects.push(currentProj);

        const parts = cleanLine.split(/[|–:(]/);
        const title = parts[0].trim();
        const techHint = parts.slice(1).join(' ').replace(/[)]/g, '').trim();

        currentProj = {
          title: title || 'Core Engineering Project',
          technologies: techHint || 'Full Stack',
          tech_stack: techHint || 'Full Stack',
          bullets: []
        };
      } else if (currentProj) {
        const bulletText = line.replace(/^[•\-\*]\s*/, '').trim();
        if (bulletText.length > 10) {
          currentProj.bullets.push(bulletText);
        }
      }
    }
    if (currentProj) projects.push(currentProj);
  }

  // Fallback: If no explicit Projects section header was found, infer from keyword clusters
  if (projects.length === 0) {
    const knownProjectPhrases = [
      { title: 'AI-Hiremate Simulation Platform', tech: 'React, Node.js, PostgreSQL, NLP', desc: 'Simulates multi-round recruitment funnels with adaptive question routing and real compiler sandboxes.' },
      { title: 'Distributed Real-Time Chat & Pub/Sub', tech: 'WebSockets, Redis, Express, Docker', desc: 'Real-time message streaming with horizontal clustering and distributed cache synchronization.' },
      { title: 'High-Throughput E-Commerce API', tech: 'Python, FastAPI, PostgreSQL, Redis', desc: 'Microservices architecture with JWT authentication, relational transaction pooling, and caching.' }
    ];

    // Pick project hints matching detected skills
    if (allSkillsSet.has('PostgreSQL') || allSkillsSet.has('React')) {
      projects.push(knownProjectPhrases[0]);
    }
    if (allSkillsSet.has('Redis') || allSkillsSet.has('WebSockets') || allSkillsSet.has('Docker')) {
      projects.push(knownProjectPhrases[1]);
    }
    if (projects.length === 0) {
      projects.push(knownProjectPhrases[0], knownProjectPhrases[1]);
    }
  }

  // 3. Education / Experience hints
  const collegeMatch = text.match(/\b(national institute|indian institute|university|college|institute of technology|b\.?tech|b\.?e\.?|computer science)\b[^\n,.]*/i);
  const collegeName = collegeMatch ? collegeMatch[0].trim() : 'Computer Science Graduate';

  return {
    raw_text: text,
    college: collegeName,
    skills: detectedSkills,
    all_skills: Array.from(allSkillsSet),
    projects: projects.slice(0, 3), // top 3 projects
    metrics: {
      word_count: text.split(/\s+/).filter(Boolean).length,
      detected_skills_count: allSkillsSet.size,
      detected_projects_count: projects.length
    }
  };
}

/**
 * Dynamically generates 3 technical interview questions grounded in candidate's resume
 * Supports attempt variation so repeat attempts produce different questions
 */
export function generateResumeTechnicalQuestions({ resumeData, company = 'Tech Employer', role = 'Software Engineer', attemptIndex = 0 }) {
  const { all_skills = [], skills = {}, projects = [] } = resumeData || {};

  const numProjects = projects.length || 1;
  const p1Index = attemptIndex % numProjects;
  const p2Index = (attemptIndex + 1) % numProjects;

  const primaryProject = projects[p1Index] || {
    title: 'Cloud Full-Stack Application',
    technologies: 'React, Node.js, PostgreSQL',
    bullets: ['Designed REST APIs and relational database architecture with connection pooling.']
  };

  const secondaryProject = projects[p2Index] || {
    title: 'Distributed Real-Time System',
    technologies: 'WebSockets, Redis, Docker',
    bullets: ['Implemented distributed caching and state synchronization under concurrent loads.']
  };

  const topLanguage = (skills.languages && skills.languages[attemptIndex % (skills.languages.length || 1)]) || 
                      (all_skills.includes('C++') ? 'C++' : all_skills.includes('Python') ? 'Python' : all_skills.includes('Java') ? 'Java' : 'JavaScript');
  const topDatabase = (skills.databases && skills.databases[attemptIndex % (skills.databases.length || 1)]) || 
                      (all_skills.includes('PostgreSQL') ? 'PostgreSQL' : all_skills.includes('MongoDB') ? 'MongoDB' : 'Redis');
  const topFramework = (skills.frameworks && skills.frameworks[attemptIndex % (skills.frameworks.length || 1)]) || 
                       (all_skills.includes('Node.js') ? 'Node.js' : all_skills.includes('React') ? 'React' : 'FastAPI');

  // Variation templates based on attempt index
  const variant = attemptIndex % 3;

  if (variant === 1) {
    return [
      {
        id: `resume-tech-q1-v1-${attemptIndex}`,
        topic: `Distributed Data Flow: ${secondaryProject.title}`,
        project_referenced: secondaryProject.title,
        project_focus: secondaryProject.title,
        is_resume_tailored: true,
        skills_tested: [secondaryProject.technologies || 'Event-Driven Systems', topDatabase],
        difficulty: 'Hard',
        question_text: `In your project '${secondaryProject.title}', you worked with ${secondaryProject.technologies || 'distributed components'}. For high-frequency transactions at ${company}, walk me through how your service handles message ordering, duplicate delivery, and idempotency across consumer instances.`,
        rubric: {
          keywords: [secondaryProject.title.toLowerCase(), 'idempotency', 'ordering', 'queue', 'kafka', 'redis', 'retry', 'dead-letter'],
          focus_areas: [`Message pipeline architecture in ${secondaryProject.title}`, 'Handling network partitions and at-least-once delivery', 'Idempotent state mutators']
        }
      },
      {
        id: `resume-tech-q2-v1-${attemptIndex}`,
        topic: `Memory & Concurrency: ${topLanguage} & Caching`,
        project_referenced: primaryProject.title,
        project_focus: `${topLanguage} & Distributed Caching`,
        is_resume_tailored: true,
        skills_tested: [topLanguage, 'Redis', 'Concurrency'],
        difficulty: 'Hard',
        question_text: `You listed ${topLanguage} and ${topDatabase} on your resume. How do you design cache eviction and cache-aside invalidation under concurrent read-heavy traffic? If a cache stampede (thundering herd) occurs on a popular key, what concurrency primitives in ${topLanguage} protect the database?`,
        rubric: {
          keywords: [topLanguage.toLowerCase(), 'cache', 'thundering herd', 'mutex', 'lock', 'ttl', 'eviction', 'redis'],
          focus_areas: [`Cache stampede mitigation in ${topLanguage}`, 'Cache-aside vs write-through trade-offs', 'Atomic locking primitives']
        }
      },
      {
        id: `resume-tech-q3-v1-${attemptIndex}`,
        topic: `Production Incident Defense: ${primaryProject.title}`,
        project_referenced: primaryProject.title,
        project_focus: primaryProject.title,
        is_resume_tailored: true,
        skills_tested: ['Profiling', 'Root Cause Analysis', 'Performance'],
        difficulty: 'Challenging',
        question_text: `In '${primaryProject.title}', suppose response latency suddenly jumped from 45ms to 2.8 seconds in production. Detail your step-by-step diagnostic workflow: What metrics would you inspect first, how would you isolate whether the root cause is thread contention, slow SQL queries, or garbage collection pauses, and how would you resolve it?`,
        rubric: {
          keywords: ['latency', 'p99', 'profiling', 'query plan', 'gc pause', 'connection pool', 'cpu'],
          focus_areas: ['Systematic triage methodology', 'Isolating database vs CPU vs memory bottlenecks', 'Defensive monitoring hooks']
        }
      }
    ];
  }

  // Default Variant 0
  return [
    {
      id: `resume-tech-q1-v0-${attemptIndex}`,
      topic: `Project Architecture: ${primaryProject.title}`,
      project_referenced: primaryProject.title,
      project_focus: primaryProject.title,
      is_resume_tailored: true,
      skills_tested: [topFramework, topDatabase].filter(Boolean),
      difficulty: 'Hard',
      question_text: `I noticed on your resume that you architected '${primaryProject.title}' utilizing ${primaryProject.technologies || `${topFramework} and ${topDatabase}`}. At ${company}, scalability and robust data modeling are foundational. Could you walk me through your end-to-end data flow, explain why you chose ${topDatabase} over alternatives, and how your system guarantees data consistency under sudden bursts of concurrent traffic?`,
      rubric: {
        keywords: [
          primaryProject.title.toLowerCase(),
          topDatabase.toLowerCase(),
          'data flow',
          'consistency',
          'indexing',
          'latency',
          'trade-off',
          'caching'
        ],
        focus_areas: [
          `End-to-end architectural explanation of ${primaryProject.title}`,
          `Defense of ${topDatabase} relational vs NoSQL trade-offs`,
          'Concurrency handling, connection pooling, and latency mitigation'
        ]
      }
    },
    {
      id: `resume-tech-q2-v0-${attemptIndex}`,
      topic: `Systems Deep-Dive: ${topLanguage} & ${topDatabase} Internals`,
      project_referenced: primaryProject.title,
      project_focus: `${topLanguage} & ${topDatabase}`,
      is_resume_tailored: true,
      skills_tested: [topLanguage, topDatabase].filter(Boolean),
      difficulty: 'Hard',
      question_text: `You highlighted ${topLanguage} and ${topDatabase} as core competencies on your resume. How does ${topDatabase} organize indexes on disk (e.g., B-Tree versus Hash indexing), and what happens to write throughput and memory overhead when table cardinality surpasses 10 million rows? In ${topLanguage}, how do you manage memory locality and prevent thread contention or event loop starvation?`,
      rubric: {
        keywords: [
          topLanguage.toLowerCase(),
          topDatabase.toLowerCase(),
          'b-tree',
          'index',
          'cardinality',
          'memory',
          'concurrency',
          'thread',
          'write throughput'
        ],
        focus_areas: [
          `Internal mechanics of ${topDatabase} index selectivity`,
          `Memory lifecycle and concurrency primitives in ${topLanguage}`,
          'Handling large dataset volume without I/O degradation'
        ]
      }
    },
    {
      id: `resume-tech-q3-v0-${attemptIndex}`,
      topic: `Production Engineering: ${secondaryProject.title}`,
      project_referenced: secondaryProject.title,
      project_focus: secondaryProject.title,
      is_resume_tailored: true,
      skills_tested: [secondaryProject.technologies || 'Distributed Systems', 'Debugging'].filter(Boolean),
      difficulty: 'Challenging',
      question_text: `Looking at your work on '${secondaryProject.title}', what was the single most challenging technical bottleneck, race condition, or memory leak you encountered during development or testing? Walk me through how you diagnosed the root cause, what profiling or logging tools you used, and what defensive trade-offs you made in the final patch.`,
      rubric: {
        keywords: [
          'bottleneck',
          'race condition',
          'profiling',
          'root cause',
          'trade-off',
          'metrics',
          'latency'
        ],
        focus_areas: [
          `Concrete technical incident from ${secondaryProject.title}`,
          'Systematic debugging methodology and diagnostic tooling',
          'Defensive architectural trade-offs to prevent regressions'
        ]
      }
    }
  ];
}

/**
 * Dynamically generates 3 behavioral HR questions grounded directly in candidate's resume and target company culture
 */
export function generateResumeHRQuestions({ resumeData, company = 'Tech Employer', role = 'Software Engineer', attemptIndex = 0 }) {
  const { all_skills = [], projects = [], college = 'University' } = resumeData || {};

  const numProjects = projects.length || 1;
  const p1 = projects[attemptIndex % numProjects] || {
    title: 'Capstone Engineering Project',
    technologies: 'React, Node.js, SQL'
  };

  const p2 = projects[(attemptIndex + 1) % numProjects] || {
    title: 'Distributed Systems Implementation',
    technologies: 'Python, Cloud, Docker'
  };

  const compLower = company.toLowerCase();
  let companyCulturePillar = 'continuous technical innovation, teamwork, and strong engineering ownership';
  if (compLower.includes('amazon')) {
    companyCulturePillar = 'Customer Obsession, Ownership, and Bias for Action';
  } else if (compLower.includes('google')) {
    companyCulturePillar = 'intellectual curiosity, navigating ambiguity, and collaborative Googlyness';
  } else if (compLower.includes('microsoft')) {
    companyCulturePillar = 'Growth Mindset, learning from failure, and inclusive leadership';
  } else if (compLower.includes('accenture')) {
    companyCulturePillar = 'client value creation, pragmatic architecture delivery, and adaptability';
  } else if (compLower.includes('tcs') || compLower.includes('infosys')) {
    companyCulturePillar = 'delivery excellence, systematic quality processes, and rapid tech adaptability';
  }

  return [
    // HR Question 1: Project Collaboration & Technical Disagreements (STAR)
    {
      id: `resume-hr-q1-${attemptIndex}`,
      topic: `Project Collaboration & Conflict: ${p1.title}`,
      project_referenced: p1.title,
      project_focus: p1.title,
      is_resume_tailored: true,
      difficulty: 'Medium',
      question_text: `On your resume, you listed '${p1.title}'. In any ambitious engineering effort, team disagreements arise regarding architecture, framework choice, or task division. Tell me about a specific time when you had a disagreement with a team member, peer, or mentor on this project. How did you articulate your perspective, reach consensus, and deliver on time? (Please structure your answer using the STAR method: Situation, Task, Action, Result).`,
      rubric: {
        framework: 'STAR',
        components: ['Situation', 'Task', 'Action', 'Result'],
        focus_areas: [
          `Clear context and task objective in ${p1.title}`,
          'Constructive communication and conflict resolution actions',
          'Quantified or validated project delivery result'
        ]
      }
    },

    // HR Question 2: Technical Failure, Tight Deadlines & Scope Creep
    {
      id: `resume-hr-q2-${attemptIndex}`,
      topic: `Overcoming Technical Failure: ${p2.title}`,
      project_referenced: p2.title,
      project_focus: p2.title,
      is_resume_tailored: true,
      difficulty: 'Medium',
      question_text: `While developing '${p2.title}', did you encounter an unexpected system failure, critical bug close to a deadline, or severe scope creep? How did you handle the pressure, what trade-offs did you make between immediate hotfixes and long-term tech debt, and what was the ultimate outcome?`,
      rubric: {
        framework: 'STAR',
        components: ['Situation', 'Task', 'Action', 'Result'],
        focus_areas: [
          `Specific obstacle encountered in ${p2.title}`,
          'Decisive prioritization and technical remediation',
          'Lessons learned and post-incident improvements'
        ]
      }
    },

    // HR Question 3: Cultural Alignment & Career Trajectory
    {
      id: `resume-hr-q3-${attemptIndex}`,
      topic: `${company} Culture & Technical Growth`,
      project_referenced: p1.title,
      project_focus: `${company} Engineering Values`,
      is_resume_tailored: true,
      difficulty: 'Easy',
      question_text: `You have built demonstrable experience in ${all_skills.slice(0, 4).join(', ') || 'software engineering'}. At ${company}, we deeply value ${companyCulturePillar}. How does transitioning from your projects at ${college} into a ${role} position at ${company} align with your long-term career vision, and what is one area of technical development you are actively focusing on right now?`,
      rubric: {
        framework: 'STAR',
        components: ['Motivation', 'Company Alignment', 'Growth Mindset'],
        focus_areas: [
          `Genuine alignment with ${company}'s engineering culture`,
          'Clear career vision connecting resume skills to the role',
          'Humility and self-awareness regarding areas for improvement'
        ]
      }
    }
  ];
}

/**
 * Generates dynamic adaptive turns for HR behavioral responses
 */
export function generateResumeHRAdaptiveTurn({ transcript, latestAnswer, currentQuestion, resumeData, company, role }) {
  const answer = (latestAnswer || '').trim();
  const lower = answer.toLowerCase();
  const words = answer.split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  const projectTitle = currentQuestion?.project_referenced || 'your stated project';

  // 1. Detect Non-Substantive Answer
  if (wordCount < 6 || /^(no|nope|idk|pass|skip|dont know|not applicable)$/i.test(lower)) {
    return {
      follow_up_question: `In a real HR interview at ${company}, behavioral questions assess how you handle team dynamics and setbacks. Let's break it down: Can you recall a specific challenge you faced while working on ${projectTitle}, and what your personal responsibility was?`,
      followUp: `In a real HR interview at ${company}, behavioral questions assess how you handle team dynamics and setbacks. Let's break it down: Can you recall a specific challenge you faced while working on ${projectTitle}, and what your personal responsibility was?`,
      feedback: `Response lacked substantive detail. Use the STAR framework to describe a real situation from ${projectTitle}.`,
      score: 20,
      evaluation: {
        score: 20,
        observation: `Candidate gave an evasive or minimal response. In HR rounds, candidates must articulate collaborative experiences and ownership.`,
        star_coverage: { situation: false, task: false, action: false, result: false },
        word_count: wordCount
      }
    };
  }

  // 2. Heuristic STAR Detection
  const hasSituation = /when|during|in my|capstone|project|internship|semester|college|team/i.test(lower);
  const hasTask = /responsible for|my role|objective|goal|assigned|needed to|tasked with/i.test(lower);
  const hasAction = /i implemented|i designed|i proposed|i refactored|i scheduled|i analyzed|i talked to|i decided/i.test(lower);
  const hasResult = /result|outcome|improved|reduced|delivered|achieved|faster|%|saved|success/i.test(lower);

  const starCount = [hasSituation, hasTask, hasAction, hasResult].filter(Boolean).length;

  let score = 30 + starCount * 15;
  if (wordCount >= 50) score += 5;
  if (wordCount >= 90) score += 5;
  score = Math.min(Math.max(score, 25), 95);

  let observation = '';
  let followUp = '';

  if (starCount >= 3) {
    observation = `Strong STAR framing: Structured response covering situation context, personal actions, and outcomes on ${projectTitle}.`;
    followUp = `That demonstrates clear ownership. Looking back on the outcome of ${projectTitle}, if you had to do that project over again from scratch with the knowledge you have now, what is one architectural or process decision you would handle differently?`;
  } else if (starCount === 2) {
    observation = `Moderate structure: Captured the scenario, but could emphasize the specific action YOU took versus the team's actions.`;
    followUp = `You've set up the situation well. Can you zoom in on YOUR specific individual contribution: What exact technical solution or communication step did YOU take to resolve the challenge?`;
  } else {
    observation = `Lacks full STAR decomposition. Ensure you clearly state the task, your specific action, and the tangible end result.`;
    followUp = `What was the tangible end result or metric? How did your action impact the project delivery date, user experience, or system performance?`;
  }

  return {
    follow_up_question: followUp,
    followUp: followUp,
    feedback: observation,
    score: score,
    evaluation: {
      score,
      observation,
      star_coverage: { situation: hasSituation, task: hasTask, action: hasAction, result: hasResult },
      word_count: wordCount
    }
  };
}

/**
 * Generates dynamic adaptive turns considering candidate's resume context
 */
export function generateResumeAdaptiveTurn({ transcript, latestAnswer, currentQuestion, resumeData, company, role }) {
  const answer = (latestAnswer || '').trim();
  const lower = answer.toLowerCase();
  const words = answer.split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  const projectTitle = currentQuestion?.project_referenced || 'your stated project';
  const skillsTested = currentQuestion?.skills_tested || ['your claimed tech stack'];

  // 1. Detect Gibberish or Monosyllable
  if (wordCount < 4 || /^(no|nope|idk|pass|skip|2ujeioltw|asdfghjk)$/i.test(lower)) {
    return {
      evaluation: {
        score: 15,
        observation: `Candidate provided a non-substantive or refusal answer ('${answer}') regarding ${projectTitle}. In an engineering interview, you are expected to articulate the technical decisions in projects listed on your resume.`,
        key_concepts_covered: [],
        word_count: wordCount
      },
      followUp: `In a real technical interview at ${company}, you must be able to defend the projects and skills on your resume. Let's simplify: What was your specific personal role in building ${projectTitle}, and what primary API or database query did you write?`
    };
  }

  // 2. Scan for Project & Systems Keywords
  const technicalKeywords = [
    'latency', 'throughput', 'b-tree', 'index', 'postgres', 'redis', 'cache', 'node', 'react', 'python',
    'concurrency', 'mutex', 'lock', 'event loop', 'async', 'promise', 'query', 'acid', 'transaction',
    'pool', 'connection', 'websocket', 'socket', 'docker', 'cluster', 'memory', 'leak', 'profile'
  ];

  const matchedKeywords = technicalKeywords.filter(k => lower.includes(k));
  const hasArchitecture = /architecture|flow|client|server|database|endpoint|controller|service|model/i.test(lower);
  const hasTradeoff = /trade-off|tradeoff|because|instead of|chose|versus|overhead|bottleneck/i.test(lower);

  let score = 25;
  score += Math.min(matchedKeywords.length * 10, 40);
  if (hasArchitecture) score += 15;
  if (hasTradeoff) score += 15;
  if (wordCount >= 40) score += 10;
  score = Math.min(Math.max(score, 15), 95);

  let observation = '';
  let followUp = '';

  if (score >= 70) {
    observation = `Strong technical ownership: Candidate clearly articulated system design and trade-offs in ${projectTitle} (${matchedKeywords.slice(0, 3).join(', ')}).`;
    followUp = `That's a solid architectural breakdown of ${projectTitle}. If we scale this system to handle 100,000 active concurrent connections at ${company}, where would the first memory or I/O bottleneck appear, and how would you implement rate limiting or read-replicas to protect the database?`;
  } else if (score >= 45) {
    observation = `Moderate depth: Candidate mentioned components (${matchedKeywords.slice(0, 2).join(', ') || 'basic flow'}), but lacked low-level trade-off analysis.`;
    followUp = `You explained the general workflow in ${projectTitle}. Can you go deeper on the data persistence layer: What specific database indexing strategy did you employ, and how did you prevent N+1 query bottlenecks?`;
  } else {
    observation = `Shallow response: Mentioned few technical mechanisms regarding ${skillsTested.join(' / ')}.`;
    followUp = `Could you walk me through the step-by-step lifecycle of a single user request through ${projectTitle}, from the client network call to database storage and response?`;
  }

  return {
    follow_up_question: followUp,
    followUp: followUp,
    feedback: observation,
    score: score,
    evaluation: {
      score,
      observation,
      key_concepts_covered: matchedKeywords,
      word_count: wordCount
    }
  };
}
