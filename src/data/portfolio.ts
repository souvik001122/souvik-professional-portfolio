export const profile = {
  name: "Souvik Das",
  headline: "Software Engineer & AI/ML Developer",
  subtitle: "Computer Science & Engineering · NIT Delhi",
  intro: "Computer Science student at NIT Delhi building full-stack applications and practical AI systems.",
  location: "Purba Medinipur, West Bengal, India",
  email: "231210104@nitdelhi.ac.in",
  phone: "+91-7872867596",
  github: "https://github.com/souvik001122",
  linkedin: "https://linkedin.com/in/souvik-das-234ab9338/",
  leetcode: "https://leetcode.com/u/souvik_111222/",
  takeUforward: "https://takeuforward.org/profile/souvik_111222",
  resume: "/resume/souvik-das-resume.pdf",
  graduation: "2027"
};

export const focusAreas = [
  { title: "Software Engineering", description: "Full-stack applications, backend services, REST APIs and reliable data-driven systems." },
  { title: "AI & Machine Learning", description: "Computer vision, multimodal learning and deep learning applied to practical problems." },
  { title: "Generative AI", description: "LLM applications, retrieval-augmented generation, agent workflows and tool integration." }
];

export const skills = [
  { group: "Languages", items: ["C++", "Python", "JavaScript", "SQL"] },
  { group: "Software Development", items: ["React.js", "Node.js", "Express.js", "FastAPI", "REST APIs"] },
  { group: "Databases & Tools", items: ["MongoDB", "PostgreSQL", "Appwrite", "Git", "GitHub", "Linux", "Docker", "Postman"] },
  { group: "AI & Machine Learning", items: ["PyTorch", "TensorFlow", "Scikit-learn", "NumPy", "Pandas", "OpenCV"] },
  { group: "Deep Learning", items: ["NLP", "Computer Vision", "CNNs", "Transformers", "Transfer Learning", "Multimodal Learning"] },
  { group: "Generative AI", items: ["RAG", "Agentic AI", "LangGraph", "MCP", "LLMs", "Embeddings", "FAISS", "Vector Search", "Prompt Engineering", "Tool Calling"] }
];

export type Project = {
  slug: string; title: string; category: string; summary: string; problem: string; approach: string;
  stack: string[]; github: string; demo: string; status: "Completed" | "In progress"; featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "grambazaar-marketplace", title: "GramBazaar", category: "Full-Stack Product",
    summary: "A multi-role marketplace connecting rural artisans with buyers looking for authentic regional and handcrafted products.",
    problem: "Rural artisans can have difficulty reaching buyers beyond their local markets, while buyers may struggle to discover authentic regional products.",
    approach: "Built buyer, seller and admin experiences with seller verification, product approval workflows, and region-based search and filtering.",
    stack: ["React Native", "Appwrite", "Expo"],
    github: "https://github.com/souvik001122/grambazaar-marketplace", demo: "", status: "Completed", featured: true
  },
  {
    slug: "agentic-research-copilot", title: "Agentic Research & Knowledge Copilot", category: "Generative AI",
    summary: "A multi-agent research system for retrieving knowledge from documents and structured data with grounded responses.",
    problem: "Research workflows involve searching across sources, collecting evidence and checking that answers are supported by the available material.",
    approach: "Architected planner, retrieval, tool-execution and verification agents with LangGraph. Built a RAG pipeline with document chunking, embeddings, FAISS semantic search and source citations; exposed document retrieval and SQL analytics through an MCP server integrated with FastAPI and PostgreSQL.",
    stack: ["Python", "LangGraph", "RAG", "MCP", "FastAPI", "PostgreSQL", "FAISS"],
    github: "https://github.com/souvik001122/agentic-research-copilot", demo: "", status: "In progress", featured: true
  },
  {
    slug: "sign2textspeech", title: "Sign2TextSpeech", category: "Computer Vision",
    summary: "A computer vision project that translates hand gestures into text and speech.",
    problem: "Communication can be difficult when sign language users and people unfamiliar with sign language do not share a common language.",
    approach: "Built a gesture-recognition system using CNN and MediaPipe models to recognize hand gestures and convert them into text and speech.",
    stack: ["Python", "CNN", "OpenCV", "MediaPipe", "TensorFlow"],
    github: "https://github.com/souvik001122/Sign2TextSpeech", demo: "", status: "Completed", featured: true
  },
  {
    slug: "local-lounge", title: "Local Lounge", category: "Full-Stack Development",
    summary: "A room-based chat platform with secure REST APIs, persistent cloud storage and a responsive frontend.",
    problem: "Create a dependable room-based chat experience with persistent data and a responsive interface.",
    approach: "Implemented REST APIs, Appwrite storage, request validation and rate limiting, with Helmet and CORS security configuration. Deployed the application on Render.",
    stack: ["JavaScript", "REST APIs", "Appwrite", "Zod", "Helmet", "CORS"],
    github: "https://github.com/souvik001122/Local-Lounge", demo: "https://local-lounge.onrender.com", status: "Completed", featured: true
  }
];

export const education = [{
  qualification: "B.Tech in Computer Science & Engineering",
  institution: "National Institute of Technology Delhi",
  period: "2023 – 2027",
  detail: "Computer Science and Engineering · CGPA: 8.28"
}, {
  qualification: "Higher Secondary · Science",
  institution: "Jasra Charubala High School",
  period: "2020 – 2022",
  detail: "WBCHSE · 94%"
}];

export const coursework = ["Data Structures & Algorithms", "Object-Oriented Programming", "Database Management Systems", "Operating Systems", "Computer Networks", "Machine Learning", "Deep Learning", "Artificial Intelligence"];

export const experiences = [{
  role: "Research Intern",
  organization: "QCCR Lab · National Institute of Technology Delhi",
  period: "June – July 2026",
  location: "New Delhi, India",
  detail: "Contributed to research on text-guided spatial visual chain-of-thought for image-text news classification. Developed a multimodal reasoning pipeline integrating BERT, ResNet-152, knowledge graph embeddings and chain-of-thought reasoning; implemented transfer learning, feature fusion, preprocessing, model evaluation and GPU training optimizations using Python, PyTorch and OpenCV.",
  certificate: "https://drive.google.com/file/d/1Qi0HBLOOHW6bD2DbAVbJQ-OrGkQc1op4/view?usp=sharing",
  researchReport: "/research/qccr-research-report.pdf"
}];
