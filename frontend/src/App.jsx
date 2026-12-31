import { useState, useEffect, useRef, useCallback } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  AnimatePresence,
} from "framer-motion";
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Mic,
  MicOff,
  Send,
  Sparkles,
  ExternalLink,
  Code2,
  Briefcase,
  GraduationCap,
  Award,
  Mail,
  Phone,
  MapPin,
  FileDown,
  Terminal,
  Cpu,
  Layers,
  Database,
  ShieldCheck,
  ChevronRight,
  FolderGit2,
  X,
  Menu,
  BookOpen,
  School,
  Sun,
  Moon,
} from "lucide-react";

const PROFILE = {
  name: "DAMERA ARAVIND",
  shortName: "Aravind",
  phone: "+91 83417 04731",
  email: "dameraaravind14@gmail.com",
  location: "Hyderabad, India",
  github: "https://github.com/aravind14-damera",
  linkedin: "https://linkedin.com/in/dameraaravind",
  leetcode: "https://leetcode.com/u/aravind_damera",
};

const EDUCATION = [
  {
    id: "btech",
    level: "Undergraduate · B.Tech.",
    school: "SRM University-AP, Amaravati",
    degree: "B.Tech. in Computer Science and Engineering",
    period: "2023 – 2027",
    scoreLabel: "CGPA",
    scoreValue: "8.81 / 10",
    icon: GraduationCap,
    gradient: "from-cyan-500/20 via-blue-600/15 to-violet-600/10",
    lightGradient: "from-cyan-100/80 via-blue-50 to-violet-50",
    border: "border-cyan-400/30 hover:border-cyan-400/60",
    lightBorder: "border-cyan-300/70 hover:border-cyan-500",
    badgeBg: "bg-cyan-500/15 text-cyan-300 border-cyan-400/30",
    lightBadgeBg: "bg-cyan-600/10 text-cyan-800 border-cyan-400/50",
    iconBg: "from-cyan-400 to-blue-600",
    tags: [
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Operating Systems",
      "System Design",
    ],
  },
  {
    id: "inter",
    level: "Higher Secondary · Intermediate",
    school: "MJPTBCWRJC Kanagal",
    degree: "Intermediate Education (12th Standard)",
    period: "Completed",
    scoreLabel: "Percentage",
    scoreValue: "96.7%",
    icon: BookOpen,
    gradient: "from-violet-500/20 via-fuchsia-600/15 to-pink-600/10",
    lightGradient: "from-violet-100/80 via-fuchsia-50 to-pink-50",
    border: "border-violet-400/30 hover:border-fuchsia-400/60",
    lightBorder: "border-violet-300/70 hover:border-fuchsia-500",
    badgeBg: "bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-400/30",
    lightBadgeBg: "bg-fuchsia-600/10 text-fuchsia-800 border-fuchsia-400/50",
    iconBg: "from-violet-500 to-fuchsia-600",
    tags: ["Mathematics", "Physics", "Chemistry", "Academic Excellence"],
  },
  {
    id: "school",
    level: "Secondary School · SSC",
    school: "MJPTBCWREIS Kollimunthal Pahad",
    degree: "Secondary School Certificate (10th Standard)",
    period: "Completed",
    scoreLabel: "CGPA",
    scoreValue: "10 / 10",
    icon: School,
    gradient: "from-emerald-500/20 via-teal-600/15 to-cyan-600/10",
    lightGradient: "from-emerald-100/80 via-teal-50 to-cyan-50",
    border: "border-emerald-400/30 hover:border-emerald-400/60",
    lightBorder: "border-emerald-300/70 hover:border-emerald-500",
    badgeBg: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
    lightBadgeBg: "bg-emerald-600/10 text-emerald-800 border-emerald-400/50",
    iconBg: "from-emerald-400 to-teal-600",
    tags: ["Perfect Score", "Foundation in Science & Maths"],
  },
];

const NAV_ITEMS = [
  { id: "journey", label: "Journey" },
  { id: "skills", label: "Tech World" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "assistant", label: "Talk to AI", accent: true },
];

const TECH_LOGOS = {
  Java: { badge: "Jv", color: "from-orange-500 to-red-600", note: "Oracle Certified Professional · Java SE 17 Developer" },
  Python: { badge: "Py", color: "from-blue-500 to-yellow-500", note: "Used for FastAPI backends, AI workflows & RAG pipelines" },
  SQL: { badge: "SQL", color: "from-cyan-500 to-blue-600", note: "Relational schema design & queries on PostgreSQL / MySQL" },
  "Spring Boot": { badge: "SB", color: "from-emerald-500 to-green-600", note: "Powers Uniqures Bookstore microservices platform" },
  FastAPI: { badge: "FA", color: "from-teal-400 to-emerald-600", note: "Built government REST APIs at RTGS & EduNavigator AI" },
  "REST APIs": { badge: "API", color: "from-sky-400 to-blue-600", note: "Validated & tested endpoints with Postman & unit tests" },
  JSON: { badge: "{}", color: "from-amber-400 to-orange-500", note: "Lightweight payload format across microservices" },
  JDBC: { badge: "JB", color: "from-indigo-400 to-blue-600", note: "Java database connectivity layer" },
  RabbitMQ: { badge: "MQ", color: "from-orange-500 to-amber-600", note: "Async event broker in Uniqures Bookstore" },
  OAuth2: { badge: "O2", color: "from-slate-500 to-cyan-600", note: "Secures APIs with role-based access control (RBAC)" },
  JWT: { badge: "JWT", color: "from-pink-500 to-violet-600", note: "Stateless login & auth in EduNavigator AI & Learning System" },
  "Node.js": { badge: "Nd", color: "from-green-500 to-emerald-700", note: "Backend runtime for Emotion-Adaptive Learning System" },
  "Express.js": { badge: "Ex", color: "from-slate-400 to-slate-700", note: "REST API layer with JWT auth" },
  "React.js": { badge: "Re", color: "from-cyan-400 to-sky-600", note: "Interactive UIs & real-time frontend apps" },
  "Generative AI": { badge: "Gen", color: "from-violet-500 to-fuchsia-600", note: "LLM-powered apps & conversational experiences" },
  LLM: { badge: "LLM", color: "from-purple-500 to-indigo-600", note: "Groq-hosted LLaMA integration in EduNavigator AI" },
  RAG: { badge: "RAG", color: "from-fuchsia-500 to-cyan-500", note: "Retrieval-Augmented Generation from institutional docs" },
  "Vector Search": { badge: "VS", color: "from-emerald-400 to-teal-600", note: "MongoDB Atlas Vector Search for semantic retrieval" },
  SentenceTransformers: { badge: "ST", color: "from-indigo-400 to-cyan-500", note: "Document embedding pipeline for EduNavigator AI" },
  "AI Agents": { badge: "Ag", color: "from-violet-400 to-blue-600", note: "Workflow automation & intelligent assistants" },
  "AI Chatbot Integration": { badge: "Bot", color: "from-cyan-400 to-violet-500", note: "Integrated AI chatbot during RTGS onsite internship" },
  DeepFace: { badge: "DF", color: "from-rose-500 to-violet-600", note: "Emotion detection concepts for adaptive learning" },
  PostgreSQL: { badge: "PG", color: "from-blue-500 to-indigo-700", note: "Production database used at RTGS, Govt. of AP" },
  MySQL: { badge: "My", color: "from-sky-500 to-orange-500", note: "Relational database management & SQL querying" },
  MongoDB: { badge: "Mg", color: "from-green-500 to-emerald-600", note: "Atlas Vector Search & Change Streams with Socket.IO" },
  "Data Structures & Algorithms": { badge: "DSA", color: "from-cyan-500 to-indigo-600", note: "Core problem solving & algorithmic thinking" },
  "Object-Oriented Programming": { badge: "OOP", color: "from-blue-500 to-violet-600", note: "Clean modular architecture in Java" },
  "Problem Solving": { badge: "PS", color: "from-emerald-500 to-sky-600", note: "Active practice on LeetCode" },
  "SOLID Principles": { badge: "SLD", color: "from-indigo-500 to-cyan-600", note: "Maintainable, scalable backend design" },
  "Design Patterns": { badge: "DP", color: "from-violet-500 to-blue-600", note: "Reusable software architecture patterns" },
  "AI-driven Development": { badge: "AI+", color: "from-fuchsia-500 to-cyan-500", note: "Modern accelerated software delivery" },
  Git: { badge: "Git", color: "from-orange-500 to-red-600", note: "Version control & branching workflows" },
  GitHub: { badge: "GH", color: "from-slate-500 to-slate-800", note: "Repositories, code reviews & collaboration" },
  Postman: { badge: "PM", color: "from-orange-400 to-amber-600", note: "API validation & testing during RTGS internship" },
  "AI Copilot": { badge: "CP", color: "from-cyan-400 to-blue-600", note: "AI coding assistant for productivity" },
};

const SKILL_ECOSYSTEM = [
  {
    category: "Languages",
    icon: Code2,
    accent: "from-cyan-400 to-blue-500",
    borderHover: "hover:border-cyan-400/50",
    items: ["Java", "Python", "SQL"],
  },
  {
    category: "Backend & Web",
    icon: Layers,
    accent: "from-blue-400 to-indigo-500",
    borderHover: "hover:border-blue-400/50",
    items: [
      "Spring Boot",
      "FastAPI",
      "REST APIs",
      "JSON",
      "JDBC",
      "RabbitMQ",
      "OAuth2",
      "JWT",
      "Node.js",
      "Express.js",
      "React.js",
    ],
  },
  {
    category: "AI & ML",
    icon: Cpu,
    accent: "from-violet-400 to-fuchsia-500",
    borderHover: "hover:border-fuchsia-400/50",
    items: [
      "Generative AI",
      "LLM",
      "RAG",
      "Vector Search",
      "SentenceTransformers",
      "AI Agents",
      "AI Chatbot Integration",
      "DeepFace",
    ],
  },
  {
    category: "Databases",
    icon: Database,
    accent: "from-emerald-400 to-teal-500",
    borderHover: "hover:border-emerald-400/50",
    items: ["PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    category: "Core Engineering",
    icon: ShieldCheck,
    accent: "from-sky-400 to-blue-500",
    borderHover: "hover:border-sky-400/50",
    items: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Problem Solving",
      "SOLID Principles",
      "Design Patterns",
      "AI-driven Development",
    ],
  },
  {
    category: "Tools & Workflow",
    icon: Terminal,
    accent: "from-amber-400 to-orange-500",
    borderHover: "hover:border-amber-400/50",
    items: ["Git", "GitHub", "Postman", "AI Copilot"],
  },
];

const PROJECTS = [
  {
    id: "uniqures",
    title: "Uniqures Bookstore",
    subtitle: "Microservices Platform",
    gradient: "from-cyan-500/20 via-blue-600/15 to-transparent",
    lightGradient: "from-cyan-100/75 via-blue-50/70 to-white",
    borderHover: "hover:border-cyan-400/60",
    accentText: "text-cyan-300",
    lightAccentText: "text-cyan-700",
    tech: ["Java 21", "Spring Boot", ".NET", "RabbitMQ", "OAuth2", "RBAC"],
    highlights: [
      "Built a microservices bookstore in Java 21, Spring Boot and .NET with secure REST APIs and modular backend services.",
      "Connected services through RabbitMQ so they exchange events asynchronously and scale independently.",
      "Secured every API with OAuth2 and role-based access control (RBAC).",
    ],
    github: "https://github.com/aravind14-damera",
  },
  {
    id: "edunavigator",
    title: "EduNavigator AI",
    subtitle: "Conversational Academic Portal · SRM University-AP",
    gradient: "from-violet-500/20 via-fuchsia-600/15 to-transparent",
    lightGradient: "from-violet-100/75 via-fuchsia-50/70 to-white",
    borderHover: "hover:border-fuchsia-400/60",
    accentText: "text-fuchsia-300",
    lightAccentText: "text-fuchsia-700",
    tech: [
      "FastAPI",
      "MongoDB Atlas Vector Search",
      "Groq LLaMA",
      "SentenceTransformers",
      "JWT",
    ],
    highlights: [
      "Built a RAG assistant that answers student questions in plain language from institutional documents.",
      "Embedded documents with SentenceTransformers, stored them in MongoDB Atlas Vector Search, and passed retrieved context to a Groq-hosted LLaMA model.",
    ],
    github: "https://github.com/aravind14-damera",
  },
  {
    id: "emotion-adaptive",
    title: "Emotion-Adaptive Learning System",
    subtitle: "Real-Time Personalized Education Platform",
    gradient: "from-emerald-500/20 via-cyan-500/15 to-transparent",
    lightGradient: "from-emerald-100/75 via-cyan-50/70 to-white",
    borderHover: "hover:border-emerald-400/60",
    accentText: "text-emerald-300",
    lightAccentText: "text-emerald-700",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.IO", "JWT"],
    highlights: [
      "Built a learning platform that adjusts content to a student's detected emotional state, with Express REST APIs and JWT login.",
      "Pushed live recommendations through MongoDB Change Streams and Socket.IO and added indexes to speed up queries.",
    ],
    github: "https://github.com/aravind14-damera",
  },
];

const INTERNSHIPS = [
  {
    id: "rtgs",
    role: "Full Stack Developer Intern",
    org: "RTGS, Government of Andhra Pradesh (Onsite)",
    period: "Jun 2025 – Jul 2025",
    tech: ["FastAPI", "PostgreSQL", "Postman"],
    points: [
      "Developed and maintained REST APIs with FastAPI and PostgreSQL for government digital services and added new backend features.",
      "Validated endpoints in Postman, wrote unit tests, and debugged backend issues to keep releases stable.",
      "Integrated an AI chatbot into the application and worked in an Agile team with daily stand-ups across the full SDLC.",
    ],
  },
  {
    id: "cognifyz",
    role: "Web Developer Intern",
    org: "Cognifyz Technologies (Remote)",
    period: "Aug 2025 – Sep 2025",
    tech: ["JavaScript", "TypeScript"],
    points: [
      "Built responsive pages and UI components in JavaScript and TypeScript.",
      "Extended existing modules, debugged issues, and took part in code reviews with mentors.",
    ],
  },
];

const QUICK_QUESTIONS = [
  "Who is Aravind?",
  "What technologies does he know?",
  "Explain his EduNavigator AI project.",
  "What did he build during his internships?",
  "Tell me about his education.",
  "What is his experience with Java and Spring Boot?",
  "How can I contact him?",
];

function getAssistantResponse(query) {
  const q = query.toLowerCase();

  if (q.includes("edunavigator") || q.includes("rag") || q.includes("academic")) {
    return {
      answer:
        "EduNavigator AI is a conversational academic portal Aravind built for SRM University-AP. It uses FastAPI, SentenceTransformers to embed institutional documents, MongoDB Atlas Vector Search for retrieval, and a Groq-hosted LLaMA model with JWT authentication to answer student questions in plain language.",
      card: {
        label: "Featured Project",
        title: "EduNavigator AI",
        meta: "FastAPI · Vector Search · Groq LLaMA",
      },
    };
  }
  if (q.includes("java") || q.includes("spring") || q.includes("uniqures") || q.includes("microservice")) {
    return {
      answer:
        "Aravind is an Oracle Certified Professional in Java SE 17 Developer. He built Uniqures Bookstore, a microservices platform using Java 21, Spring Boot, and .NET with RabbitMQ for asynchronous event communication, secured with OAuth2 and role-based access control (RBAC).",
      card: {
        label: "Java & Backend",
        title: "Uniqures Bookstore",
        meta: "Oracle Certified Java SE 17 · Spring Boot",
      },
    };
  }
  if (q.includes("internship") || q.includes("rtgs") || q.includes("cognifyz") || q.includes("experience") || q.includes("work")) {
    return {
      answer:
        "Aravind completed two internships. Onsite at RTGS, Government of Andhra Pradesh (Jun–Jul 2025), he developed REST APIs with FastAPI and PostgreSQL, wrote unit tests, and integrated an AI chatbot. Remotely at Cognifyz Technologies (Aug–Sep 2025), he built responsive UI components in JavaScript and TypeScript.",
      card: {
        label: "Experience",
        title: "RTGS & Cognifyz Technologies",
        meta: "FastAPI · PostgreSQL · TypeScript",
      },
    };
  }
  if (q.includes("ai") || q.includes("emotion") || q.includes("ml") || q.includes("llm")) {
    return {
      answer:
        "In AI engineering, Aravind built EduNavigator AI (a RAG academic portal with MongoDB Atlas Vector Search and Groq LLaMA), an Emotion-Adaptive Learning System using React, Node.js, Socket.IO, and MongoDB Change Streams, and integrated an AI chatbot during his RTGS government internship. He also works with AI agents, SentenceTransformers, and DeepFace.",
      card: {
        label: "AI Portfolio",
        title: "RAG, LLMs & Adaptive Systems",
        meta: "Groq LLaMA · DeepFace · AI Agents",
      },
    };
  }
  if (q.includes("tech") || q.includes("skill") || q.includes("stack") || q.includes("know")) {
    return {
      answer:
        "Aravind works with Java, Python, and SQL; backend frameworks including Spring Boot, FastAPI, Node.js, Express.js, RabbitMQ, OAuth2, and JWT; React.js on the frontend; PostgreSQL, MySQL, and MongoDB; plus AI technologies like Generative AI, LLMs, RAG, Vector Search, SentenceTransformers, AI Agents, and DeepFace.",
      card: {
        label: "Technical World",
        title: "Full-Stack & AI Ecosystem",
        meta: "Backend · Microservices · Generative AI",
      },
    };
  }
  if (q.includes("contact") || q.includes("email") || q.includes("phone") || q.includes("reach") || q.includes("hire")) {
    return {
      answer:
        "You can reach Damera Aravind directly at dameraaravind14@gmail.com or +91 83417 04731. He is based in Hyderabad, India, and you can also connect on GitHub, LinkedIn, or LeetCode.",
      card: {
        label: "Direct Contact",
        title: "dameraaravind14@gmail.com",
        meta: "+91 83417 04731 · Hyderabad, India",
      },
    };
  }
  if (q.includes("education") || q.includes("college") || q.includes("srm") || q.includes("cgpa") || q.includes("school") || q.includes("inter") || q.includes("kanagal")) {
    return {
      answer:
        "Aravind is pursuing a B.Tech in CSE at SRM University-AP, Amaravati (2023–2027) with a CGPA of 8.81/10. He completed Intermediate at MJPTBCWRJC Kanagal with 96.7%, and Schooling at MJPTBCWREIS Kollimunthal Pahad with a 10/10 CGPA.",
      card: {
        label: "Education",
        title: "SRM AP (8.81) · Inter (96.7%) · SSC (10/10)",
        meta: "Consistent Academic Excellence",
      },
    };
  }
  return {
    answer:
      "I'm Aravind Damera's resume-grounded digital assistant. Aravind is a CS undergraduate at SRM University-AP (CGPA 8.81), Oracle Certified Java SE 17 Developer, and backend + AI engineer who builds with Java, Spring Boot, FastAPI, React, and RAG systems. Ask me about his projects, internships, education, or how to contact him!",
    card: {
      label: "Digital Identity",
      title: "Damera Aravind",
      meta: "Backend Engineering & AI Systems",
    },
  };
}

function SoundWaveform({ active }) {
  const bars = [18, 34, 24, 42, 30, 48, 26, 38, 20, 36, 28, 16];
  return (
    <div className="flex items-center gap-1 h-8" aria-hidden="true">
      {bars.map((h, i) => (
        <motion.span
          key={i}
          className="w-1 rounded-full bg-linear-to-t from-cyan-500 via-violet-500 to-fuchsia-500"
          animate={
            active
              ? { height: [6, h * 0.68, 10, h * 0.52, 6] }
              : { height: 5 }
          }
          transition={
            active
              ? {
                  duration: 0.68 + (i % 4) * 0.14,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.04,
                }
              : { duration: 0.25 }
          }
        />
      ))}
    </div>
  );
}

function AuroraBackground({ isDark }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <motion.div
        animate={{ x: [0, 60, -30, 0], y: [0, -40, 30, 0], scale: [1, 1.15, 0.95, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className={`absolute -top-32 -left-32 h-96 w-96 rounded-full blur-3xl ${
          isDark ? "bg-cyan-500/15" : "bg-cyan-300/35"
        }`}
      />
      <motion.div
        animate={{ x: [0, -50, 40, 0], y: [0, 50, -30, 0], scale: [1, 1.2, 0.9, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className={`absolute top-1/3 -right-32 h-96 w-96 rounded-full blur-3xl ${
          isDark ? "bg-fuchsia-500/15" : "bg-fuchsia-300/30"
        }`}
      />
      <motion.div
        animate={{ x: [0, 40, -40, 0], y: [0, -30, 40, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className={`absolute bottom-0 left-1/3 h-80 w-80 rounded-full blur-3xl ${
          isDark ? "bg-emerald-500/10" : "bg-emerald-300/25"
        }`}
      />
    </div>
  );
}

function InternshipWorkScene({ id, isDark }) {
  const isRTGS = id === "rtgs";
  const accent = isRTGS
    ? isDark ? "text-cyan-300" : "text-cyan-700"
    : isDark ? "text-fuchsia-300" : "text-fuchsia-700";
  const glow = isRTGS
    ? isDark
      ? "from-cyan-500/20 via-blue-500/10 to-transparent border-cyan-500/25"
      : "from-cyan-100/80 via-blue-50 to-white border-cyan-300/70"
    : isDark
      ? "from-violet-500/20 via-fuchsia-500/10 to-transparent border-fuchsia-500/25"
      : "from-violet-100/80 via-fuchsia-50 to-white border-fuchsia-300/70";
  const label = isRTGS
    ? "Building FastAPI · PostgreSQL · AI Chatbot"
    : "Crafting Responsive JS / TS UI Components";

  return (
    <div
      className={`mt-5 flex flex-col items-center justify-between gap-4 rounded-2xl border bg-linear-to-r p-4 sm:flex-row ${glow}`}
    >
      <div className={`relative flex h-24 w-40 shrink-0 items-center justify-center rounded-xl ${isDark ? "bg-slate-950/70" : "bg-slate-900/90"}`}>
        <svg
          viewBox="0 0 180 110"
          className="h-24 w-40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect x="14" y="88" width="152" height="6" rx="3" fill="#334155" />
          <motion.g
            animate={{ y: [0, -4, 0], opacity: [0.65, 1, 0.65] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <rect
              x="104"
              y="14"
              width="52"
              height="24"
              rx="6"
              fill={isRTGS ? "#083344" : "#2e1065"}
              stroke={isRTGS ? "#22d3ee" : "#e879f9"}
              strokeWidth="1.2"
            />
            <line
              x1="112"
              y1="23"
              x2="136"
              y2="23"
              stroke={isRTGS ? "#67e8f9" : "#f0abfc"}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="112"
              y1="30"
              x2="146"
              y2="30"
              stroke={isRTGS ? "#38bdf8" : "#d8b4fe"}
              strokeWidth="2"
              strokeLinecap="round"
            />
          </motion.g>
          <rect x="142" y="74" width="12" height="14" rx="2" fill="#475569" />
          <motion.path
            d="M146 70 Q144 65 147 61"
            stroke="#94a3b8"
            strokeWidth="1.5"
            strokeLinecap="round"
            animate={{ opacity: [0.2, 0.9, 0.2], y: [0, -3, 0] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
          <motion.path
            d="M150 70 Q152 65 149 61"
            stroke="#94a3b8"
            strokeWidth="1.5"
            strokeLinecap="round"
            animate={{ opacity: [0.2, 0.9, 0.2], y: [0, -3, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, delay: 0.5 }}
          />
          <motion.g
            animate={{ y: [0, 1.5, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <path
              d="M34 88 C34 62, 68 62, 68 88 Z"
              fill={isRTGS ? "#0ea5e9" : "#a21caf"}
            />
            <circle cx="51" cy="46" r="13" fill="#e2e8f0" />
            <path
              d="M38 45 C38 33, 64 33, 64 44 C59 38, 44 38, 38 45 Z"
              fill="#0f172a"
            />
          </motion.g>
          <motion.circle
            cx="71"
            cy="83"
            r="3.2"
            fill="#e2e8f0"
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 0.35, repeat: Infinity }}
          />
          <motion.circle
            cx="79"
            cy="83"
            r="3.2"
            fill="#e2e8f0"
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 0.35, repeat: Infinity, delay: 0.17 }}
          />
          <path
            d="M78 86 L92 58 L128 58 L116 86 Z"
            fill="#1e293b"
            stroke={isRTGS ? "#22d3ee" : "#e879f9"}
            strokeWidth="1.5"
          />
          <motion.line
            x1="95"
            y1="66"
            x2="117"
            y2="66"
            stroke={isRTGS ? "#22d3ee" : "#f0abfc"}
            strokeWidth="2"
            strokeLinecap="round"
            animate={{ opacity: [0.35, 1, 0.35] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          />
          <motion.line
            x1="92"
            y1="72"
            x2="112"
            y2="72"
            stroke={isRTGS ? "#38bdf8" : "#a78bfa"}
            strokeWidth="2"
            strokeLinecap="round"
            animate={{ opacity: [0.35, 1, 0.35] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: 0.4 }}
          />
          <rect x="68" y="85" width="52" height="3.5" rx="1.5" fill="#64748b" />
        </svg>
      </div>

      <div className="flex-1 text-center sm:text-left">
        <p className={`text-xs font-semibold tracking-wide uppercase ${accent}`}>
          {isRTGS ? "Onsite Engineering · Live" : "Remote Development · Live"}
        </p>
        <p className={`mt-1 text-sm ${isDark ? "text-slate-200" : "text-slate-800"}`}>{label}</p>
        <div className={`mt-2 flex items-center justify-center gap-1.5 text-[11px] sm:justify-start ${isDark ? "text-slate-400" : "text-slate-600"}`}>
          <span
            className={`h-2 w-2 rounded-full animate-pulse ${
              isRTGS ? "bg-cyan-500" : "bg-fuchsia-500"
            }`}
          />
          {isRTGS
            ? "Shipping government REST APIs & AI features"
            : "Designing, debugging & reviewing UI modules"}
        </div>
      </div>
    </div>
  );
}

function ParticleCanvas({ isSpeaking, isDark }) {
  const canvasRef = useRef(null);
  const speakingRef = useRef(isSpeaking);
  const darkRef = useRef(isDark);

  useEffect(() => {
    speakingRef.current = isSpeaking;
  }, [isSpeaking]);

  useEffect(() => {
    darkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const palette = ["34, 211, 238", "96, 165, 250", "167, 139, 250", "232, 121, 249", "52, 211, 153"];
    const particles = Array.from({ length: 64 }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.9 + 0.4,
      dx: (Math.random() - 0.5) * 0.35,
      dy: (Math.random() - 0.5) * 0.35,
      hue: palette[i % palette.length],
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const speedBoost = speakingRef.current ? 2.2 : 1;
      const baseAlpha = darkRef.current ? 0.45 : 0.28;
      const alpha = speakingRef.current ? Math.min(0.8, baseAlpha + 0.3) : baseAlpha;

      particles.forEach((p) => {
        p.x += p.dx * speedBoost;
        p.y += p.dy * speedBoost;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, speakingRef.current ? p.r * 1.3 : p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, ${alpha})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 opacity-70 transition-opacity duration-500"
      aria-hidden="true"
    />
  );
}

function PortraitStage({
  videoRef,
  isSpeaking,
  isMuted,
  onPlay,
  onPause,
  onEnded,
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 120, damping: 18 });
  const springY = useSpring(y, { stiffness: 120, damping: 18 });
  const rotateY = useTransform(springX, [-0.5, 0.5], [-6, 6]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [6, -6]);

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      className="relative mx-auto w-full max-w-85 sm:max-w-md perspective-[1000px]"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <AnimatePresence>
        {isSpeaking && (
          <>
            <motion.div
              key="ring-1"
              initial={{ opacity: 0.75, scale: 0.96 }}
              animate={{ opacity: 0, scale: 1.18 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
              className="pointer-events-none absolute -inset-3 rounded-[2.4rem] border-2 border-cyan-400/65"
            />
            <motion.div
              key="ring-2"
              initial={{ opacity: 0.65, scale: 0.96 }}
              animate={{ opacity: 0, scale: 1.25 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut", delay: 0.6 }}
              className="pointer-events-none absolute -inset-3 rounded-[2.4rem] border-2 border-fuchsia-400/55"
            />
          </>
        )}
      </AnimatePresence>

      <motion.div
        className="pointer-events-none absolute -inset-5 rounded-[2.6rem] blur-2xl"
        animate={
          isSpeaking
            ? {
                opacity: [0.7, 1, 0.7],
                scale: [1, 1.07, 1],
                rotate: [0, 360],
                background: [
                  "conic-gradient(from 0deg, #06b6d4, #3b82f6, #8b5cf6, #ec4899, #10b981, #06b6d4)",
                  "conic-gradient(from 180deg, #06b6d4, #3b82f6, #8b5cf6, #ec4899, #10b981, #06b6d4)",
                ],
              }
            : {
                opacity: 0.45,
                scale: 1,
                rotate: 0,
                background:
                  "linear-gradient(135deg, rgba(6,182,212,0.5), rgba(139,92,246,0.35), rgba(236,72,153,0.4))",
              }
        }
        transition={
          isSpeaking
            ? { duration: 4, repeat: Infinity, ease: "linear" }
            : { duration: 0.5 }
        }
      />

      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={`relative rounded-[2.1rem] p-0.5 shadow-2xl transition-all duration-500 ${
          isSpeaking
            ? "bg-linear-to-tr from-cyan-400 via-fuchsia-500 to-emerald-400 shadow-cyan-500/45"
            : "bg-linear-to-br from-cyan-400/45 via-violet-500/25 to-fuchsia-500/45 shadow-cyan-950/50"
        }`}
      >
        <div className="relative overflow-hidden rounded-4xl bg-slate-950">
          {/* Pure video element — NO poster image, NO native audio bar, NO Picture-in-Picture */}
          <video
            ref={videoRef}
            playsInline
            preload="metadata"
            muted={isMuted}
            disablePictureInPicture
            controlsList="nodownload noplaybackrate nopictureinpicture"
            onPlay={onPlay}
            onPause={onPause}
            onEnded={onEnded}
            className="h-90 w-full bg-slate-950 object-cover object-top sm:h-115 lg:h-122.5"
          >
            <source src="/aravind-resume-intro.mp4" type="video/mp4" />
          </video>
        </div>
      </motion.div>
    </div>
  );
}

export default function App() {
  const videoRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("portfolio-theme") || "dark";
    }
    return "dark";
  });
  const isDark = theme === "dark";

  useEffect(() => {
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [selectedTech, setSelectedTech] = useState(null);

  const [chatInput, setChatInput] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hey! Ask me anything about Aravind's education, Java/Spring Boot experience, EduNavigator AI, internships, or contact details.",
      card: {
        label: "Resume Assistant",
        title: "Interactive Local Q&A",
        meta: "100% Free · Browser Speech API",
      },
    },
  ]);

  const stopSpeech = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  const speakText = useCallback(
    (text) => {
      if (videoRef.current) {
        videoRef.current.pause();
      }
      if (isMuted || !("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    },
    [isMuted]
  );

  const handlePlayIntro = () => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
      videoRef.current.play().catch((err) => {
        console.error("Video play error:", err);
      });
    }
  };

  const handleReplayIntro = () => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.muted = isMuted;
      videoRef.current.play().catch((err) => {
        console.error("Video replay error:", err);
      });
    }
  };

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleAskAssistant = useCallback(
    (text) => {
      const cleaned = text.trim();
      if (!cleaned) return;
      setMessages((prev) => [...prev, { role: "user", text: cleaned }]);
      setChatInput("");

      const lower = cleaned.toLowerCase();
      if (lower.startsWith("go to ") || lower.startsWith("open ") || lower.startsWith("show ")) {
        if (lower.includes("project")) scrollTo("projects");
        else if (lower.includes("skill")) scrollTo("skills");
        else if (lower.includes("journey") || lower.includes("education")) scrollTo("journey");
        else if (lower.includes("experience") || lower.includes("internship")) scrollTo("experience");
        else if (lower.includes("contact") || lower.includes("connect")) scrollTo("connect");
      }

      const result = getAssistantResponse(cleaned);
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", text: result.answer, card: result.card },
        ]);
        speakText(result.answer);
      }, 280);
    },
    [speakText]
  );

  const toggleVoiceRecognition = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice recognition is supported in Chrome, Edge, and Safari.");
      return;
    }
    if (isListening) {
      setIsListening(false);
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      handleAskAssistant(transcript);
    };
    recognition.start();
  };

  return (
    <div
      className={`relative min-h-screen overflow-x-clip transition-colors duration-300 selection:bg-cyan-500/30 ${
        isDark
          ? "bg-[#030712] text-slate-100 selection:text-cyan-100"
          : "bg-[#f4f7fb] text-slate-900 selection:text-cyan-900"
      }`}
    >
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-linear-to-r from-cyan-400 via-fuchsia-500 to-emerald-400"
      />

      <AuroraBackground isDark={isDark} />
      <ParticleCanvas isSpeaking={isSpeaking} isDark={isDark} />

      <nav
        className={`sticky top-0 z-40 border-b backdrop-blur-xl transition-colors duration-300 ${
          isDark
            ? "border-white/5 bg-[#030712]/80"
            : "border-slate-200/80 bg-white/80"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 sm:py-4">
          <button
            onClick={() => scrollTo("hero")}
            className={`flex items-center gap-2 text-xs font-bold tracking-[0.2em] sm:text-sm ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full transition-colors ${
                isSpeaking
                  ? "bg-fuchsia-500 shadow-[0_0_12px_rgba(232,121,249,0.9)] animate-pulse"
                  : "bg-cyan-500 shadow-[0_0_12px_rgba(34,211,238,0.9)]"
              }`}
            />
            DAMERA <span className={isDark ? "text-cyan-400" : "text-cyan-600"}>ARAVIND</span>
          </button>

          <div
            className={`hidden items-center gap-7 text-xs font-medium tracking-wider uppercase md:flex ${
              isDark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`transition ${
                  item.accent
                    ? isDark ? "hover:text-fuchsia-300" : "hover:text-fuchsia-600"
                    : isDark ? "hover:text-cyan-300" : "hover:text-cyan-600"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {/* Light / Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${
                isDark
                  ? "border-white/10 bg-white/5 text-amber-300 hover:border-amber-300/50 hover:bg-white/10"
                  : "border-slate-300 bg-white text-indigo-600 shadow-xs hover:border-indigo-400 hover:bg-indigo-50"
              }`}
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <a
              href="/damera_aravind_Updated_resume.pdf"
              download
              className={`hidden items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium transition sm:flex ${
                isDark
                  ? "border-white/10 bg-white/5 text-slate-200 hover:border-cyan-400/50 hover:text-white"
                  : "border-slate-300 bg-white text-slate-700 shadow-xs hover:border-cyan-500 hover:text-cyan-700"
              }`}
            >
              <FileDown className="h-3.5 w-3.5" /> Resume
            </a>

            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className={`flex h-9 w-9 items-center justify-center rounded-xl border transition md:hidden ${
                isDark
                  ? "border-white/10 bg-white/5 text-slate-200 hover:border-cyan-400/40"
                  : "border-slate-300 bg-white text-slate-700 hover:border-cyan-500"
              }`}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className={`overflow-hidden border-t backdrop-blur-2xl md:hidden ${
                isDark
                  ? "border-white/10 bg-[#050b18]/95"
                  : "border-slate-200 bg-white/95"
              }`}
            >
              <div className="flex flex-col gap-1 px-4 py-4">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollTo(item.id)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                      item.accent
                        ? isDark
                          ? "bg-fuchsia-500/10 text-fuchsia-200 hover:bg-fuchsia-500/20"
                          : "bg-fuchsia-100 text-fuchsia-700 hover:bg-fuchsia-200"
                        : isDark
                          ? "text-slate-200 hover:bg-white/5 hover:text-cyan-300"
                          : "text-slate-700 hover:bg-slate-100 hover:text-cyan-700"
                    }`}
                  >
                    {item.label}
                    <ChevronRight className="h-4 w-4 opacity-60" />
                  </button>
                ))}
                <a
                  href="/damera_aravind_Updated_resume.pdf"
                  download
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-cyan-500 via-blue-600 to-fuchsia-600 px-4 py-3 text-sm font-semibold text-white"
                >
                  <FileDown className="h-4 w-4" /> Download Resume
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* HERO SECTION */}
      <section
        id="hero"
        className="relative z-10 mx-auto grid min-h-[calc(100vh-68px)] max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-12 lg:py-20"
      >
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="order-2 text-center lg:order-1 lg:text-left"
        >
          <p
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1 text-[11px] font-medium tracking-wider sm:text-xs ${
              isDark
                ? "border-cyan-400/30 bg-linear-to-r from-cyan-500/15 to-fuchsia-500/15 text-cyan-200"
                : "border-cyan-300 bg-linear-to-r from-cyan-50 to-fuchsia-50 text-cyan-800"
            }`}
          >
            <Sparkles className={`h-3.5 w-3.5 ${isDark ? "text-fuchsia-300" : "text-fuchsia-600"}`} />
            Your next conversation starts here.
          </p>

          <h1
            className={`mt-5 text-3xl font-extrabold tracking-tight sm:mt-6 sm:text-5xl lg:text-6xl ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            DAMERA{" "}
            <span className="bg-linear-to-r from-cyan-500 via-fuchsia-500 to-emerald-500 bg-clip-text text-transparent">
              ARAVIND
            </span>
          </h1>

          <p
            className={`mt-4 text-lg font-medium leading-snug sm:text-2xl ${
              isDark ? "text-slate-200" : "text-slate-700"
            }`}
          >
            &ldquo;Not Just Writing Code.
            <br />
            <span className="bg-linear-to-r from-cyan-500 to-violet-500 bg-clip-text text-transparent">
              Building Intelligent Experiences.
            </span>&rdquo;
          </p>

          <p
            className={`mx-auto mt-4 max-w-xl text-sm leading-relaxed sm:mt-5 sm:text-base lg:mx-0 ${
              isDark ? "text-slate-400" : "text-slate-600"
            }`}
          >
            Exploring the intersection of software engineering, backend systems and artificial intelligence.
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:mt-8 sm:flex-row sm:flex-wrap lg:justify-start">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={handlePlayIntro}
              className="flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-cyan-400 via-blue-500 to-fuchsia-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition hover:opacity-95"
            >
              Play Intro Video <ChevronRight className="h-4 w-4" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => scrollTo("journey")}
              className={`rounded-xl border px-6 py-3 text-sm font-semibold transition ${
                isDark
                  ? "border-white/15 bg-white/5 text-white hover:border-cyan-400/50"
                  : "border-slate-300 bg-white text-slate-800 shadow-xs hover:border-cyan-500"
              }`}
            >
              Explore My Journey
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => scrollTo("assistant")}
              className={`flex items-center justify-center gap-2 rounded-xl border px-6 py-3 text-sm font-semibold transition ${
                isDark
                  ? "border-fuchsia-400/40 bg-fuchsia-500/10 text-fuchsia-200 hover:bg-fuchsia-500/20"
                  : "border-fuchsia-300 bg-fuchsia-50 text-fuchsia-700 hover:bg-fuchsia-100"
              }`}
            >
              <Mic className="h-4 w-4" /> Talk to My AI
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="order-1 lg:order-2"
        >
          <PortraitStage
            videoRef={videoRef}
            isSpeaking={isSpeaking}
            isMuted={isMuted}
            onPlay={() => setIsSpeaking(true)}
            onPause={() => setIsSpeaking(false)}
            onEnded={() => setIsSpeaking(false)}
          />

          <div
            className={`mx-auto mt-5 flex max-w-md flex-wrap items-center justify-center gap-2 rounded-2xl border p-2.5 backdrop-blur-md ${
              isDark
                ? "border-white/10 bg-slate-900/65"
                : "border-slate-200 bg-white/80 shadow-sm"
            }`}
          >
            <button
              onClick={isSpeaking ? stopSpeech : handlePlayIntro}
              className="flex items-center gap-1.5 rounded-xl bg-linear-to-r from-cyan-500 via-blue-600 to-fuchsia-600 px-4 py-2 text-xs font-semibold text-white transition hover:opacity-90"
            >
              {isSpeaking ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {isSpeaking ? "Pause" : "Play Video"}
            </button>
            <button
              onClick={handleReplayIntro}
              className={`flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs transition ${
                isDark
                  ? "border-white/10 text-slate-200 hover:bg-white/10"
                  : "border-slate-300 text-slate-700 hover:bg-slate-100"
              }`}
              title="Replay video"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Replay
            </button>
            <button
              onClick={() => {
                setIsMuted((m) => {
                  const next = !m;
                  if (videoRef.current) videoRef.current.muted = next;
                  return next;
                });
              }}
              className={`flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs transition ${
                isDark
                  ? "border-white/10 text-slate-200 hover:bg-white/10"
                  : "border-slate-300 text-slate-700 hover:bg-slate-100"
              }`}
              title={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted ? (
                <VolumeX className="h-3.5 w-3.5 text-rose-500" />
              ) : (
                <Volume2 className={`h-3.5 w-3.5 ${isDark ? "text-cyan-300" : "text-cyan-600"}`} />
              )}
              {isMuted ? "Muted" : "Sound On"}
            </button>
          </div>
        </motion.div>
      </section>

      {/* INTERACTIVE ASSISTANT */}
      <section id="assistant" className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`rounded-3xl border p-5 shadow-2xl backdrop-blur-xl sm:p-10 ${
            isDark
              ? "border-white/10 bg-linear-to-br from-slate-950/90 via-indigo-950/20 to-fuchsia-950/20"
              : "border-slate-200 bg-linear-to-br from-white via-indigo-50/40 to-fuchsia-50/40 shadow-slate-200/80"
          }`}
        >
          <div
            className={`flex flex-wrap items-end justify-between gap-4 border-b pb-6 ${
              isDark ? "border-white/10" : "border-slate-200"
            }`}
          >
            <div>
              <p className={`text-xs font-semibold tracking-[0.2em] uppercase ${isDark ? "text-fuchsia-400" : "text-fuchsia-600"}`}>
                Interactive Digital Assistant
              </p>
              <h2 className={`mt-2 text-2xl font-bold sm:text-3xl ${isDark ? "text-white" : "text-slate-900"}`}>
                Ask My Resume Assistant
              </h2>
              <p className={`mt-1 text-xs ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                100% free — powered by browser Speech Recognition &amp; Synthesis with resume-grounded answers.
              </p>
            </div>
            <SoundWaveform active={isSpeaking} />
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {QUICK_QUESTIONS.map((q) => (
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                key={q}
                onClick={() => handleAskAssistant(q)}
                className={`rounded-full border px-3 py-1.5 text-xs transition sm:px-3.5 ${
                  isDark
                    ? "border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400/50 hover:text-cyan-200"
                    : "border-slate-300 bg-white text-slate-700 hover:border-cyan-500 hover:text-cyan-700"
                }`}
              >
                {q}
              </motion.button>
            ))}
          </div>

          <div className="mt-6 max-h-80 space-y-4 overflow-y-auto pr-1 sm:pr-2">
            {messages.map((m, idx) => (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={idx}
                className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-full rounded-2xl px-4 py-3 text-sm leading-relaxed sm:max-w-2xl ${
                    m.role === "user"
                      ? isDark
                        ? "border border-cyan-400/30 bg-cyan-500/20 text-cyan-100"
                        : "border border-cyan-300 bg-cyan-100 text-cyan-950"
                      : isDark
                        ? "border border-white/10 bg-slate-900/90 text-slate-200"
                        : "border border-slate-200 bg-white text-slate-800 shadow-xs"
                  }`}
                >
                  {m.text}
                </div>
                {m.card && (
                  <div
                    className={`mt-2 rounded-xl border px-4 py-2 text-xs ${
                      isDark
                        ? "border-fuchsia-500/25 bg-fuchsia-950/20"
                        : "border-fuchsia-300 bg-fuchsia-50"
                    }`}
                  >
                    <span className={`text-[10px] font-semibold tracking-wider uppercase ${isDark ? "text-fuchsia-300" : "text-fuchsia-700"}`}>
                      {m.card.label}
                    </span>
                    <p className={`font-medium ${isDark ? "text-white" : "text-slate-900"}`}>{m.card.title}</p>
                    <p className={isDark ? "text-slate-400" : "text-slate-600"}>{m.card.meta}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAskAssistant(chatInput);
            }}
            className={`mt-6 flex items-center gap-2 rounded-2xl border p-2 ${
              isDark
                ? "border-white/15 bg-slate-900/90"
                : "border-slate-300 bg-white shadow-xs"
            }`}
          >
            <button
              type="button"
              onClick={toggleVoiceRecognition}
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition ${
                isListening
                  ? "bg-rose-500 text-white animate-pulse"
                  : isDark
                    ? "bg-white/5 text-cyan-300 hover:bg-white/10"
                    : "bg-slate-100 text-cyan-700 hover:bg-slate-200"
              }`}
              title="Ask with voice or navigate"
            >
              {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            </button>
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask about EduNavigator AI, education, Java, or say 'show projects'..."
              className={`w-full min-w-0 bg-transparent px-2 text-sm outline-none ${
                isDark ? "text-white placeholder-slate-500" : "text-slate-900 placeholder-slate-400"
              }`}
            />
            <button
              type="submit"
              className="flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-linear-to-r from-cyan-500 via-violet-600 to-fuchsia-600 px-3.5 text-xs font-semibold text-white transition hover:opacity-90 sm:px-4"
            >
              <Send className="h-3.5 w-3.5" /> <span className="hidden sm:inline">Ask</span>
            </button>
          </form>
        </motion.div>
      </section>

      {/* EDUCATION */}
      <section id="journey" className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <p className={`text-xs font-semibold tracking-[0.2em] uppercase ${isDark ? "text-cyan-400" : "text-cyan-600"}`}>
          My Journey
        </p>
        <h2 className={`mt-2 text-2xl font-bold sm:text-4xl ${isDark ? "text-white" : "text-slate-900"}`}>
          Academic{" "}
          <span className="bg-linear-to-r from-cyan-500 via-fuchsia-500 to-emerald-500 bg-clip-text text-transparent">
            Foundation
          </span>
        </h2>

        <div className="mt-8 space-y-5 sm:mt-10">
          {EDUCATION.map((edu, idx) => {
            const Icon = edu.icon;
            return (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -4, scale: 1.01 }}
                className={`rounded-3xl border bg-linear-to-br p-6 transition sm:p-8 ${
                  isDark
                    ? `${edu.gradient} ${edu.border}`
                    : `${edu.lightGradient} ${edu.lightBorder} shadow-sm`
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className={`rounded-2xl bg-linear-to-br p-3 text-white shadow-lg ${edu.iconBg}`}>
                      <Icon className="h-7 w-7" />
                    </div>
                    <div>
                      <span className={`text-[11px] font-semibold tracking-widest uppercase ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                        {edu.level}
                      </span>
                      <h3 className={`mt-1 text-xl font-bold sm:text-2xl ${isDark ? "text-white" : "text-slate-900"}`}>
                        {edu.school}
                      </h3>
                      <p className={`mt-1 text-sm sm:text-base ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                        {edu.degree}
                      </p>
                      <p className={`mt-1 text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                        {edu.period}
                      </p>
                    </div>
                  </div>
                  <div className={`rounded-2xl border px-5 py-3 text-center ${isDark ? edu.badgeBg : edu.lightBadgeBg}`}>
                    <p className="text-[10px] font-semibold tracking-widest uppercase">
                      {edu.scoreLabel}
                    </p>
                    <p className={`text-2xl font-extrabold ${isDark ? "text-white" : "text-slate-900"}`}>
                      {edu.scoreValue}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {edu.tags.map((t) => (
                    <span
                      key={t}
                      className={`rounded-full border px-3.5 py-1 text-xs ${
                        isDark
                          ? "border-white/10 bg-slate-950/50 text-slate-200"
                          : "border-slate-300/80 bg-white/80 text-slate-700"
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* INTERACTIVE TECH STACK */}
      <section id="skills" className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <p className={`text-xs font-semibold tracking-[0.2em] uppercase ${isDark ? "text-fuchsia-400" : "text-fuchsia-600"}`}>
          My Technical World
        </p>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className={`mt-2 text-2xl font-bold sm:text-4xl ${isDark ? "text-white" : "text-slate-900"}`}>
            Interactive Engineering Ecosystem
          </h2>
          <p className={`text-xs ${isDark ? "text-cyan-300" : "text-cyan-700"}`}>
            Tap any technology to view its logo &amp; usage
          </p>
        </div>

        <AnimatePresence>
          {selectedTech && (
            <motion.div
              key={selectedTech}
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              className={`mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-5 shadow-xl backdrop-blur-xl ${
                isDark
                  ? "border-cyan-400/40 bg-slate-900/90 shadow-cyan-950/50"
                  : "border-cyan-400 bg-white shadow-cyan-200/60"
              }`}
            >
              <div className="flex items-center gap-4">
                <motion.div
                  initial={{ rotate: -12, scale: 0.8 }}
                  animate={{ rotate: 0, scale: 1 }}
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br ${
                    TECH_LOGOS[selectedTech]?.color || "from-cyan-400 to-violet-500"
                  } text-lg font-extrabold tracking-tight text-white shadow-lg`}
                >
                  {TECH_LOGOS[selectedTech]?.badge || selectedTech.slice(0, 2).toUpperCase()}
                </motion.div>
                <div>
                  <h3 className={`text-lg font-bold sm:text-xl ${isDark ? "text-white" : "text-slate-900"}`}>
                    {selectedTech}
                  </h3>
                  <p className={`text-xs ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                    {TECH_LOGOS[selectedTech]?.note || "Part of Damera Aravind's engineering stack."}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedTech(null)}
                className={`rounded-lg border p-2 transition ${
                  isDark
                    ? "border-white/10 text-slate-400 hover:bg-white/10 hover:text-white"
                    : "border-slate-300 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                }`}
                aria-label="Close technology details"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_ECOSYSTEM.map((group, idx) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                whileHover={{ y: -5 }}
                className={`group rounded-2xl border p-6 backdrop-blur transition ${group.borderHover} ${
                  isDark
                    ? "border-white/10 bg-slate-900/60"
                    : "border-slate-200 bg-white/90 shadow-xs"
                }`}
              >
                <div className={`inline-flex rounded-xl bg-linear-to-br ${group.accent} p-2.5 text-white shadow-md`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className={`mt-4 text-lg font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>
                  {group.category}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => {
                    const active = selectedTech === item;
                    return (
                      <motion.button
                        whileHover={{ scale: 1.07 }}
                        whileTap={{ scale: 0.94 }}
                        key={item}
                        onClick={() => setSelectedTech(active ? null : item)}
                        className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs transition ${
                          active
                            ? isDark
                              ? "border-cyan-400 bg-cyan-500/20 text-cyan-200 shadow-sm shadow-cyan-500/30"
                              : "border-cyan-500 bg-cyan-50 text-cyan-800 shadow-sm"
                            : isDark
                              ? "border-white/10 bg-white/4 text-slate-300 hover:border-cyan-400/40 hover:text-white"
                              : "border-slate-200 bg-slate-50 text-slate-700 hover:border-cyan-400 hover:text-slate-950"
                        }`}
                      >
                        <span
                          className={`inline-flex h-4 w-4 items-center justify-center rounded bg-linear-to-br text-[8px] font-bold text-white ${
                            TECH_LOGOS[item]?.color || "from-cyan-500 to-blue-600"
                          }`}
                        >
                          {(TECH_LOGOS[item]?.badge || item[0]).slice(0, 2)}
                        </span>
                        {item}
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <p className={`text-xs font-semibold tracking-[0.2em] uppercase ${isDark ? "text-cyan-400" : "text-cyan-600"}`}>
          Project Universe
        </p>
        <h2 className={`mt-2 text-2xl font-bold sm:text-4xl ${isDark ? "text-white" : "text-slate-900"}`}>
          Systems Built to Solve Real Problems
        </h2>

        <div className="mt-8 space-y-6 sm:mt-10">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              whileHover={{ scale: 1.01 }}
              className={`rounded-3xl border bg-linear-to-r p-6 backdrop-blur transition sm:p-8 ${project.borderHover} ${
                isDark
                  ? `border-white/10 ${project.gradient}`
                  : `border-slate-200 ${project.lightGradient} shadow-sm`
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span
                    className={`text-xs font-semibold tracking-widest uppercase ${
                      isDark ? project.accentText : project.lightAccentText
                    }`}
                  >
                    0{idx + 1} · {project.subtitle}
                  </span>
                  <h3 className={`mt-2 text-xl font-bold sm:text-3xl ${isDark ? "text-white" : "text-slate-900"}`}>
                    {project.title}
                  </h3>
                </div>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition ${
                    isDark
                      ? "border-white/15 bg-white/5 text-white hover:bg-white/15"
                      : "border-slate-300 bg-white text-slate-800 hover:bg-slate-100"
                  }`}
                >
                  <FolderGit2 className="h-4 w-4" /> GitHub <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <ul className={`mt-5 space-y-2 text-sm ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                {project.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                    {h}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className={`rounded-full border px-3 py-1 text-xs font-medium ${
                      isDark
                        ? "border-white/10 bg-slate-950/70 text-slate-200"
                        : "border-slate-300 bg-white text-slate-700"
                    }`}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* INTERNSHIPS */}
      <section id="experience" className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <p className={`text-xs font-semibold tracking-[0.2em] uppercase ${isDark ? "text-cyan-400" : "text-cyan-600"}`}>
          Professional Journey
        </p>
        <h2 className={`mt-2 text-2xl font-bold sm:text-4xl ${isDark ? "text-white" : "text-slate-900"}`}>
          Internships &amp; Impact
        </h2>

        <div className="mt-8 space-y-6 border-l border-cyan-500/40 pl-4 sm:mt-10 sm:pl-6">
          {INTERNSHIPS.map((job, idx) => (
            <motion.div
              key={job.org}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -3 }}
              className={`relative rounded-2xl border p-5 transition sm:p-6 ${
                isDark
                  ? "border-white/10 bg-slate-900/60 hover:border-cyan-400/35"
                  : "border-slate-200 bg-white/90 shadow-xs hover:border-cyan-400"
              }`}
            >
              <span className="absolute -left-5.5 top-8 h-3 w-3 rounded-full bg-cyan-500 shadow-[0_0_12px_rgba(34,211,238,0.9)] sm:-left-7.75" />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className={`flex items-center gap-2 text-lg font-bold sm:text-xl ${isDark ? "text-white" : "text-slate-900"}`}>
                  <Briefcase className={`h-5 w-5 shrink-0 ${isDark ? "text-cyan-400" : "text-cyan-600"}`} />
                  {job.role}
                </h3>
                <span className={`text-xs font-medium ${isDark ? "text-cyan-300" : "text-cyan-700"}`}>
                  {job.period}
                </span>
              </div>
              <p className={`mt-1 text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                {job.org}
              </p>
              <ul className={`mt-4 space-y-2 text-sm ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                {job.points.map((p, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-fuchsia-500" />
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {job.tech.map((t) => (
                  <span
                    key={t}
                    className={`rounded-md px-2.5 py-1 text-xs ${
                      isDark ? "bg-white/5 text-slate-300" : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {t}
                  </span>
                ))}
              </div>

              <InternshipWorkScene id={job.id} isDark={isDark} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <p className={`text-xs font-semibold tracking-[0.2em] uppercase ${isDark ? "text-fuchsia-400" : "text-fuchsia-600"}`}>
          Achievements &amp; Credentials
        </p>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <motion.div
            whileHover={{ y: -4, scale: 1.01 }}
            className={`flex items-start gap-4 rounded-2xl border p-6 transition ${
              isDark
                ? "border-cyan-400/30 bg-linear-to-br from-cyan-500/10 to-blue-600/5"
                : "border-cyan-300 bg-linear-to-br from-cyan-50 to-blue-50 shadow-xs"
            }`}
          >
            <Award className={`h-8 w-8 shrink-0 ${isDark ? "text-cyan-300" : "text-cyan-600"}`} />
            <div>
              <h3 className={`text-lg font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
                Oracle Certified Professional
              </h3>
              <p className={`mt-1 text-sm ${isDark ? "text-cyan-200" : "text-cyan-700"}`}>
                Java SE 17 Developer
              </p>
            </div>
          </motion.div>
          <motion.div
            whileHover={{ y: -4, scale: 1.01 }}
            className={`flex items-start gap-4 rounded-2xl border p-6 transition ${
              isDark
                ? "border-fuchsia-400/30 bg-linear-to-br from-fuchsia-500/10 to-violet-600/5"
                : "border-fuchsia-300 bg-linear-to-br from-fuchsia-50 to-violet-50 shadow-xs"
            }`}
          >
            <Sparkles className={`h-8 w-8 shrink-0 ${isDark ? "text-fuchsia-300" : "text-fuchsia-600"}`} />
            <div>
              <h3 className={`text-lg font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
                National-Level Hackathon Finalist
              </h3>
              <p className={`mt-1 text-sm ${isDark ? "text-fuchsia-200" : "text-fuchsia-700"}`}>
                Business Analytics track — building data workflows for large datasets.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CONNECT */}
      <section id="connect" className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div
          className={`grid items-center gap-8 rounded-3xl border p-6 sm:gap-10 sm:p-12 lg:grid-cols-[1fr_240px] ${
            isDark
              ? "border-white/10 bg-linear-to-br from-slate-900/90 via-indigo-950/40 to-fuchsia-950/30"
              : "border-slate-200 bg-linear-to-br from-white via-indigo-50/60 to-fuchsia-50/50 shadow-lg shadow-slate-200/70"
          }`}
        >
          <div>
            <p className={`text-xs font-semibold tracking-[0.2em] uppercase ${isDark ? "text-cyan-400" : "text-cyan-600"}`}>
              Connect With Me
            </p>
            <h2 className={`mt-3 text-xl font-bold leading-snug sm:text-3xl ${isDark ? "text-white" : "text-slate-900"}`}>
              &ldquo;Every interesting idea starts with a conversation. Let&rsquo;s create something meaningful.&rdquo;
            </h2>

            <div className={`mt-6 flex flex-col gap-3 text-sm sm:flex-row sm:flex-wrap sm:gap-4 ${isDark ? "text-slate-300" : "text-slate-700"}`}>
              <a
                href={`mailto:${PROFILE.email}`}
                className={`flex items-center gap-2 transition ${isDark ? "hover:text-cyan-300" : "hover:text-cyan-700"}`}
              >
                <Mail className={`h-4 w-4 shrink-0 ${isDark ? "text-cyan-400" : "text-cyan-600"}`} />
                {PROFILE.email}
              </a>
              <a
                href={`tel:${PROFILE.phone.replace(/\s/g, "")}`}
                className={`flex items-center gap-2 transition ${isDark ? "hover:text-cyan-300" : "hover:text-cyan-700"}`}
              >
                <Phone className={`h-4 w-4 shrink-0 ${isDark ? "text-cyan-400" : "text-cyan-600"}`} />
                {PROFILE.phone}
              </a>
              <span className="flex items-center gap-2">
                <MapPin className={`h-4 w-4 shrink-0 ${isDark ? "text-fuchsia-400" : "text-fuchsia-600"}`} />
                {PROFILE.location}
              </span>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              {["GitHub", "LinkedIn", "LeetCode"].map((label) => {
                const href =
                  label === "GitHub"
                    ? PROFILE.github
                    : label === "LinkedIn"
                      ? PROFILE.linkedin
                      : PROFILE.leetcode;
                return (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className={`rounded-xl border px-5 py-2.5 text-xs font-semibold transition ${
                      isDark
                        ? "border-white/15 bg-white/5 text-white hover:border-cyan-400/50"
                        : "border-slate-300 bg-white text-slate-800 shadow-xs hover:border-cyan-500 hover:text-cyan-700"
                    }`}
                  >
                    {label}
                  </a>
                );
              })}
            </div>
          </div>

          <div className="mx-auto overflow-hidden rounded-2xl border border-cyan-400/40 shadow-xl">
            <img
              src="/aravind-portrait.jpeg"
              alt="Damera Aravind"
              className="h-56 w-48 object-cover object-top sm:h-60 sm:w-52"
            />
          </div>
        </div>
      </section>

      {/* CLEAN FOOTER */}
      <footer className={`relative z-10 border-t py-8 ${isDark ? "border-white/5" : "border-slate-200"}`}>
        <div className={`mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs sm:flex-row sm:px-6 ${isDark ? "text-slate-500" : "text-slate-500"}`}>
          <p>&copy; {new Date().getFullYear()} Damera Aravind. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className={`transition ${isDark ? "hover:text-cyan-300" : "hover:text-cyan-700"}`}>
              GitHub
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className={`transition ${isDark ? "hover:text-cyan-300" : "hover:text-cyan-700"}`}>
              LinkedIn
            </a>
            <a href={`mailto:${PROFILE.email}`} className={`transition ${isDark ? "hover:text-cyan-300" : "hover:text-cyan-700"}`}>
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}