export type Project = {
  slug: string;
  name: string;
  status?: "In progress";
  description: string;
  technologies: string[];
  features: string[];
  metrics?: { label: string; value: string }[];
  repositoryUrl?: string;
  demoUrl?: string;

  // Public demo login accounts
  demoCredentials?: {
    label: string;
    email: string;
    password: string;
  }[];

  visual: "rag" | "weather" | "recruiter";
};

// Update this file to change profile details, social links, projects, or education.
export const siteConfig = {
  name: "Geddada Siva Syam Kumar",
  firstName: "Geddada Siva Syam Kumar",
  role: "Aspiring AI Engineer",
  location: "Andhra Pradesh, India",
  email: "sivasyamskumar@gmail.com", // Add your email address here to show it in the contact section.
  socials: {
    github: "https://github.com/itachishiva69", // Add your GitHub profile URL here.
    linkedin: "https://www.linkedin.com/in/geddada-siva-syam-kumar-597557369?utm_source=share_via&utm_content=profile&utm_medium=member_ios", // Add your LinkedIn profile URL here.
  },
  nav: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Journey", href: "#journey" },
  ],
  skills: [
    { category: "Programming", items: ["Python", "SQL"] },
    {
      category: "AI & Machine Learning",
      items: ["Machine Learning", "Deep Learning Fundamentals", "LLMs", "RAG", "Embeddings", "LangChain"],
    },
    { category: "Backend Development", items: ["FastAPI", "REST APIs", "PostgreSQL", "JWT Authentication"] },
    { category: "Vector Databases", items: ["Qdrant", "ChromaDB"] },
    { category: "Tools & Deployment", items: ["Docker", "Git", "GitHub", "Redis", "Render", "AWS"] },
  ],
  education: {
    heading: "Education details",
    detail: "Add your degree, institution, and relevant coursework here.",
  },
};

export const projects: Project[] = [
  {
    slug: "secure-rag",
    name: "Secure RAG",
    description:
      "A department-aware document question-answering application for authenticated users to upload documents and retrieve grounded answers from their content.",
    technologies: ["Python", "FastAPI", "PostgreSQL", "Qdrant", "Redis", "Groq", "Docker"],
    features: [
      "Document ingestion, processing, and semantic retrieval",
      "Local CPU embeddings with BAAI/bge-small-en-v1.5",
      "Groq-powered answer generation with JWT and role-based access",
      "Department-level data isolation; deployed with Render and AWS",
    ],
    repositoryUrl: "https://github.com/itachishiva69/secure-rag",
    demoUrl: "https://secure-rag-brown.vercel.app",
    demoCredentials: [
  {
    label: "Admin Demo",
    email: "admin@gmail.com",
    password: "admin",
  },
  {
    label: "Test User",
    email: "testuser@gmail.com",
    password: "testuser",
  },
],
    visual: "rag",
  },
  {
    slug: "weather-prediction",
    name: "Weather Prediction Using Machine Learning",
    description: "A machine learning project that predicts weather conditions from historical weather data.",
    technologies: ["Python", "Pandas", "Scikit-learn", "XGBoost"],
    features: [
      "Historical weather data sourced from Open-Meteo",
      "Model training, evaluation, and prediction workflow",
      "Focused on measuring classification quality with accuracy and AUC",
    ],
    metrics: [
      { label: "Test accuracy", value: "88.76%" },
      { label: "AUC", value: "0.953" },
    ],
    visual: "weather",
  },
  {
    slug: "ai-recruiter",
    name: "AI Recruiter",
    status: "In progress",
    description:
      "An AI-powered recruitment application designed to organize candidate information and assist with candidate discovery.",
    technologies: ["Python", "Groq LLM", "PostgreSQL"],
    features: [
      "Candidate information management",
      "LLM-assisted candidate discovery",
      "A practical work-in-progress focused on recruitment workflows",
    ],
    visual: "recruiter",
  },
];
