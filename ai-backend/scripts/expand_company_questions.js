import 'dotenv/config';
import { query } from '../src/config/db.js';

const companies = ['google', 'amazon', 'microsoft', 'tcs', 'infosys', 'accenture'];

async function expandCompanyQuestions() {
  console.log('--- Generating Deep Company-Specific Questions ---');

  for (const comp of companies) {
    // 3 extra coding per company
    for (let i = 1; i <= 2; i++) {
      const cid = `code-${comp}-extra-${i}`;
      await query(
        `INSERT INTO question_bank (id, round_type, company_tag, topic, difficulty, question_text, starter_code, test_cases, rubric)
         VALUES ($1, 'coding', $2, $3, 'medium', $4, $5, $6, $7)
         ON CONFLICT (id) DO NOTHING`,
        [
          cid,
          comp,
          `${comp.toUpperCase()} Algorithmic Assessment`,
          `Given an array of integers representing ${comp} telemetry metric spikes, find the length of the longest strictly increasing subsequence (LIS). Optimize to O(N log N) using binary search.`,
          JSON.stringify({
            python: "def lengthOfLIS(nums: list[int]) -> int:\n    # Binary search patient sorting\n    return 0\n",
            cpp: "#include <vector>\n#include <algorithm>\n\nint lengthOfLIS(std::vector<int>& nums) {\n    return 0;\n}\n",
            java: "class Solution {\n    public int lengthOfLIS(int[] nums) {\n        return 0;\n    }\n}\n",
            javascript: "function lengthOfLIS(nums) {\n    return 0;\n}\n"
          }),
          JSON.stringify([
            { input: '{"nums": [10,9,2,5,3,7,101,18]}', expected_output: "4", is_hidden: false },
            { input: '{"nums": [0,1,0,3,2,3]}', expected_output: "4", is_hidden: false }
          ]),
          JSON.stringify({ time_target: "O(N log N)", space_target: "O(N)", hint: "Use dynamic programming with binary search over tails array." })
        ]
      );
    }

    // 3 extra technical per company
    const techPrompts = [
      {
        topic: `${comp.toUpperCase()} Scalability & Reliability Engineering`,
        text: `At ${comp}, services process millions of operations per second. How would you design a rate limiter to protect downstream services from distributed denial of service or traffic spikes? Compare Token Bucket versus Leaky Bucket algorithms and describe how you would coordinate token counters across multiple web server instances using Redis.`
      },
      {
        topic: `${comp.toUpperCase()} Data Storage & Consistency`,
        text: `Explain how ${comp}'s distributed infrastructure handles network partitions. If a database replica fails to acknowledge a write within the quorum threshold, what consistency trade-offs (e.g. read-your-writes, eventual consistency, strict serializability) do you adopt, and how do you prevent split-brain anomalies?`
      }
    ];

    for (let i = 0; i < techPrompts.length; i++) {
      const tid = `tech-${comp}-deep-${i + 1}`;
      await query(
        `INSERT INTO question_bank (id, round_type, company_tag, topic, difficulty, question_text, rubric)
         VALUES ($1, 'technical', $2, $3, 'hard', $4, $5)
         ON CONFLICT (id) DO NOTHING`,
        [
          tid,
          comp,
          techPrompts[i].topic,
          techPrompts[i].text,
          JSON.stringify({ keywords: ["rate limit", "token bucket", "redis", "concurrency", "quorum", "partition", "consistency"] })
        ]
      );
    }

    // 2 extra HR per company
    const hrPrompts = [
      {
        topic: `${comp.toUpperCase()} Culture & Value Alignment`,
        text: `At ${comp}, one of our primary expectations is continuous learning and intellectual resilience. Tell me about a time when an approach you spent weeks developing was canceled, deprecated, or superseded by another solution. How did you react, what did you salvage, and how did you pivot?`
      },
      {
        topic: `${comp.toUpperCase()} Collaborative Excellence`,
        text: `In a fast-paced environment like ${comp}, cross-functional alignment is critical. Describe a project where you had to work with someone whose communication style was difficult or vastly different from yours. What adjustments did you make to deliver the project successfully?`
      }
    ];

    for (let i = 0; i < hrPrompts.length; i++) {
      const hid = `hr-${comp}-deep-${i + 1}`;
      await query(
        `INSERT INTO question_bank (id, round_type, company_tag, topic, difficulty, question_text, rubric)
         VALUES ($1, 'hr', $2, $3, 'medium', $4, $5)
         ON CONFLICT (id) DO NOTHING`,
        [
          hid,
          comp,
          hrPrompts[i].topic,
          hrPrompts[i].text,
          JSON.stringify({ framework: "STAR", components: ["Situation", "Task", "Action", "Result"] })
        ]
      );
    }
  }

  const counts = await query(`
    SELECT round_type, count(*) as count FROM question_bank GROUP BY round_type
  `);
  console.log('\nExpanded Company Question Bank Totals:', counts.rows);

  process.exit(0);
}

expandCompanyQuestions().catch(console.error);
