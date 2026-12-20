// Centralized portfolio data to easily swap details later

export const portfolioData = {
  personal: {
    name: "Priyanshu Arya",
    college: "Sagar Institute Of Science Technology And Research Bhopal",
    branch: "Computer Science Engineering",
    year: "3rd Year",
    tagline: "Full-Stack Developer & Gen AI Enthusiast",
    taglines: [
      "Full-Stack Developer",
      "Gen AI Developer",
      "Software Engineer",
      "Problem Solver"
    ],
    bio: "I am a 3rd-year Computer Science Engineering student passionate about Software Engineering, skilled in Full-Stack Development, Generative AI, and Data Structures & Algorithms, with experience building scalable AI-powered applications.",
    email: "apriyanshu719@gmail.com",
    github: "https://github.com/PriyanshuCoder2004",
    linkedin: "https://linkedin.com/in/priyanshu-arya-5054192a3",
    resumeUrl: "/Priyanshu_Arya_Resume.pdf"
  },
  stats: [
    { label: "Projects Built", value: "5+" },
    { label: "Problems Solved", value: "500+" },
    { label: "Current CGPA", value: "8.00/10" },
    { label: "Certifications", value: "5+" }
  ],
  skills: [
    {
      category: "Languages",
      items: [
        { name: "JavaScript", icon: "Js" },
        { name: "TypeScript", icon: "Ts" },
        { name: "C", icon: "C" },
        { name: "C++", icon: "Cpp" },
        { name: "Python", icon: "Py" }
      ]
    },
    {
      category: "Frontend",
      items: [
        { name: "React.js", icon: "React" },
        { name: "Next.js", icon: "Next" },
        { name: "Tailwind CSS", icon: "Tailwind" },
        { name: "Three.js / React Three Fiber", icon: "Three" },
        { name: "Framer Motion", icon: "Framer" }
      ]
    },
    {
      category: "Backend & Database",
      items: [
        { name: "Node.js", icon: "Node" },
        { name: "Express.js", icon: "Express" },
        { name: "PostgreSQL", icon: "PostgreSQL" },
        { name: "Prisma", icon: "Prisma" },
        { name: "MongoDB", icon: "Mongo" },
        { name: "VectorDB", icon: "VectorDB" }
      ]
    },
    {
      category: "DevOps & Tools",
      items: [
        { name: "Git & GitHub", icon: "Git" },
        { name: "VS Code", icon: "VisualStudioCode" },
        { name: "Postman", icon: "Postman" },
        { name: "AWS", icon: "Aws" },
        { name: "Vercel / Netlify", icon: "Vercel" }
      ]
    },
    {
      category: "Core Computer Science",
      items: [
        { name: "Data Structures & Algorithms", icon: "Dsa" },
        { name: "Object-Oriented Programming (OOPs)", icon: "Oops" },
        { name: "Database Management Systems (DBMS)", icon: "Dbms" },
        { name: "Operating Systems", icon: "Os" }
      ]
    },
    {
      category: "GEN AI",
      items: [
        { name: "AI Agents", icon: "AI Agents" },
        { name: "RAG", icon: "RAG" },
        { name: "LangChain", icon: "LangChain" },
        { name: "LangGraph", icon: "LangGraph" },
        { name: "LLM", icon: "LLM" }
      ]
    }
  ],
  projects: [
    {
      id: 1,
      title: "SkillBridge - Academia–Industry Placement Portal",
      description: "Built a full-stack academia–industry placement portal uniting 4 role portals (Student, Faculty, Company, Admin) for skill diagnostics, readiness analytics, AI mentoring, and campus hiring. Architected a modular Node.js/Express REST API backed by Prisma ORM and Supabase PostgreSQL (43 tables) with JWT/RBAC auth, Cloudinary, Brevo SMTP, server-graded MCQs, explainable skill-fit matching, DPDP consent controls, and Gemini AI roadmaps—deployed on Vercel & Render via GitHub Actions CI/CD.",
      image: "/skillbridge.png",
      tech: ["React", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "Prisma", "Gemini AI"],
      github: "https://github.com/PriyanshuCoder2004/SkillBridge",
      live: "https://skill-bridge-htx8.vercel.app/"
    },
    {
      id: 2,
      title: "HireFlow AI - Job Search Assistant",
      description: "Architected an AI-powered job search assistant featuring resume analysis, job tracking, interview preparation, and automated cover letter generation. Developed 20+ scalable REST APIs and managed 8 MongoDB collections to support end-to-end recruitment workflows, building an AI-driven job matching engine.",
      image: "/hireflow.png",
      tech: ["FastAPI", "React.js", "MongoDB", "OpenAI API", "Python"],
      github: "https://github.com/PriyanshuCoder2004/HireFlow-Ai-",
      live: "https://github.com/PriyanshuCoder2004/HireFlow-Ai-"
    },
    {
      id: 3,
      title: "Developer Saathi AI - Serverless Dev Learning Hub",
      description: "Built an AI-powered developer learning platform featuring modules for technical tutoring, document summarization, code debugging, and quiz generation. Architected a 100% serverless AWS backend using 5 Lambda microservices, API Gateway, Cognito, DynamoDB, S3, and Bedrock with English/Hindi AI interactions.",
      image: "/devsaathi.png",
      tech: ["React", "TypeScript", "AWS Lambda", "DynamoDB", "Amazon Bedrock", "S3"],
      github: "https://github.com/PriyanshuCoder2004/DevSaathi-AI-All-in-one-platform-",
      live: "https://dev-saathi-ai-all-in-one-platform.vercel.app"
    },
    {
      id: 4,
      title: "Resume Ranker AI - Semantic Resume Screener",
      description: "Built a GenAI-powered resume screening and ranking platform utilizing TF-IDF vectorization, Cosine Similarity, and Google Gemini API to parse and rank candidate profiles. Designed a custom NLP pipeline achieving 99.2% alignment accuracy and integrated a RAG recruiter Q&A assistant.",
      image: "/resumeranker.png",
      tech: ["GenAI (Gemini)", "NLP", "Python", "Flask", "Scikit-Learn", "SQLite", "NLTK"],
      github: "https://github.com/PriyanshuCoder2004/Resume-Ranker-AI",
      live: "https://resume-ranker-ai-7not.onrender.com"
    },
    {
      id: 5,
      title: "Swiggy Clone - Modern Food Ordering Web App",
      description: "A fully responsive food ordering web application replicating Swiggy's core features. Includes dynamic restaurant listings, filterable menus, interactive food search, and reactive cart management with optimized React state cycles.",
      image: "/swiggy.png",
      tech: ["React.js", "Tailwind CSS", "JavaScript", "Context API"],
      github: "https://github.com/PriyanshuCoder2004/Swiggy1-Clone",
      live: "https://swiggy1-clone-33jr.vercel.app/"
    }
  ],
  achievements: [
    {
      title: "Solved 500+ DSA Problems",
      description: "Solved over 500 algorithmic problems across LeetCode, GeeksforGeeks, and CodeChef demonstrating advanced logic and problem-solving skills.",
      badge: "Coding Stats"
    },
    {
      title: "Prompt Engineering & Programming - Columbia+",
      description: "Mastered prompt design, LLM application development, and OpenAI API integrations under Columbia University + course certificate (Sep 2025).",
      badge: "Columbia+ Cert",
      image: "/columbia-prompt-engineering.png"
    },
    {
      title: "Google & Kaggle AI Agents Intensive Course",
      description: "Completed the 5-day AI Agents Intensive Course. Gained hands-on experience in Agentic AI workflows, LLM orchestration, tool calling, and RAG architectures (Dec 2025).",
      badge: "Google/Kaggle Cert",
      image: "/google-ai-agents.png"
    },
    {
      title: "Introduction to Data Science - Cisco",
      description: "Completed the Cisco Networking Academy course in Introduction to Data Science, verifying key skills in data visualization, analysis, and data-driven problem solving.",
      badge: "Cisco Cert",
      image: "/cisco-data-science.png"
    },
    {
      title: "Introduction to Modern AI - Cisco",
      description: "Earned the Cisco credential in Introduction to Modern AI, covering machine learning concepts, AI pipelines, neural networks, and modern intelligent systems.",
      badge: "Cisco Cert",
      image: "/cisco-modern-ai.png"
    },
    {
      title: "Apply AI: Analyze Customer Reviews - Cisco",
      description: "Acquired practical expertise in building sentiment classifiers and NLP pipelines to extract and evaluate customer feedback reviews.",
      badge: "Cisco Cert",
      image: "/cisco-analyze-reviews.png"
    }
  ]
};
