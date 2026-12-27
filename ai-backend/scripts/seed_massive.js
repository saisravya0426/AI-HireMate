import 'dotenv/config';
import { query } from '../src/config/db.js';

// Comprehensive additional questions across companies
const additionalCoding = [
  {
    id: "code-q-009",
    round_type: "coding",
    company_tag: "google",
    topic: "Tree & Depth-First Search",
    difficulty: "medium",
    question_text: "Lowest Common Ancestor of a Binary Tree: Given a binary tree, find the lowest common ancestor (LCA) of two given nodes in the tree.",
    starter_code: {
      python: "# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, x):\n#         self.val = x\n#         self.left = None\n#         self.right = None\n\ndef lowestCommonAncestor(root, p, q):\n    # Write your solution here\n    pass\n",
      cpp: "struct TreeNode { int val; TreeNode *left; TreeNode *right; };\n\nTreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {\n    return nullptr;\n}\n",
      java: "class Solution {\n    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {\n        return null;\n    }\n}\n",
      javascript: "function lowestCommonAncestor(root, p, q) {\n    return null;\n}\n"
    },
    test_cases: [
      { input: '{"root": [3,5,1,6,2,0,8,null,null,7,4], "p": 5, "q": 1}', expected_output: "3", is_hidden: false },
      { input: '{"root": [3,5,1,6,2,0,8,null,null,7,4], "p": 5, "q": 4}', expected_output: "5", is_hidden: false }
    ],
    rubric: { time_target: "O(N)", space_target: "O(H)", hint: "Recurse on left and right subtrees. If both return non-null, root is the LCA." }
  },
  {
    id: "code-q-010",
    round_type: "coding",
    company_tag: "amazon",
    topic: "Design & Hash Map",
    difficulty: "medium",
    question_text: "LRU Cache: Design a data structure that follows the constraints of a Least Recently Used (LRU) cache with O(1) average time complexity for both get and put operations.",
    starter_code: {
      python: "class LRUCache:\n    def __init__(self, capacity: int):\n        pass\n    def get(self, key: int) -> int:\n        return -1\n    def put(self, key: int, value: int) -> None:\n        pass\n",
      cpp: "class LRUCache {\npublic:\n    LRUCache(int capacity) {}\n    int get(int key) { return -1; }\n    void put(int key, int value) {}\n};\n",
      java: "class LRUCache {\n    public LRUCache(int capacity) {}\n    public int get(int key) { return -1; }\n    public void put(int key, int value) {}\n}\n",
      javascript: "class LRUCache {\n    constructor(capacity) {}\n    get(key) { return -1; }\n    put(key, value) {}\n}\n"
    },
    test_cases: [
      { input: '{"ops": ["put","put","get","put","get","put","get","get","get"], "args": [[1,1],[2,2],[1],[3,3],[2],[4,4],[1],[3],[4]]}', expected_output: "[null,null,1,null,-1,null,-1,3,4]", is_hidden: false }
    ],
    rubric: { time_target: "O(1)", space_target: "O(capacity)", hint: "Combine a hash map with a doubly linked list." }
  },
  {
    id: "code-q-011",
    round_type: "coding",
    company_tag: "microsoft",
    topic: "Graph & BFS/DFS",
    difficulty: "medium",
    question_text: "Course Schedule (Cycle Detection in Directed Graph): There are a total of numCourses courses you have to take, labeled from 0 to numCourses - 1. You are given an array prerequisites where prerequisites[i] = [a, b] indicates you must take course b before course a. Return true if you can finish all courses.",
    starter_code: {
      python: "def canFinish(numCourses: int, prerequisites: list[list[int]]) -> bool:\n    return True\n",
      cpp: "#include <vector>\n\nbool canFinish(int numCourses, std::vector<std::vector<int>>& prerequisites) {\n    return true;\n}\n",
      java: "class Solution {\n    public boolean canFinish(int numCourses, int[][] prerequisites) {\n        return true;\n    }\n}\n",
      javascript: "function canFinish(numCourses, prerequisites) {\n    return true;\n}\n"
    },
    test_cases: [
      { input: '{"numCourses": 2, "prerequisites": [[1,0]]}', expected_output: "true", is_hidden: false },
      { input: '{"numCourses": 2, "prerequisites": [[1,0],[0,1]]}', expected_output: "false", is_hidden: false }
    ],
    rubric: { time_target: "O(V + E)", space_target: "O(V + E)", hint: "Use Kahn's algorithm (indegree array) or DFS with 3-color cycle detection." }
  },
  {
    id: "code-q-012",
    round_type: "coding",
    company_tag: "amazon",
    topic: "Two Pointers & Arrays",
    difficulty: "hard",
    question_text: "Trapping Rain Water: Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.",
    starter_code: {
      python: "def trap(height: list[int]) -> int:\n    return 0\n",
      cpp: "#include <vector>\n\nint trap(std::vector<int>& height) {\n    return 0;\n}\n",
      java: "class Solution {\n    public int trap(int[] height) {\n        return 0;\n    }\n}\n",
      javascript: "function trap(height) {\n    return 0;\n}\n"
    },
    test_cases: [
      { input: '{"height": [0,1,0,2,1,0,1,3,2,1,2,1]}', expected_output: "6", is_hidden: false },
      { input: '{"height": [4,2,0,3,2,5]}', expected_output: "9", is_hidden: false }
    ],
    rubric: { time_target: "O(N)", space_target: "O(1)", hint: "Use two pointers left and right with leftMax and rightMax." }
  },
  {
    id: "code-q-013",
    round_type: "coding",
    company_tag: "tcs",
    topic: "Arrays & Prefix Products",
    difficulty: "medium",
    question_text: "Product of Array Except Self: Given an integer array nums, return an array answer such that answer[i] is equal to the product of all the elements of nums except nums[i], without using the division operation.",
    starter_code: {
      python: "def productExceptSelf(nums: list[int]) -> list[int]:\n    return []\n",
      cpp: "#include <vector>\n\nstd::vector<int> productExceptSelf(std::vector<int>& nums) {\n    return {};\n}\n",
      java: "class Solution {\n    public int[] productExceptSelf(int[] nums) {\n        return new int[]{};\n    }\n}\n",
      javascript: "function productExceptSelf(nums) {\n    return [];\n}\n"
    },
    test_cases: [
      { input: '{"nums": [1,2,3,4]}', expected_output: "[24,12,8,6]", is_hidden: false },
      { input: '{"nums": [-1,1,0,-3,3]}', expected_output: "[0,0,9,0,0]", is_hidden: false }
    ],
    rubric: { time_target: "O(N)", space_target: "O(1)", hint: "Compute prefix products in first pass, suffix products in second pass." }
  },
  {
    id: "code-q-014",
    round_type: "coding",
    company_tag: "accenture",
    topic: "Hash Map & Strings",
    difficulty: "medium",
    question_text: "Group Anagrams: Given an array of strings strs, group the anagrams together. You can return the answer in any order.",
    starter_code: {
      python: "def groupAnagrams(strs: list[str]) -> list[list[str]]:\n    return []\n",
      cpp: "#include <vector>\n#include <string>\n\nstd::vector<std::vector<std::string>> groupAnagrams(std::vector<std::string>& strs) {\n    return {};\n}\n",
      java: "import java.util.*;\n\nclass Solution {\n    public List<List<String>> groupAnagrams(String[] strs) {\n        return new ArrayList<>();\n    }\n}\n",
      javascript: "function groupAnagrams(strs) {\n    return [];\n}\n"
    },
    test_cases: [
      { input: '{"strs": ["eat","tea","tan","ate","nat","bat"]}', expected_output: '[["bat"],["nat","tan"],["ate","eat","tea"]]', is_hidden: false }
    ],
    rubric: { time_target: "O(N * K log K)", space_target: "O(N * K)", hint: "Use sorted string as the hash map key." }
  },
  {
    id: "code-q-015",
    round_type: "coding",
    company_tag: "infosys",
    topic: "Greedy & Arrays",
    difficulty: "medium",
    question_text: "Jump Game: You are given an integer array nums. You are initially positioned at the array's first index, and each element represents your maximum jump length. Return true if you can reach the last index, or false otherwise.",
    starter_code: {
      python: "def canJump(nums: list[int]) -> bool:\n    return True\n",
      cpp: "#include <vector>\n\nbool canJump(std::vector<int>& nums) {\n    return true;\n}\n",
      java: "class Solution {\n    public boolean canJump(int[] nums) {\n        return true;\n    }\n}\n",
      javascript: "function canJump(nums) {\n    return true;\n}\n"
    },
    test_cases: [
      { input: '{"nums": [2,3,1,1,4]}', expected_output: "true", is_hidden: false },
      { input: '{"nums": [3,2,1,0,4]}', expected_output: "false", is_hidden: false }
    ],
    rubric: { time_target: "O(N)", space_target: "O(1)", hint: "Track the maximum reachable index as you scan left to right." }
  }
];

const additionalTech = [
  {
    id: "tech-q-009",
    round_type: "technical",
    company_tag: "google",
    topic: "Distributed Consensus & Raft",
    difficulty: "hard",
    question_text: "How does the Raft consensus algorithm guarantee safety and leader election in distributed systems? What is split-vote and how do randomized election timeouts prevent livelock?",
    rubric: { keywords: ["raft", "leader election", "split-vote", "log replication", "heartbeat", "quorum", "term"] }
  },
  {
    id: "tech-q-010",
    round_type: "technical",
    company_tag: "amazon",
    topic: "Database Partitioning & Sharding",
    difficulty: "hard",
    question_text: "Explain Consistent Hashing and virtual nodes (vnodes). How does DynamoDB or Cassandra use consistent hashing to distribute partitions across nodes and handle node addition or failure with minimal data movement?",
    rubric: { keywords: ["consistent hashing", "virtual nodes", "hash ring", "partition key", "replication factor", "gossip protocol"] }
  },
  {
    id: "tech-q-011",
    round_type: "technical",
    company_tag: "microsoft",
    topic: "OS Process Internals & Inter-Process Communication",
    difficulty: "medium",
    question_text: "Compare Inter-Process Communication (IPC) mechanisms: Pipes, Named Pipes (FIFOs), Shared Memory, and Unix Domain Sockets. Which provides highest throughput and what synchronization challenges arise?",
    rubric: { keywords: ["shared memory", "unix domain socket", "pipe", "semaphore", "zero-copy", "context switch"] }
  },
  {
    id: "tech-q-012",
    round_type: "technical",
    company_tag: "accenture",
    topic: "REST vs GraphQL vs gRPC",
    difficulty: "medium",
    question_text: "Contrast REST APIs, GraphQL, and gRPC (Protocol Buffers). In what production scenarios would you choose gRPC over REST, and how does HTTP/2 multiplexing benefit high-frequency microservice RPCs?",
    rubric: { keywords: ["grpc", "protobuf", "http/2", "rest", "graphql", "over-fetching", "serialization", "streaming"] }
  },
  {
    id: "tech-q-013",
    round_type: "technical",
    company_tag: "tcs",
    topic: "SQL vs NoSQL Architectural Trade-offs",
    difficulty: "medium",
    question_text: "When should an enterprise architecture select a Relational Database (PostgreSQL/MySQL) versus a Document/Key-Value Store (MongoDB/DynamoDB)? Discuss schema evolution, JOIN performance, and horizontal scalability.",
    rubric: { keywords: ["acid", "base", "join", "foreign key", "horizontal scaling", "document store", "denormalization"] }
  },
  {
    id: "tech-q-014",
    round_type: "technical",
    company_tag: "infosys",
    topic: "Object-Oriented Design & Design Patterns",
    difficulty: "medium",
    question_text: "Explain the Factory Method, Strategy, and Observer design patterns with concrete software examples. How does the Strategy pattern adhere to the Open/Closed Principle?",
    rubric: { keywords: ["factory", "strategy", "observer", "solid", "open closed", "polymorphism", "dependency injection"] }
  }
];

const additionalHR = [
  {
    id: "hr-q-009",
    round_type: "hr",
    company_tag: "google",
    topic: "Intellectual Humility & Admitting Mistakes",
    difficulty: "medium",
    question_text: "Tell me about a time you made a wrong technical decision or built the wrong feature. How did you realize your mistake, how did you communicate it to stakeholders, and what corrective actions did you take?",
    rubric: { framework: "STAR", components: ["Situation", "Task", "Action", "Result"] }
  },
  {
    id: "hr-q-010",
    round_type: "hr",
    company_tag: "amazon",
    topic: "Earn Trust & Disagree and Commit",
    difficulty: "medium",
    question_text: "Describe a situation where you strongly disagreed with your team lead or majority consensus on a technical approach. How did you voice your dissent, and what happened after a decision was finalized?",
    rubric: { framework: "STAR", components: ["Situation", "Task", "Action", "Result"] }
  },
  {
    id: "hr-q-011",
    round_type: "hr",
    company_tag: "microsoft",
    topic: "Diversity, Inclusion & Mentorship",
    difficulty: "easy",
    question_text: "How have you contributed to helping a struggling peer, junior student, or teammate understand a complex technical topic or complete their deliverable? What approach did you use?",
    rubric: { framework: "STAR", components: ["Situation", "Task", "Action", "Result"] }
  },
  {
    id: "hr-q-012",
    round_type: "hr",
    company_tag: "accenture",
    topic: "Client Centricity & Communicating to Non-Technical Audiences",
    difficulty: "medium",
    question_text: "Have you ever had to explain a complex software architecture, latency bottleneck, or security risk to a non-technical stakeholder or client? How did you frame the explanation to ensure mutual understanding?",
    rubric: { framework: "STAR", components: ["Situation", "Task", "Action", "Result"] }
  },
  {
    id: "hr-q-013",
    round_type: "hr",
    company_tag: "tcs",
    topic: "Working Under Pressure & Multi-Tasking",
    difficulty: "easy",
    question_text: "Describe a time when you had multiple competing deadlines (e.g., college exams, project deliverables, and placement preparation). How did you prioritize tasks and manage stress without sacrificing quality?",
    rubric: { framework: "STAR", components: ["Situation", "Task", "Action", "Result"] }
  }
];

// Additional 30 OA questions
const additionalOA = [
  {
    id: "oa-q-041",
    round_type: "oa",
    company_tag: "google",
    topic: "Algorithms",
    difficulty: "hard",
    question_text: "What is the optimal algorithm to find the strongly connected components (SCCs) of a directed graph in linear O(V + E) time?",
    options: ["Tarjan's or Kosaraju's Algorithm", "Kruskal's Algorithm", "Floyd-Warshall Algorithm", "Bellman-Ford Algorithm"],
    correct_answer: "Tarjan's or Kosaraju's Algorithm",
    explanation: "Tarjan's algorithm uses DFS with discovery/low-link values in O(V + E) time to detect all strongly connected components."
  },
  {
    id: "oa-q-042",
    round_type: "oa",
    company_tag: "amazon",
    topic: "Operating Systems",
    difficulty: "medium",
    question_text: "What is an 'orphan process' in Unix-like operating systems?",
    options: ["A process whose parent has terminated, adopted by the init/systemd process", "A process that has finished execution but still has an entry in the process table", "A process that consumes 100% CPU in an infinite loop", "A process blocked on I/O indefinitely"],
    correct_answer: "A process whose parent has terminated, adopted by the init/systemd process",
    explanation: "When a parent process exits before its child, the child becomes an orphan and is re-parented by PID 1 (init/systemd)."
  },
  {
    id: "oa-q-043",
    round_type: "oa",
    company_tag: "microsoft",
    topic: "Computer Networks",
    difficulty: "medium",
    question_text: "What mechanism does TCP use to prevent a fast sender from overwhelming a slow receiver's buffer?",
    options: ["Flow Control (Receive Window)", "Congestion Control (Slow Start)", "Error Detection (Checksum)", "Path MTU Discovery"],
    correct_answer: "Flow Control (Receive Window)",
    explanation: "TCP Flow Control uses the advertised Receive Window (rwnd) in ACKs to stop the sender from overflowing receiver buffers."
  },
  {
    id: "oa-q-044",
    round_type: "oa",
    company_tag: "tcs",
    topic: "Database Management",
    difficulty: "easy",
    question_text: "Which SQL command is used to add a new column to an existing table?",
    options: ["ALTER TABLE table_name ADD column_name datatype;", "UPDATE TABLE table_name ADD COLUMN datatype;", "MODIFY TABLE table_name INSERT column_name;", "INSERT INTO table_name COLUMN datatype;"],
    correct_answer: "ALTER TABLE table_name ADD column_name datatype;",
    explanation: "ALTER TABLE is the DDL command used to add, delete, or modify columns in an existing table."
  },
  {
    id: "oa-q-045",
    round_type: "oa",
    company_tag: "accenture",
    topic: "Logical Reasoning",
    difficulty: "easy",
    question_text: "If 'LIGHT' is coded as 'MJHIU', what is the code for 'SOUND'?",
    options: ["TPVOE", "TPVPE", "TOVPE", "UPVOE"],
    correct_answer: "TPVOE",
    explanation: "Each letter is shifted forward by +1: S->T, O->P, U->V, N->O, D->E."
  },
  {
    id: "oa-q-046",
    round_type: "oa",
    company_tag: "infosys",
    topic: "Quantitative Aptitude",
    difficulty: "medium",
    question_text: "The ratio of investments of two partners P and Q is 7 : 5 and the ratio of their periods of investment is 2 : 3. What is the ratio of their profits?",
    options: ["14 : 15", "15 : 14", "7 : 10", "10 : 7"],
    correct_answer: "14 : 15",
    explanation: "Profit ratio = (Investment1 * Time1) : (Investment2 * Time2) = (7 * 2) : (5 * 3) = 14 : 15."
  },
  {
    id: "oa-q-047",
    round_type: "oa",
    company_tag: "general",
    topic: "Data Structures",
    difficulty: "medium",
    question_text: "In a Red-Black Tree, what is the maximum height of a tree containing N internal nodes?",
    options: ["2 * log2(N + 1)", "log2(N)", "N", "1.44 * log2(N)"],
    correct_answer: "2 * log2(N + 1)",
    explanation: "Red-Black tree properties guarantee that no path is more than twice as long as the shortest path, bounding height to 2 * log2(N + 1)."
  },
  {
    id: "oa-q-048",
    round_type: "oa",
    company_tag: "google",
    topic: "System Design",
    difficulty: "hard",
    question_text: "Which caching strategy writes data only to the cache and delays writing to the backing store until cache eviction or dirty-page flushing?",
    options: ["Write-Behind (Write-Back)", "Write-Through", "Cache-Aside", "Read-Through"],
    correct_answer: "Write-Behind (Write-Back)",
    explanation: "Write-Behind immediately acknowledges writes after caching, asynchronously flushing to disk to maximize write throughput."
  },
  {
    id: "oa-q-049",
    round_type: "oa",
    company_tag: "amazon",
    topic: "Database Internals",
    difficulty: "hard",
    question_text: "What is an LSM Tree (Log-Structured Merge-tree) primarily optimized for compared to a traditional B-Tree?",
    options: ["Extremely high write throughput", "Faster random point lookups", "Zero disk space consumption", "In-memory transactions only"],
    correct_answer: "Extremely high write throughput",
    explanation: "LSM Trees append writes sequentially to a MemTable and commit log, flushing sorted SSTables in batches to minimize random disk writes."
  },
  {
    id: "oa-q-050",
    round_type: "oa",
    company_tag: "microsoft",
    topic: "Concurrency",
    difficulty: "medium",
    question_text: "What is a 'livelock' in concurrent programming?",
    options: ["Threads actively change their state in response to each other without making any forward progress", "A thread is waiting forever for a resource held by another blocked thread", "A high-priority thread starves lower-priority threads", "A thread terminates abruptly without releasing its mutex"],
    correct_answer: "Threads actively change their state in response to each other without making any forward progress",
    explanation: "Unlike deadlock where processes are sleeping/frozen, in livelock processes are actively running CPU instructions trying to yield, but neither advances."
  }
];

async function seedMassive() {
  console.log('--- Seeding Massive Additional Question Bank ---');

  for (const c of additionalCoding) {
    await query(
      `INSERT INTO question_bank (id, round_type, company_tag, topic, difficulty, question_text, starter_code, test_cases, rubric)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       ON CONFLICT (id) DO UPDATE SET
         topic = EXCLUDED.topic,
         difficulty = EXCLUDED.difficulty,
         question_text = EXCLUDED.question_text,
         starter_code = EXCLUDED.starter_code,
         test_cases = EXCLUDED.test_cases,
         rubric = EXCLUDED.rubric`,
      [c.id, c.round_type, c.company_tag, c.topic, c.difficulty, c.question_text, JSON.stringify(c.starter_code), JSON.stringify(c.test_cases), JSON.stringify(c.rubric)]
    );
  }

  for (const t of additionalTech) {
    await query(
      `INSERT INTO question_bank (id, round_type, company_tag, topic, difficulty, question_text, rubric)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       ON CONFLICT (id) DO UPDATE SET
         topic = EXCLUDED.topic,
         difficulty = EXCLUDED.difficulty,
         question_text = EXCLUDED.question_text,
         rubric = EXCLUDED.rubric`,
      [t.id, t.round_type, t.company_tag, t.topic, t.difficulty, t.question_text, JSON.stringify(t.rubric)]
    );
  }

  for (const h of additionalHR) {
    await query(
      `INSERT INTO question_bank (id, round_type, company_tag, topic, difficulty, question_text, rubric)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       ON CONFLICT (id) DO UPDATE SET
         topic = EXCLUDED.topic,
         difficulty = EXCLUDED.difficulty,
         question_text = EXCLUDED.question_text,
         rubric = EXCLUDED.rubric`,
      [h.id, h.round_type, h.company_tag, h.topic, h.difficulty, h.question_text, JSON.stringify(h.rubric)]
    );
  }

  for (const o of additionalOA) {
    await query(
      `INSERT INTO question_bank (id, round_type, company_tag, topic, difficulty, question_text, options, correct_answer, explanation)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       ON CONFLICT (id) DO UPDATE SET
         topic = EXCLUDED.topic,
         difficulty = EXCLUDED.difficulty,
         question_text = EXCLUDED.question_text,
         options = EXCLUDED.options,
         correct_answer = EXCLUDED.correct_answer,
         explanation = EXCLUDED.explanation`,
      [o.id, o.round_type, o.company_tag, o.topic, o.difficulty, o.question_text, JSON.stringify(o.options), o.correct_answer, o.explanation]
    );
  }

  const counts = await query(`
    SELECT round_type, count(*) as count FROM question_bank GROUP BY round_type
  `);
  console.log('\nFinal Question Bank Totals:', counts.rows);

  process.exit(0);
}

seedMassive().catch(err => {
  console.error(err);
  process.exit(1);
});
