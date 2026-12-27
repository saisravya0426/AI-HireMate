import {
  seedQuestions as expandedQuestions,
  seedCodingProblems,
  seedGDTopics as expandedGDTopics,
  seedTechnicalQuestions,
  seedHRQuestions
} from './expandedSeedData.js';

// =========================================================
// AI HireMate Seed Data
// Realistic Simulated Companies, Job Roles, Questions & GD Topics
// =========================================================

export const seedCompanies = [
  {
    id: "comp-amazon-001",
    name: "Amazon",
    slug: "amazon",
    logo_url: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    industry: "Cloud Computing, E-Commerce & AI",
    description: "Global technology enterprise renowned for high-scale distributed systems, AWS cloud infrastructure, and customer obsession.",
    hiring_pattern_summary: "Simulated 5-round SDE pipeline mirroring Amazon's bar-raiser funnel: Online Assessment (Work Style & Debugging/Aptitude), Coding Round (DSA & Test Runner), Group Discussion / Collaborative Problem Solving, Bar-Raiser Technical Interview (DSA, Systems & Tradeoffs), and HR Interview (Leadership Principles & STAR method).",
    difficulty_level: "High Difficulty",
    tags: ["FAANG", "Cloud/AWS", "Distributed Systems", "Leadership Principles"],
    roles: [
      {
        id: "role-amazon-sde-001",
        title: "Software Development Engineer (SDE-I)",
        slug: "sde-1",
        experience_level: "Freshers / 0-2 Years",
        description: "Core software engineering position architecting distributed backend services, high-throughput microservices, and customer-facing features.",
        eligibility_criteria: {
          minimum_cgpa: 7.0,
          branches: ["CSE", "IT", "ECE", "Mathematics & Computing"],
          backlogs_allowed: 0
        },
        rounds: [
          {
            id: "rnd-amz-1",
            round_number: 1,
            round_type: "oa",
            title: "Round 1: Online Assessment (OA)",
            description: "Aptitude, quantitative logic, algorithmic MCQs, and core CS fundamentals under strict timed conditions.",
            time_limit_minutes: 25,
            passing_percentage: 70,
            round_config: { total_questions: 10, sections: ["Quantitative Logic", "Logical Reasoning", "Core CS & Algorithms"] }
          },
          {
            id: "rnd-amz-2",
            round_number: 2,
            round_type: "coding",
            title: "Round 2: Algorithmic Coding Assessment",
            description: "Solve practical data structure problems focusing on time/space efficiency, clean modular code, and automated test cases.",
            time_limit_minutes: 40,
            passing_percentage: 70,
            round_config: { problem_count: 2, languages: ["python", "java", "cpp", "javascript"] }
          },
          {
            id: "rnd-amz-3",
            round_number: 3,
            round_type: "gd",
            title: "Round 3: Collaborative Strategy & Group Discussion",
            description: "Participate in a structured technical debate with AI peers on high-impact technology choices and ethical engineering dilemmas.",
            time_limit_minutes: 15,
            passing_percentage: 65,
            round_config: { topic_domain: "Cloud & AI Architecture", peer_count: 2 }
          },
          {
            id: "rnd-amz-4",
            round_number: 4,
            round_type: "technical",
            title: "Round 4: Bar-Raiser Technical Interview",
            description: "Adaptive verbal defense of data structure trade-offs, concurrency, system bottlenecks, and database choices.",
            time_limit_minutes: 20,
            passing_percentage: 70,
            round_config: { focus_areas: ["DSA", "Operating Systems", "DBMS", "System Design Fundamentals"] }
          },
          {
            id: "rnd-amz-5",
            round_number: 5,
            round_type: "hr",
            title: "Round 5: Leadership Principles & HR Interview",
            description: "Evaluate cultural alignment using Amazon's 16 Leadership Principles evaluated via the STAR competency framework.",
            time_limit_minutes: 15,
            passing_percentage: 75,
            round_config: { framework: "STAR", focus_principles: ["Customer Obsession", "Ownership", "Bias for Action", "Deliver Results"] }
          }
        ]
      }
    ]
  },
  {
    id: "comp-google-002",
    name: "Google",
    slug: "google",
    logo_url: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    industry: "Information Technology & AI Research",
    description: "Global tech pioneer in search, distributed computing, Android, and next-generation artificial intelligence.",
    hiring_pattern_summary: "Simulated 5-round SWE funnel: Rigorous OA (Complex Logic & Math), Algorithmic Coding (Monaco editor, Graph/DP challenges), Technical Discussion, Deep Technical Architecture Interview, and Googleyness & Behavioral Assessment.",
    difficulty_level: "High Difficulty",
    tags: ["FAANG", "Search", "AI/ML", "Googleyness"],
    roles: [
      {
        id: "role-google-swe-001",
        title: "Software Engineer (University Graduate)",
        slug: "swe-freshers",
        experience_level: "Freshers / Final Year Students",
        description: "Build robust, scalable software services touching billions of users across Search, YouTube, Android, and Google Cloud.",
        eligibility_criteria: {
          minimum_cgpa: 7.5,
          branches: ["CSE", "IT", "Mathematics & Computing", "Software Engineering"],
          backlogs_allowed: 0
        },
        rounds: [
          {
            id: "rnd-goog-1",
            round_number: 1,
            round_type: "oa",
            title: "Round 1: Google Online Challenge (OA)",
            description: "Discrete math, computational logic, data structure invariants, and time complexity estimation.",
            time_limit_minutes: 30,
            passing_percentage: 75,
            round_config: { total_questions: 10, sections: ["Combinatorics & Logic", "Data Structures", "Algorithmic Analysis"] }
          },
          {
            id: "rnd-goog-2",
            round_number: 2,
            round_type: "coding",
            title: "Round 2: Algorithmic Problem Solving",
            description: "Tackle non-trivial algorithmic puzzles testing memory locality, optimal asymptotes, and edge condition coverage.",
            time_limit_minutes: 45,
            passing_percentage: 75,
            round_config: { problem_count: 2, languages: ["cpp", "python", "java", "javascript"] }
          },
          {
            id: "rnd-goog-3",
            round_number: 3,
            round_type: "gd",
            title: "Round 3: Engineering Consensus & GD",
            description: "Engage in multi-stakeholder discourse balancing innovation velocity against privacy and reliability.",
            time_limit_minutes: 15,
            passing_percentage: 70,
            round_config: { peer_count: 2 }
          },
          {
            id: "rnd-goog-4",
            round_number: 4,
            round_type: "technical",
            title: "Round 4: Technical Deep-Dive Interview",
            description: "Interviewer probes on internal mechanisms: memory allocation, multi-threading hazards, and hash map bucket overflows.",
            time_limit_minutes: 20,
            passing_percentage: 75,
            round_config: { adaptive_depth: true }
          },
          {
            id: "rnd-goog-5",
            round_number: 5,
            round_type: "hr",
            title: "Round 5: Googleyness & Cultural Fit Interview",
            description: "Assess ambiguity navigation, collaborative spirit, ethical decision-making, and intellectual humility.",
            time_limit_minutes: 15,
            passing_percentage: 70,
            round_config: { framework: "STAR" }
          }
        ]
      }
    ]
  },
  {
    id: "comp-microsoft-003",
    name: "Microsoft",
    slug: "microsoft",
    logo_url: "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg",
    industry: "Enterprise Software, Cloud & Gaming",
    description: "Multinational technology corporation powering Azure, Windows, Microsoft 365, Copilot, and LinkedIn.",
    hiring_pattern_summary: "Simulated 5-round Microsoft pipeline: OA Screening, Technical Coding Round, Architectural Group Discussion, Deep Systems & DSA Interview, and Leadership & Growth Mindset HR Round.",
    difficulty_level: "Challenging",
    tags: ["Big Tech", "Azure", "Growth Mindset", "Full-Stack"],
    roles: [
      {
        id: "role-msft-swe-001",
        title: "Software Engineer",
        slug: "software-engineer",
        experience_level: "Freshers / 0-2 Years",
        description: "Develop enterprise cloud solutions, developer platforms, and AI-first productivity applications.",
        eligibility_criteria: {
          minimum_cgpa: 7.0,
          branches: ["CSE", "IT", "ECE", "Data Science"],
          backlogs_allowed: 0
        },
        rounds: [
          {
            id: "rnd-msft-1",
            round_number: 1,
            round_type: "oa",
            title: "Round 1: Microsoft Online Assessment (OA)",
            description: "Quantitative logic, analytical problem solving, and object-oriented design principles.",
            time_limit_minutes: 25,
            passing_percentage: 68,
            round_config: { total_questions: 10 }
          },
          {
            id: "rnd-msft-2",
            round_number: 2,
            round_type: "coding",
            title: "Round 2: Practical Coding Assessment",
            description: "Algorithmic challenges emphasizing modular clean code, readability, and test boundary considerations.",
            time_limit_minutes: 40,
            passing_percentage: 70,
            round_config: { problem_count: 2 }
          },
          {
            id: "rnd-msft-3",
            round_number: 3,
            round_type: "gd",
            title: "Round 3: Collaborative Tech Dilemma (GD)",
            description: "Discuss architectural trade-offs: Cloud vs On-Premises, Monolith vs Microservices with AI peers.",
            time_limit_minutes: 15,
            passing_percentage: 65,
            round_config: { peer_count: 2 }
          },
          {
            id: "rnd-msft-4",
            round_number: 4,
            round_type: "technical",
            title: "Round 4: Systems & Algorithms Interview",
            description: "In-depth questioning on OOP paradigms, multithreading, relational vs NoSQL databases, and network latency.",
            time_limit_minutes: 20,
            passing_percentage: 70,
            round_config: { adaptive_depth: true }
          },
          {
            id: "rnd-msft-5",
            round_number: 5,
            round_type: "hr",
            title: "Round 5: Growth Mindset & Behavioral Round",
            description: "Evaluate resilience, continuous learning, customer empathy, and conflict resolution using STAR.",
            time_limit_minutes: 15,
            passing_percentage: 70,
            round_config: { framework: "STAR" }
          }
        ]
      }
    ]
  },
  {
    id: "comp-tcs-004",
    name: "Tata Consultancy Services (TCS)",
    slug: "tcs",
    logo_url: "https://upload.wikimedia.org/wikipedia/commons/b/b1/Tata_Consultancy_Services_Logo.svg",
    industry: "Information Technology & Consulting",
    description: "One of the world's largest IT consulting and enterprise services conglomerates, recruiting via TCS NQT (Ninja, Digital & Prime tracks).",
    hiring_pattern_summary: "Simulated 5-round pipeline mirroring TCS NQT: Foundation Aptitude & Advanced Reasoning, Hands-on Coding Assessment, Group Discussion / Business Communication, Core CS Fundamentals Interview, and Managerial/HR Interview.",
    difficulty_level: "Moderate",
    tags: ["TCS NQT", "IT Services", "Digital/Ninja", "Campus Drive"],
    roles: [
      {
        id: "role-tcs-swe-001",
        title: "Software Developer (Ninja / Digital / Prime)",
        slug: "software-developer",
        experience_level: "Freshers / 0-1 Years",
        description: "Design and implement modern enterprise software, cloud deployments, and enterprise backend systems for global clients.",
        eligibility_criteria: {
          minimum_cgpa: 6.0,
          branches: ["All Engineering Branches", "MCA", "M.Sc Computer Science"],
          backlogs_allowed: 1
        },
        rounds: [
          {
            id: "rnd-tcs-1",
            round_number: 1,
            round_type: "oa",
            title: "Round 1: Foundation Aptitude & CS OA",
            description: "Numerical aptitude, analytical reasoning, verbal comprehension, and programming language fundamentals.",
            time_limit_minutes: 25,
            passing_percentage: 60,
            round_config: { total_questions: 10, sections: ["Numerical Ability", "Reasoning Ability", "Technical Fundamentals"] }
          },
          {
            id: "rnd-tcs-2",
            round_number: 2,
            round_type: "coding",
            title: "Round 2: Hands-on Coding Round",
            description: "Solve algorithmic string and array manipulation challenges with multi-language test runners.",
            time_limit_minutes: 35,
            passing_percentage: 60,
            round_config: { problem_count: 2 }
          },
          {
            id: "rnd-tcs-3",
            round_number: 3,
            round_type: "gd",
            title: "Round 3: Group Discussion & Communication",
            description: "Demonstrate verbal clarity, constructive reasoning, and listening etiquette in a simulated GD.",
            time_limit_minutes: 15,
            passing_percentage: 60,
            round_config: { peer_count: 2 }
          },
          {
            id: "rnd-tcs-4",
            round_number: 4,
            round_type: "technical",
            title: "Round 4: Technical Core CS Interview",
            description: "Questions on DBMS (SQL queries, normalization), OOPs (inheritance, polymorphism), OS, and project architecture.",
            time_limit_minutes: 15,
            passing_percentage: 65,
            round_config: { focus_areas: ["DBMS", "OOP", "OS", "Networks"] }
          },
          {
            id: "rnd-tcs-5",
            round_number: 5,
            round_type: "hr",
            title: "Round 5: Managerial & HR Interview",
            description: "Assess willingness to relocate, shift adaptability, teamwork under deadlines, and company knowledge.",
            time_limit_minutes: 15,
            passing_percentage: 65,
            round_config: { framework: "STAR" }
          }
        ]
      }
    ]
  },
  {
    id: "comp-infosys-005",
    name: "Infosys",
    slug: "infosys",
    logo_url: "https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg",
    industry: "Information Technology & Digital Services",
    description: "Global consulting and technology services corporation with major campus drives through InfyTQ and HackWithInfy.",
    hiring_pattern_summary: "Simulated 5-round pipeline: Mathematical & Logical OA, Coding Challenge (Pseudocode & Algorithms), Group Discussion, Technical Deep-Dive, and Behavioral HR Round.",
    difficulty_level: "Moderate",
    tags: ["InfyTQ", "HackWithInfy", "Digital Services", "Campus Drive"],
    roles: [
      {
        id: "role-infosys-ses-001",
        title: "Specialist Programmer / Systems Engineer",
        slug: "specialist-programmer",
        experience_level: "Freshers / 0-1 Years",
        description: "Build robust enterprise platforms, cloud integrations, and API backends for Fortune 500 clients worldwide.",
        eligibility_criteria: {
          minimum_cgpa: 6.5,
          branches: ["CSE", "IT", "ECE", "EEE", "Mechanical", "Civil"],
          backlogs_allowed: 0
        },
        rounds: [
          {
            id: "rnd-infy-1",
            round_number: 1,
            round_type: "oa",
            title: "Round 1: Infosys Online Assessment (OA)",
            description: "Reasoning ability, mathematical analysis, verbal ability, and pseudocode comprehension.",
            time_limit_minutes: 25,
            passing_percentage: 65,
            round_config: { total_questions: 10 }
          },
          {
            id: "rnd-infy-2",
            round_number: 2,
            round_type: "coding",
            title: "Round 2: Coding & Pseudocode Round",
            description: "Implement solutions to graph, array, and string problems under specified memory and time budgets.",
            time_limit_minutes: 35,
            passing_percentage: 65,
            round_config: { problem_count: 2 }
          },
          {
            id: "rnd-infy-3",
            round_number: 3,
            round_type: "gd",
            title: "Round 3: Group Discussion & Articulation",
            description: "Analyze modern technological trends (e.g. AI automation in software testing) and defend viewpoints.",
            time_limit_minutes: 15,
            passing_percentage: 60,
            round_config: { peer_count: 2 }
          },
          {
            id: "rnd-infy-4",
            round_number: 4,
            round_type: "technical",
            title: "Round 4: Technical Fundamentals Interview",
            description: "Inquiry into candidate projects, database indexing, OOP design patterns, and debugging strategies.",
            time_limit_minutes: 15,
            passing_percentage: 65,
            round_config: { adaptive_depth: true }
          },
          {
            id: "rnd-infy-5",
            round_number: 5,
            round_type: "hr",
            title: "Round 5: HR & Professional Ethics Round",
            description: "Evaluate situational judgment, career aspirations, and team collaboration scenarios.",
            time_limit_minutes: 15,
            passing_percentage: 65,
            round_config: { framework: "STAR" }
          }
        ]
      }
    ]
  },
  {
    id: "comp-accenture-006",
    name: "Accenture",
    slug: "accenture",
    logo_url: "https://upload.wikimedia.org/wikipedia/commons/c/cd/Accenture.svg",
    industry: "Management Consulting & Technology Services",
    description: "Fortune Global 500 company providing consulting, digital engineering, cloud transformation, and security services.",
    hiring_pattern_summary: "Simulated 5-round pipeline: Cognitive & Technical OA, Coding Assessment, Collaborative GD, Technical Architect Interview, and HR / Cultural Alignment Interview.",
    difficulty_level: "Moderate",
    tags: ["ASE", "Advanced ASE", "Consulting", "Cloud Transformation"],
    roles: [
      {
        id: "role-acn-ase-001",
        title: "Associate Software Engineer (ASE / Advanced ASE)",
        slug: "associate-software-engineer",
        experience_level: "Freshers / 0-1 Years",
        description: "Develop enterprise software applications, participate in Agile sprints, and deploy cloud-native microservices.",
        eligibility_criteria: {
          minimum_cgpa: 6.5,
          branches: ["All Engineering Disciplines", "MCA", "M.Sc IT"],
          backlogs_allowed: 0
        },
        rounds: [
          {
            id: "rnd-acn-1",
            round_number: 1,
            round_type: "oa",
            title: "Round 1: Cognitive & Technical Assessment (OA)",
            description: "Analytical reasoning, numerical ability, abstract thinking, and common application security concepts.",
            time_limit_minutes: 25,
            passing_percentage: 65,
            round_config: { total_questions: 10 }
          },
          {
            id: "rnd-acn-2",
            round_number: 2,
            round_type: "coding",
            title: "Round 2: Algorithmic Coding Challenge",
            description: "Implement practical code solutions with attention to edge cases, constraints, and time limits.",
            time_limit_minutes: 35,
            passing_percentage: 60,
            round_config: { problem_count: 2 }
          },
          {
            id: "rnd-acn-3",
            round_number: 3,
            round_type: "gd",
            title: "Round 3: Group Discussion & Case Study",
            description: "Collaborative discussion on emerging technology adoption, cybersecurity threats, and digital transformation.",
            time_limit_minutes: 15,
            passing_percentage: 60,
            round_config: { peer_count: 2 }
          },
          {
            id: "rnd-acn-4",
            round_number: 4,
            round_type: "technical",
            title: "Round 4: Technical & Project Interview",
            description: "Discuss academic projects, database normalization, API design, and cloud fundamentals.",
            time_limit_minutes: 15,
            passing_percentage: 65,
            round_config: { adaptive_depth: true }
          },
          {
            id: "rnd-acn-5",
            round_number: 5,
            round_type: "hr",
            title: "Round 5: HR & Communication Assessment",
            description: "Evaluate active communication, situational integrity, project ownership, and client engagement readiness.",
            time_limit_minutes: 15,
            passing_percentage: 65,
            round_config: { framework: "STAR" }
          }
        ]
      }
    ]
  }
];

export const seedQuestions = [
  ...expandedQuestions,
  ...seedCodingProblems,
  ...seedTechnicalQuestions,
  ...seedHRQuestions
];

export const seedGDTopics = expandedGDTopics;
