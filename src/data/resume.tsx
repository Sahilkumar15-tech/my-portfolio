import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Java } from "@/components/ui/svgs/java";

export const DATA = {
  name: "Sahil Kumar",
  initials: "SK",
  url: "https://sahilkumar.dev", // Default portfolio URL for metadata
  location: "Bengaluru, Karnataka, India",
  locationLink: "https://www.google.com/maps/place/Bengaluru,+Karnataka,+India",
  description: "MCA student building web apps and machine learning projects.",
  summary:
    "MCA (2027) student at PES University, Bengaluru, specializing in data-driven computing (NLP, deep learning, ML). Builds full-stack web apps with React, TypeScript, Node.js and Spring Boot, and Python ML projects covering OCR/NLP, clustering, graph neural networks and LLM agents. Looking for a software, web or AI/ML internship.",
  // TODO: Add your real avatar image to /public/me.jpg and update this path
  avatarUrl: "/placeholder-avatar.png",
  skills: [
    { name: "Python", icon: Python },
    { name: "JavaScript" },
    { name: "TypeScript", icon: Typescript },
    { name: "Java", icon: Java },
    { name: "SQL" },
    { name: "React", icon: ReactLight },
    { name: "Node.js", icon: Nodejs },
    { name: "Express" },
    { name: "Spring Boot" },
    { name: "FastAPI" },
    { name: "REST APIs" },
    { name: "Streamlit" },
    { name: "Scikit-Learn" },
    { name: "PyTorch Geometric" },
    { name: "OpenCV" },
    { name: "EasyOCR" },
    { name: "Sentence-Transformers" },
    { name: "Pandas" },
    { name: "NumPy" },
    { name: "LangChain" },
    { name: "MCP" },
    { name: "Gemini API" },
    { name: "MongoDB" },
    { name: "MySQL" },
    { name: "PostgreSQL", icon: Postgresql },
    { name: "Git" },
    { name: "GitHub" },
    { name: "Linux" },
    { name: "Jupyter" },
    { name: "Vitest" },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "sahilkumar15012005@gmail.com",
    // Phone number intentionally omitted per requirements
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/Sahilkumar15-tech",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/sahil-kumar9902315845",
        icon: Icons.linkedin,
        navbar: true,
      },
      email: {
        name: "Email",
        url: "mailto:sahilkumar15012005@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },
  work: [
    {
      company: "Dyashin Technosoft Pvt. Ltd.",
      href: "",
      badges: [],
      location: "Bengaluru, India",
      title: "React JS Intern",
      logoUrl: "",
      start: "Jan 2025",
      end: "Mar 2025",
      description:
        "Built and debugged responsive web interfaces and reusable React components, following team coding standards.",
    },
    {
      company: "TechOctanet Services Pvt. Ltd.",
      href: "",
      badges: [],
      location: "Bengaluru, India",
      title: "Python Development Intern",
      logoUrl: "",
      start: "Feb 2025",
      end: "Mar 2025",
      description:
        "Wrote and tested Python code for assigned development tasks.",
    },
  ],
  education: [
    {
      school: "PES University, Bengaluru",
      href: "https://pes.edu",
      degree: "MCA (CGPA 7.19/10)",
      logoUrl: "",
      start: "2025",
      end: "2027",
    },
    {
      school: "Surana College, Bengaluru",
      href: "https://suranacollege.edu.in",
      degree: "B.Sc. Computer Applications (CGPA 7.23/10)",
      logoUrl: "",
      start: "2022",
      end: "2025",
    },
  ],
  certifications: [
    {
      title: "OCI Certified AI Foundations Associate",
      issuer: "Oracle",
      dates: "Sep 2026",
      description: "Foundational knowledge of AI concepts, machine learning, and OCI AI services.",
    },
    {
      title: "Oracle Certified Foundations Associate – Agentic AI",
      issuer: "Oracle",
      dates: "Sep 2026",
      description: "Architecture, frameworks, and deployment strategies for autonomous agentic AI workflows.",
    },
  ],
  beyondCode: [
    {
      title: "National-Level Javelin Thrower",
      achievement: "1 Silver, 1 Bronze Medal",
      description: "Competed at the national level in javelin throw, securing podium finishes.",
    },
    {
      title: "Volleyball Team Leader & University Player",
      achievement: "Bangalore University player (3 times), Team Leader at 3rd State Mini Olympic Games (2024)",
      description: "Led volleyball teams in state-level championships and represented Bangalore University across three seasons.",
    },
  ],
  projects: [
    {
      title: "EvalAI",
      category: "ai-ml",
      href: "https://github.com/Sahilkumar15-tech/EvalAI", // TODO: add link if custom URL exists
      dates: "2025",
      active: true,
      description:
        "Student Assignment Evaluation Assistant. Reads answer-sheet images with OpenCV + EasyOCR and scores answers against 5-concept rubrics using Sentence-Transformer embeddings, TF-IDF similarity and a negation guard. On a 24-image benchmark: 100% ID extraction, 1.56% character error rate, scores within 0.79 marks (MAE) of faculty. Streamlit dashboard for OCR correction, score override, Markdown/JSON export.",
      technologies: [
        "Python",
        "OpenCV",
        "EasyOCR",
        "Sentence-Transformers",
        "Scikit-Learn",
        "Streamlit",
      ],
      links: [
        // TODO: add real repository or live demo link
        /*
        {
          type: "Source",
          href: "https://github.com/Sahilkumar15-tech/EvalAI",
          icon: <Icons.github className="size-3" />,
        },
        */
      ],
      image: "",
      video: "",
    },
    {
      title: "Lazarus",
      category: "both",
      href: "https://github.com/Sahilkumar15-tech/Lazarus", // TODO: add link if custom URL exists
      dates: "2026",
      active: true,
      description:
        "AI CI Failure Repair Agent (Agentathon 2026, Team FluxWave). A GitHub webhook triggers a FastAPI service when a workflow fails; it fetches logs, uses Gemini to diagnose and propose a search/replace patch, commits to a separate branch, and opens a pull request only after checks pass. Safeguards: exact-match patch validation, patch-size limit, retry cap, loop prevention.",
      technologies: [
        "Python",
        "FastAPI",
        "Gemini API",
        "GitHub Actions",
      ],
      links: [
        // TODO: add real repository or live demo link
      ],
      image: "",
      video: "",
    },
    {
      title: "JavaLens",
      category: "web",
      href: "https://github.com/Sahilkumar15-tech/JavaLens", // TODO: add link if custom URL exists
      dates: "2025",
      active: true,
      description:
        "Java Learning Platform. Compiles and runs Java on a real JVM with inline diagnostics, async execution, stop control and stdin. Timeouts, output limits, workspace cleanup, 13 integration tests against the real JDK.",
      technologies: [
        "Spring Boot",
        "React",
        "TypeScript",
        "Monaco Editor",
      ],
      links: [
        // TODO: add real repository or live demo link
      ],
      image: "",
      video: "",
    },
    {
      title: "CampusXchange",
      category: "web",
      href: "https://github.com/Sahilkumar15-tech/CampusXchange", // TODO: add link if custom URL exists
      dates: "2025",
      active: true,
      description:
        "Campus Marketplace. Full-stack marketplace for students to buy and sell textbooks, electronics and hostel essentials. REST APIs, responsive React + TypeScript UI, API health monitoring, centralized error handling, tests with Vitest and Supertest.",
      technologies: [
        "React",
        "TypeScript",
        "Node.js",
        "Express",
        "MongoDB",
      ],
      links: [
        // TODO: add real repository or live demo link
      ],
      image: "",
      video: "",
    },
    {
      title: "Post-Hoc Explanation Reliability in GNN Fraud Detection",
      category: "ai-ml",
      href: "",
      dates: "2025",
      active: true,
      description:
        "Studied how class-imbalance correction affects explanation reliability on the Elliptic Bitcoin dataset; trained GraphSAGE with BCE, class-weighted BCE and focal loss (alpha 0.75, gamma 2.0); compared GNNExplainer and PGExplainer.",
      technologies: [
        "Python",
        "PyTorch Geometric",
      ],
      links: [
        // TODO: add real repository or live demo link
      ],
      image: "",
      video: "",
    },
    {
      title: "Startup Ecosystem Growth Analysis",
      category: "ai-ml",
      href: "",
      dates: "2025",
      active: true,
      description:
        "Clustered Indian states into High/Medium/Low growth-policy zones with K-Means (k=3) on 3,000 funding records (2015–2020); a Gradient Boosting classifier reached 97.3% accuracy; Streamlit app returns a state's zone and funding trend.",
      technologies: [
        "Python",
        "Pandas",
        "Scikit-Learn",
        "Streamlit",
      ],
      links: [
        // TODO: add real repository or live demo link
      ],
      image: "",
      video: "",
    },
  ],
  hackathons: [
    {
      title: "Agentathon 2026 (Team FluxWave)",
      dates: "2026",
      location: "Bengaluru, India",
      description:
        "Built Lazarus — an AI CI Failure Repair Agent that catches GitHub Actions workflow failures, retrieves logs, leverages Gemini for patch formulation, and creates validated automated pull requests.",
      image: "",
      links: [],
    },
  ],
} as const;
