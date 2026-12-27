// =========================================================
// AI HireMate Expanded Question Bank & GD Topics
// Multi-Round Dynamic Placement Simulator
// =========================================================

export const seedQuestions = [
  // =======================================================
  // --- Round 1: Online Assessment (OA MCQs) ---
  // =======================================================
  {
    id: "oa-q-001",
    round_type: "oa",
    company_tag: "general",
    topic: "Quantitative Aptitude",
    difficulty: "easy",
    question_text: "A train running at the speed of 60 km/hr crosses a pole in 9 seconds. What is the length of the train?",
    options: ["120 metres", "150 metres", "180 metres", "324 metres"],
    correct_answer: "150 metres",
    explanation: "Speed = 60 * (5/18) = 50/3 m/sec. Length of train = Speed * Time = (50/3) * 9 = 150 metres."
  },
  {
    id: "oa-q-002",
    round_type: "oa",
    company_tag: "general",
    topic: "Logical Reasoning",
    difficulty: "medium",
    question_text: "In a certain code language, 'COMPUTER' is written as 'RFUVQNPC'. How is 'MEDICINE' written in that code?",
    options: ["MFEDJJOE", "EOJDEJFM", "EOJDJEFM", "MFEJDJOE"],
    correct_answer: "EOJDJEFM",
    explanation: "Reverse the word and add +1 to the middle characters while swapping the first and last letters."
  },
  {
    id: "oa-q-003",
    round_type: "oa",
    company_tag: "general",
    topic: "Data Structures",
    difficulty: "medium",
    question_text: "What is the worst-case time complexity of searching an element in a Balanced Binary Search Tree (AVL Tree) containing N nodes?",
    options: ["O(1)", "O(log N)", "O(N)", "O(N log N)"],
    correct_answer: "O(log N)",
    explanation: "AVL trees guarantee strict height balance (|height_left - height_right| <= 1), maintaining search time strictly in O(log N) worst-case."
  },
  {
    id: "oa-q-004",
    round_type: "oa",
    company_tag: "general",
    topic: "Operating Systems",
    difficulty: "medium",
    question_text: "Which of the following conditions is NOT one of Coffman's four conditions required for a deadlock to occur?",
    options: ["Mutual Exclusion", "Hold and Wait", "Preemption allowed", "Circular Wait"],
    correct_answer: "Preemption allowed",
    explanation: "Deadlock requires 'No Preemption'. If resources can be preempted, deadlock cannot persist."
  },
  {
    id: "oa-q-005",
    round_type: "oa",
    company_tag: "general",
    topic: "Database Management",
    difficulty: "medium",
    question_text: "In relational database design, which Normal Form eliminates transitive functional dependencies?",
    options: ["First Normal Form (1NF)", "Second Normal Form (2NF)", "Third Normal Form (3NF)", "Boyce-Codd Normal Form (BCNF)"],
    correct_answer: "Third Normal Form (3NF)",
    explanation: "3NF requires a table to be in 2NF and have every non-prime attribute non-transitively dependent on the primary key."
  },
  {
    id: "oa-q-006",
    round_type: "oa",
    company_tag: "general",
    topic: "Computer Networks",
    difficulty: "easy",
    question_text: "Which layer of the OSI reference model is responsible for end-to-end packet delivery, flow control, and error recovery?",
    options: ["Network Layer", "Transport Layer", "Data Link Layer", "Session Layer"],
    correct_answer: "Transport Layer",
    explanation: "The Transport Layer (Layer 4) handles reliable end-to-end transmission, windowing, and packet reassembly via protocols like TCP."
  },
  {
    id: "oa-q-007",
    round_type: "oa",
    company_tag: "general",
    topic: "Object-Oriented Programming",
    difficulty: "easy",
    question_text: "Which OOP concept enables a child class to provide a specific implementation of a method already defined in its parent class?",
    options: ["Method Overloading", "Method Overriding", "Encapsulation", "Abstraction"],
    correct_answer: "Method Overriding",
    explanation: "Method Overriding represents runtime polymorphism where a derived class redefines a base class virtual method."
  },
  {
    id: "oa-q-008",
    round_type: "oa",
    company_tag: "general",
    topic: "Algorithms",
    difficulty: "hard",
    question_text: "What is the tightest upper bound time complexity of QuickSort in the absolute worst-case scenario (e.g. sorted input with last element as pivot)?",
    options: ["O(N log N)", "O(N²)", "O(N)", "O(2^N)"],
    correct_answer: "O(N²)",
    explanation: "When partitions are maximally unbalanced (1 element and N-1 elements), recurrence T(N) = T(N-1) + O(N) yields O(N²)."
  },
  {
    id: "oa-q-009",
    round_type: "oa",
    company_tag: "general",
    topic: "Quantitative Aptitude",
    difficulty: "medium",
    question_text: "A and B can complete a work together in 12 days. B alone can complete the same work in 30 days. In how many days can A alone finish the work?",
    options: ["18 days", "20 days", "24 days", "25 days"],
    correct_answer: "20 days",
    explanation: "A's 1-day work = (1/12) - (1/30) = (5 - 2)/60 = 3/60 = 1/20. Therefore, A alone finishes in 20 days."
  },
  {
    id: "oa-q-010",
    round_type: "oa",
    company_tag: "general",
    topic: "Logical Reasoning",
    difficulty: "easy",
    question_text: "Pointing to a photograph of a boy, Suresh said, 'He is the son of the only son of my mother.' How is Suresh related to that boy?",
    options: ["Brother", "Uncle", "Father", "Cousin"],
    correct_answer: "Father",
    explanation: "Only son of Suresh's mother is Suresh himself. The boy is the son of Suresh, so Suresh is his father."
  },
  {
    id: "oa-q-011",
    round_type: "oa",
    company_tag: "amazon",
    topic: "Quantitative Aptitude",
    difficulty: "medium",
    question_text: "Two pipes A and B can fill a tank in 20 and 30 minutes respectively. If both pipes are opened together, the time taken to fill the tank is:",
    options: ["50 minutes", "12 minutes", "15 minutes", "25 minutes"],
    correct_answer: "12 minutes",
    explanation: "Combined rate per minute = 1/20 + 1/30 = (3 + 2)/60 = 5/60 = 1/12. Time taken = 12 minutes."
  },
  {
    id: "oa-q-012",
    round_type: "oa",
    company_tag: "amazon",
    topic: "Algorithms",
    difficulty: "hard",
    question_text: "Which of the following shortest path algorithms handles negative edge weights correctly (assuming no negative weight cycles)?",
    options: ["Dijkstra's Algorithm", "Bellman-Ford Algorithm", "Kruskal's Algorithm", "Prim's Algorithm"],
    correct_answer: "Bellman-Ford Algorithm",
    explanation: "Bellman-Ford relaxes all |V|-1 edges iteratively and can detect negative weight cycles, whereas Dijkstra assumes non-negative weights."
  },
  {
    id: "oa-q-013",
    round_type: "oa",
    company_tag: "google",
    topic: "Data Structures",
    difficulty: "hard",
    question_text: "What is the time complexity to insert an element into a Binary Min-Heap containing N elements?",
    options: ["O(1) amortized, O(log N) worst-case", "O(N)", "O(log N) guaranteed", "O(N log N)"],
    correct_answer: "O(1) amortized, O(log N) worst-case",
    explanation: "Appended at the bottom level and percolated up; average insertion in a random heap requires ~2.6 comparisons (O(1)), worst case is tree height O(log N)."
  },
  {
    id: "oa-q-014",
    round_type: "oa",
    company_tag: "google",
    topic: "Operating Systems",
    difficulty: "hard",
    question_text: "Belady's Anomaly describes the phenomenon where increasing page frames causes more page faults. Which page replacement algorithm suffers from Belady's Anomaly?",
    options: ["LRU (Least Recently Used)", "FIFO (First In First Out)", "Optimal Page Replacement", "LFU (Least Frequently Used)"],
    correct_answer: "FIFO (First In First Out)",
    explanation: "FIFO does not satisfy the inclusion property of stack algorithms, making it susceptible to Belady's Anomaly."
  },
  {
    id: "oa-q-015",
    round_type: "oa",
    company_tag: "microsoft",
    topic: "Database Management",
    difficulty: "medium",
    question_text: "Which SQL isolation level prevents Dirty Reads and Non-Repeatable Reads, but allows Phantom Reads?",
    options: ["Read Uncommitted", "Read Committed", "Repeatable Read", "Serializable"],
    correct_answer: "Repeatable Read",
    explanation: "Repeatable Read ensures that any data read cannot change during the transaction, preventing dirty and non-repeatable reads, but new rows inserted by concurrent transactions (phantoms) may appear."
  },
  {
    id: "oa-q-016",
    round_type: "oa",
    company_tag: "microsoft",
    topic: "Computer Networks",
    difficulty: "medium",
    question_text: "During a standard TCP connection establishment (3-Way Handshake), what sequence of packet flags is exchanged between Client and Server?",
    options: ["SYN -> SYN-ACK -> ACK", "ACK -> SYN -> SYN-ACK", "SYN -> ACK -> FIN", "SYN -> SYN -> ACK"],
    correct_answer: "SYN -> SYN-ACK -> ACK",
    explanation: "Client sends SYN; Server responds with SYN-ACK; Client sends ACK to establish the bidirectional stream."
  },
  {
    id: "oa-q-017",
    round_type: "oa",
    company_tag: "tcs",
    topic: "Quantitative Aptitude",
    difficulty: "easy",
    question_text: "If a merchant sells an item for $840 making a 20% profit, what was the original cost price?",
    options: ["$700", "$680", "$720", "$750"],
    correct_answer: "$700",
    explanation: "Selling Price = Cost Price * 1.20 => Cost Price = 840 / 1.2 = $700."
  },
  {
    id: "oa-q-018",
    round_type: "oa",
    company_tag: "tcs",
    topic: "Logical Reasoning",
    difficulty: "easy",
    question_text: "Find the next number in the sequence: 4, 9, 25, 49, 121, ?",
    options: ["144", "169", "196", "225"],
    correct_answer: "169",
    explanation: "The series represents squares of consecutive prime numbers: 2²=4, 3²=9, 5²=25, 7²=49, 11²=121, next prime is 13, so 13²=169."
  },
  {
    id: "oa-q-019",
    round_type: "oa",
    company_tag: "infosys",
    topic: "Object-Oriented Programming",
    difficulty: "medium",
    question_text: "Which of the following statements about C++ and Java interfaces / abstract classes is TRUE?",
    options: [
      "In Java, a class can extend multiple abstract classes.",
      "An interface cannot contain any constant variables.",
      "In Java, a class can implement multiple interfaces but extend only one class.",
      "Abstract classes cannot have constructors."
    ],
    correct_answer: "In Java, a class can implement multiple interfaces but extend only one class.",
    explanation: "Java prohibits multiple inheritance of state (classes) to avoid the Diamond Problem, but permits multiple interface implementation."
  },
  {
    id: "oa-q-020",
    round_type: "oa",
    company_tag: "infosys",
    topic: "Data Structures",
    difficulty: "medium",
    question_text: "Which data structure is fundamentally used for breadth-first traversal (BFS) of a graph or tree?",
    options: ["Stack", "Queue", "Priority Queue", "Binary Search Tree"],
    correct_answer: "Queue",
    explanation: "BFS explores vertices level by level in FIFO order, making a Queue the standard data structure."
  },
  {
    id: "oa-q-021",
    round_type: "oa",
    company_tag: "accenture",
    topic: "Quantitative Aptitude",
    difficulty: "medium",
    question_text: "In how many different ways can the letters of the word 'LEADING' be arranged so that the vowels always come together?",
    options: ["360", "480", "720", "5040"],
    correct_answer: "720",
    explanation: "Vowels in LEADING are E, A, I (3 vowels). Bundle (E,A,I) as 1 item. Remaining consonants: L, D, N, G (4). Total items = 4 + 1 = 5. Ways = 5! * 3! = 120 * 6 = 720."
  },
  {
    id: "oa-q-022",
    round_type: "oa",
    company_tag: "accenture",
    topic: "Operating Systems",
    difficulty: "easy",
    question_text: "Which CPU scheduling algorithm is non-preemptive and selects the process with the smallest burst time?",
    options: ["Round Robin", "SJF (Shortest Job First) non-preemptive", "SRTF (Shortest Remaining Time First)", "Priority Scheduling preemptive"],
    correct_answer: "SJF (Shortest Job First) non-preemptive",
    explanation: "SJF non-preemptive schedules the job with the minimum estimated CPU execution time until completion without preemption."
  },
  {
    id: "oa-q-023",
    round_type: "oa",
    company_tag: "amazon",
    topic: "System Design & Cloud",
    difficulty: "hard",
    question_text: "In distributed systems, according to the CAP Theorem, which two guarantees does Apache Cassandra typically prioritize in the face of a network partition?",
    options: ["Consistency and Availability (CA)", "Availability and Partition Tolerance (AP)", "Consistency and Partition Tolerance (CP)", "Atomicity and Durability (AD)"],
    correct_answer: "Availability and Partition Tolerance (AP)",
    explanation: "Cassandra uses tunable eventual consistency with a peer-to-peer ring, making it primarily an AP system under partition."
  },
  {
    id: "oa-q-024",
    round_type: "oa",
    company_tag: "google",
    topic: "Algorithms",
    difficulty: "hard",
    question_text: "Given an array of N integers, what is the optimal worst-case comparison lower bound for any comparison-based sorting algorithm?",
    options: ["Ω(N)", "Ω(N log N)", "Ω(N²)", "Ω(log N)"],
    correct_answer: "Ω(N log N)",
    explanation: "Any comparison sorting decision tree must have at least N! leaves. Tree height >= log₂(N!) = Ω(N log N) by Stirling's approximation."
  },
  {
    id: "oa-q-025",
    round_type: "oa",
    company_tag: "microsoft",
    topic: "Database Management",
    difficulty: "hard",
    question_text: "Why are B+ Trees predominantly preferred over B Trees and Hash Indices for database table indexing in PostgreSQL and MySQL InnoDB?",
    options: [
      "B+ Trees have O(1) lookups for single keys.",
      "All data pointers are stored in leaf nodes, linked sequentially, enabling highly efficient range queries.",
      "B+ Trees require less memory because they do not balance.",
      "B+ Trees allow duplicate primary keys."
    ],
    correct_answer: "All data pointers are stored in leaf nodes, linked sequentially, enabling highly efficient range queries.",
    explanation: "By keeping all records/pointers in leaf nodes linked as a doubly linked list, sequential scan and range scans (BETWEEN / >, <) require traversing leaves rather than random tree hops."
  },
  {
    id: "oa-q-026",
    round_type: "oa",
    company_tag: "tcs",
    topic: "Logical Reasoning",
    difficulty: "medium",
    question_text: "Statements: All laptops are electronic. All electronic items are gadgets.\nConclusions:\nI. All laptops are gadgets.\nII. Some gadgets are electronic.",
    options: ["Only I follows", "Only II follows", "Either I or II follows", "Both I and II follow"],
    correct_answer: "Both I and II follow",
    explanation: "Laptops ⊆ Electronic ⊆ Gadgets. Therefore, all laptops are gadgets (I is true) and since all electronic are gadgets, some gadgets are electronic (II is true)."
  },
  {
    id: "oa-q-027",
    round_type: "oa",
    company_tag: "infosys",
    topic: "Quantitative Aptitude",
    difficulty: "easy",
    question_text: "What is the probability of getting a sum of 9 when two fair six-sided dice are rolled simultaneously?",
    options: ["1/6", "1/8", "1/9", "1/12"],
    correct_answer: "1/9",
    explanation: "Favorable pairs summing to 9: (3,6), (4,5), (5,4), (6,3) => 4 pairs. Total outcomes = 36. Probability = 4/36 = 1/9."
  },
  {
    id: "oa-q-028",
    round_type: "oa",
    company_tag: "accenture",
    topic: "Computer Networks",
    difficulty: "easy",
    question_text: "Which default well-known port is utilized for secure web traffic encrypted with SSL/TLS (HTTPS)?",
    options: ["21", "22", "80", "443"],
    correct_answer: "443",
    explanation: "HTTPS runs on port 443 by standard convention (HTTP runs on port 80, SSH on port 22, FTP on port 21)."
  },
  {
    id: "oa-q-029",
    round_type: "oa",
    company_tag: "general",
    topic: "Data Structures",
    difficulty: "medium",
    question_text: "What is the maximum number of nodes in a complete binary tree of depth/height k (where root is at depth 0)?",
    options: ["2^k", "2^(k+1) - 1", "2^(k-1)", "k²"],
    correct_answer: "2^(k+1) - 1",
    explanation: "Sum of geometric progression: 2^0 + 2^1 + ... + 2^k = 2^(k+1) - 1."
  },
  {
    id: "oa-q-030",
    round_type: "oa",
    company_tag: "general",
    topic: "Operating Systems",
    difficulty: "medium",
    question_text: "In virtual memory management, what is 'Thrashing'?",
    options: [
      "A condition where CPU utilization reaches 100% due to compute-intensive loops.",
      "A state where the operating system spends more time paging (swapping pages in and out) than executing user instructions.",
      "An unrecoverable hard drive head crash.",
      "The rapid termination of background daemon processes by the OOM killer."
    ],
    correct_answer: "A state where the operating system spends more time paging (swapping pages in and out) than executing user instructions.",
    explanation: "Thrashing occurs when active working sets exceed physical RAM, causing continuous page fault handling and collapsing CPU throughput."
  }
];

// =======================================================
// --- Round 2: Coding Assessment Problems ---
// =======================================================
export const seedCodingProblems = [
  {
    id: "code-q-001",
    round_type: "coding",
    company_tag: "general",
    topic: "Arrays & Hash Table",
    difficulty: "easy",
    question_text: "Two Sum: Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice.",
    starter_code: {
      python: "def twoSum(nums, target):\n    # Write your code here\n    pass",
      javascript: "function twoSum(nums, target) {\n  // Write your code here\n}",
      cpp: "#include <vector>\n#include <unordered_map>\n\nstd::vector<int> twoSum(std::vector<int>& nums, int target) {\n    // Write your code here\n    return {};\n}",
      java: "import java.util.*;\n\nclass Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Write your code here\n        return new int[]{};\n    }\n}"
    },
    test_cases: [
      { input: { nums: [2, 7, 11, 15], target: 9 }, expected_output: [0, 1], is_hidden: false },
      { input: { nums: [3, 2, 4], target: 6 }, expected_output: [1, 2], is_hidden: false },
      { input: { nums: [3, 3], target: 6 }, expected_output: [0, 1], is_hidden: true },
      { input: { nums: [1, 5, 8, 12, 19], target: 20 }, expected_output: [0, 4], is_hidden: true }
    ],
    rubric: {
      optimal_time: "O(N)",
      optimal_space: "O(N)",
      hints: ["Use a hash map to look up the complement (target - num) in O(1) time."]
    }
  },
  {
    id: "code-q-002",
    round_type: "coding",
    company_tag: "general",
    topic: "Strings & Sliding Window",
    difficulty: "medium",
    question_text: "Longest Substring Without Repeating Characters: Given a string s, find the length of the longest substring without repeating characters.",
    starter_code: {
      python: "def lengthOfLongestSubstring(s: str) -> int:\n    # Write your code here\n    pass",
      javascript: "function lengthOfLongestSubstring(s) {\n  // Write your code here\n}",
      cpp: "#include <string>\n#include <unordered_set>\n#include <algorithm>\n\nint lengthOfLongestSubstring(std::string s) {\n    // Write your code here\n    return 0;\n}",
      java: "import java.util.*;\n\nclass Solution {\n    public int lengthOfLongestSubstring(String s) {\n        // Write your code here\n        return 0;\n    }\n}"
    },
    test_cases: [
      { input: { s: "abcabcbb" }, expected_output: 3, is_hidden: false },
      { input: { s: "bbbbb" }, expected_output: 1, is_hidden: false },
      { input: { s: "pwwkew" }, expected_output: 3, is_hidden: false },
      { input: { s: "" }, expected_output: 0, is_hidden: true },
      { input: { s: "au" }, expected_output: 2, is_hidden: true }
    ],
    rubric: {
      optimal_time: "O(N)",
      optimal_space: "O(min(N, M))",
      hints: ["Use a sliding window with two pointers and a set/map to track characters in the current window."]
    }
  },
  {
    id: "code-q-003",
    round_type: "coding",
    company_tag: "amazon",
    topic: "Stacks & String Validation",
    difficulty: "easy",
    question_text: "Valid Parentheses: Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid. An input string is valid if open brackets are closed by the same type of brackets and in the correct order.",
    starter_code: {
      python: "def isValid(s: str) -> bool:\n    # Write your code here\n    pass",
      javascript: "function isValid(s) {\n  // Write your code here\n}",
      cpp: "#include <string>\n#include <stack>\n\nbool isValid(std::string s) {\n    // Write your code here\n    return false;\n}",
      java: "import java.util.*;\n\nclass Solution {\n    public boolean isValid(String s) {\n        // Write your code here\n        return false;\n    }\n}"
    },
    test_cases: [
      { input: { s: "()" }, expected_output: true, is_hidden: false },
      { input: { s: "()[]{}" }, expected_output: true, is_hidden: false },
      { input: { s: "(]" }, expected_output: false, is_hidden: false },
      { input: { s: "([)]" }, expected_output: false, is_hidden: true },
      { input: { s: "{[]}" }, expected_output: true, is_hidden: true }
    ],
    rubric: {
      optimal_time: "O(N)",
      optimal_space: "O(N)",
      hints: ["Use a stack to push matching open brackets, and pop to verify corresponding closing bracket."]
    }
  },
  {
    id: "code-q-004",
    round_type: "coding",
    company_tag: "google",
    topic: "Dynamic Programming & Kadane's",
    difficulty: "medium",
    question_text: "Maximum Subarray: Given an integer array nums, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.",
    starter_code: {
      python: "def maxSubArray(nums):\n    # Write your code here\n    pass",
      javascript: "function maxSubArray(nums) {\n  // Write your code here\n}",
      cpp: "#include <vector>\n#include <algorithm>\n\nint maxSubArray(std::vector<int>& nums) {\n    // Write your code here\n    return 0;\n}",
      java: "import java.util.*;\n\nclass Solution {\n    public int maxSubArray(int[] nums) {\n        // Write your code here\n        return 0;\n    }\n}"
    },
    test_cases: [
      { input: { nums: [-2, 1, -3, 4, -1, 2, 1, -5, 4] }, expected_output: 6, is_hidden: false },
      { input: { nums: [1] }, expected_output: 1, is_hidden: false },
      { input: { nums: [5, 4, -1, 7, 8] }, expected_output: 23, is_hidden: false },
      { input: { nums: [-1, -2, -3] }, expected_output: -1, is_hidden: true }
    ],
    rubric: {
      optimal_time: "O(N)",
      optimal_space: "O(1)",
      hints: ["Apply Kadane's algorithm: keep track of current running sum and global max sum."]
    }
  },
  {
    id: "code-q-005",
    round_type: "coding",
    company_tag: "microsoft",
    topic: "Greedy & Arrays",
    difficulty: "easy",
    question_text: "Best Time to Buy and Sell Stock: You are given an array prices where prices[i] is the price of a given stock on the i-th day. You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock. Return the maximum profit you can achieve. If you cannot achieve any profit, return 0.",
    starter_code: {
      python: "def maxProfit(prices):\n    # Write your code here\n    pass",
      javascript: "function maxProfit(prices) {\n  // Write your code here\n}",
      cpp: "#include <vector>\n#include <algorithm>\n\nint maxProfit(std::vector<int>& prices) {\n    // Write your code here\n    return 0;\n}",
      java: "import java.util.*;\n\nclass Solution {\n    public int maxProfit(int[] prices) {\n        // Write your code here\n        return 0;\n    }\n}"
    },
    test_cases: [
      { input: { prices: [7, 1, 5, 3, 6, 4] }, expected_output: 5, is_hidden: false },
      { input: { prices: [7, 6, 4, 3, 1] }, expected_output: 0, is_hidden: false },
      { input: { prices: [2, 4, 1] }, expected_output: 2, is_hidden: true },
      { input: { prices: [3, 2, 6, 5, 0, 3] }, expected_output: 4, is_hidden: true }
    ],
    rubric: {
      optimal_time: "O(N)",
      optimal_space: "O(1)",
      hints: ["Track the minimum price seen so far and compute price - minPrice at each step."]
    }
  },
  {
    id: "code-q-006",
    round_type: "coding",
    company_tag: "tcs",
    topic: "Hash Set & Arrays",
    difficulty: "easy",
    question_text: "Contains Duplicate: Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct.",
    starter_code: {
      python: "def containsDuplicate(nums):\n    # Write your code here\n    pass",
      javascript: "function containsDuplicate(nums) {\n  // Write your code here\n}",
      cpp: "#include <vector>\n#include <unordered_set>\n\nbool containsDuplicate(std::vector<int>& nums) {\n    // Write your code here\n    return false;\n}",
      java: "import java.util.*;\n\nclass Solution {\n    public boolean containsDuplicate(int[] nums) {\n        // Write your code here\n        return false;\n    }\n}"
    },
    test_cases: [
      { input: { nums: [1, 2, 3, 1] }, expected_output: true, is_hidden: false },
      { input: { nums: [1, 2, 3, 4] }, expected_output: false, is_hidden: false },
      { input: { nums: [1, 1, 1, 3, 3, 4, 3, 2, 4, 2] }, expected_output: true, is_hidden: true }
    ],
    rubric: {
      optimal_time: "O(N)",
      optimal_space: "O(N)",
      hints: ["Insert items into a hash set. If an item already exists in the set, return true."]
    }
  },
  {
    id: "code-q-007",
    round_type: "coding",
    company_tag: "infosys",
    topic: "Two Pointers & Strings",
    difficulty: "easy",
    question_text: "Valid Palindrome: A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Given a string s, return true if it is a palindrome, or false otherwise.",
    starter_code: {
      python: "def isPalindrome(s: str) -> bool:\n    # Write your code here\n    pass",
      javascript: "function isPalindrome(s) {\n  // Write your code here\n}",
      cpp: "#include <string>\n#include <cctype>\n\nbool isPalindrome(std::string s) {\n    // Write your code here\n    return false;\n}",
      java: "import java.util.*;\n\nclass Solution {\n    public boolean isPalindrome(String s) {\n        // Write your code here\n        return false;\n    }\n}"
    },
    test_cases: [
      { input: { s: "A man, a plan, a canal: Panama" }, expected_output: true, is_hidden: false },
      { input: { s: "race a car" }, expected_output: false, is_hidden: false },
      { input: { s: " " }, expected_output: true, is_hidden: true },
      { input: { s: "0P" }, expected_output: false, is_hidden: true }
    ],
    rubric: {
      optimal_time: "O(N)",
      optimal_space: "O(1)",
      hints: ["Use two pointers moving inward from left and right, skipping non-alphanumeric characters."]
    }
  },
  {
    id: "code-q-008",
    round_type: "coding",
    company_tag: "accenture",
    topic: "Dynamic Programming & Math",
    difficulty: "easy",
    question_text: "Climbing Stairs: You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
    starter_code: {
      python: "def climbStairs(n: int) -> int:\n    # Write your code here\n    pass",
      javascript: "function climbStairs(n) {\n  // Write your code here\n}",
      cpp: "int climbStairs(int n) {\n    // Write your code here\n    return 0;\n}",
      java: "class Solution {\n    public int climbStairs(int n) {\n        // Write your code here\n        return 0;\n    }\n}"
    },
    test_cases: [
      { input: { n: 2 }, expected_output: 2, is_hidden: false },
      { input: { n: 3 }, expected_output: 3, is_hidden: false },
      { input: { n: 5 }, expected_output: 8, is_hidden: true },
      { input: { n: 1 }, expected_output: 1, is_hidden: true }
    ],
    rubric: {
      optimal_time: "O(N)",
      optimal_space: "O(1)",
      hints: ["This problem is equivalent to computing the Fibonacci sequence: ways(n) = ways(n-1) + ways(n-2)."]
    }
  }
];

// =======================================================
// --- Round 3: Group Discussion Topics ---
// =======================================================
export const seedGDTopics = [
  {
    id: "gd-topic-001",
    title: "Generative AI in Software Engineering: Augmenting Productivity vs. Displacing Entry-Level Developers",
    industry: "Artificial Intelligence & IT Workforce",
    context_brief: "With tools like GitHub Copilot, Gemini Code Assist, and Claude 3.7 automating code generation, unit testing, and documentation, the tech industry is divided. While advocates argue AI empowers engineers to focus on higher-level architecture and business logic, critics express concern over diminished foundational skills and reduced entry-level hiring quotas.",
    key_talking_points: [
      "Productivity boost in boilerplate code and debugging",
      "Risk of over-reliance leading to critical security and architectural blind spots",
      "Evolution of the software engineer role toward prompt orchestration, verification, and systems architecture",
      "Strategies for fresh graduates to stay indispensable (domain depth, systems design, collaborative communication)"
    ],
    ai_peer_opinions: [
      {
        speaker: "Arjun (AI Peer 1 - Pro-Automation Viewpoint)",
        stance: "AI as a Force Multiplier",
        statement: "I strongly believe Generative AI shouldn't be feared as a job destroyer, but embraced as a massive accelerator. In our college projects, Copilot reduced repetitive CRUD boilerplate by 40%, letting us build complex features like WebSocket streaming in days instead of weeks. Freshers who master AI-assisted workflows will be 10x more productive than traditional coders."
      },
      {
        speaker: "Priya (AI Peer 2 - Cautious Foundation Viewpoint)",
        stance: "Risk to Core Problem-Solving Depth",
        statement: "While Arjun has a valid point on speed, I see a dangerous catch for junior developers. If freshers rely on AI for algorithms without understanding memory locality, cache misses, or time complexity, who will debug production outages when the AI model hallucinated a subtler race condition? Real engineering isn't writing syntax; it's understanding trade-offs."
      }
    ],
    difficulty: "medium"
  },
  {
    id: "gd-topic-002",
    title: "Microservices vs. Modular Monolith: Has the Software Industry Over-Engineered Distributed Systems?",
    industry: "Cloud & Enterprise Architecture",
    context_brief: "Over the last decade, microservices became the de facto industry standard for cloud systems. However, companies like Amazon Prime Video famously published case studies detailing how consolidating microservices back into a modular monolith reduced cloud operational costs by 90% and eliminated distributed tracing bottlenecks.",
    key_talking_points: [
      "Operational overhead of Kubernetes, service meshes, and network latency in microservices",
      "Organizational scaling: Conway's Law and independent team release cycles",
      "Premature distribution vs starting with a clean modular monolith",
      "How to evaluate organizational maturity before adopting distributed architectures"
    ],
    ai_peer_opinions: [
      {
        speaker: "Rohan (AI Peer 1 - Pragmatic Monolith)",
        stance: "Monolith First for Startups and Mid-Size Apps",
        statement: "Most startups jump onto Kubernetes and microservices for resume prestige rather than actual engineering necessity. Distributed transactions require two-phase commits or saga patterns that introduce unnecessary network latency. A well-designed modular monolith with strict domain boundaries is much easier to test, monitor, and deploy."
      },
      {
        speaker: "Ananya (AI Peer 2 - Enterprise Scale Defender)",
        stance: "Microservices Essential for Independent Scaling",
        statement: "I agree with Rohan for small teams, but when you scale to 500+ engineers across multiple continents like at Amazon or Netflix, a monolith creates massive deployment logjams. If the checkout team's build breaks the entire monolithic deployment pipeline, company revenue halts. Microservices provide fault isolation and autonomous deployment velocity."
      }
    ],
    difficulty: "medium"
  },
  {
    id: "gd-topic-003",
    title: "Remote Work & Async Engineering vs. Mandatory Return-to-Office: Impact on Velocity and Mentorship",
    industry: "Engineering Culture & Workplace Strategy",
    context_brief: "Major tech firms including Amazon, Google, and TCS have instituted strict 3-to-5 day in-office mandates, citing cross-functional serendipity and junior mentorship. Conversely, companies like GitLab and Automattic demonstrate high velocity through fully asynchronous, documentation-first remote cultures.",
    key_talking_points: [
      "Informal whiteboarding, peer pairing, and tacit knowledge transfer for fresh graduates",
      "Deep-work focus hours vs in-office context switching and long commutes",
      "Global talent access and equitable compensation models",
      "Measuring software engineering productivity through output metrics rather than physical presence"
    ],
    ai_peer_opinions: [
      {
        speaker: "Kabir (AI Peer 1 - In-Office Collaboration)",
        stance: "Physical Presence Crucial for Junior Mentorship",
        statement: "For freshers entering their first software engineering job, working remotely in isolation stunts growth. Over-the-shoulder debugging, impromptu hallway chats with senior staff architects, and observing how senior leads handle live production outages teach soft skills you never absorb from a Slack message."
      },
      {
        speaker: "Sneha (AI Peer 2 - Async Remote Advocate)",
        stance: "Documentation & Deep Work Trump Commutes",
        statement: "Mandatory office attendance often mistakes physical presence for genuine productivity. When teams work remotely with asynchronous RFCs, comprehensive GitHub pull request reviews, and documented design docs, code quality improves because decisions are written down rather than decided in closed meeting rooms."
      }
    ],
    difficulty: "medium"
  },
  {
    id: "gd-topic-004",
    title: "Open-Source AI (e.g., Llama, DeepSeek) vs. Closed Proprietary APIs (OpenAI, Anthropic): Security & Innovation",
    industry: "AI Governance & Enterprise Software",
    context_brief: "The AI ecosystem is locked in an intense battle between open-weights models that can be self-hosted on private infrastructure and proprietary cloud API giants. Enterprises debate data sovereignty and privacy versus the bleeding-edge performance of trillion-parameter frontier closed models.",
    key_talking_points: [
      "Data sovereignty, HIPAA/GDPR compliance, and avoiding cloud provider lock-in",
      "Total Cost of Ownership (TCO): GPU cluster infrastructure vs pay-per-token API calls",
      "Safety guardrails, catastrophic alignment risks, and malicious fine-tuning in open models",
      "The democratization of research and rapid community fine-tuning"
    ],
    ai_peer_opinions: [
      {
        speaker: "Arjun (AI Peer 1 - Open Source Sovereign)",
        stance: "Self-Hosted Control and Zero Data Leakage",
        statement: "No serious financial institution or healthcare provider can afford to pipe proprietary customer records to third-party closed APIs where data might leak or be used for retraining. Open-weight models running on local air-gapped clusters guarantee complete data privacy and freedom from API price hikes."
      },
      {
        speaker: "Priya (AI Peer 2 - Frontier Cloud Scale)",
        stance: "Frontier Reasoning Capabilities Beat Self-Hosting",
        statement: "While data sovereignty is critical, maintaining a 24/7 on-premise H100 GPU cluster requires specialized ML infrastructure teams that cost millions. For 90% of businesses, frontier managed APIs deliver vastly superior reasoning, multimodal capabilities, and built-in safety filters at a fraction of the operational overhead."
      }
    ],
    difficulty: "medium"
  },
  {
    id: "gd-topic-005",
    title: "Technical Debt vs. Feature Velocity: How Modern Startups Strike the Optimal Balance",
    industry: "Software Engineering Management",
    context_brief: "Startups must release features rapidly to achieve product-market fit before runway expires, often intentionally taking on technical debt. However, unmanaged technical debt eventually slows engineering velocity to a crawl and causes catastrophic outages as user traffic scales.",
    key_talking_points: [
      "Intentional vs unintentional technical debt",
      "Refactoring sprints vs continuous small-step refactoring",
      "Automated testing, CI/CD gates, and static analysis as debt prevention",
      "Communicating the business value of paying down technical debt to non-technical stakeholders"
    ],
    ai_peer_opinions: [
      {
        speaker: "Rohan (AI Peer 1 - Speed to Market)",
        stance: "Speed is Survival for Early Stage Products",
        statement: "If a startup spends three months perfecting a pristine microservices architecture with 100% test coverage for a product that zero users want, the company goes bankrupt with clean code. Moving fast and accumulating deliberate debt to test customer hypotheses is completely justified in early phases."
      },
      {
        speaker: "Ananya (AI Peer 2 - Sustainable Architecture)",
        stance: "Unchecked Debt Kills Momentum at Scale",
        statement: "I agree speed matters, but technical debt compounds like toxic high-interest loans. Once your database schema is poorly normalized and you lack unit test safety nets, every new button you ship breaks three existing user flows. High engineering velocity is only possible on top of a stable foundation."
      }
    ],
    difficulty: "medium"
  }
];

// =======================================================
// --- Round 4: Technical Interview Questions ---
// =======================================================
export const seedTechnicalQuestions = [
  {
    id: "tech-q-001",
    round_type: "technical",
    company_tag: "general",
    topic: "Data Structures & Algorithms",
    difficulty: "medium",
    question_text: "Explain how a Hash Table resolves hash collisions. Compare Chaining (Linked Lists) versus Open Addressing (Linear Probing), and discuss what happens to lookup complexity when the load factor increases beyond 0.75.",
    rubric: {
      keywords: ["hash function", "collision", "chaining", "linked list", "open addressing", "probing", "load factor", "rehash", "o(1)", "o(n)"],
      followups: [
        "If an attacker deliberately generates inputs with identical hash prefixes, how would you defend against HashDoS?",
        "Why do languages like Java 8 switch from a Linked List to a Red-Black Tree in a bucket when size exceeds 8?"
      ]
    }
  },
  {
    id: "tech-q-002",
    round_type: "technical",
    company_tag: "general",
    topic: "Database Management & Systems",
    difficulty: "medium",
    question_text: "What are ACID properties in relational databases? How does the database engine implement Atomicity and Durability in the event of an abrupt power failure?",
    rubric: {
      keywords: ["atomicity", "consistency", "isolation", "durability", "transaction", "wal", "write-ahead log", "rollback", "commit", "crash recovery"],
      followups: [
        "What is the difference between Read Committed and Serializable isolation levels in PostgreSQL?",
        "When would you choose an unlogged table or eventual consistency over strict ACID transactions?"
      ]
    }
  },
  {
    id: "tech-q-003",
    round_type: "technical",
    company_tag: "general",
    topic: "Operating Systems & Concurrency",
    difficulty: "medium",
    question_text: "Explain the key differences between a Process and a Thread. What is a Race Condition, and how do Mutexes and Semaphores prevent data corruption in multithreaded systems?",
    rubric: {
      keywords: ["process", "thread", "address space", "context switch", "shared memory", "race condition", "mutex", "semaphore", "critical section", "deadlock"],
      followups: [
        "How does a spinlock differ from a regular mutex, and when would you prefer a spinlock in kernel programming?",
        "What is priority inversion and how does priority inheritance resolve it?"
      ]
    }
  },
  {
    id: "tech-q-004",
    round_type: "technical",
    company_tag: "amazon",
    topic: "Distributed Systems & Scalability",
    difficulty: "hard",
    question_text: "How does Consistent Hashing work in distributed key-value caches like Amazon Dynamo or Memcached? What happens when a storage node joins or leaves the ring, and how do virtual nodes prevent hot-spots?",
    rubric: {
      keywords: ["consistent hashing", "hash ring", "virtual nodes", "vnodes", "replication", "hotspot", "rebalancing", "dynamo"],
      followups: [
        "How does Dynamo handle write conflicts during network splits (vector clocks vs last-write-wins)?",
        "Explain what read repair and anti-entropy with Merkle trees do in Dynamo-style databases."
      ]
    }
  },
  {
    id: "tech-q-005",
    round_type: "technical",
    company_tag: "google",
    topic: "System Design & Memory Hierarchy",
    difficulty: "hard",
    question_text: "Walk through what happens under the hood when a cache miss occurs in CPU L1/L2 caches versus a page fault in virtual memory. How does memory locality (spatial and temporal) dictate high-performance algorithm design?",
    rubric: {
      keywords: ["cache miss", "spatial locality", "temporal locality", "page fault", "tlb", "translation lookaside buffer", "cache line", "ram"],
      followups: [
        "Why is iterating through a 2D array row-by-row substantially faster than column-by-column in C/C++?",
        "What is false sharing in multi-core multithreaded programs, and how do you align memory to prevent it?"
      ]
    }
  },
  {
    id: "tech-q-006",
    round_type: "technical",
    company_tag: "microsoft",
    topic: "Asynchronous I/O & Networking",
    difficulty: "medium",
    question_text: "Explain how an Event Loop handles non-blocking asynchronous I/O compared to thread-per-request models. Contrast epoll/kqueue with blocking socket operations, and explain how backpressure prevents server crashes.",
    rubric: {
      keywords: ["event loop", "non-blocking", "epoll", "async", "backpressure", "thread pool", "socket", "io"],
      followups: [
        "How does Node.js's libuv thread pool differ from the main single-threaded JavaScript execution context?",
        "What happens when an unhandled promise rejection occurs in high-throughput microservices?"
      ]
    }
  },
  {
    id: "tech-q-007",
    round_type: "technical",
    company_tag: "tcs",
    topic: "Core OOP & Design Patterns",
    difficulty: "easy",
    question_text: "Explain the SOLID design principles in software engineering. Provide a concrete example of the Dependency Inversion Principle (DIP) and how Dependency Injection decouples classes.",
    rubric: {
      keywords: ["solid", "single responsibility", "open closed", "liskov", "interface segregation", "dependency inversion", "coupling", "abstraction"],
      followups: [
        "What is the difference between an Abstract Factory and a Factory Method pattern?",
        "When does applying Singleton pattern become an anti-pattern in unit testing?"
      ]
    }
  },
  {
    id: "tech-q-008",
    round_type: "technical",
    company_tag: "infosys",
    topic: "Database Indexing & Query Tuning",
    difficulty: "medium",
    question_text: "How does a database query optimizer decide whether to use an Index Scan versus a Sequential Scan (Seq Scan)? Explain what an EXPLAIN ANALYZE execution plan reveals.",
    rubric: {
      keywords: ["index scan", "seq scan", "selectivity", "cost", "explain analyze", "b-tree", "statistics"],
      followups: [
        "Why does adding an index to a column with very low cardinality (e.g. Boolean Gender flag) rarely improve query performance?",
        "What is a composite index and why does the leading column order in (A, B) matter?"
      ]
    }
  }
];

// =======================================================
// --- Round 5: HR & Behavioral Questions ---
// =======================================================
export const seedHRQuestions = [
  {
    id: "hr-q-001",
    round_type: "hr",
    company_tag: "general",
    topic: "Overcoming Adversity & Technical Failure",
    difficulty: "medium",
    question_text: "Tell me about a time you worked on a challenging project and encountered a major bug, architectural failure, or missed milestone. How did you handle the situation, what action did you take, and what was the outcome?",
    rubric: {
      framework: "STAR",
      components: ["Situation", "Task", "Action", "Result"],
      sample_good_answer: "In my 6th-semester capstone project, our team built an IoT telemetry dashboard. 48 hours before presentation, the MongoDB cluster crashed under concurrent socket traffic (Situation). As backend lead, my task was to restore service and prevent data loss (Task). I analyzed query latency, instituted Redis caching for active device telemetry, and added bulk upserts (Action). The system handled 5x load with zero dropped packets and our team received the best project grade (Result)."
    }
  },
  {
    id: "hr-q-002",
    round_type: "hr",
    company_tag: "general",
    topic: "Conflict Resolution & Teamwork",
    difficulty: "medium",
    question_text: "Describe a situation where you had a significant technical disagreement with a team member or project partner. How did you communicate your viewpoint, reach an agreement, and maintain a productive working relationship?",
    rubric: {
      framework: "STAR",
      components: ["Situation", "Task", "Action", "Result"]
    }
  },
  {
    id: "hr-q-003",
    round_type: "hr",
    company_tag: "general",
    topic: "Career Vision & Company Motivation",
    difficulty: "easy",
    question_text: "Why do you want to join our organization specifically over other tech companies, and where do you envision your technical and leadership growth in the next 3 to 5 years?",
    rubric: {
      framework: "STAR",
      components: ["Company Mission Alignment", "Personal Skill Fit", "Future Contribution"]
    }
  },
  {
    id: "hr-q-004",
    round_type: "hr",
    company_tag: "amazon",
    topic: "Ownership & Bias for Action",
    difficulty: "medium",
    question_text: "Describe a situation where you identified a problem outside your formal responsibility, took ownership without waiting for instruction, and delivered a measurable outcome. What trade-offs did you make?",
    rubric: {
      framework: "STAR",
      components: ["Situation", "Task", "Action", "Result"]
    }
  },
  {
    id: "hr-q-005",
    round_type: "hr",
    company_tag: "amazon",
    topic: "Customer Obsession",
    difficulty: "medium",
    question_text: "Tell me about a project where you had to push back against a technical shortcut or team consensus because it would negatively impact the end-user experience. How did you balance user trust with delivery deadlines?",
    rubric: {
      framework: "STAR",
      components: ["Situation", "Task", "Action", "Result"]
    }
  },
  {
    id: "hr-q-006",
    round_type: "hr",
    company_tag: "google",
    topic: "Navigating Ambiguity & Curiosity",
    difficulty: "medium",
    question_text: "Give an example of a project where requirements were vague or constantly changing. How did you navigate the ambiguity, formulate hypotheses, test them, and guide the team toward clarity?",
    rubric: {
      framework: "STAR",
      components: ["Situation", "Task", "Action", "Result"]
    }
  },
  {
    id: "hr-q-007",
    round_type: "hr",
    company_tag: "microsoft",
    topic: "Constructive Feedback & Growth Mindset",
    difficulty: "easy",
    question_text: "Tell me about a time you received critical or negative feedback during a code review, presentation, or project evaluation. How did you react in the moment, and what specific steps did you take to improve?",
    rubric: {
      framework: "STAR",
      components: ["Situation", "Task", "Action", "Result"]
    }
  },
  {
    id: "hr-q-008",
    round_type: "hr",
    company_tag: "tcs",
    topic: "Adaptability & Tight Deadlines",
    difficulty: "easy",
    question_text: "Describe an experience where you had to learn an entirely new programming language, library, or framework under tight deadline pressure. How did you structure your learning and successfully complete the deliverable?",
    rubric: {
      framework: "STAR",
      components: ["Situation", "Task", "Action", "Result"]
    }
  }
];
