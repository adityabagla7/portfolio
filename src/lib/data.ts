export const profile = {
  name: "Aditya Bagla",
  role: "Systems & Backend Engineer",
  tagline: "Low-latency systems, distributed infra, and quantitative tooling.",
  phone: "+91-8955697174",
  email: "adityabagla0044@gmail.com",
  github: "https://github.com/adityabagla7",
  linkedin: "https://www.linkedin.com/in/aditya-bagla-a4b4b9252/",
};

export const skills = {
  languages: ["C++", "Java", "Kotlin", "Go", "Python", "JavaScript", "C"],
  tools: [
    "AWS",
    "gRPC",
    "Spring Boot",
    "GraphQL",
    "REST APIs",
    "MySQL",
    "Git",
    "Node.js",
    "React",
    "Datadog",
    "Jenkins",
    "Databricks",
    "Loki",
  ],
  coursework: [
    "Object Oriented Programming",
    "Database Management Systems",
    "Operating Systems",
    "Data Structures & Algorithms",
    "Computer Networks",
    "Machine Learning",
    "Discrete Mathematics",
    "Theory of Computation",
  ],
  core: ["Software Development", "Problem Solving", "System Design", "Quantitative Analysis", "Debugging"],
};

// simulated "ticker" price deltas for the skills marquee -- cosmetic, not real market data
export const tickerSeed = [
  { symbol: "CPP", delta: 2.7 },
  { symbol: "GRPC", delta: 1.4 },
  { symbol: "GO", delta: 0.9 },
  { symbol: "AWS", delta: 3.1 },
  { symbol: "PYTHON", delta: 1.1 },
  { symbol: "SYS-DESIGN", delta: 4.2 },
  { symbol: "REACT", delta: 0.6 },
  { symbol: "MYSQL", delta: 1.8 },
  { symbol: "JAVA", delta: 2.3 },
  { symbol: "KOTLIN", delta: 1.9 },
  { symbol: "DATADOG", delta: 2.5 },
  { symbol: "JENKINS", delta: 1.2 },
  { symbol: "DATABRICKS", delta: 3.4 },
  { symbol: "LOKI", delta: 1.6 },
  { symbol: "RAG", delta: 5.6 },
];


export const experience = [
  {
    company: "Jupiter Money",
    role: "Software Development Engineer I",
    period: "Jul 2026 — Present",
    log: "experience/jupiter.log",
    bullets: [
      "Designed and implemented data platform optimizations that significantly reduced Databricks and wider infrastructure costs.",
      "Built an AI customer-support agent that responds to users and reduces manual customer-support agent effort.",
      "Built an in-house operations reconciliation system, replacing a third-party vendor dependency and reducing cost.",
      "Designed and built an Infra Hub that tracks daily usage and cost of all services (AWS, Databricks, etc.) and catches breakages early, with one view for the whole team.",
    ],
  },
  {
    company: "JPMorgan Chase & Co.",
    role: "Junior Analyst Intern",
    period: "Jan 2026 — Jun 2026",
    log: "experience/jpmorgan.log",
    bullets: [
      "Built Python-based data pipelines to extract, transform, and integrate large-scale financial datasets from APIs and internal databases, improving data accessibility and reporting efficiency.",
      "Developed automated analytics workflows for market, client, and transaction data, reducing manual processing effort and enabling faster insight generation for business teams.",
      "Designed interactive dashboards and quantitative reports to support investment banking research, performance tracking, and data-driven decision-making.",
      "Applied statistical analysis, data validation, and exploratory data analysis (EDA) techniques to identify trends, anomalies, and actionable business insights across financial datasets.",
    ],
  },
  {
    company: "Coinbase",
    role: "Software Engineer Intern",
    period: "May 2025 — Aug 2025",
    log: "experience/coinbase.log",
    bullets: [
      "Collaborated with the Internationalization team to transition services from AWS Lambda to standardized infrastructure solutions, improving reliability.",
      "Developed and modified gRPC APIs to streamline communication between distributed services.",
      "Implemented scheduled background services and cron jobs, optimizing task execution and resource management.",
      "Worked extensively with Go, AWS S3, Lambda, and gRPC APIs in production environments.",
    ],
  },
];

export const projects = [
  {
    name: "Low-Latency Limit Order Book",
    subtitle: "Matching Engine — C++20",
    period: "May 2024 — Jul 2024",
    tags: ["C++20", "Object Pool", "Intrusive Linked List", "Templates"],
    bullets: [
      "Built a price-time-priority limit order book and matching engine in modern C++ (C++20).",
      "Eliminated heap allocation on the hot path via a custom object pool and intrusive doubly-linked lists, achieving O(1) order cancellation and predictable, allocation-free matching.",
      "Optimized the inner matching loop using a compile-time template trade callback (avoiding std::function indirection) and if-constexpr buy/sell dispatch, removing branch and indirect-call overhead.",
    ],
    hasOrderBookDemo: true,
  },
  {
    name: "Agentic RAG Research Assistant",
    subtitle: "LangChain · LangGraph · FAISS",
    period: "Jun 2026",
    tags: ["LangGraph", "FAISS", "RAG", "Sentence Transformers"],
    bullets: [
      "Built an AI agent using LangChain and LangGraph that autonomously routes user queries across document retrieval, web search, and computation tools via a stateful graph-based reasoning loop.",
      "Implemented a RAG pipeline with FAISS vector search and sentence-transformer embeddings to enable semantic search over private documents, grounding LLM responses in source data.",
      "Designed persistent conversational memory using LangGraph checkpointing, enabling accurate multi-turn context retention across a session, deployed on a low-latency inference API.",
    ],
    hasOrderBookDemo: false,
  },
];

export const education = [
  {
    school: "Birla Institute of Technology and Science, Pilani — K K Birla Goa Campus",
    degree: "B.E. (Hons.) in Computer Science",
    period: "Aug 2022 — Jun 2026",
    detail: "CGPA: 8.34 / 10",
  },
  {
    school: "Green Valley Public School, Rajasthan",
    degree: "CBSE Schooling",
    period: "2019 — 2022",
    detail: "Grade XII: 92.4%  ·  Grade X: 93.2%",
  },
];

export const achievements = [
  { value: 1339, label: "Max Codeforces Rating", suffix: "" },
  { value: 2729, label: "Global Rank — Codeforces Round 918", suffix: "" },
  { value: 1000, label: "Problems Solved (LeetCode / GFG / Codeforces)", suffix: "+" },
  { value: 7, label: "LeetCode Badges Earned", suffix: "" },
];

export const achievementNotes = [
  "Awarded academic scholarships for all semesters at BITS Pilani Goa.",
  "Earned seven LeetCode badges, including the prestigious 365 Days badge.",
  "Achieved a maximum Codeforces rating of 1339, ranking 2729th globally in Codeforces Round 918.",
  "Solved 1000+ coding problems across LeetCode, GeeksforGeeks, and Codeforces.",
];
