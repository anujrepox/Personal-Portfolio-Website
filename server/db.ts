import fs from 'fs';
import path from 'path';
import { Project, Skill, ExperienceItem, EducationItem, ContactMessage, DeveloperProfile, DeploymentGuide } from '../src/types.js';

interface DatabaseSchema {
  profile: DeveloperProfile;
  projects: Project[];
  skills: Skill[];
  experience: ExperienceItem[];
  education: EducationItem[];
  messages: ContactMessage[];
  deploymentGuides: DeploymentGuide[];
}

const DB_FILE_PATH = path.join(process.cwd(), 'data_store.json');

const INITIAL_PROFILE: DeveloperProfile = {
  name: "Alex Morgan",
  title: "Senior Full-Stack & Distributed Systems Engineer",
  headline: "Architecting high-throughput backend services, resilient database systems & reactive web interfaces.",
  bio: "Full-stack engineer with 6+ years of experience engineering production web platforms, event-driven microservices, and modern web applications. Passionate about database optimization, clean API design, and intuitive user experiences.",
  location: "San Francisco, CA (Open to Remote)",
  email: "alex.morgan.dev@gmail.com",
  github: "https://github.com/alexmorgandev",
  linkedin: "https://linkedin.com/in/alexmorgandev",
  twitter: "https://x.com/alexmorgandev",
  blogUrl: "https://dev.to/alexmorgan",
  availability: "Available for Hire",
  yearsExperience: 6,
  productionDeploys: 340,
  githubContributions: 2480,
  globalUsersServed: "1.2M+",
  resumeDownloadUrl: "#resume"
};

const INITIAL_PROJECTS: Project[] = [
  {
    id: "proj-1",
    title: "CloudPulse Distributed APM",
    slug: "cloudpulse-apm",
    summary: "Real-time distributed tracing, latency profiling and telemetry metrics collector handling 45k+ events/sec.",
    description: "CloudPulse is a high-throughput Application Performance Monitoring platform built with Node.js, Express, PostgreSQL, and Redis. It ingests OpenTelemetry spans, aggregates microservice latency percentiles (p50, p95, p99), and visualizes request flamegraphs with interactive dependency topologies.",
    category: "Distributed Systems",
    tags: ["Node.js", "Express", "PostgreSQL", "Redis", "TypeScript", "React", "Docker", "OpenTelemetry"],
    techStack: ["Node.js / Express", "PostgreSQL (TimescaleDB)", "Redis Cache", "React 19", "Tailwind CSS", "Motion"],
    highlights: [
      "Optimized query execution plan reducing aggregate latency query time from 840ms to 42ms via PostgreSQL composite indexing and BRIN indexes.",
      "Engineered a resilient Redis sliding-window rate limiter & write-buffer to prevent database thrashing during traffic spikes.",
      "Designed an interactive live trace waterfall viewer in React with canvas-accelerated rendering."
    ],
    metrics: [
      { label: "Throughput", value: "45,000 req/sec", trend: "↑ Scaled 5x" },
      { label: "Query Latency", value: "38ms p95", trend: "↓ 62% reduction" },
      { label: "Data Retention", value: "10B+ traces", trend: "Lossless compression" }
    ],
    architecture: {
      summary: "Distributed microservice architecture with asynchronous ingest queues, Redis write-back buffer, and PostgreSQL structured storage.",
      database: "PostgreSQL with partitioned tables and BRIN indexing for high-velocity time-series span data.",
      backend: "Node.js / Express clustered workers with zero-dependency event bus and Redis pub/sub.",
      frontend: "React SPA with Web Worker parsing of large trace graphs and responsive Tailwind UI.",
      cacheOrQueue: "Redis Cluster for trace hot-cache and BullMQ worker pipeline.",
      diagramSteps: [
        "Client App → Ingest API Gateway (Express / Rate Limited)",
        "Ingest API → Redis Buffer & Queue",
        "Worker Pool → Batched Flush to PostgreSQL Partitioned Table",
        "Dashboard Frontend ← REST API + Server-Sent Events (SSE) Live Stream"
      ],
      keyDecisions: [
        "Chose PostgreSQL table partitioning over separate NoSQL engine to maintain unified relational queries with ACID guarantees.",
        "Implemented sliding-window Redis cache to debounce live dashboard polling."
      ]
    },
    githubUrl: "https://github.com/alexmorgandev/cloudpulse-apm",
    liveDemoUrl: "https://cloudpulse-demo.internal",
    demoType: "interactive",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    stars: 342,
    featured: true,
    status: "Production",
    date: "2025 - Present",
    createdAt: new Date().toISOString()
  },
  {
    id: "proj-2",
    title: "NeuralFlow Studio",
    slug: "neuralflow-studio",
    summary: "Collaborative agentic AI workflow builder with automated tool calling, streaming outputs, and vector memory.",
    description: "A full-stack generative AI workspace that enables teams to design, test, and orchestrate autonomous multi-model agents. Features visual node graph execution, Gemini 3.7 integration with server-side proxying, memory recall with pgvector embeddings, and real-time output streaming.",
    category: "AI & ML",
    tags: ["React", "Node.js", "Gemini 3.7", "PostgreSQL", "pgvector", "TypeScript", "Tailwind CSS"],
    techStack: ["React 19", "Express.js", "Google GenAI SDK", "PostgreSQL + pgvector", "Zustand", "Motion"],
    highlights: [
      "Constructed a secure backend proxy pipeline using Google GenAI SDK with SSE streaming responses and error circuit breakers.",
      "Implemented semantic search memory using PostgreSQL pgvector with cosine similarity distance indexing.",
      "Engineered an infinite-canvas node editor with responsive layout algorithms and instant preview sandbox."
    ],
    metrics: [
      { label: "Executions", value: "250,000+", trend: "Active developers" },
      { label: "TTFT (Stream)", value: "280ms", trend: "Instant response" },
      { label: "Vector Search", value: "4.2ms", trend: "Sub-10ms precision" }
    ],
    architecture: {
      summary: "Event-driven workflow execution engine with server-side AI model integration, streaming response handlers, and vector memory persistence.",
      database: "PostgreSQL with pgvector extension for agent knowledge base embeddings and execution history.",
      backend: "Node.js Express with SSE streaming endpoints and task orchestrator.",
      frontend: "React with custom SVG/Canvas node connections, markdown rendering, and real-time token streaming.",
      cacheOrQueue: "In-memory LRU cache for prompt templates and active workflow session states.",
      diagramSteps: [
        "User Prompt / Trigger → Workflow Graph Execution Engine",
        "Orchestrator → Vector Database Context Retrieval (pgvector)",
        "Backend Service → Gemini API Server-Side Model Inference",
        "Server → SSE Stream to Client with Real-time Node Status Updates"
      ],
      keyDecisions: [
        "Executed all LLM operations on Express server backend to guard keys and enforce strict system prompt safeguards.",
        "Employed Server-Sent Events over WebSockets for lightweight, reconnect-friendly token streaming."
      ]
    },
    githubUrl: "https://github.com/alexmorgandev/neuralflow-studio",
    liveDemoUrl: "https://neuralflow.internal",
    demoType: "interactive",
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    stars: 518,
    featured: true,
    status: "Enterprise",
    date: "2025",
    createdAt: new Date().toISOString()
  },
  {
    id: "proj-3",
    title: "HyperStore E-Commerce Engine",
    slug: "hyperstore-engine",
    summary: "Event-driven, high-concurrency commerce backend with ACID inventory locking, Redis cart sessions, and webhook orchestration.",
    description: "Built to handle flash-sale traffic spikes with zero inventory overselling. Features distributed transaction management, optimistic concurrency control with row-level locks in PostgreSQL, Stripe payment processing with idempotency keys, and sub-15ms checkout pipelines.",
    category: "Full-Stack",
    tags: ["Node.js", "Express", "PostgreSQL", "Redis", "React", "Docker", "Stripe API"],
    techStack: ["Express.js", "PostgreSQL", "Redis", "React", "TypeScript", "Tailwind CSS"],
    highlights: [
      "Eliminated inventory race conditions under 10k concurrent checkouts using PostgreSQL `SELECT FOR UPDATE` and Redis token bucket reservations.",
      "Constructed idempotent webhook receiver handling Stripe events with guaranteed once-and-only-once delivery semantics.",
      "Achieved sub-15ms cart lookup latency using Redis Hashes for active session storage."
    ],
    metrics: [
      { label: "Checkout Concurrency", value: "10,000 / sec", trend: "0 inventory oversells" },
      { label: "Cart Latency", value: "12ms", trend: "Sub-15ms target" },
      { label: "Test Coverage", value: "94%", trend: "Full E2E integration" }
    ],
    architecture: {
      summary: "Microservice-ready modular monolith with isolated billing, inventory, and catalog bounded contexts.",
      database: "PostgreSQL with strict foreign keys, transactional boundaries, and read replicas.",
      backend: "Node.js Express with custom middleware for idempotency, request correlation IDs, and rate limiting.",
      frontend: "React e-commerce storefront with optimistic cart updates and checkout state machine.",
      cacheOrQueue: "Redis for product catalog caching, user shopping carts, and flash-sale reservation locks.",
      diagramSteps: [
        "Buyer Request → Express API Gateway with Idempotency Validation",
        "Inventory Service → PostgreSQL Row-Level Lock Reservation",
        "Payment Gateway → Asynchronous Stripe Webhook Verification",
        "Order Fulfillment → Background Email & Order Confirmation Dispatch"
      ],
      keyDecisions: [
        "Enforced PostgreSQL row-level locks over distributed locking frameworks to minimize architectural overhead and ensure ACID transactions.",
        "Implemented client-side optimistic UI with automatic rollback on network failure."
      ]
    },
    githubUrl: "https://github.com/alexmorgandev/hyperstore-engine",
    liveDemoUrl: "https://hyperstore.internal",
    demoType: "interactive",
    imageUrl: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=1200&q=80",
    stars: 289,
    featured: true,
    status: "Production",
    date: "2024",
    createdAt: new Date().toISOString()
  },
  {
    id: "proj-4",
    title: "ZeroTrust Identity & API Gateway",
    slug: "zerotrust-gateway",
    summary: "Cloud-native authentication gateway with dynamic RBAC, rotating JWTs, DDoS mitigation, and audit logging.",
    description: "A secure, resilient edge proxy and identity management gateway engineered with Node.js and Express. Features cryptographic JWT issuance with asymmetric RS256 keys, Redis token revocation blacklisting, biometric WebAuthn support, and Prometheus metrics exporting.",
    category: "Cloud & DevOps",
    tags: ["Node.js", "Express", "PostgreSQL", "Redis", "Security", "Docker", "Prometheus"],
    techStack: ["Node.js", "Express", "PostgreSQL", "Redis", "Docker", "TypeScript"],
    highlights: [
      "Processed 2.5M+ daily authentication requests with 99.999% uptime and zero security breaches.",
      "Engineered instant token revocation mechanism using Redis Bloom filters, checking 100k tokens in <0.4ms.",
      "Implemented automated IP reputation and geolocation-based adaptive challenge policies."
    ],
    metrics: [
      { label: "Daily Auth Calls", value: "2.5M+", trend: "99.999% availability" },
      { label: "Revocation Check", value: "0.4ms", trend: "Redis Bloom Filter" },
      { label: "Security Rating", value: "A+ SSL/TLS", trend: "OWASP Compliant" }
    ],
    architecture: {
      summary: "Edge authentication gateway sitting in front of backend microservices, handling TLS termination, token verification, and request routing.",
      database: "PostgreSQL for encrypted user profiles, hashed credentials (Argon2id), and tamper-evident audit logs.",
      backend: "Node.js Express with cluster mode, crypto modules, and JWT RS256 token verification.",
      frontend: "Security dashboard for real-time audit logs and active session management.",
      cacheOrQueue: "Redis for instant session blacklisting and IP rate-limiting buckets.",
      diagramSteps: [
        "Incoming HTTP Request → Edge Reverse Proxy (Port 3000)",
        "Gateway Middleware → JWT Signature & Blacklist Check (Redis)",
        "Role Authorization → RBAC Policy Enforcement",
        "Upstream Request → Forwarded with Verified User Identity Headers"
      ],
      keyDecisions: [
        "Adopted RS256 asymmetric signing allowing downstream microservices to verify tokens using only the public key without hitting the gateway.",
        "Employed Argon2id password hashing with tuned memory cost parameters."
      ]
    },
    githubUrl: "https://github.com/alexmorgandev/zerotrust-gateway",
    liveDemoUrl: "https://zerotrust.internal",
    demoType: "api",
    imageUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
    stars: 412,
    featured: false,
    status: "Open Source",
    date: "2024",
    createdAt: new Date().toISOString()
  },
  {
    id: "proj-5",
    title: "FlowMatrix Workflow Canvas",
    slug: "flowmatrix-canvas",
    summary: "Infinite-canvas visual automation builder with reactive state graph and zero-latency drag-and-drop orchestration.",
    description: "An interactive, GPU-accelerated workflow designer built with React and Tailwind. Users can connect modular triggers, filters, transformations, and actions, then export execution manifests or run live test simulations through the Express backend.",
    category: "Full-Stack",
    tags: ["React", "TypeScript", "Tailwind CSS", "Motion", "Express", "PostgreSQL"],
    techStack: ["React 19", "Motion", "Tailwind CSS", "Express.js", "PostgreSQL", "TypeScript"],
    highlights: [
      "Implemented a 60 FPS bezier curve graph engine with viewport culling, supporting 500+ simultaneous nodes.",
      "Created an undo/redo time-travel state manager using immutable state snapshots.",
      "Integrated full keyboard shortcuts, accessibility ARIA landmarks, and multi-node selection boxes."
    ],
    metrics: [
      { label: "Rendering FPS", value: "60 FPS", trend: "Zero frame drops" },
      { label: "Max Active Nodes", value: "1,000+", trend: "Viewport culled" },
      { label: "User Satisfaction", value: "98.4%", trend: "Intuitive UI" }
    ],
    architecture: {
      summary: "Client-side graph orchestrator with topological sort execution pipeline synced with Express persistence backend.",
      database: "PostgreSQL for storing JSON workflow blueprints, revision histories, and team permissions.",
      backend: "Node.js Express with topological sort DAG engine to validate dependency cycles.",
      frontend: "React with SVG canvas, CSS grid alignment, and gesture controls powered by Motion.",
      cacheOrQueue: "Browser IndexedDB for offline drafting and automatic recovery on page refresh.",
      diagramSteps: [
        "User Edits Node Graph → Reactive State Dispatch",
        "DAG Validator → Cycle Detection & Topological Order Verification",
        "Sync Engine → Auto-save to Express Backend & PostgreSQL",
        "Test Run → Simulator Execution with Step-by-Step Visualization"
      ],
      keyDecisions: [
        "Leveraged custom SVG path calculations for bezier connecting wires to eliminate heavy 3rd-party dependencies.",
        "Implemented cycle detection using Tarjan's strongly connected components algorithm before execution."
      ]
    },
    githubUrl: "https://github.com/alexmorgandev/flowmatrix-canvas",
    liveDemoUrl: "https://flowmatrix.internal",
    demoType: "interactive",
    imageUrl: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
    stars: 198,
    featured: false,
    status: "Beta",
    date: "2024",
    createdAt: new Date().toISOString()
  },
  {
    id: "proj-6",
    title: "AlgoSphere Algorithm Laboratory",
    slug: "algosphere-viz",
    summary: "Interactive 3D/2D visualizer for distributed consensus, tree balancing, and graph traversal algorithms.",
    description: "An educational and engineering exploration tool providing interactive, step-by-step visualizations of complex computer science algorithms including Raft consensus, Paxos, B-Trees, Dijkstra, and A* pathfinding.",
    category: "Mobile & Web",
    tags: ["TypeScript", "React", "Canvas API", "Algorithms", "Tailwind CSS"],
    techStack: ["React 19", "HTML5 Canvas", "TypeScript", "Tailwind CSS", "Motion"],
    highlights: [
      "Built an interactive Raft consensus simulator visualizing leader election, log replication, and network partition split-brain scenarios.",
      "Engineered stepping execution controls: Play, Pause, Step Forward, Step Backward, and variable playback speed.",
      "Adopted by 15+ university computer science courses for teaching distributed systems concepts."
    ],
    metrics: [
      { label: "Community Users", value: "85,000+", trend: "Global students & devs" },
      { label: "Algorithms Visualized", value: "32", trend: "Data structures & systems" },
      { label: "GitHub Stars", value: "1.4k+", trend: "Open source community" }
    ],
    architecture: {
      summary: "Pure reactive client-side simulation engine with web workers for heavy graph calculations and Express storage for saved problem states.",
      database: "PostgreSQL for community-shared custom algorithm scenarios and user challenges.",
      backend: "Node.js Express providing code compilation and simulation verification APIs.",
      frontend: "React with HTML5 Canvas renderer, playback state machine, and syntax-highlighted pseudocode.",
      cacheOrQueue: "Client-side memory buffer of historical state frames for instant backward stepping.",
      diagramSteps: [
        "Algorithm Selection → Initialize State Machine & Node Graph",
        "User Triggers Step → Calculate State Delta & Animate Transitions",
        "Pseudocode Tracker → Highlight Currently Executing Statement",
        "Network Partition Control → Simulate Packet Loss & Leader Failover"
      ],
      keyDecisions: [
        "Separated state generation from rendering, creating a pure frame tape that allows zero-computation reverse stepping.",
        "Built custom Canvas renderer for dense graphs to maintain smooth 60fps on mobile devices."
      ]
    },
    githubUrl: "https://github.com/alexmorgandev/algosphere-viz",
    liveDemoUrl: "https://algosphere.internal",
    demoType: "interactive",
    imageUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
    stars: 1420,
    featured: true,
    status: "Open Source",
    date: "2023 - 2024",
    createdAt: new Date().toISOString()
  }
];

const INITIAL_SKILLS: Skill[] = [
  // Backend & APIs
  { id: "sk-1", name: "Node.js & Express.js", category: "Backend", level: 96, experienceYears: 6, featured: true, iconName: "Server", description: "Production microservices, RESTful & GraphQL APIs, middleware pipelines, streaming & WebSockets.", relatedProjects: ["proj-1", "proj-2", "proj-3", "proj-4"] },
  { id: "sk-2", name: "TypeScript", category: "Backend", level: 95, experienceYears: 5, featured: true, iconName: "Code2", description: "Strict type safety, generic utility patterns, full-stack shared contracts, AST manipulation.", relatedProjects: ["proj-1", "proj-2", "proj-5", "proj-6"] },
  { id: "sk-3", name: "Python / FastAPI / Django", category: "Backend", level: 88, experienceYears: 4, featured: false, iconName: "Terminal", description: "Asynchronous API services, data pipelines, ML model serving, automated testing suites.", relatedProjects: ["proj-2"] },
  { id: "sk-4", name: "Go (Golang)", category: "Backend", level: 82, experienceYears: 3, featured: false, iconName: "Cpu", description: "High-concurrency workers, goroutine channels, microservice gateways, CLI tools.", relatedProjects: ["proj-1", "proj-4"] },

  // Databases & Storage
  { id: "sk-5", name: "PostgreSQL", category: "Databases", level: 94, experienceYears: 6, featured: true, iconName: "Database", description: "Query optimization, EXPLAIN ANALYZE tuning, JSONB indexing, connection pooling, table partitioning, pgvector.", relatedProjects: ["proj-1", "proj-2", "proj-3", "proj-4"] },
  { id: "sk-6", name: "MongoDB & DocumentDB", category: "Databases", level: 90, experienceYears: 5, featured: true, iconName: "Layers", description: "Aggregation frameworks, indexing strategies, replica set management, polymorphic schema design.", relatedProjects: ["proj-5"] },
  { id: "sk-7", name: "MySQL / MariaDB", category: "Databases", level: 89, experienceYears: 5, featured: false, iconName: "HardDrive", description: "InnoDB engine tuning, relational schema design, transaction isolation levels, replication.", relatedProjects: ["proj-3"] },
  { id: "sk-8", name: "Redis", category: "Databases", level: 92, experienceYears: 5, featured: true, iconName: "Zap", description: "In-memory caching, Pub/Sub channels, distributed locking (Redlock), sliding-window rate limiters, Bloom filters.", relatedProjects: ["proj-1", "proj-3", "proj-4"] },

  // Frontend
  { id: "sk-9", name: "React 19 & Next.js", category: "Frontend", level: 95, experienceYears: 6, featured: true, iconName: "Layout", description: "Hooks architecture, Concurrent Mode, SSR/SSG patterns, custom state managers, performance profiling.", relatedProjects: ["proj-1", "proj-2", "proj-3", "proj-5", "proj-6"] },
  { id: "sk-10", name: "Tailwind CSS & Design Systems", category: "Frontend", level: 94, experienceYears: 5, featured: true, iconName: "Palette", description: "Accessible UI components, WCAG AA compliance, responsive grid architecture, custom animation themes.", relatedProjects: ["proj-1", "proj-2", "proj-5"] },
  { id: "sk-11", name: "State Management (Zustand/Redux)", category: "Frontend", level: 91, experienceYears: 5, featured: false, iconName: "Workflow", description: "Predictable state machines, middleware logging, optimistic UI updates, selectors memoization.", relatedProjects: ["proj-2", "proj-5"] },
  { id: "sk-12", name: "HTML5 Canvas & WebGL", category: "Frontend", level: 84, experienceYears: 3, featured: false, iconName: "Eye", description: "Hardware-accelerated 2D/3D graphs, viewport transformation matrices, real-time animation loops.", relatedProjects: ["proj-5", "proj-6"] },

  // Cloud & DevOps
  { id: "sk-13", name: "Docker & Containerization", category: "Cloud & DevOps", level: 92, experienceYears: 5, featured: true, iconName: "Box", description: "Multi-stage Docker builds, image size minimization, Docker Compose local staging, rootless containers.", relatedProjects: ["proj-1", "proj-3", "proj-4"] },
  { id: "sk-14", name: "Vercel / Netlify / Heroku / Cloud Run", category: "Cloud & DevOps", level: 94, experienceYears: 6, featured: true, iconName: "Cloud", description: "Automated CI/CD pipelines, edge runtime routing, zero-downtime rolling deploys, environment secret management.", relatedProjects: ["proj-1", "proj-2", "proj-3", "proj-4"] },
  { id: "sk-15", name: "Kubernetes & AWS / GCP", category: "Cloud & DevOps", level: 85, experienceYears: 4, featured: false, iconName: "Compass", description: "Pod autoscaling (HPA), ingress controllers, Cloud SQL, IAM least-privilege policies, S3/Cloud Storage.", relatedProjects: ["proj-1", "proj-4"] },
  { id: "sk-16", name: "CI/CD (GitHub Actions)", category: "Cloud & DevOps", level: 90, experienceYears: 5, featured: false, iconName: "GitBranch", description: "Automated linting, integration testing, semantic versioning, container registry publishing.", relatedProjects: ["proj-1", "proj-3", "proj-4"] },

  // AI & Architecture
  { id: "sk-17", name: "Gemini AI & LLM Systems", category: "AI & ML", level: 92, experienceYears: 2, featured: true, iconName: "Sparkles", description: "Prompt engineering, function calling, tool use, streaming tokens, RAG with vector search, temperature calibration.", relatedProjects: ["proj-2"] },
  { id: "sk-18", name: "Distributed Systems Architecture", category: "Architecture & Tools", level: 91, experienceYears: 5, featured: true, iconName: "Network", description: "Event-driven architecture, CQRS, eventual consistency, circuit breakers, idempotency patterns, CAP theorem tradeoffs.", relatedProjects: ["proj-1", "proj-3", "proj-4"] }
];

const INITIAL_EXPERIENCE: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "Senior Full-Stack Software Engineer",
    company: "Apex Cloud Technologies",
    companyUrl: "https://apexcloud.internal",
    location: "San Francisco, CA",
    period: "2023 - Present",
    type: "Full-time",
    description: "Lead architect for the core telemetry and developer platform serving 800+ enterprise customers.",
    achievements: [
      "Spearheaded redesign of data ingestion service in Node.js and PostgreSQL, decreasing API latency by 45% while handling 3x traffic volume.",
      "Architected real-time streaming analytics dashboard in React and Tailwind CSS, adopted by 40,000+ daily active engineering users.",
      "Mentored a team of 7 software engineers across frontend best practices, backend API conventions, and code review standards."
    ],
    techUsed: ["Node.js", "Express", "TypeScript", "PostgreSQL", "Redis", "React", "Docker", "GCP"]
  },
  {
    id: "exp-2",
    role: "Full-Stack Software Engineer",
    company: "Veloce Systems",
    companyUrl: "https://veloce.internal",
    location: "Austin, TX (Hybrid)",
    period: "2021 - 2023",
    type: "Full-time",
    description: "Built scalable payment APIs, customer authentication flows, and real-time inventory management microservices.",
    achievements: [
      "Engineered automated checkout pipeline processing $12M+ monthly transactions with 99.99% availability.",
      "Migrated monolithic MySQL database to optimized PostgreSQL cluster with read replicas, eliminating read contention bottlenecks.",
      "Introduced end-to-end integration test suites increasing deployment frequency from bi-weekly to multiple times daily."
    ],
    techUsed: ["TypeScript", "Express.js", "PostgreSQL", "MongoDB", "Redis", "React", "Jest", "AWS"]
  },
  {
    id: "exp-3",
    role: "Backend & Systems Engineer",
    company: "DataForge Analytics",
    companyUrl: "https://dataforge.internal",
    location: "Boston, MA",
    period: "2019 - 2021",
    type: "Full-time",
    description: "Designed RESTful APIs, asynchronous worker queues, and ETL data ingestion scripts for B2B intelligence tools.",
    achievements: [
      "Built automated data ingestion pipelines handling 50GB+ daily records using Node.js streams and MongoDB bulk operations.",
      "Developed developer portal with interactive API sandbox documentation and automated SDK generators."
    ],
    techUsed: ["Node.js", "Express", "MongoDB", "MySQL", "Docker", "RabbitMQ", "React"]
  }
];

const INITIAL_EDUCATION: EducationItem[] = [
  {
    id: "edu-1",
    degree: "B.S. in Computer Science & Engineering",
    institution: "University of California, Berkeley",
    location: "Berkeley, CA",
    period: "2015 - 2019",
    highlights: [
      "Magna Cum Laude (GPA: 3.86/4.0)",
      "Focus Areas: Distributed Systems, Database Internals, Algorithms & Web Architecture",
      "President, Open Source Development Club (Led 120+ student developers)"
    ]
  }
];

const INITIAL_DEPLOY_GUIDES: DeploymentGuide[] = [
  {
    id: "deploy-vercel",
    platform: "Vercel",
    title: "Deploy to Vercel",
    badge: "Recommended for Frontend & Serverless",
    description: "Deploy your full-stack Vite + React application with automated continuous deployments directly from GitHub.",
    deployTime: "~2 minutes",
    configFilename: "vercel.json",
    configContent: JSON.stringify({
      version: 2,
      builds: [
        { src: "package.json", use: "@vercel/static-build", config: { distDir: "dist" } }
      ],
      routes: [
        { src: "/api/(.*)", dest: "/server.ts" },
        { handle: "filesystem" },
        { src: "/(.*)", dest: "/index.html" }
      ]
    }, null, 2),
    cliCommands: [
      "# 1. Install Vercel CLI",
      "npm i -g vercel",
      "",
      "# 2. Log in to Vercel",
      "vercel login",
      "",
      "# 3. Deploy to Preview",
      "vercel",
      "",
      "# 4. Deploy to Production",
      "vercel --prod"
    ],
    steps: [
      "Push your repository to GitHub or GitLab.",
      "Import your repo into Vercel Dashboard via 'Add New Project'.",
      "Set Build Command to `npm run build` and Output Directory to `dist`.",
      "Add environment variables (e.g., `GEMINI_API_KEY`, `DATABASE_URL`).",
      "Click Deploy to get your live production URL with automatic SSL."
    ],
    pros: ["Zero-config SSL & CDN", "Instant preview branches for every PR", "Global edge network", "Automated HTTPS"]
  },
  {
    id: "deploy-netlify",
    platform: "Netlify",
    title: "Deploy to Netlify",
    badge: "Great for SPA & Serverless Functions",
    description: "Connect your Git repository for automated builds, deploy previews, and instant rollback capability.",
    deployTime: "~2 minutes",
    configFilename: "netlify.toml",
    configContent: `[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/api/*"
  to = "/.netlify/functions/:splat"
  status = 200

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200`,
    cliCommands: [
      "# 1. Install Netlify CLI",
      "npm install -g netlify-cli",
      "",
      "# 2. Link repository",
      "netlify init",
      "",
      "# 3. Deploy build",
      "netlify deploy --prod --dir=dist"
    ],
    steps: [
      "Log into Netlify and click 'Add new site' > 'Import an existing project'.",
      "Select your repository provider (GitHub/GitLab).",
      "Configure build settings: Base directory: `.`, Build command: `npm run build`, Publish directory: `dist`.",
      "Add your environment variables in Site Configuration > Environment.",
      "Deploy site and configure custom domain."
    ],
    pros: ["Instant cache invalidation", "Forms and Identity integration", "Split testing", "Free SSL certificate"]
  },
  {
    id: "deploy-heroku",
    platform: "Heroku",
    title: "Deploy to Heroku",
    badge: "Ideal for Node.js / Express Servers",
    description: "Run both the Express backend API and static frontend bundle inside an enterprise container dyno.",
    deployTime: "~4 minutes",
    configFilename: "Procfile",
    configContent: `web: npm start`,
    cliCommands: [
      "# 1. Install Heroku CLI & Login",
      "heroku login",
      "",
      "# 2. Create Heroku app",
      "heroku create my-portfolio-app",
      "",
      "# 3. Set environment variables",
      "heroku config:set NODE_ENV=production",
      "heroku config:set GEMINI_API_KEY=your_key_here",
      "",
      "# 4. Deploy via Git",
      "git push heroku main",
      "",
      "# 5. Open live site",
      "heroku open"
    ],
    steps: [
      "Ensure `package.json` has `\"start\": \"node dist/server.cjs\"` script.",
      "Create a `Procfile` containing `web: npm start` at the project root.",
      "Create a Heroku app using `heroku create` or via the Heroku Dashboard.",
      "Configure Heroku Postgres addon if using persistent SQL database (`heroku addons:create heroku-postgresql:essential-0`).",
      "Push code to Heroku remote via `git push heroku main`."
    ],
    pros: ["Native Node.js process manager", "Add-on ecosystem (PostgreSQL, Redis)", "Custom dyno scaling", "Seamless log streaming"]
  },
  {
    id: "deploy-cloudrun",
    platform: "Google Cloud Run",
    title: "Deploy to Google Cloud Run",
    badge: "Cloud Native & Scale-to-Zero",
    description: "Containerize the Node.js application and run serverlessly on Google Cloud with automatic HTTPS and instant scaling.",
    deployTime: "~3 minutes",
    configFilename: "Dockerfile",
    configContent: `FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
COPY package*.json ./
RUN npm ci --only=production
COPY --from=builder /app/dist ./dist
EXPOSE 3000
CMD ["node", "dist/server.cjs"]`,
    cliCommands: [
      "# 1. Build and submit container image",
      "gcloud builds submit --tag gcr.io/PROJECT_ID/devfolio",
      "",
      "# 2. Deploy to Cloud Run (Port 3000)",
      "gcloud run deploy devfolio \\",
      "  --image gcr.io/PROJECT_ID/devfolio \\",
      "  --platform managed \\",
      "  --port 3000 \\",
      "  --allow-unauthenticated"
    ],
    steps: [
      "Create the `Dockerfile` with multi-stage build optimization.",
      "Authenticate with Google Cloud SDK (`gcloud auth login`).",
      "Build container image using Cloud Build or local Docker.",
      "Deploy to Cloud Run with Port 3000 and auto-scaling enabled.",
      "Connect your custom domain with automatic managed SSL."
    ],
    pros: ["Zero cost when idle (scales to 0)", "Handles massive traffic spikes instantly", "Built-in IAM security", "Fast cold-starts"]
  }
];

class DatabaseService {
  private data: DatabaseSchema;

  constructor() {
    this.data = this.loadData();
  }

  private loadData(): DatabaseSchema {
    try {
      if (fs.existsSync(DB_FILE_PATH)) {
        const raw = fs.readFileSync(DB_FILE_PATH, 'utf-8');
        return JSON.parse(raw);
      }
    } catch (e) {
      console.warn('Could not read existing data file, initializing defaults', e);
    }

    const defaultData: DatabaseSchema = {
      profile: INITIAL_PROFILE,
      projects: INITIAL_PROJECTS,
      skills: INITIAL_SKILLS,
      experience: INITIAL_EXPERIENCE,
      education: INITIAL_EDUCATION,
      messages: [],
      deploymentGuides: INITIAL_DEPLOY_GUIDES
    };

    this.saveData(defaultData);
    return defaultData;
  }

  private saveData(data: DatabaseSchema) {
    try {
      fs.writeFileSync(DB_FILE_PATH, JSON.stringify(data, null, 2), 'utf-8');
    } catch (e) {
      console.error('Error persisting database to disk', e);
    }
  }

  // Profile
  getProfile(): DeveloperProfile {
    return this.data.profile;
  }

  updateProfile(updates: Partial<DeveloperProfile>): DeveloperProfile {
    this.data.profile = { ...this.data.profile, ...updates };
    this.saveData(this.data);
    return this.data.profile;
  }

  // Projects (Full CRUD)
  getProjects(filters?: { category?: string; tag?: string; search?: string }): Project[] {
    let list = [...this.data.projects];

    if (filters?.category && filters.category !== 'All') {
      list = list.filter(p => p.category.toLowerCase() === filters.category!.toLowerCase());
    }

    if (filters?.tag) {
      const tagLower = filters.tag.toLowerCase();
      list = list.filter(p => 
        p.tags.some(t => t.toLowerCase() === tagLower) ||
        p.techStack.some(ts => ts.toLowerCase().includes(tagLower))
      );
    }

    if (filters?.search) {
      const q = filters.search.toLowerCase();
      list = list.filter(p => 
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q)) ||
        p.techStack.some(ts => ts.toLowerCase().includes(q))
      );
    }

    return list;
  }

  getProjectById(idOrSlug: string): Project | undefined {
    return this.data.projects.find(p => p.id === idOrSlug || p.slug === idOrSlug);
  }

  createProject(projectData: Omit<Project, 'id' | 'createdAt'>): Project {
    const newProject: Project = {
      ...projectData,
      id: `proj-${Date.now()}`,
      slug: projectData.slug || projectData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      stars: projectData.stars || 0,
      createdAt: new Date().toISOString()
    };
    this.data.projects.unshift(newProject);
    this.saveData(this.data);
    return newProject;
  }

  updateProject(id: string, updates: Partial<Project>): Project | null {
    const index = this.data.projects.findIndex(p => p.id === id);
    if (index === -1) return null;

    this.data.projects[index] = {
      ...this.data.projects[index],
      ...updates
    };
    this.saveData(this.data);
    return this.data.projects[index];
  }

  deleteProject(id: string): boolean {
    const initialLen = this.data.projects.length;
    this.data.projects = this.data.projects.filter(p => p.id !== id);
    if (this.data.projects.length !== initialLen) {
      this.saveData(this.data);
      return true;
    }
    return false;
  }

  likeProject(id: string): Project | null {
    const project = this.data.projects.find(p => p.id === id);
    if (!project) return null;
    project.stars = (project.stars || 0) + 1;
    this.saveData(this.data);
    return project;
  }

  // Skills
  getSkills(): Skill[] {
    return this.data.skills;
  }

  // Experience & Education
  getExperience(): { experience: ExperienceItem[]; education: EducationItem[] } {
    return {
      experience: this.data.experience,
      education: this.data.education
    };
  }

  // Deployment Guides
  getDeploymentGuides(): DeploymentGuide[] {
    return this.data.deploymentGuides;
  }

  // Messages (Contact Form)
  saveMessage(msg: Omit<ContactMessage, 'id' | 'date' | 'status'>): ContactMessage {
    const newMessage: ContactMessage = {
      ...msg,
      id: `msg-${Date.now()}`,
      date: new Date().toISOString(),
      status: 'unread'
    };
    this.data.messages.unshift(newMessage);
    this.saveData(this.data);
    return newMessage;
  }

  getMessages(): ContactMessage[] {
    return this.data.messages;
  }

  deleteMessage(id: string): boolean {
    const initialLen = this.data.messages.length;
    this.data.messages = this.data.messages.filter(m => m.id !== id);
    if (this.data.messages.length !== initialLen) {
      this.saveData(this.data);
      return true;
    }
    return false;
  }

  // Reset to sample data if needed
  resetToSampleData(): void {
    this.data = {
      profile: INITIAL_PROFILE,
      projects: INITIAL_PROJECTS,
      skills: INITIAL_SKILLS,
      experience: INITIAL_EXPERIENCE,
      education: INITIAL_EDUCATION,
      messages: [],
      deploymentGuides: INITIAL_DEPLOY_GUIDES
    };
    this.saveData(this.data);
  }
}

export const db = new DatabaseService();
