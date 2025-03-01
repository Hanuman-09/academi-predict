
export const quizData: Record<string, {
  name: string;
  questions: Array<{
    id: string;
    question: string;
    options: string[];
    correctAnswer: string;
  }>;
}> = {
  "ds": {
    name: "Data Structures",
    questions: [
      {
        id: "ds1",
        question: "Which data structure uses LIFO (Last In First Out) principle?",
        options: ["Queue", "Stack", "Linked List", "Tree"],
        correctAnswer: "Stack"
      },
      {
        id: "ds2",
        question: "What is the time complexity of accessing an element in an array?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        correctAnswer: "O(1)"
      },
      {
        id: "ds3",
        question: "Which of the following is not a linear data structure?",
        options: ["Array", "Linked List", "Queue", "Tree"],
        correctAnswer: "Tree"
      },
      {
        id: "ds4",
        question: "What is the worst case time complexity for searching an element in a Binary Search Tree?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        correctAnswer: "O(n)"
      },
      {
        id: "ds5",
        question: "Which data structure is best suited for implementing a priority queue?",
        options: ["Stack", "Queue", "Heap", "Linked List"],
        correctAnswer: "Heap"
      },
      {
        id: "ds6",
        question: "Which sorting algorithm has the best average case performance?",
        options: ["Bubble Sort", "Selection Sort", "Quick Sort", "Insertion Sort"],
        correctAnswer: "Quick Sort"
      },
      {
        id: "ds7",
        question: "A full binary tree with n leaves contains how many nodes?",
        options: ["n", "2n", "2n-1", "2n+1"],
        correctAnswer: "2n-1"
      },
      {
        id: "ds8",
        question: "Which of the following is not an advantage of using linked lists over arrays?",
        options: ["Dynamic size", "Ease of insertion/deletion", "Random access", "No memory wastage"],
        correctAnswer: "Random access"
      },
      {
        id: "ds9",
        question: "What data structure would you use to check if a syntax has balanced parentheses?",
        options: ["Queue", "Stack", "Tree", "Graph"],
        correctAnswer: "Stack"
      },
      {
        id: "ds10",
        question: "What is the time complexity of heapify operation?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        correctAnswer: "O(log n)"
      }
    ]
  },
  "csa": {
    name: "Computer Systems and Architecture",
    questions: [
      {
        id: "csa1",
        question: "What is the function of the ALU in a CPU?",
        options: ["Storage", "Arithmetic and logic operations", "Input/Output control", "Memory management"],
        correctAnswer: "Arithmetic and logic operations"
      },
      {
        id: "csa2",
        question: "Which memory is faster?",
        options: ["Hard Disk", "RAM", "Cache", "Register"],
        correctAnswer: "Register"
      },
      {
        id: "csa3",
        question: "What does RISC stand for?",
        options: ["Reduced Instruction Set Computer", "Random Instruction Set Computing", "Rapid Instruction Set Configuration", "Regular Instruction Set Control"],
        correctAnswer: "Reduced Instruction Set Computer"
      },
      {
        id: "csa4",
        question: "What is pipelining in computer architecture?",
        options: ["A memory optimization technique", "A technique to execute multiple instructions simultaneously", "A network communication protocol", "A disk storage format"],
        correctAnswer: "A technique to execute multiple instructions simultaneously"
      },
      {
        id: "csa5",
        question: "Which of the following is not a type of computer bus?",
        options: ["Data bus", "Address bus", "Control bus", "Serial bus"],
        correctAnswer: "Serial bus"
      },
      {
        id: "csa6",
        question: "What is the primary purpose of an operating system?",
        options: ["Run applications", "Manage hardware resources", "Provide user interface", "All of the above"],
        correctAnswer: "All of the above"
      },
      {
        id: "csa7",
        question: "What is the Von Neumann bottleneck?",
        options: ["CPU speed limitation", "Limited memory capacity", "The data transfer limitation between CPU and memory", "Power consumption issues"],
        correctAnswer: "The data transfer limitation between CPU and memory"
      },
      {
        id: "csa8",
        question: "Which of the following is a non-volatile memory?",
        options: ["RAM", "Cache", "Register", "ROM"],
        correctAnswer: "ROM"
      },
      {
        id: "csa9",
        question: "What does the acronym BIOS stand for?",
        options: ["Basic Input Output System", "Binary Input Output System", "Basic Internal Operating System", "Binary Integrated Operating System"],
        correctAnswer: "Basic Input Output System"
      },
      {
        id: "csa10",
        question: "What is a cache hit?",
        options: ["When data is successfully written to cache", "When requested data is found in cache", "When cache memory is full", "When cache needs to be refreshed"],
        correctAnswer: "When requested data is found in cache"
      }
    ]
  },
  "cn": {
    name: "Computer Networks",
    questions: [
      {
        id: "cn1",
        question: "Which layer of the OSI model is responsible for end-to-end communication?",
        options: ["Transport Layer", "Network Layer", "Data Link Layer", "Session Layer"],
        correctAnswer: "Transport Layer"
      },
      {
        id: "cn2",
        question: "What is the maximum length of a UTP cable before signal degradation?",
        options: ["100 meters", "200 meters", "500 meters", "1 kilometer"],
        correctAnswer: "100 meters"
      },
      {
        id: "cn3",
        question: "Which protocol is used for secure web browsing?",
        options: ["HTTP", "FTP", "HTTPS", "SMTP"],
        correctAnswer: "HTTPS"
      },
      {
        id: "cn4",
        question: "What is the purpose of DNS?",
        options: ["File transfer", "Email transmission", "Domain name to IP address resolution", "Data encryption"],
        correctAnswer: "Domain name to IP address resolution"
      },
      {
        id: "cn5",
        question: "Which of the following is not a private IP address range?",
        options: ["10.0.0.0/8", "172.16.0.0/12", "192.168.0.0/16", "216.58.0.0/16"],
        correctAnswer: "216.58.0.0/16"
      },
      {
        id: "cn6",
        question: "What does MAC address stand for?",
        options: ["Memory Access Control", "Media Access Control", "Multiple Access Control", "Main Access Control"],
        correctAnswer: "Media Access Control"
      },
      {
        id: "cn7",
        question: "Which protocol is connectionless?",
        options: ["TCP", "UDP", "HTTP", "FTP"],
        correctAnswer: "UDP"
      },
      {
        id: "cn8",
        question: "Which device operates at the Data Link Layer?",
        options: ["Router", "Switch", "Hub", "Firewall"],
        correctAnswer: "Switch"
      },
      {
        id: "cn9",
        question: "What is the purpose of ICMP?",
        options: ["File transfer", "Email delivery", "Error reporting and diagnostics", "Web browsing"],
        correctAnswer: "Error reporting and diagnostics"
      },
      {
        id: "cn10",
        question: "Which of the following is the fastest transmission media?",
        options: ["Coaxial cable", "Twisted pair cable", "Fiber optic cable", "Wireless"],
        correctAnswer: "Fiber optic cable"
      }
    ]
  },
  "dbms": {
    name: "Database Management Systems",
    questions: [
      {
        id: "dbms1",
        question: "Which normal form eliminates transitive dependencies?",
        options: ["1NF", "2NF", "3NF", "BCNF"],
        correctAnswer: "3NF"
      },
      {
        id: "dbms2",
        question: "What does ACID stand for in database transactions?",
        options: ["Atomicity, Consistency, Isolation, Durability", "Atomicity, Control, Integrity, Durability", "Aggregation, Consistency, Isolation, Durability", "Authentication, Consistency, Isolation, Distribution"],
        correctAnswer: "Atomicity, Consistency, Isolation, Durability"
      },
      {
        id: "dbms3",
        question: "Which of the following is not a type of database model?",
        options: ["Relational", "Network", "Hierarchical", "Sequential"],
        correctAnswer: "Sequential"
      },
      {
        id: "dbms4",
        question: "Which SQL statement is used to create a new database?",
        options: ["CREATE DATABASE", "NEW DATABASE", "ADD DATABASE", "MAKE DATABASE"],
        correctAnswer: "CREATE DATABASE"
      },
      {
        id: "dbms5",
        question: "What is a foreign key?",
        options: ["A key used to encrypt data", "A key from another country", "A field that links two tables", "A backup key"],
        correctAnswer: "A field that links two tables"
      },
      {
        id: "dbms6",
        question: "Which of the following is not a valid SQL join type?",
        options: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "MIDDLE JOIN"],
        correctAnswer: "MIDDLE JOIN"
      },
      {
        id: "dbms7",
        question: "What is the purpose of the HAVING clause in SQL?",
        options: ["To filter rows before grouping", "To filter groups after grouping", "To sort results", "To limit the number of results"],
        correctAnswer: "To filter groups after grouping"
      },
      {
        id: "dbms8",
        question: "Which of the following is not a database indexing technique?",
        options: ["B-tree", "Hash", "R-tree", "X-tree"],
        correctAnswer: "X-tree"
      },
      {
        id: "dbms9",
        question: "What does DDL stand for in the context of SQL?",
        options: ["Data Definition Language", "Data Design Language", "Database Definition Language", "Dynamic Data Language"],
        correctAnswer: "Data Definition Language"
      },
      {
        id: "dbms10",
        question: "Which technique is used to avoid deadlocks in DBMS?",
        options: ["Two-phase locking", "UNDO logging", "Timestamp ordering", "All of the above"],
        correctAnswer: "All of the above"
      }
    ]
  },
  "daa": {
    name: "Design and Analysis of Algorithms",
    questions: [
      {
        id: "daa1",
        question: "What is the time complexity of binary search?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        correctAnswer: "O(log n)"
      },
      {
        id: "daa2",
        question: "Which of the following is not a greedy algorithm?",
        options: ["Kruskal's algorithm", "Dijkstra's algorithm", "Quicksort", "Huffman coding"],
        correctAnswer: "Quicksort"
      },
      {
        id: "daa3",
        question: "What problem does the Bellman-Ford algorithm solve?",
        options: ["Single-source shortest paths with negative edges", "Minimum spanning tree", "Maximum flow", "Pattern matching"],
        correctAnswer: "Single-source shortest paths with negative edges"
      },
      {
        id: "daa4",
        question: "Which sorting algorithm has the worst case time complexity of O(n²)?",
        options: ["Merge sort", "Heap sort", "Quick sort", "Radix sort"],
        correctAnswer: "Quick sort"
      },
      {
        id: "daa5",
        question: "Which of the following is not an application of dynamic programming?",
        options: ["Longest common subsequence", "Matrix chain multiplication", "Shortest path in a graph", "Finding prime numbers"],
        correctAnswer: "Finding prime numbers"
      },
      {
        id: "daa6",
        question: "What is the recurrence relation for the Fibonacci sequence?",
        options: ["F(n) = F(n-1) + F(n-2)", "F(n) = F(n-1) * F(n-2)", "F(n) = 2*F(n-1)", "F(n) = F(n-1) + 1"],
        correctAnswer: "F(n) = F(n-1) + F(n-2)"
      },
      {
        id: "daa7",
        question: "Which data structure is used in breadth-first search?",
        options: ["Stack", "Queue", "Tree", "Hash table"],
        correctAnswer: "Queue"
      },
      {
        id: "daa8",
        question: "What is the best case time complexity of bubble sort?",
        options: ["O(n²)", "O(n log n)", "O(n)", "O(1)"],
        correctAnswer: "O(n)"
      },
      {
        id: "daa9",
        question: "Which of the following is a divide-and-conquer algorithm?",
        options: ["Dijkstra's algorithm", "Merge sort", "Greedy knapsack", "Prim's algorithm"],
        correctAnswer: "Merge sort"
      },
      {
        id: "daa10",
        question: "The Master Theorem is used for solving which type of recurrences?",
        options: ["Linear recurrences", "Divide-and-conquer recurrences", "Dynamic programming recurrences", "All recurrences"],
        correctAnswer: "Divide-and-conquer recurrences"
      }
    ]
  }
};
