export interface SkillItem {
  name: string;
  category: "Programming" | "AI & ML" | "Web Development" | "Tools" | "AI Tools" | "Core Skills";
  status: "Exploring" | "Beginner" | "Learning" | "Comfortable" | "Project Experience";
  description: string;
  iconName: string;
  highlight?: boolean;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  statusBadge: string;
  features: string[];
  type: "academic" | "exploration" | "experiment";
}

export interface JourneyMilestone {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
}

export interface ExploringCard {
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  topics: string[];
  color: string;
}

export interface VisionPillar {
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  focusAreas: string[];
}

export interface SocialLink {
  platform: string;
  username: string;
  url: string;
  icon: string;
  description: string;
  color: string;
}

export const PERSONAL_INFO = {
  name: "Mathivanan",
  shortName: "Mathi",
  monogram: "M/AI",
  title: "Artificial Intelligence & Machine Learning Engineering Student",
  degree: "B.Tech — Artificial Intelligence & Machine Learning Engineering",
  year: "1st Year (2025–2029)",
  university: "SRM University, Ramapuram",
  campus: "Ramapuram Campus",
  location: "Chennai, Tamil Nadu, India",
  email: "mathivanan.ai.eng@gmail.com",
  brandStatement: "Learning today. Building tomorrow. Exploring the future of AI.",
  bio: "I'm a first-year Artificial Intelligence & Machine Learning engineering student at SRM University, Ramapuram, Chennai, exploring AI, machine learning, software development, and emerging technologies by learning, experimenting, and building projects.",
  heroTypingTitles: [
    "AI & ML Student",
    "Machine Learning Explorer",
    "Python Developer",
    "Software Developer",
    "AI Enthusiast",
    "Technology Explorer",
    "Future AI Engineer",
  ],
  statusTag: "Actively Learning & Building",
};

export const NAV_LINKS = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Education", href: "#education" },
  { name: "Journey", href: "#journey" },
  { name: "Projects", href: "#projects" },
  { name: "AI Lab", href: "#ai-lab" },
  { name: "Exploring", href: "#exploring" },
  { name: "Vision", href: "#vision" },
  { name: "Contact", href: "#contact" },
];

export const SKILL_STATUS_CONFIG = {
  "Exploring": {
    label: "Exploring",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/30",
    text: "text-cyan-300",
    glow: "shadow-[0_0_12px_rgba(6,182,212,0.25)]",
  },
  "Beginner": {
    label: "Beginner",
    bg: "bg-blue-500/10",
    border: "border-blue-500/30",
    text: "text-blue-300",
    glow: "shadow-[0_0_12px_rgba(59,130,246,0.25)]",
  },
  "Learning": {
    label: "Learning",
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/30",
    text: "text-indigo-300",
    glow: "shadow-[0_0_12px_rgba(99,102,241,0.25)]",
  },
  "Comfortable": {
    label: "Comfortable",
    bg: "bg-purple-500/10",
    border: "border-purple-500/30",
    text: "text-purple-300",
    glow: "shadow-[0_0_12px_rgba(168,85,247,0.25)]",
  },
  "Project Experience": {
    label: "Project Experience",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
    text: "text-emerald-300",
    glow: "shadow-[0_0_12px_rgba(16,185,129,0.25)]",
  },
};

export const SKILLS_DATA: SkillItem[] = [
  // Programming
  { name: "Python", category: "Programming", status: "Comfortable", description: "Primary language for AI/ML experimentation, data structures, and automation scripting.", iconName: "Terminal", highlight: true },
  { name: "C", category: "Programming", status: "Learning", description: "Academic foundation in memory management, pointers, and computational logic.", iconName: "Cpu" },
  { name: "C++", category: "Programming", status: "Learning", description: "Exploring Object-Oriented Programming and algorithmic problem solving.", iconName: "Code2" },
  { name: "Java", category: "Programming", status: "Beginner", description: "Understanding OOP concepts, classes, inheritance, and application design.", iconName: "Coffee" },
  { name: "JavaScript", category: "Programming", status: "Comfortable", description: "Modern ES6+ for dynamic frontends, DOM manipulation, and interactive logic.", iconName: "FileCode" },
  { name: "TypeScript", category: "Programming", status: "Learning", description: "Building type-safe scalable applications and modern React interfaces.", iconName: "Layers" },

  // AI & Machine Learning
  { name: "Artificial Intelligence", category: "AI & ML", status: "Exploring", description: "Studying search algorithms, heuristic evaluation, and foundational AI principles.", iconName: "BrainCircuit", highlight: true },
  { name: "Machine Learning", category: "AI & ML", status: "Learning", description: "Exploring supervised/unsupervised learning, regression, and classification algorithms.", iconName: "Activity", highlight: true },
  { name: "Deep Learning", category: "AI & ML", status: "Exploring", description: "Understanding multi-layer perceptrons, forward & backpropagation fundamentals.", iconName: "Network" },
  { name: "Neural Networks", category: "AI & ML", status: "Learning", description: "Visualizing activation functions, gradient descent, and loss optimization.", iconName: "Workflow" },
  { name: "Data Analysis", category: "AI & ML", status: "Learning", description: "Exploring NumPy, Pandas for data cleaning, preprocessing, and statistical insights.", iconName: "BarChart3" },
  { name: "Generative AI", category: "AI & ML", status: "Exploring", description: "Experimenting with Large Language Models, prompt crafting, and AI-assisted workflows.", iconName: "Sparkles", highlight: true },

  // Web Development
  { name: "HTML5", category: "Web Development", status: "Comfortable", description: "Semantic markup, accessibility hierarchy, and clean modern DOM structuring.", iconName: "Layout" },
  { name: "CSS3 & Modern Styles", category: "Web Development", status: "Comfortable", description: "Flexbox, CSS Grid, custom properties, glassmorphic UI, and fluid responsive layouts.", iconName: "Palette" },
  { name: "React", category: "Web Development", status: "Comfortable", description: "Component-driven development, custom hooks, and reactive UI state management.", iconName: "Atom", highlight: true },
  { name: "Next.js", category: "Web Development", status: "Learning", description: "App router architecture, server components, and optimized web performance.", iconName: "Globe" },
  { name: "Tailwind CSS", category: "Web Development", status: "Comfortable", description: "Utility-first modern styling for ultra-fast aesthetic web prototyping.", iconName: "Wind" },

  // Tools
  { name: "Git", category: "Tools", status: "Comfortable", description: "Version control, branching, committing, and code history management.", iconName: "GitBranch" },
  { name: "GitHub", category: "Tools", status: "Comfortable", description: "Repository hosting, collaborative workflows, and open-source exploration.", iconName: "Github" },
  { name: "VS Code", category: "Tools", status: "Comfortable", description: "Configured IDE environment with Python, C++, and Web development extensions.", iconName: "AppWindow" },
  { name: "Jupyter Notebook", category: "Tools", status: "Learning", description: "Interactive exploratory computing, data visualization, and ML prototyping.", iconName: "BookOpen" },
  { name: "Google Colab", category: "Tools", status: "Learning", description: "Cloud GPU experimentation for AI model training and ML tutorials.", iconName: "Cloud" },
  { name: "Postman", category: "Tools", status: "Beginner", description: "Testing REST API endpoints and inspecting HTTP requests & responses.", iconName: "Send" },

  // AI Tools
  { name: "ChatGPT", category: "AI Tools", status: "Comfortable", description: "Prompt engineering, conceptual debugging, and technical documentation synthesis.", iconName: "Bot" },
  { name: "Claude", category: "AI Tools", status: "Comfortable", description: "Deep architectural reasoning, code review, and algorithmic explanations.", iconName: "MessageSquareCode" },
  { name: "Gemini", category: "AI Tools", status: "Comfortable", description: "Multimodal AI research, code assistance, and fast technical queries.", iconName: "Sparkle" },
  { name: "GitHub Copilot", category: "AI Tools", status: "Learning", description: "AI pair programming to accelerate boilerplate syntax and discover idiomatic patterns.", iconName: "TerminalSquare" },

  // Core Skills
  { name: "Problem Solving", category: "Core Skills", status: "Learning", description: "Breaking complex engineering problems down into structured modular steps.", iconName: "CheckCircle2" },
  { name: "Logical Thinking", category: "Core Skills", status: "Comfortable", description: "Algorithmic reasoning, edge-case evaluation, and clear mathematical reasoning.", iconName: "Lightbulb" },
  { name: "Critical Thinking", category: "Core Skills", status: "Learning", description: "Evaluating trade-offs between different algorithmic approaches and architectures.", iconName: "Compass" },
  { name: "Continuous Learning", category: "Core Skills", status: "Project Experience", description: "Self-driven daily commitment to exploring new AI breakthroughs and technologies.", iconName: "Flame", highlight: true },
  { name: "Teamwork & Collaboration", category: "Core Skills", status: "Comfortable", description: "Effective communication and peer collaboration during academic and hackathon projects.", iconName: "Users" },
  { name: "Technical Research", category: "Core Skills", status: "Learning", description: "Reading AI research blogs, documentation, and technical documentation.", iconName: "Search" },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "ai-study-assistant",
    number: "01",
    title: "AI Smart Study Assistant & CLI",
    category: "AI & Python Project",
    description: "An intelligent command-line academic companion built in Python that analyzes student lecture notes, generates topic flashcards, and provides automated summaries using natural language APIs.",
    technologies: ["Python", "OpenAI / Gemini API", "Rich CLI", "JSON Data Store"],
    githubUrl: "https://github.com/Mathivanan-Official",
    liveUrl: "#contact",
    statusBadge: "Active Experiment",
    features: [
      "Automated note summarization and key concept extraction",
      "Interactive flashcard quiz mode directly in the terminal",
      "Local JSON caching for offline topic revision",
      "Terminal UI with rich color formatting and progress meters"
    ],
    type: "experiment"
  },
  {
    id: "ml-dataset-classifier",
    number: "02",
    title: "Exploratory ML Classifier & Data Pipeline",
    category: "Machine Learning",
    description: "A machine learning data exploration pipeline that cleans raw datasets, performs exploratory statistical analysis (EDA), and compares baseline classification models (Logistic Regression vs Decision Trees).",
    technologies: ["Python", "Pandas", "NumPy", "Scikit-Learn", "Matplotlib"],
    githubUrl: "https://github.com/Mathivanan-Official",
    liveUrl: "#ai-lab",
    statusBadge: "Learning Milestone",
    features: [
      "Automated missing value imputation and feature scaling",
      "Confusion matrix and ROC curve accuracy visualization",
      "Comparison matrix of classification metrics (Precision, Recall, F1)",
      "Interactive Jupyter notebook with step-by-step documentation"
    ],
    type: "exploration"
  },
  {
    id: "neural-network-visualizer",
    number: "03",
    title: "Interactive Neural Net Forward-Prop Demo",
    category: "AI Visualization & Web",
    description: "A dynamic web-based 2-layer neural network simulator that visualizes input features, node activations, synaptic weights, and forward-propagation decision boundaries in real time.",
    technologies: ["Next.js", "TypeScript", "HTML5 Canvas", "Tailwind CSS"],
    githubUrl: "https://github.com/Mathivanan-Official",
    liveUrl: "#ai-lab",
    statusBadge: "Interactive Lab",
    features: [
      "Real-time weight adjustment with live boundary updates",
      "Visual neuron firing states across hidden layers",
      "Custom dataset generator (Linear, Circular, XOR problem)",
      "Smooth Canvas rendering at 60 FPS"
    ],
    type: "experiment"
  },
  {
    id: "student-academic-manager",
    number: "04",
    title: "Academic Task & Lab Assignment Hub",
    category: "Software Development",
    description: "A focused student productivity web application designed to track university coursework, lab assignment deadlines, and exam schedules with local persistent storage.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "LocalStorage API"],
    githubUrl: "https://github.com/Mathivanan-Official",
    liveUrl: "https://github.com/Mathivanan-Official",
    statusBadge: "Academic Project",
    features: [
      "Categorized assignment tracking with countdown timers",
      "Course-wise progress metrics and GPA calculator preview",
      "Offline persistence with zero external server dependencies",
      "Clean dark-mode first design system"
    ],
    type: "academic"
  }
];

export const LEARNING_JOURNEY: JourneyMilestone[] = [
  {
    step: "01",
    title: "Discover",
    subtitle: "Igniting Curiosity in Computing",
    description: "Started discovering the world of programming, understanding how code commands translate into dynamic software and computational logic.",
    tags: ["Computational Thinking", "First Hello World", "Logic Fundamentals"]
  },
  {
    step: "02",
    title: "Learn",
    subtitle: "Building Core Academic Foundations",
    description: "Enrolled in B.Tech AI & ML at SRM University Ramapuram. Actively developing solid foundations in Python, C, Discrete Mathematics, Data Structures, and Computer Science basics.",
    tags: ["Python & C", "Mathematics for AI", "SRM Ramapuram", "Data Structures"]
  },
  {
    step: "03",
    title: "Build",
    subtitle: "Turning Theory into Practical Code",
    description: "Creating small projects, command-line utilities, data visualization scripts, and interactive web tools to solidify theoretical knowledge through hands-on practice.",
    tags: ["CLI Tools", "Data Analysis", "Interactive Prototyping", "GitHub"]
  },
  {
    step: "04",
    title: "Explore",
    subtitle: "Diving into Modern AI & ML Systems",
    description: "Investigating how machine learning algorithms work under the hood, exploring neural networks, Generative AI models, and modern full-stack web technologies.",
    tags: ["Neural Networks", "Scikit-Learn", "Generative AI", "Full-Stack Web"]
  },
  {
    step: "05",
    title: "Grow",
    subtitle: "Continuous Improvement & Future Horizon",
    description: "Constantly expanding skills through collaborative hackathons, student coding clubs, open-source repositories, and staying up to date with frontier AI breakthroughs.",
    tags: ["Hackathons", "Continuous Learning", "Open Source", "Future AI Engineer"]
  }
];

export const CURRENTLY_EXPLORING: ExploringCard[] = [
  {
    title: "Artificial Intelligence",
    subtitle: "Foundations & Principles",
    description: "Exploring foundational AI concepts, search strategies, knowledge representations, and how intelligent algorithms solve real-world complexities.",
    icon: "BrainCircuit",
    topics: ["Search Algorithms", "Heuristic Optimization", "Knowledge Graphs", "Agent Architectures"],
    color: "from-indigo-500/20 to-purple-500/10"
  },
  {
    title: "Machine Learning",
    subtitle: "Data-Driven Algorithms",
    description: "Learning the mathematics of machine learning: data preprocessing, model training, cross-validation, and predictive modeling.",
    icon: "Network",
    topics: ["Supervised Learning", "Linear & Logistic Models", "Decision Trees", "Model Evaluation"],
    color: "from-blue-500/20 to-cyan-500/10"
  },
  {
    title: "Generative AI",
    subtitle: "Frontier LLMs & Prompting",
    description: "Exploring Large Language Models (LLMs), prompt engineering paradigms, embeddings, and integrating AI capabilities into modern applications.",
    icon: "Sparkles",
    topics: ["Prompt Engineering", "LLM APIs", "Context Windows", "AI Workflow Automation"],
    color: "from-purple-500/20 to-pink-500/10"
  },
  {
    title: "Software Engineering",
    subtitle: "Architecture & Clean Code",
    description: "Learning how to write clean, modular, maintainable code with solid design patterns, type safety, and efficient algorithms.",
    icon: "Layers",
    topics: ["Modular Architecture", "Clean Code Practices", "Design Patterns", "Algorithmic Efficiency"],
    color: "from-cyan-500/20 to-blue-500/10"
  },
  {
    title: "Data Analysis",
    subtitle: "Insights & Visualization",
    description: "Exploring exploratory data analysis (EDA), statistical reasoning, data manipulation with Pandas, and data visualization.",
    icon: "BarChart3",
    topics: ["Pandas & NumPy", "Data Cleaning", "Matplotlib & Seaborn", "Statistical Summaries"],
    color: "from-emerald-500/20 to-teal-500/10"
  },
  {
    title: "Open Source",
    subtitle: "Collaboration & Community",
    description: "Learning Git and GitHub workflows, code reviews, collaborative version control, and contributing to open developer ecosystems.",
    icon: "GitPullRequest",
    topics: ["Git Workflow", "Open Source Repositories", "Code Collaboration", "Documentation"],
    color: "from-violet-500/20 to-indigo-500/10"
  }
];

export const VISION_PILLARS: VisionPillar[] = [
  {
    title: "Intelligent Applications",
    subtitle: "AI-Powered Problem Solving",
    description: "Building responsive, modern applications that leverage machine learning to automate tedious tasks and assist users with contextual intelligence.",
    icon: "Cpu",
    focusAreas: ["Smart Note Assistants", "Real-Time Classification", "Context-Aware Web Apps"]
  },
  {
    title: "Machine Learning Systems",
    subtitle: "Predictive & Adaptive Models",
    description: "Deepening knowledge of machine learning pipelines that train on structured data to output reliable, actionable predictions.",
    icon: "Activity",
    focusAreas: ["Feature Engineering", "Model Benchmarking", "Evaluation Metrics"]
  },
  {
    title: "AI Assistants & Agents",
    subtitle: "Augmenting Human Productivity",
    description: "Exploring how autonomous and semi-autonomous AI assistants can help students and developers work with greater speed and clarity.",
    icon: "Bot",
    focusAreas: ["CLI Copilots", "Study Organizers", "Code Assistants"]
  },
  {
    title: "Developer Tools",
    subtitle: "Empowering Engineers",
    description: "Creating developer-first utilities, visualization dashboards, and scripts that make coding, debugging, and data exploration frictionless.",
    icon: "Terminal",
    focusAreas: ["Visualizers", "CLI Utilities", "Scaffold Generators"]
  },
  {
    title: "Smart Automation",
    subtitle: "Streamlining Repetitive Work",
    description: "Designing intelligent automation pipelines that bridge APIs, process incoming data, and execute routine workflows without human overhead.",
    icon: "Workflow",
    focusAreas: ["Data Sync Pipelines", "Batch Processing", "Notification Bots"]
  },
  {
    title: "Future AI Experiments",
    subtitle: "Frontier Explorations",
    description: "Continually experimenting at the intersection of AI, creative web interfaces, 3D graphics, and intuitive human-computer interaction.",
    icon: "Sparkles",
    focusAreas: ["Canvas AI Visualizers", "Multimodal Interfaces", "Interactive Labs"]
  }
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: "GitHub",
    username: "Mathivanan-Official",
    url: "https://github.com/Mathivanan-Official",
    icon: "Github",
    description: "Explore my code repositories, experiments, and open-source learning.",
    color: "hover:border-purple-500/50 hover:shadow-[0_0_20px_rgba(124,58,237,0.3)]"
  },
  {
    platform: "LinkedIn",
    username: "Mathivanan AI",
    url: "https://linkedin.com/in/mathivanan-ai",
    icon: "Linkedin",
    description: "Connect with me professionally and follow my engineering journey.",
    color: "hover:border-blue-500/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]"
  },
  {
    platform: "X (Twitter)",
    username: "@mathivanan_ai",
    url: "https://twitter.com",
    icon: "Twitter",
    description: "Insights on AI discoveries, tech discussions, and student building.",
    color: "hover:border-cyan-500/50 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)]"
  },
  {
    platform: "Instagram",
    username: "@mathi_builds",
    url: "https://instagram.com",
    icon: "Instagram",
    description: "Behind the scenes of my student life, university events, and setup.",
    color: "hover:border-pink-500/50 hover:shadow-[0_0_20px_rgba(236,72,153,0.3)]"
  },
  {
    platform: "YouTube",
    username: "Mathivanan Tech",
    url: "https://youtube.com",
    icon: "Youtube",
    description: "Exploring tech walkthroughs, coding demos, and project showcases.",
    color: "hover:border-red-500/50 hover:shadow-[0_0_20px_rgba(239,68,68,0.3)]"
  },
  {
    platform: "Email",
    username: "mathivanan.ai.eng@gmail.com",
    url: "mailto:mathivanan.ai.eng@gmail.com",
    icon: "Mail",
    description: "Direct channel for collaborations, hackathon teams, and inquiries.",
    color: "hover:border-emerald-500/50 hover:shadow-[0_0_20px_rgba(16,185,129,0.3)]"
  }
];

export const EDUCATION_INFO = {
  degree: "B.Tech in Artificial Intelligence & Machine Learning",
  institution: "SRM University, Ramapuram",
  campus: "Ramapuram Campus, Bharathi Salai, Ramapuram",
  city: "Chennai",
  state: "Tamil Nadu",
  country: "India",
  year: "1st Year (2025 – 2029)",
  status: "In Progress (Currently Enrolled)",
  curriculumHighlights: [
    "Programming in Python & C with Problem Solving",
    "Calculus, Linear Algebra & Discrete Mathematics for AI",
    "Digital Logic Design & Computer Organization Fundamentals",
    "Data Structures & Algorithm Basics",
    "Engineering Physics & Computational Laboratories",
    "Introduction to Artificial Intelligence Systems"
  ],
  academicFocus: "Building a rigorous conceptual foundation in mathematical principles and algorithmic thinking before advancing to deep neural architectures."
};

export const ACHIEVEMENTS_DATA = [
  {
    title: "1st Year Engineering Academic Foundation",
    category: "Academic Milestones",
    description: "Actively building strong foundational knowledge in computational mathematics, programming logic, and AI principles at SRM University.",
    status: "Current Pursuit",
    icon: "GraduationCap"
  },
  {
    title: "Python & Data Structures Mastery Track",
    category: "Coding & Practice",
    description: "Consistent problem-solving practice solving algorithms, recursion problems, and data structure implementations.",
    status: "Daily Practice",
    icon: "Code"
  },
  {
    title: "University Technical Workshops & Hackathons",
    category: "Technical Events",
    description: "Participating in university-level technical workshops, coding bootcamps, and student AI club events.",
    status: "Active Participant",
    icon: "Trophy"
  },
  {
    title: "Open-Source & AI Community Exploration",
    category: "Community & Growth",
    description: "Engaging with developer communities, reading AI research breakdowns, and studying open-source machine learning repositories.",
    status: "Ongoing Journey",
    icon: "Compass"
  }
];
