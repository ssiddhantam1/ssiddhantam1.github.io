export const siteConfig = {
  name: "Swetha Siddhantam",
  title: "AI Engineer",
  description:
    "Portfolio of Swetha Siddhantam, an AI Engineer building AI agents, RAG assistants and LLM evaluation tools",
  accentColor: "#1d4ed8",
  social: {
    email: "swethasiddhantam@gmail.com",
    linkedin: "https://www.linkedin.com/in/swethasiddhantam",
    twitter: "",
    github: "https://github.com/ssiddhantam1",
  },
  aboutMe:
    "I'm an AI Engineer with 3+ years of experience building AI agents, RAG assistants and LLM evaluation tools in Python and Dataiku, delivering for business stakeholders in pharmaceutical commercial analytics. I work with cross-functional teams from requirements through deployment.",
  skills: [
    "Python", "SQL", "FastAPI", "Flask", "LLMs", "RAG", "LLM Agents",
    "LLM Evaluation", "LangGraph", "ChromaDB", "Microsoft Copilot Studio",
    "Azure Data Factory", "Dataiku", "Snowflake", "PostgreSQL", "DuckDB",
    "Tableau", "Docker", "GitHub Actions", "Azure DevOps", "pytest",
  ],
  projects: [
    {
      name: "FilingLens: Research Assistant over Public-Company Filings",
      description:
        "A RAG application that traces claims to their source. A LangGraph agent routes questions to uploaded filings, SEC financial data or web search, then checks citations and figures against the evidence. Includes a 30-question evaluation harness and CI with end-to-end tests.",
      link: "https://github.com/ssiddhantam1/filinglens",
      skills: ["Python", "FastAPI", "LangGraph", "ChromaDB", "PostgreSQL", "DuckDB", "React", "Docker"],
    },
    {
      name: "PII Unmasking Proxy (Prototype)",
      description:
        "FastAPI middleware that replaces Social Security and credit card numbers with random per-request tokens before text reaches a language model, then restores them in the reply. Adds a hash-chained audit log that records no raw values.",
      link: "https://github.com/ssiddhantam1/pii-unmask-proxy",
      skills: ["Python", "FastAPI", "pytest"],
    },
  ],
  experience: [
    {
      company: "Novo Nordisk (Elementary Minds, Kelly Services, KGS)",
      title: "AI Engineer",
      dateRange: "Jun 2024 - Present",
      bullets: [
        "Launched a RAG-based GenAI assistant for 1,000+ sales reps and managers, answering incentive compensation questions with source citations",
        "Engineered retrieval that routes queries to hybrid search with reranking or a text-to-SQL pipeline",
        "Built an AI copilot agent in Microsoft Copilot Studio and a custom LLM evaluation tool to assess its quality",
        "Architected ETL/ELT pipelines in Dataiku and Snowflake over 4M+ medical claims",
        "Delivered monthly Tableau dashboards that surfaced a 28% lift in HCP user engagement",
      ],
    },
    {
      company: "Georgia State University",
      title: "Graduate Research Assistant",
      dateRange: "Dec 2023 - May 2024",
      bullets: [
        "Built Sikuli automation scripts to monitor fraud-check activity across 50+ Telegram channels",
        "Developed weekly Tableau dashboards that surfaced high-risk indicators and attack patterns",
      ],
    },
    {
      company: "PwC",
      title: "Associate Data Analyst",
      dateRange: "Jun 2021 - Aug 2022",
      bullets: [
        "Supported Azure Data Factory pipeline enhancements and tracked tasks in Azure Boards",
        "Prepared client-facing datasets with Azure SQL Database and automated data preparation in Python",
      ],
    },
  ],
  education: [
    {
      school: "Georgia State University",
      degree: "Master of Science in Data Science & Analytics",
      dateRange: "Aug 2022 - May 2024",
      achievements: [],
    },
    {
      school: "Jawaharlal Nehru Technological University Hyderabad",
      degree: "Bachelor of Technology in Electronics & Communication Engineering",
      dateRange: "Aug 2016 - Nov 2020",
      achievements: [],
    },
  ],
};
