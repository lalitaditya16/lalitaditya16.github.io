// All project and experience content lives here.
// Edit this file to update the site. No HTML changes needed.

const PROJECTS = [
  {
    name: "GameGuide",
    year: "2026",
    category: "genai",
    featured: true,
    description:
      "Interactive dashboard for gaming trends and rankings, built on the RAWG catalog of 500k+ games. An LLM assistant answers questions in plain English.",
    metrics: "games=500k+ · rec_accuracy=0.85 · users=50+",
    tags: ["Python", "Streamlit", "LangChain", "Groq", "PySpark", "Tableau"],
    repo: "https://github.com/lalitaditya16/GameGuide",
    live: "https://gameguide.streamlit.app",
  },
  {
    name: "CodePilot",
    year: "2025",
    category: "genai",
    featured: true,
    description:
      "LLM powered tool that generates, validates, and tests Python code. AST based analysis catches issues before they ship.",
    metrics: "qa_overhead=-70% · analysis=AST",
    tags: ["Python", "LLMs", "AST", "Streamlit"],
    repo: "https://github.com/lalitaditya16/CodePilot",
    live: null,
  },
  {
    name: "EDA-Expert",
    year: "2025",
    category: "genai",
    featured: true,
    description:
      "Upload a CSV and chat your way through a full exploratory data analysis. RAG app built on Gemma 9B with FAISS for retrieval, so answers stay grounded in your actual data.",
    metrics: "model=gemma-9b · retrieval=FAISS",
    tags: ["Python", "RAG", "FAISS", "Gemma 9B"],
    repo: "https://github.com/lalitaditya16/EDA-Expert",
    live: null,
  },
  {
    name: "Brand Sentiment Dashboard",
    year: "2025",
    category: "analytics",
    featured: true,
    description:
      "Tracks what people say about a brand across Twitter and Reddit. VADER sentiment pipeline aggregates mentions into a live dashboard with a clean backend and frontend split.",
    metrics: "sources=twitter,reddit · sentiment=VADER",
    tags: ["Python", "Streamlit", "VADER", "Groq API"],
    repo: "https://github.com/lalitaditya16/-brand-sentiment-dashboard",
    live: null,
  },
  {
    name: "Premier League Player Ranker",
    year: "2025",
    category: "ml",
    featured: false,
    description:
      "Ranks football players with PCA based, position weighted performance scores and estimates market value from on field stats. Research project with a journal article in progress.",
    metrics: "method=PCA · weights=by_position",
    tags: ["Python", "Pandas", "scikit-learn", "PCA"],
    repo: "https://github.com/lalitaditya16/projectx",
    live: null,
  },
  {
    name: "MAL-BOT",
    year: "2025",
    category: "genai",
    featured: false,
    description:
      "Anime and manga recommendation chatbot. Pulls live data from the MyAnimeList API and uses Mistral to turn your taste into suggestions you will actually watch.",
    metrics: "api=MyAnimeList · llm=mistral",
    tags: ["Python", "MAL API", "Mistral"],
    repo: "https://github.com/lalitaditya16/MAL-BOT",
    live: null,
  },
];

const EXPERIENCE = [
  {
    when: "Jul 2026 – Present",
    role: "AI Engineer | QA & Product Modernization",
    org: "OfficeClip · Atlanta, GA",
    points: [
      "Built a help assistant prototype that retrieves OfficeClip documentation and cites the sources behind its answers",
      "Tested retrieval quality with paraphrased questions and compared response quality and latency across local and API-hosted models",
    ],
  },
  {
    when: "Aug 2023 – May 2024",
    role: "Data Analyst",
    org: "IntelliThink · Remote, Bangalore",
    points: [
      "Built a real time dashboard monitoring 500+ industrial sensors, cutting equipment health review time by 60%",
      "Designed a streaming data pipeline with sub second latency",
      "Applied FFT and power spectral density analysis for fault detection and predictive maintenance",
    ],
  },
  {
    when: "May – Jul 2023",
    role: "Data Analyst Intern",
    org: "Twilearn · Remote",
    points: [
      "Built Tableau dashboards for sales trends; regression analysis drove a 10% budget reallocation",
      "Automated data pre processing, cutting manual cleaning time by 40%",
    ],
  },
];

const EDUCATION = [
  {
    when: "2024 – May 2026",
    role: "M.S. Data Science",
    org: "University of Maryland, College Park",
    points: ["GPA 3.88"],
  },
  {
    when: "2020 – 2024",
    role: "B.Tech Computer Science (AI & Robotics)",
    org: "VIT Chennai",
    points: ["GPA 8.14 / 10"],
  },
];

const SKILLS = [
  {
    group: "Languages",
    items: ["Python", "SQL", "R", "JavaScript"],
  },
  {
    group: "ML & Data",
    items: ["Pandas", "NumPy", "TensorFlow", "PyTorch", "scikit-learn", "PySpark", "Spark", "Databricks"],
  },
  {
    group: "GenAI & NLP",
    items: ["LangChain", "LangGraph", "RAG", "FAISS", "Hugging Face", "OpenAI", "Groq", "Claude", "Amazon Bedrock"],
  },
  {
    group: "Visualization & BI",
    items: ["Tableau", "Power BI", "Streamlit", "Plotly", "Seaborn", "Excel"],
  },
  {
    group: "Databases & Platforms",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Snowflake", "SQLite"],
  },
  {
    group: "Other",
    items: ["UiPath", "Prompt Engineering", "Git"],
  },
];
