export const site = {
  name: "Devang Sharma",
  role: "Full Stack Developer",
  email: "sdevang195@gmail.com",
  phone: "+91 787-866-9758",
  location: "Pune, Maharashtra",
  linkedin: "https://www.linkedin.com/in/devang-sharma-11a132212/",
  github: "https://github.com/Devang078",
  resume: "/Devang_Sharma_Resume.pdf",
  tagline:
    "I’m a Full Stack Developer specializing in Java, Spring Boot, React, and FastAPI. I build secure, scalable web applications and enterprise AI solutions, bridging reliable full-stack architecture with production-grade RAG-based applications.",
};

export const workSection = {
  eyebrow: "Selected work",
  heading: "Engineering software that turns complex workflows into practical solutions.",
  support:
    "I build secure backend systems, intuitive web applications, and knowledge-driven AI platforms designed for real-world use.",
};

export const experienceSection = {
  eyebrow: "Experience",
  heading: "Building Full-Stack & Enterprise AI Solutions",
};

export const contactSection = {
  eyebrow: "Contact",
  heading: "Let's build something meaningful.",
  support:
    "Open to exciting opportunities and collaborations in full-stack development, secure backend engineering, and AI-powered applications. Let's turn complex problems into reliable, thoughtfully engineered solutions.",
};

export const experience = {
  title: "Full Stack Developer",
  company: "Dhrishti System Private Limited",
  location: "Pune, Maharashtra",
  period: "November 2025 – Present",
  highlights: [
    "Develop and maintain scalable applications using Java, Spring Boot, React, and REST APIs, contributing to backend engineering and frontend delivery.",
    "Implement secure backend services with Spring Security, authentication, authorization, request validation, and structured exception handling.",
    "Build responsive, reusable interfaces using React and Material UI, with a focus on accessibility, UI consistency, and cross-device usability.",
    "Enhance document-processing and knowledge-management workflows spanning regulatory crawling, document chunking, metadata management, indexing, and Retrieval-Augmented Generation (RAG).",
    "Develop FastAPI-based query workflows and Streamlit interfaces that integrate retrieved context, source citations, and confidence signals into AI-powered responses.",
    "Improve application reliability through debugging, validation enhancements, accessibility checks, and production support.",
  ],
};

export const projects = [
  {
    featured: true,
    index: "01",
    category: "Featured project",
    tag: "AI / RAG",
    title: "Enterprise AI Platform",
    role: "Full-stack · Enterprise AI · Knowledge retrieval",
    description:
      "Building a multi-tenant AI platform that enables organizations to deploy private assistants grounded in their own knowledge bases, with traceable answers and secure access controls.",
    stack: ["Next.js", "FastAPI", "MongoDB", "Qdrant", "Redis", "Docker"],
    points: [
      {
        label: "Ingestion",
        text: "Document uploads and regulatory crawling, with parsing, chunking, metadata enrichment, embeddings, and vector indexing.",
      },
      {
        label: "Retrieval",
        text: "Knowledge retrieval pipelines that connect relevant document context to AI-generated responses.",
      },
      {
        label: "Answers",
        text: "Streaming responses with source citations, confidence context, and pluggable LLM backends.",
      },
    ],
  },
  {
    featured: false,
    index: "02",
    category: "Backend engineering",
    tag: "Security · APIs",
    title: "Entity Task Management System",
    role: "Java · Security · Workflow automation",
    description:
      "A role-based task management system designed to organize users, responsibilities, and operational workflows through secure APIs and structured access control.",
    stack: ["Java 21", "Spring Boot", "Spring Security", "MongoDB", "JSP", "JWT", "Docker"],
    points: [
      {
        label: "Security",
        text: "Four-tier role-based access control, session authentication, and JWT-protected REST APIs.",
      },
      {
        label: "Workflows",
        text: "Task assignments, attachments, notifications, approval flows, and OTP-based password recovery.",
      },
    ],
  },
  {
    featured: false,
    index: "03",
    category: "Real-time applications",
    tag: "WebSockets",
    title: "Stream Talk — Real-Time Chat",
    role: "Full-stack · WebSockets · Messaging",
    description:
      "A real-time messaging application that brings conversations to life through persistent chat history, secure user authentication, and responsive interfaces.",
    stack: ["Java", "Spring Boot", "WebSocket", "React", "MongoDB"],
    points: [
      {
        label: "Messaging",
        text: "WebSocket-based communication for responsive, low-latency message exchange.",
      },
      {
        label: "Integration",
        text: "Spring Boot APIs and MongoDB persistence for users and conversations.",
      },
    ],
  },
  {
    featured: false,
    index: "04",
    category: "E-commerce",
    tag: "Full-stack",
    title: "Trade Nest — E-Commerce Platform",
    role: "Web development · REST APIs · Data management",
    description:
      "An end-to-end shopping application connecting product discovery, customer accounts, cart management, and order workflows through an integrated frontend and backend.",
    stack: ["Java", "Spring Boot", "React", "MongoDB", "REST APIs"],
    points: [
      {
        label: "Backend",
        text: "RESTful services for managing products, users, carts, and orders with MongoDB.",
      },
      {
        label: "Interface",
        text: "Responsive React components integrated with backend services for core shopping journeys.",
      },
    ],
  },
];

export const servicesSection = {
  eyebrow: "What I bring",
  heading: "Full-stack craft for real products.",
  support:
    "Full-stack engineering, secure backends, and practical enterprise AI — a coherent stack for shipping dependable software.",
};

export const services = [
  {
    index: "01",
    title: "Full-Stack Development",
    description:
      "Building responsive web applications with React and Next.js, backed by well-structured APIs and reliable data layers.",
    stack: ["React", "Next.js", "JavaScript", "REST APIs"],
  },
  {
    index: "02",
    title: "Backend Engineering & API Security",
    description:
      "Developing secure REST APIs, authentication flows, role-based access controls, and backend services built for maintainability.",
    stack: ["Java", "Spring Boot", "Spring Security", "FastAPI"],
  },
  {
    index: "03",
    title: "AI Integration & RAG Systems",
    description:
      "Integrating language models with document processing, embeddings, vector search, and source-grounded responses for knowledge-driven applications.",
    stack: ["LLM Integration", "RAG", "Embeddings", "Qdrant"],
  },
  {
    index: "04",
    title: "Data & Document Workflows",
    description:
      "Engineering document ingestion, metadata management, indexing, and retrieval workflows that make information easier to organize and access.",
    stack: ["MongoDB", "Redis", "Vector Indexing", "Docker"],
  },
];

export const skillsSection = {
  eyebrow: "Capabilities",
  heading: "Engineering across the stack. Building with AI in mind.",
  support:
    "I bring together backend engineering, modern frontend development, and AI-driven information retrieval to build secure, reliable applications for real-world workflows.",
};

export const skillGroups = [
  {
    label: "Languages",
    description:
      "The foundations behind application logic, data handling, and web development.",
    featured: false,
    items: ["Java", "JavaScript", "SQL", "HTML", "CSS"],
  },
  {
    label: "Backend Engineering",
    description:
      "Building structured APIs, secure services, and maintainable application workflows.",
    featured: false,
    items: [
      "Spring Boot",
      "Spring Security",
      "Spring Web",
      "Spring Data JPA",
      "Hibernate",
      "FastAPI",
      "REST APIs",
      "WebSocket",
    ],
  },
  {
    label: "Frontend Development",
    description:
      "Creating responsive, accessible interfaces with reusable components and consistent interactions.",
    featured: false,
    items: ["React", "Next.js", "JSP", "Material UI"],
  },
  {
    label: "AI & Retrieval Systems",
    description:
      "Connecting language models with relevant knowledge, document pipelines, and traceable responses.",
    featured: true,
    items: [
      "RAG",
      "LLM Integration",
      "Embeddings",
      "Vector Search",
      "Document Processing",
      "Chunking",
      "Knowledge Bases",
    ],
  },
  {
    label: "Data & Infrastructure",
    description:
      "Managing application data, retrieval infrastructure, and containerized development environments.",
    featured: false,
    items: [
      "MongoDB",
      "MySQL",
      "Qdrant",
      "Redis",
      "S3 / MinIO",
      "Docker",
      "Docker Compose",
    ],
  },
  {
    label: "Security & Tools",
    description:
      "Applying access control, authentication, and version control to build dependable services.",
    featured: false,
    items: ["JWT", "RBAC", "BCrypt", "Swagger / OpenAPI", "Git", "GitHub"],
  },
];
