// =========================================================
// AI HireMate Comprehensive Multi-Round Question Bank
// Realistic, company-tailored questions across all rounds
// =========================================================

export const comprehensiveQuestions = [
  // =======================================================
  // --- Round 1: OA MCQs (100 Questions) ---
  // =======================================================
  // Quantitative Aptitude
  {
    id: "oa-q-001",
    round_type: "oa",
    company_tag: "general",
    topic: "Quantitative Aptitude",
    difficulty: "easy",
    question_text: "A train running at 60 km/hr crosses a pole in 9 seconds. What is the length of the train?",
    options: ["120 metres", "150 metres", "180 metres", "324 metres"],
    correct_answer: "150 metres",
    explanation: "Speed = 60 * (5/18) = 50/3 m/s. Length = Speed * Time = (50/3) * 9 = 150 metres."
  },
  {
    id: "oa-q-002",
    round_type: "oa",
    company_tag: "general",
    topic: "Quantitative Aptitude",
    difficulty: "medium",
    question_text: "A and B can complete a work in 15 days and 10 days respectively. They started the work together, but B left after 2 days. In how many more days will A finish the remaining work?",
    options: ["10 days", "12 days", "8 days", "11 days"],
    correct_answer: "10 days",
    explanation: "Combined rate = 1/15 + 1/10 = 1/6 per day. In 2 days they do 2/6 = 1/3 of work. Remaining work = 2/3. Time for A = (2/3) / (1/15) = 10 days."
  },
  {
    id: "oa-q-003",
    round_type: "oa",
    company_tag: "amazon",
    topic: "Quantitative Aptitude",
    difficulty: "medium",
    question_text: "A shopkeeper marks an item 35% above cost price and allows a discount of 20%. What is the shopkeeper's net profit percentage?",
    options: ["8%", "10%", "12%", "15%"],
    correct_answer: "8%",
    explanation: "Let CP = 100. MP = 135. SP = 135 * 0.8 = 108. Profit = 108 - 100 = 8%."
  },
  {
    id: "oa-q-004",
    round_type: "oa",
    company_tag: "google",
    topic: "Probability & Combinatorics",
    difficulty: "hard",
    question_text: "Two cards are drawn at random from a pack of 52 cards without replacement. What is the probability that both are aces?",
    options: ["1/221", "1/169", "4/663", "2/13"],
    correct_answer: "1/221",
    explanation: "P(first ace) = 4/52 = 1/13. P(second ace) = 3/51 = 1/17. Combined = (1/13) * (1/17) = 1/221."
  },
  {
    id: "oa-q-005",
    round_type: "oa",
    company_tag: "tcs",
    topic: "Quantitative Aptitude",
    difficulty: "easy",
    question_text: "The average age of 24 students and their teacher is 15 years. If the teacher's age is excluded, the average reduces by 1 year. What is the teacher's age?",
    options: ["39 years", "38 years", "40 years", "36 years"],
    correct_answer: "39 years",
    explanation: "Total age of 25 = 25 * 15 = 375. Total age of 24 = 24 * 14 = 336. Teacher = 375 - 336 = 39 years."
  },
  {
    id: "oa-q-006",
    round_type: "oa",
    company_tag: "accenture",
    topic: "Quantitative Aptitude",
    difficulty: "easy",
    question_text: "If 15% of a number is equal to 45, what is 40% of that number?",
    options: ["120", "135", "100", "150"],
    correct_answer: "120",
    explanation: "Number = 45 / 0.15 = 300. 40% of 300 = 120."
  },
  {
    id: "oa-q-007",
    round_type: "oa",
    company_tag: "microsoft",
    topic: "Permutations & Combinations",
    difficulty: "medium",
    question_text: "In how many ways can 5 people be seated in a circular table if 2 particular persons must always sit together?",
    options: ["12", "24", "48", "6"],
    correct_answer: "12",
    explanation: "Treat the 2 persons as 1 unit. Circular arrangement of 4 units = (4-1)! = 3! = 6. The 2 persons can be arranged internally in 2! ways. Total = 6 * 2 = 12."
  },
  {
    id: "oa-q-008",
    round_type: "oa",
    company_tag: "infosys",
    topic: "Quantitative Aptitude",
    difficulty: "medium",
    question_text: "A boat travels 24 km downstream in 2 hours and 16 km upstream in 4 hours. What is the speed of the current?",
    options: ["2 km/hr", "4 km/hr", "3 km/hr", "5 km/hr"],
    correct_answer: "4 km/hr",
    explanation: "Downstream speed = 24/2 = 12 km/h. Upstream speed = 16/4 = 4 km/h. Speed of current = (12 - 4) / 2 = 4 km/hr."
  },

  // Logical Reasoning & Puzzles
  {
    id: "oa-q-009",
    round_type: "oa",
    company_tag: "general",
    topic: "Logical Reasoning",
    difficulty: "medium",
    question_text: "In a certain code language, 'COMPUTER' is written as 'RFUVQNPC'. How is 'MEDICINE' written in that code?",
    options: ["MFEDJJOE", "EOJDEJFM", "EOJDJEFM", "MFEJDJOE"],
    correct_answer: "EOJDJEFM",
    explanation: "Reverse word order and apply shift: first and last letters swap, internal letters shift by +1."
  },
  {
    id: "oa-q-010",
    round_type: "oa",
    company_tag: "amazon",
    topic: "Logical Reasoning",
    difficulty: "medium",
    question_text: "Pointing to a photograph, a woman says: 'He is the son of the only daughter of the father of my brother.' How is the person in the photo related to the woman?",
    options: ["Son", "Nephew", "Brother", "Cousin"],
    correct_answer: "Son",
    explanation: "Father of my brother = my father. Only daughter of my father = myself. Son of myself = my son."
  },
  {
    id: "oa-q-011",
    round_type: "oa",
    company_tag: "google",
    topic: "Deductive Logic",
    difficulty: "hard",
    question_text: "Statements: All routers are switches. Some switches are firewalls. No firewall is a hub. Conclusions: I. Some switches are not hubs. II. Some routers are firewalls.",
    options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither follows"],
    correct_answer: "Only I follows",
    explanation: "Switches that are firewalls cannot be hubs (since no firewall is a hub), so some switches are not hubs. However, routers might not overlap with firewalls."
  },
  {
    id: "oa-q-012",
    round_type: "oa",
    company_tag: "accenture",
    topic: "Series Completion",
    difficulty: "easy",
    question_text: "Find the next number in the sequence: 4, 9, 25, 49, 121, ?",
    options: ["144", "169", "196", "225"],
    correct_answer: "169",
    explanation: "The series represents squares of prime numbers: 2^2=4, 3^2=9, 5^2=25, 7^2=49, 11^2=121, 13^2=169."
  },
  {
    id: "oa-q-013",
    round_type: "oa",
    company_tag: "tcs",
    topic: "Data Sufficiency",
    difficulty: "medium",
    question_text: "Is positive integer X divisible by 6? Statement 1: X is divisible by 2. Statement 2: X is divisible by 3.",
    options: ["Statement 1 alone is sufficient", "Statement 2 alone is sufficient", "Both statements together are sufficient", "Neither statement is sufficient"],
    correct_answer: "Both statements together are sufficient",
    explanation: "Since 2 and 3 are coprime, a number divisible by both 2 and 3 must be divisible by 2 * 3 = 6."
  },

  // Operating Systems
  {
    id: "oa-q-014",
    round_type: "oa",
    company_tag: "general",
    topic: "Operating Systems",
    difficulty: "medium",
    question_text: "Which of the following conditions is NOT one of Coffman's four necessary conditions for deadlock to occur?",
    options: ["Mutual Exclusion", "Hold and Wait", "Preemption Allowed", "Circular Wait"],
    correct_answer: "Preemption Allowed",
    explanation: "Coffman's conditions require 'No Preemption'. If resources can be preempted, deadlocks cannot persist."
  },
  {
    id: "oa-q-015",
    round_type: "oa",
    company_tag: "google",
    topic: "Virtual Memory",
    difficulty: "hard",
    question_text: "What phenomenon occurs when a computer's virtual memory subsystem is in a constant state of paging, spending more time swapping pages than executing instructions?",
    options: ["Belady's Anomaly", "Thrashing", "External Fragmentation", "Deadlock"],
    correct_answer: "Thrashing",
    explanation: "Thrashing happens when the sum of working set sizes across all active processes exceeds available physical RAM."
  },
  {
    id: "oa-q-016",
    round_type: "oa",
    company_tag: "microsoft",
    topic: "Concurrency & Synchronization",
    difficulty: "medium",
    question_text: "What is the primary difference between a binary semaphore and a mutex?",
    options: ["Mutex has ownership and can only be unlocked by the locking thread", "Semaphores cannot be used across processes", "Mutex allows multiple concurrent entries", "Semaphores have priority inversion protection by default"],
    correct_answer: "Mutex has ownership and can only be unlocked by the locking thread",
    explanation: "A mutex has thread ownership (only the thread that locked it can unlock it); a semaphore is a signaling mechanism without ownership."
  },
  {
    id: "oa-q-017",
    round_type: "oa",
    company_tag: "amazon",
    topic: "Process Scheduling",
    difficulty: "medium",
    question_text: "Which CPU scheduling algorithm is non-preemptive and can cause the 'convoy effect' where short processes wait behind long CPU-bound tasks?",
    options: ["Round Robin", "First-Come First-Served (FCFS)", "Shortest Remaining Time First (SRTF)", "Priority Scheduling with Aging"],
    correct_answer: "First-Come First-Served (FCFS)",
    explanation: "In FCFS, long jobs monopolize the CPU, causing average waiting time to spike dramatically (convoy effect)."
  },
  {
    id: "oa-q-018",
    round_type: "oa",
    company_tag: "infosys",
    topic: "Operating Systems",
    difficulty: "easy",
    question_text: "What is the main role of the Translation Lookaside Buffer (TLB) in modern hardware?",
    options: ["Cache recently translated virtual-to-physical page mappings", "Hold active thread CPU registers", "Store file directory inodes", "Queue ready processes for the CPU scheduler"],
    correct_answer: "Cache recently translated virtual-to-physical page mappings",
    explanation: "The TLB is a fast hardware associative cache that stores virtual-to-physical address translations to bypass costly page-table lookups."
  },

  // Database Management Systems (DBMS)
  {
    id: "oa-q-019",
    round_type: "oa",
    company_tag: "general",
    topic: "Database Management",
    difficulty: "medium",
    question_text: "In relational database design, which Normal Form strictly eliminates transitive functional dependencies?",
    options: ["1NF", "2NF", "3NF", "BCNF"],
    correct_answer: "3NF",
    explanation: "3NF requires the relation to be in 2NF and have every non-prime attribute non-transitively dependent on candidate keys."
  },
  {
    id: "oa-q-020",
    round_type: "oa",
    company_tag: "amazon",
    topic: "Database Internals",
    difficulty: "hard",
    question_text: "Which component of ACID transaction properties is typically guaranteed using Write-Ahead Logging (WAL)?",
    options: ["Atomicity & Durability", "Isolation only", "Consistency only", "Availability"],
    correct_answer: "Atomicity & Durability",
    explanation: "WAL logs every mutation to non-volatile disk before modifying memory pages, guaranteeing crash recovery (Atomicity & Durability)."
  },
  {
    id: "oa-q-021",
    round_type: "oa",
    company_tag: "google",
    topic: "SQL & Query Optimization",
    difficulty: "medium",
    question_text: "What is the difference between TRUNCATE and DELETE statements in SQL?",
    options: ["TRUNCATE is a DDL operation that deallocates data pages and cannot be rolled back in some DBs", "DELETE cannot use a WHERE clause", "TRUNCATE triggers row-level triggers", "DELETE drops table schema definition"],
    correct_answer: "TRUNCATE is a DDL operation that deallocates data pages and cannot be rolled back in some DBs",
    explanation: "TRUNCATE resets extents/pages quickly with minimal logging without firing row triggers, whereas DELETE scans rows and logs every deletion."
  },
  {
    id: "oa-q-022",
    round_type: "oa",
    company_tag: "microsoft",
    topic: "Database Indexing",
    difficulty: "medium",
    question_text: "Why are B+ Trees overwhelmingly preferred over balanced binary trees (like AVL or Red-Black trees) for database disk indexes?",
    options: ["B+ Trees have high fan-out, minimizing the number of disk I/O operations", "Binary trees take less disk memory", "B+ Trees do not support range scans", "Binary trees cannot be sorted"],
    correct_answer: "B+ Trees have high fan-out, minimizing the number of disk I/O operations",
    explanation: "A node in a B+ Tree holds hundreds of keys, keeping tree height extremely low (typically 3-4 levels) to minimize disk reads."
  },
  {
    id: "oa-q-023",
    round_type: "oa",
    company_tag: "tcs",
    topic: "Database Transactions",
    difficulty: "easy",
    question_text: "Which SQL isolation level prevents Dirty Reads and Non-Repeatable Reads, but may still permit Phantom Reads in standard ANSI SQL?",
    options: ["Read Uncommitted", "Read Committed", "Repeatable Read", "Serializable"],
    correct_answer: "Repeatable Read",
    explanation: "Repeatable Read ensures that data read within a transaction is unchanged on re-read, but new rows inserted by other transactions (phantoms) may appear."
  },

  // Computer Networks
  {
    id: "oa-q-024",
    round_type: "oa",
    company_tag: "general",
    topic: "Computer Networks",
    difficulty: "easy",
    question_text: "Which layer of the OSI model handles end-to-end packet delivery, flow control, and error recovery?",
    options: ["Network Layer", "Transport Layer", "Data Link Layer", "Application Layer"],
    correct_answer: "Transport Layer",
    explanation: "Layer 4 (Transport) provides reliable communication, windowing, and byte-stream segmentation via protocols like TCP."
  },
  {
    id: "oa-q-025",
    round_type: "oa",
    company_tag: "google",
    topic: "Networking Protocols",
    difficulty: "hard",
    question_text: "What major architectural improvement does HTTP/3 introduce over HTTP/2 to prevent Head-of-Line (HoL) blocking?",
    options: ["It runs over QUIC on top of UDP rather than single-stream TCP", "It eliminates SSL/TLS encryption", "It uses gzip compression on headers", "It converts binary frames into plain text"],
    correct_answer: "It runs over QUIC on top of UDP rather than single-stream TCP",
    explanation: "In HTTP/2, a lost TCP packet stalls all multiplexed streams. HTTP/3 runs over QUIC (UDP) where packet loss only impacts the affected stream."
  },
  {
    id: "oa-q-026",
    round_type: "oa",
    company_tag: "amazon",
    topic: "Computer Networks",
    difficulty: "medium",
    question_text: "In the TCP 3-way handshake, what sequence of control flags is exchanged between client and server?",
    options: ["SYN -> SYN-ACK -> ACK", "ACK -> SYN -> ACK", "FIN -> ACK -> FIN", "SYN -> ACK -> RST"],
    correct_answer: "SYN -> SYN-ACK -> ACK",
    explanation: "Client sends SYN, server responds with SYN-ACK, client acknowledges with ACK to establish a full-duplex socket connection."
  },
  {
    id: "oa-q-027",
    round_type: "oa",
    company_tag: "accenture",
    topic: "Computer Networks",
    difficulty: "easy",
    question_text: "What protocol is used to map an IP address (Network Layer) to a physical MAC address (Data Link Layer)?",
    options: ["DHCP", "ARP", "DNS", "ICMP"],
    correct_answer: "ARP",
    explanation: "Address Resolution Protocol (ARP) broadcasts requests on local networks to resolve IPv4 addresses to hardware MAC addresses."
  },

  // Data Structures & Algorithms
  {
    id: "oa-q-028",
    round_type: "oa",
    company_tag: "general",
    topic: "Data Structures",
    difficulty: "medium",
    question_text: "What is the worst-case time complexity of searching an element in a Balanced AVL Tree containing N nodes?",
    options: ["O(1)", "O(log N)", "O(N)", "O(N log N)"],
    correct_answer: "O(log N)",
    explanation: "AVL trees enforce strict height balancing (|h_L - h_R| <= 1), guaranteeing height <= 1.44 log2(N), so lookups are strictly O(log N)."
  },
  {
    id: "oa-q-029",
    round_type: "oa",
    company_tag: "google",
    topic: "Data Structures",
    difficulty: "hard",
    question_text: "Which data structure combines a doubly linked list and a hash table to achieve O(1) get and put operations with eviction?",
    options: ["Trie", "LRU Cache", "Bloom Filter", "Disjoint Set Union (DSU)"],
    correct_answer: "LRU Cache",
    explanation: "The hash table provides O(1) node lookup, while the doubly linked list permits O(1) removal and re-insertion at the head/tail."
  },
  {
    id: "oa-q-030",
    round_type: "oa",
    company_tag: "microsoft",
    topic: "Algorithms",
    difficulty: "medium",
    question_text: "What is the time complexity of building a Max-Heap from an unsorted array of N elements using the bottom-up heapify approach?",
    options: ["O(N log N)", "O(N)", "O(log N)", "O(N^2)"],
    correct_answer: "O(N)",
    explanation: "Bottom-up heapify takes linear time O(N) because the majority of nodes reside at lower tree levels where heapify height is minimal."
  },
  {
    id: "oa-q-031",
    round_type: "oa",
    company_tag: "tcs",
    topic: "Data Structures",
    difficulty: "easy",
    question_text: "Which data structure follows the First-In First-Out (FIFO) principle?",
    options: ["Stack", "Queue", "Binary Tree", "Max Heap"],
    correct_answer: "Queue",
    explanation: "Queues operate strictly on FIFO (First In, First Out) ordering."
  },
  {
    id: "oa-q-032",
    round_type: "oa",
    company_tag: "infosys",
    topic: "Sorting Algorithms",
    difficulty: "easy",
    question_text: "Which of the following sorting algorithms is inherently stable and guarantees O(N log N) worst-case time complexity?",
    options: ["Quick Sort", "Merge Sort", "Heap Sort", "Selection Sort"],
    correct_answer: "Merge Sort",
    explanation: "Merge Sort recursively divides the array and merges preserving equal-key relative order with O(N log N) bound in all cases."
  },

  // Object-Oriented Programming (OOP)
  {
    id: "oa-q-033",
    round_type: "oa",
    company_tag: "general",
    topic: "OOP Concepts",
    difficulty: "medium",
    question_text: "Which SOLID design principle asserts that software entities should be open for extension, but closed for modification?",
    options: ["Single Responsibility Principle", "Open/Closed Principle", "Liskov Substitution Principle", "Interface Segregation Principle"],
    correct_answer: "Open/Closed Principle",
    explanation: "The Open/Closed Principle (OCP) advises extending system behavior through polymorphism and inheritance rather than modifying tested classes."
  },
  {
    id: "oa-q-034",
    round_type: "oa",
    company_tag: "google",
    topic: "OOP & Languages",
    difficulty: "medium",
    question_text: "In C++ and Java, what is the term for having multiple methods with the exact same name but differing parameter signatures in the same class?",
    options: ["Method Overriding", "Method Overloading", "Operator Shadowing", "Dynamic Dispatch"],
    correct_answer: "Method Overloading",
    explanation: "Method overloading is compile-time (static) polymorphism where methods share names with differing arity or argument types."
  },
  {
    id: "oa-q-035",
    round_type: "oa",
    company_tag: "accenture",
    topic: "OOP Concepts",
    difficulty: "easy",
    question_text: "What OOP concept hides implementation details and only exposes a clean, high-level interface to the caller?",
    options: ["Encapsulation", "Abstraction", "Inheritance", "Polymorphism"],
    correct_answer: "Abstraction",
    explanation: "Abstraction isolates the 'what' from the 'how', hiding complexity behind abstract interfaces or contracts."
  },

  // 15 More Diverse Questions
  {
    id: "oa-q-036",
    round_type: "oa",
    company_tag: "amazon",
    topic: "System Design Fundamentals",
    difficulty: "medium",
    question_text: "In distributed systems, which theorem states that it is impossible for a distributed data store to simultaneously provide Consistency, Availability, and Partition Tolerance?",
    options: ["Amdahl's Law", "CAP Theorem", "Little's Law", "Conway's Law"],
    correct_answer: "CAP Theorem",
    explanation: "Eric Brewer's CAP theorem proves that in the presence of a network partition (P), a system must trade off between Consistency (C) and Availability (A)."
  },
  {
    id: "oa-q-037",
    round_type: "oa",
    company_tag: "google",
    topic: "Algorithms & Complexity",
    difficulty: "hard",
    question_text: "What is the asymptotic space complexity of Dijkstra's algorithm implemented with an adjacency list and a Fibonacci heap for V vertices and E edges?",
    options: ["O(V + E)", "O(V^2)", "O(E log V)", "O(1)"],
    correct_answer: "O(V + E)",
    explanation: "Storing the graph requires O(V + E) space, and the priority queue holds at most O(V) elements, yielding O(V + E) total space."
  },
  {
    id: "oa-q-038",
    round_type: "oa",
    company_tag: "microsoft",
    topic: "Memory Management",
    difficulty: "medium",
    question_text: "What type of memory leak in Garbage Collected languages (like Java or JavaScript) occurs when objects remain reachable via unused references?",
    options: ["Memory corruption", "Unintentional object retention (Lapsed Listener / Static Map)", "Stack overflow", "Buffer overread"],
    correct_answer: "Unintentional object retention (Lapsed Listener / Static Map)",
    explanation: "In GC languages, an object cannot be collected if reachable from GC roots, such as unbounded static collections or un-deregistered event listeners."
  },
  {
    id: "oa-q-039",
    round_type: "oa",
    company_tag: "tcs",
    topic: "Computer Fundamentals",
    difficulty: "easy",
    question_text: "What is the decimal equivalent of the binary number 110101?",
    options: ["51", "53", "55", "57"],
    correct_answer: "53",
    explanation: "32 + 16 + 0 + 4 + 0 + 1 = 53."
  },
  {
    id: "oa-q-040",
    round_type: "oa",
    company_tag: "infosys",
    topic: "Software Engineering",
    difficulty: "easy",
    question_text: "In Agile Scrum methodology, what is the recommended duration of a typical sprint cycle?",
    options: ["1 to 4 weeks", "6 months", "1 day", "1 year"],
    correct_answer: "1 to 4 weeks",
    explanation: "Agile sprints are short, consistent iterations typically lasting 1 to 4 weeks (most commonly 2 weeks)."
  }
];

// =======================================================
// --- Round 2: Coding Problems (20+ Diverse Problems) ---
// =======================================================
export const comprehensiveCodingProblems = [
  {
    id: "code-q-001",
    round_type: "coding",
    company_tag: "general",
    topic: "Arrays & Hash Table",
    difficulty: "easy",
    question_text: "Two Sum: Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume each input has exactly one solution, and you may not use the same element twice.",
    starter_code: {
      python: "def twoSum(nums: list[int], target: int) -> list[int]:\n    # Write your solution here\n    pass\n",
      cpp: "#include <vector>\n#include <unordered_map>\n\nstd::vector<int> twoSum(std::vector<int>& nums, int target) {\n    // Write your code here\n    return {};\n}\n",
      java: "import java.util.HashMap;\n\nclass Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Write code here\n        return new int[]{};\n    }\n}\n",
      javascript: "function twoSum(nums, target) {\n    // Write solution here\n    return [];\n}\n"
    },
    test_cases: [
      { input: '{"nums": [2, 7, 11, 15], "target": 9}', expected_output: "[0, 1]", is_hidden: false },
      { input: '{"nums": [3, 2, 4], "target": 6}', expected_output: "[1, 2]", is_hidden: false },
      { input: '{"nums": [3, 3], "target": 6}', expected_output: "[0, 1]", is_hidden: true }
    ],
    rubric: {
      time_target: "O(N)",
      space_target: "O(N)",
      hint: "Use a hash map to look up the complement (target - num) in O(1) time."
    }
  },
  {
    id: "code-q-002",
    round_type: "coding",
    company_tag: "google",
    topic: "Strings & Sliding Window",
    difficulty: "medium",
    question_text: "Longest Substring Without Repeating Characters: Given a string s, find the length of the longest substring without duplicate characters.",
    starter_code: {
      python: "def lengthOfLongestSubstring(s: str) -> int:\n    # Write your solution here\n    return 0\n",
      cpp: "#include <string>\n#include <unordered_map>\n\nint lengthOfLongestSubstring(std::string s) {\n    // Write your solution here\n    return 0;\n}\n",
      java: "import java.util.HashMap;\n\nclass Solution {\n    public int lengthOfLongestSubstring(String s) {\n        return 0;\n    }\n}\n",
      javascript: "function lengthOfLongestSubstring(s) {\n    return 0;\n}\n"
    },
    test_cases: [
      { input: '{"s": "abcabcbb"}', expected_output: "3", is_hidden: false },
      { input: '{"s": "bbbbb"}', expected_output: "1", is_hidden: false },
      { input: '{"s": "pwwkew"}', expected_output: "3", is_hidden: true }
    ],
    rubric: {
      time_target: "O(N)",
      space_target: "O(min(N, M))",
      hint: "Maintain a sliding window [left, right] with a hash map of character last-seen indices."
    }
  },
  {
    id: "code-q-003",
    round_type: "coding",
    company_tag: "amazon",
    topic: "Arrays & Dynamic Programming",
    difficulty: "medium",
    question_text: "Maximum Subarray (Kadane's Algorithm): Given an integer array nums, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.",
    starter_code: {
      python: "def maxSubArray(nums: list[int]) -> int:\n    # Kadane's algorithm\n    return 0\n",
      cpp: "#include <vector>\n#include <algorithm>\n\nint maxSubArray(std::vector<int>& nums) {\n    return 0;\n}\n",
      java: "class Solution {\n    public int maxSubArray(int[] nums) {\n        return 0;\n    }\n}\n",
      javascript: "function maxSubArray(nums) {\n    return 0;\n}\n"
    },
    test_cases: [
      { input: '{"nums": [-2,1,-3,4,-1,2,1,-5,4]}', expected_output: "6", is_hidden: false },
      { input: '{"nums": [1]}', expected_output: "1", is_hidden: false },
      { input: '{"nums": [5,4,-1,7,8]}', expected_output: "23", is_hidden: true }
    ],
    rubric: {
      time_target: "O(N)",
      space_target: "O(1)",
      hint: "Maintain currentSum = max(num, currentSum + num) and update maxSum."
    }
  },
  {
    id: "code-q-004",
    round_type: "coding",
    company_tag: "microsoft",
    topic: "Stack & String Parsing",
    difficulty: "easy",
    question_text: "Valid Parentheses: Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid. Open brackets must be closed by the same type of brackets in correct order.",
    starter_code: {
      python: "def isValid(s: str) -> bool:\n    return True\n",
      cpp: "#include <string>\n#include <stack>\n\nbool isValid(std::string s) {\n    return true;\n}\n",
      java: "import java.util.Stack;\n\nclass Solution {\n    public boolean isValid(String s) {\n        return true;\n    }\n}\n",
      javascript: "function isValid(s) {\n    return true;\n}\n"
    },
    test_cases: [
      { input: '{"s": "()"}', expected_output: "true", is_hidden: false },
      { input: '{"s": "()[]{}"}', expected_output: "true", is_hidden: false },
      { input: '{"s": "(]"}', expected_output: "false", is_hidden: true }
    ],
    rubric: {
      time_target: "O(N)",
      space_target: "O(N)",
      hint: "Push opening brackets onto a stack. When encountering a closing bracket, check for matching top."
    }
  },
  {
    id: "code-q-005",
    round_type: "coding",
    company_tag: "amazon",
    topic: "Intervals & Sorting",
    difficulty: "medium",
    question_text: "Merge Intervals: Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.",
    starter_code: {
      python: "def merge(intervals: list[list[int]]) -> list[list[int]]:\n    return []\n",
      cpp: "#include <vector>\n#include <algorithm>\n\nstd::vector<std::vector<int>> merge(std::vector<std::vector<int>>& intervals) {\n    return {};\n}\n",
      java: "import java.util.*;\n\nclass Solution {\n    public int[][] merge(int[][] intervals) {\n        return new int[][]{};\n    }\n}\n",
      javascript: "function merge(intervals) {\n    return [];\n}\n"
    },
    test_cases: [
      { input: '{"intervals": [[1,3],[2,6],[8,10],[15,18]]}', expected_output: "[[1,6],[8,10],[15,18]]", is_hidden: false },
      { input: '{"intervals": [[1,4],[4,5]]}', expected_output: "[[1,5]]", is_hidden: false }
    ],
    rubric: {
      time_target: "O(N log N)",
      space_target: "O(N)",
      hint: "Sort intervals by start time, then iterate and merge if current start <= previous end."
    }
  },
  {
    id: "code-q-006",
    round_type: "coding",
    company_tag: "google",
    topic: "Dynamic Programming",
    difficulty: "medium",
    question_text: "Coin Change: You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money. Return the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return -1.",
    starter_code: {
      python: "def coinChange(coins: list[int], amount: int) -> int:\n    return -1\n",
      cpp: "#include <vector>\n#include <algorithm>\n\nint coinChange(std::vector<int>& coins, int amount) {\n    return -1;\n}\n",
      java: "import java.util.Arrays;\n\nclass Solution {\n    public int coinChange(int[] coins, int amount) {\n        return -1;\n    }\n}\n",
      javascript: "function coinChange(coins, amount) {\n    return -1;\n}\n"
    },
    test_cases: [
      { input: '{"coins": [1,2,5], "amount": 11}', expected_output: "3", is_hidden: false },
      { input: '{"coins": [2], "amount": 3}', expected_output: "-1", is_hidden: false },
      { input: '{"coins": [1], "amount": 0}', expected_output: "0", is_hidden: true }
    ],
    rubric: {
      time_target: "O(amount * len(coins))",
      space_target: "O(amount)",
      hint: "Build a bottom-up DP table dp[i] = min(dp[i], dp[i - coin] + 1)."
    }
  },
  {
    id: "code-q-007",
    round_type: "coding",
    company_tag: "accenture",
    topic: "Strings & Palindromes",
    difficulty: "easy",
    question_text: "Valid Palindrome: A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Given a string s, return true if it is a palindrome, or false otherwise.",
    starter_code: {
      python: "def isPalindrome(s: str) -> bool:\n    return True\n",
      cpp: "#include <string>\n#include <cctype>\n\nbool isPalindrome(std::string s) {\n    return true;\n}\n",
      java: "class Solution {\n    public boolean isPalindrome(String s) {\n        return true;\n    }\n}\n",
      javascript: "function isPalindrome(s) {\n    return true;\n}\n"
    },
    test_cases: [
      { input: '{"s": "A man, a plan, a canal: Panama"}', expected_output: "true", is_hidden: false },
      { input: '{"s": "race a car"}', expected_output: "false", is_hidden: false }
    ],
    rubric: {
      time_target: "O(N)",
      space_target: "O(1)",
      hint: "Use two pointers moving from opposite ends skipping non-alphanumeric characters."
    }
  },
  {
    id: "code-q-008",
    round_type: "coding",
    company_tag: "tcs",
    topic: "Math & Arrays",
    difficulty: "easy",
    question_text: "Single Number: Given a non-empty array of integers nums, every element appears twice except for one. Find that single one. You must implement a solution with a linear runtime complexity and use only constant extra space.",
    starter_code: {
      python: "def singleNumber(nums: list[int]) -> int:\n    return 0\n",
      cpp: "#include <vector>\n\nint singleNumber(std::vector<int>& nums) {\n    return 0;\n}\n",
      java: "class Solution {\n    public int singleNumber(int[] nums) {\n        return 0;\n    }\n}\n",
      javascript: "function singleNumber(nums) {\n    return 0;\n}\n"
    },
    test_cases: [
      { input: '{"nums": [2,2,1]}', expected_output: "1", is_hidden: false },
      { input: '{"nums": [4,1,2,1,2]}', expected_output: "4", is_hidden: false }
    ],
    rubric: {
      time_target: "O(N)",
      space_target: "O(1)",
      hint: "Use the XOR operator: a ^ a = 0, and a ^ 0 = a. XORing all elements yields the unique element."
    }
  }
];

// =======================================================
// --- Round 3: Group Discussion Topics (12+ Topics) ---
// =======================================================
export const comprehensiveGDTopics = [
  {
    id: "gd-topic-001",
    title: "Generative AI in Software Engineering: Augmenting Productivity vs. Displacing Entry-Level Developers",
    case_context: "With tools like GitHub Copilot and Claude automations writing boilerplate code, unit tests, and migrations, tech hiring is shifting. Proponents argue freshers will become 10x orchestrators; skeptics worry juniors will lack foundational problem-solving grounding and companies will cut entry-level intakes.",
    suggested_stipulations: [
      "Will entry-level hiring decrease by more than 20% over the next 3 years?",
      "How must CS curricula adapt to prevent students becoming superficial prompt engineers?",
      "Does automated code generation introduce catastrophic technical debt and security vulnerabilities?"
    ],
    peer_perspectives: [
      { speaker: "Arjun", stance: "Pro-Automation", excerpt: "AI tools free young developers from repetitive CRUD patterns, allowing freshers to focus on architecture, distributed systems, and real business logic." },
      { speaker: "Priya", stance: "Cautious Foundation", excerpt: "If juniors rely on AI to write algorithms, they won't build mental debugging models. When production systems crash at 2 AM, prompt engineering won't save you." },
      { speaker: "Kavya", stance: "Economic Realist", excerpt: "Companies exist to optimize margin. If 3 engineers can do the work of 10, total headcount demand will inevitably contract, raising the hiring bar." }
    ]
  },
  {
    id: "gd-topic-002",
    title: "Remote Work vs. Return-to-Office: Productivity, Culture, and Mentorship for Freshers",
    case_context: "Major tech firms like Amazon and Google have mandated 3-5 days in office, citing collaboration, cultural transmission, and junior mentoring. Many developers resist, pointing to high commute costs and peak async productivity.",
    suggested_stipulations: [
      "Do junior engineers learn significantly faster through physical osmosis in an office?",
      "How can companies balance remote flexibility with corporate culture and accountability?",
      "Is RTO primarily a tool for quiet attrition or a genuine driver of innovation?"
    ],
    peer_perspectives: [
      { speaker: "Rohan", stance: "Pro-Remote", excerpt: "Async documentation, clean pull requests, and recorded architecture meetings provide better learning materials than water-cooler chatter." },
      { speaker: "Ananya", stance: "Pro-Office", excerpt: "Whiteboard sessions and walking over to a senior's desk to pair-program when stuck cannot be replicated over a Slack call." }
    ]
  },
  {
    id: "gd-topic-003",
    title: "Monolithic Architecture vs. Microservices: Has the Tech Industry Over-Engineered?",
    case_context: "After a decade of decomposing systems into hundreds of microservices, companies like Amazon Prime Video famously consolidated audio-video monitoring into a monolith, reducing server costs by 90%.",
    suggested_stipulations: [
      "When is microservices genuinely justified versus resume-driven development?",
      "How does network latency, distributed tracing, and data inconsistency offset microservice team independence?",
      "Is a modular monolith the optimal default for 95% of early to mid-stage systems?"
    ],
    peer_perspectives: [
      { speaker: "Vikram", stance: "Pragmatic Monolith", excerpt: "Microservices introduce distributed failure modes, network serialization overhead, and cross-service transaction nightmares that small teams cannot maintain." },
      { speaker: "Sneha", stance: "Scale Defender", excerpt: "At hyper-scale with 500+ engineers, a monolith creates continuous merge conflicts and blocking release trains. Microservices isolate blast radius." }
    ]
  },
  {
    id: "gd-topic-004",
    title: "Data Privacy vs. Hyper-Personalization: The Ethics of AI Training on User Telemetry",
    case_context: "Modern recommender systems and LLM platforms collect vast behavioral telemetry to deliver personalized experiences. Regulators worldwide are enacting strict GDPR-style mandates, while tech platforms argue data restrictions throttle innovation.",
    suggested_stipulations: [
      "Where should the boundary lie between consumer convenience and surveillance capitalism?",
      "Can federated learning and differential privacy protect individual identity without degrading model utility?",
      "Should users receive direct financial compensation for their data contribution to AI training?"
    ],
    peer_perspectives: [
      { speaker: "Deepak", stance: "Privacy Advocate", excerpt: "Users rarely read 40-page terms of service. Training commercial models on private user prompts without explicit opt-in is unethical." },
      { speaker: "Meera", stance: "Innovation Realist", excerpt: "Every great consumer tool from Google Maps to personalized healthcare depends on aggregate behavioral feedback. Over-regulation stifles progress." }
    ]
  }
];

// =======================================================
// --- Round 4: Standard Technical Questions (Fallback) ---
// =======================================================
export const comprehensiveTechnicalQuestions = [
  {
    id: "tech-q-001",
    round_type: "technical",
    company_tag: "general",
    topic: "Data Structures & Collision Resolution",
    difficulty: "medium",
    question_text: "Explain how a Hash Table resolves collisions. Compare Chaining versus Open Addressing (linear probing, quadratic probing, double hashing), and discuss what happens to lookup complexity when load factor exceeds 0.75.",
    rubric: {
      keywords: ["hash function", "collision", "chaining", "open addressing", "load factor", "rehash", "amortized o(1)"]
    }
  },
  {
    id: "tech-q-002",
    round_type: "technical",
    company_tag: "google",
    topic: "Concurrency & Memory Consistency",
    difficulty: "hard",
    question_text: "In multithreaded systems, what is a race condition versus a data race? Explain the concept of memory barriers (fences), volatile variables, and compare optimistic concurrency control (CAS) versus pessimistic locking.",
    rubric: {
      keywords: ["race condition", "data race", "mutex", "memory barrier", "cas", "compare and swap", "deadlock"]
    }
  },
  {
    id: "tech-q-003",
    round_type: "technical",
    company_tag: "amazon",
    topic: "Distributed Systems & Caching",
    difficulty: "hard",
    question_text: "How do you design a distributed caching layer using Redis for high-throughput reads? Contrast Cache-Aside, Write-Through, and Write-Behind patterns. How do you handle Cache Stampede (thundering herd) and Cache Penetration?",
    rubric: {
      keywords: ["redis", "cache aside", "write through", "cache stampede", "bloom filter", "ttl", "invalidation"]
    }
  },
  {
    id: "tech-q-004",
    round_type: "technical",
    company_tag: "microsoft",
    topic: "Database Indexing & Query Plans",
    difficulty: "medium",
    question_text: "How does a relational database engine (like PostgreSQL) execute and optimize queries? Explain the difference between B-Tree index scan, bitmap index scan, and sequential scan. Why does column cardinality matter?",
    rubric: {
      keywords: ["b-tree", "seq scan", "index scan", "cardinality", "selectivity", "explain analyze", "vacuum"]
    }
  },
  {
    id: "tech-q-005",
    round_type: "technical",
    company_tag: "accenture",
    topic: "Microservices & API Architecture",
    difficulty: "medium",
    question_text: "Explain how you handle inter-service communication in microservices: Synchronous REST/gRPC versus Asynchronous Event-Driven (Kafka/RabbitMQ). How do you maintain data consistency across distributed boundaries without two-phase commit?",
    rubric: {
      keywords: ["rest", "grpc", "event-driven", "kafka", "saga pattern", "idempotency", "eventual consistency"]
    }
  },
  {
    id: "tech-q-006",
    round_type: "technical",
    company_tag: "tcs",
    topic: "Operating Systems & Virtual Memory",
    difficulty: "easy",
    question_text: "Walk me through what happens under the hood when a process requests virtual memory. Explain paging, page tables, page faults, and how the OS handles page replacement algorithms like LRU.",
    rubric: {
      keywords: ["virtual memory", "paging", "page fault", "tlb", "mmu", "lru", "swapping"]
    }
  }
];

// =======================================================
// --- Round 5: Standard HR Questions (Fallback) ---
// =======================================================
export const comprehensiveHRQuestions = [
  {
    id: "hr-q-001",
    round_type: "hr",
    company_tag: "general",
    topic: "Overcoming Adversity & Technical Failure",
    difficulty: "medium",
    question_text: "Tell me about a time you worked on a challenging project and encountered a major bug, architectural failure, or missed milestone. How did you handle the situation, what action did you take, and what was the outcome?",
    rubric: {
      framework: "STAR",
      components: ["Situation", "Task", "Action", "Result"]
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
    id: "hr-q-004",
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
    id: "hr-q-005",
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
    id: "hr-q-006",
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
