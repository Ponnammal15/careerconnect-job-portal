/* ------------------------------------------------------------------ *
 * Static seed data for CareerConnect
 *  - 50 companies across 10 industries
 *  - 22 job-role templates used to generate 70 postings
 *  - Name / domain pools for generating 130 users
 * Pure data — no DB or framework imports, so it can be reused by the
 * seed script and by server-side generators.
 * ------------------------------------------------------------------ */

export type CompanyDef = {
  name: string;
  industry: string;
  website: string;
  description: string;
  headquarters: string;
  companySize: string;
  foundedYear: number;
  specialties: string[];
  recruiterName: string;
};

export const COMPANY_DEFS: CompanyDef[] = [
  // ---------------- Software ----------------
  { name: "NimbusTech Solutions", industry: "Software", website: "nimustech.com", description: "Cloud-native SaaS platform helping enterprises ship software faster with intelligent automation and observability.", headquarters: "San Francisco, CA", companySize: "501-1000", foundedYear: 2012, specialties: ["Cloud", "SaaS", "DevOps", "Automation"], recruiterName: "Sarah Mitchell" },
  { name: "CodeForge Labs", industry: "Software", website: "codeforlabs.com", description: "Developer-first tooling company building the next generation of CI/CD and code intelligence products.", headquarters: "Austin, TX", companySize: "201-500", foundedYear: 2015, specialties: ["Developer Tools", "CI/CD", "Code Analytics"], recruiterName: "David Chen" },
  { name: "Pixelbyte Software", industry: "Software", website: "pixelbyte.io", description: "We craft delightful web and mobile experiences for high-growth startups across fintech and commerce.", headquarters: "Seattle, WA", companySize: "51-200", foundedYear: 2017, specialties: ["Web", "Mobile", "Design Systems"], recruiterName: "Priya Nair" },
  { name: "Quantum Systems", industry: "Software", website: "quantumsystems.tech", description: "Enterprise software leader delivering scalable platforms for global Fortune 500 customers.", headquarters: "New York, NY", companySize: "1001-5000", foundedYear: 2008, specialties: ["Enterprise", "Platform Engineering", "APIs"], recruiterName: "Michael Rodriguez" },
  { name: "ByteWorks Inc", industry: "Software", website: "byteworks.com", description: "Open-core software company creating collaboration tools trusted by millions of developers.", headquarters: "Berlin, DE", companySize: "501-1000", foundedYear: 2011, specialties: ["Collaboration", "Open Source", "Productivity"], recruiterName: "Anna Schmidt" },
  { name: "SilverLine Software", industry: "Software", website: "silverline.dev", description: "API infrastructure startup making real-time data streaming simple for every engineering team.", headquarters: "Boston, MA", companySize: "51-200", foundedYear: 2019, specialties: ["APIs", "Streaming", "Infrastructure"], recruiterName: "James Park" },
  { name: "CoreStack Technologies", industry: "Software", website: "corestack.tech", description: "Platform engineering company building internal developer platforms that 10x engineering velocity.", headquarters: "Denver, CO", companySize: "201-500", foundedYear: 2016, specialties: ["Platform", "Kubernetes", "Automation"], recruiterName: "Linda Foster" },
  { name: "DevHub Systems", industry: "Software", website: "devhub.io", description: "Remote-first software studio crafting robust backends and developer portals at scale.", headquarters: "Remote, Global", companySize: "51-200", foundedYear: 2018, specialties: ["Backend", "Remote", "Developer Portals"], recruiterName: "Tom Reilly" },

  // ---------------- AI ----------------
  { name: "Synapse AI", industry: "AI", website: "synapse.ai", description: "Applied AI research lab building large language models and agents that augment human intelligence.", headquarters: "San Francisco, CA", companySize: "201-500", foundedYear: 2020, specialties: ["LLMs", "Agents", "Research"], recruiterName: "Dr. Aisha Khan" },
  { name: "NeuralForge", industry: "AI", website: "neuralforge.ai", description: "MLOps platform company helping teams productionize and monitor machine learning models reliably.", headquarters: "Toronto, CA", companySize: "51-200", foundedYear: 2019, specialties: ["MLOps", "Computer Vision", "NLP"], recruiterName: "Daniel Brooks" },
  { name: "CogniTech AI", industry: "AI", website: "cognitech.ai", description: "Conversational AI company creating enterprise chatbots and voice assistants with human-level accuracy.", headquarters: "Bangalore, IN", companySize: "201-500", foundedYear: 2017, specialties: ["NLP", "Conversational AI", "Voice"], recruiterName: "Rohan Verma" },
  { name: "Mindwave Labs", industry: "AI", website: "mindwavelabs.ai", description: "Generative AI startup building creative tooling for marketers, designers, and content teams.", headquarters: "London, UK", companySize: "51-200", foundedYear: 2021, specialties: ["Generative AI", "Creativity", "Multimodal"], recruiterName: "Sophie Laurent" },
  { name: "DeepCore AI", industry: "AI", website: "deepcore.ai", description: "AI infrastructure company providing high-performance compute and training pipelines for deep learning.", headquarters: "Singapore", companySize: "201-500", foundedYear: 2018, specialties: ["Deep Learning", "GPU Compute", "Training"], recruiterName: "Wei Chen" },

  // ---------------- FinTech ----------------
  { name: "PayVerse Financial", industry: "FinTech", website: "payverse.com", description: "Next-gen payments platform enabling frictionless money movement for businesses worldwide.", headquarters: "New York, NY", companySize: "501-1000", foundedYear: 2014, specialties: ["Payments", "Fraud Detection", "Banking API"], recruiterName: "Olivia Bennett" },
  { name: "FinEdge Platform", industry: "FinTech", website: "finedge.io", description: "Wealth management platform democratizing investing with smart portfolios and automated advice.", headquarters: "London, UK", companySize: "201-500", foundedYear: 2016, specialties: ["Wealth Tech", "Investing", "Data"], recruiterName: "George Wright" },
  { name: "LedgerLogic", industry: "FinTech", website: "ledgerlogic.com", description: "Accounting automation software eliminating manual bookkeeping for modern finance teams.", headquarters: "Dublin, IE", companySize: "51-200", foundedYear: 2019, specialties: ["Accounting", "Automation", "SaaS"], recruiterName: "Aoife Murphy" },
  { name: "CoinStream", industry: "FinTech", website: "coinstream.finance", description: "Crypto-native infrastructure company building secure rails for digital asset businesses.", headquarters: "Singapore", companySize: "51-200", foundedYear: 2020, specialties: ["Blockchain", "Crypto", "Security"], recruiterName: "Hiroshi Tanaka" },
  { name: "VaultPay", industry: "FinTech", website: "vaultpay.io", description: "Embedded finance API letting any app offer banking, cards, and lending in days, not months.", headquarters: "Berlin, DE", companySize: "201-500", foundedYear: 2018, specialties: ["Embedded Finance", "Banking-as-a-Service", "APIs"], recruiterName: "Lukas Müller" },

  // ---------------- Banking ----------------
  { name: "Meridian Bank", industry: "Banking", website: "meridianbank.com", description: "Full-service digital bank modernizing retail and commercial banking with intuitive mobile experiences.", headquarters: "Charlotte, NC", companySize: "5000+", foundedYear: 1998, specialties: ["Retail Banking", "Mobile", "Lending"], recruiterName: "Patricia Adams" },
  { name: "Capital Crest", industry: "Banking", website: "capitalcrest.bank", description: "Investment bank delivering data-driven advisory and capital markets solutions to growth companies.", headquarters: "New York, NY", companySize: "1001-5000", foundedYear: 2003, specialties: ["Investment Banking", "Capital Markets", "Analytics"], recruiterName: "Robert Hayes" },
  { name: "Horizon Trust", industry: "Banking", website: "horizontrust.com", description: "Trusted wealth and trust institution helping families preserve and grow generational wealth.", headquarters: "Boston, MA", companySize: "501-1000", foundedYear: 1985, specialties: ["Wealth Management", "Trust", "Advisory"], recruiterName: "Margaret Sullivan" },
  { name: "Sterling Federal", industry: "Banking", website: "sterlingfederal.bank", description: "Community-focused bank combining local relationships with cutting-edge digital banking technology.", headquarters: "Chicago, IL", companySize: "1001-5000", foundedYear: 1972, specialties: ["Commercial Banking", "Digital", "Community"], recruiterName: "Victor Reyes" },

  // ---------------- Healthcare ----------------
  { name: "MedNova Health", industry: "Healthcare", website: "mednova.health", description: "Digital health platform connecting patients with quality care through telemedicine and AI triage.", headquarters: "Boston, MA", companySize: "201-500", foundedYear: 2016, specialties: ["Telehealth", "AI Diagnostics", "Patient Care"], recruiterName: "Dr. Emily Carter" },
  { name: "CarePulse", industry: "Healthcare", website: "carepulse.health", description: "Healthtech company building wearable-driven analytics to detect cardiac conditions early.", headquarters: "San Diego, CA", companySize: "51-200", foundedYear: 2018, specialties: ["Wearables", "Cardiology", "Data"], recruiterName: "Nathan Cole" },
  { name: "VitaCare Systems", industry: "Healthcare", website: "vitacare.systems", description: "Electronic health records platform streamlining clinical workflows for hospitals and clinics.", headquarters: "Atlanta, GA", companySize: "501-1000", foundedYear: 2010, specialties: ["EHR", "Clinical Workflows", "Interoperability"], recruiterName: "Grace Kim" },
  { name: "HealthBridge", industry: "Healthcare", website: "healthbridge.io", description: "Health data interoperability company securely connecting providers, payers, and patients.", headquarters: "Denver, CO", companySize: "201-500", foundedYear: 2015, specialties: ["Interoperability", "FHIR", "Security"], recruiterName: "Marcus Lee" },
  { name: "BioMetric Solutions", industry: "Healthcare", website: "biometricsolutions.com", description: "Medical device and diagnostics innovator advancing personalized medicine through genomics.", headquarters: "Cambridge, MA", companySize: "201-500", foundedYear: 2012, specialties: ["Genomics", "Diagnostics", "Devices"], recruiterName: "Dr. Henry Walsh" },

  // ---------------- E-Commerce ----------------
  { name: "ShopSphere", industry: "E-Commerce", website: "shopsphere.com", description: "Global marketplace connecting millions of buyers and sellers with fast, reliable fulfillment.", headquarters: "Seattle, WA", companySize: "5000+", foundedYear: 2009, specialties: ["Marketplace", "Logistics", "Personalization"], recruiterName: "Laura Nguyen" },
  { name: "MarketNest", industry: "E-Commerce", website: "marketnest.com", description: "DTC commerce platform helping brands launch beautiful storefronts and grow revenue.", headquarters: "Los Angeles, CA", companySize: "201-500", foundedYear: 2017, specialties: ["DTC", "Storefronts", "Growth"], recruiterName: "Ethan Brooks" },
  { name: "CartWave", industry: "E-Commerce", website: "cartwave.com", description: "Headless commerce engine powering high-performance storefronts for enterprise retailers.", headquarters: "Austin, TX", companySize: "51-200", foundedYear: 2019, specialties: ["Headless", "Commerce", "Performance"], recruiterName: "Hannah Schmidt" },
  { name: "RetailZap", industry: "E-Commerce", website: "retailzap.com", description: "Omnichannel retail platform unifying in-store and online experiences for modern retailers.", headquarters: "Chicago, IL", companySize: "201-500", foundedYear: 2015, specialties: ["Omnichannel", "POS", "Inventory"], recruiterName: "Carlos Mendez" },
  { name: "BuyBlaze", industry: "E-Commerce", website: "buyblaze.com", description: "Flash-sale commerce app redefining social shopping with live, interactive deals.", headquarters: "Remote, US", companySize: "51-200", foundedYear: 2020, specialties: ["Social Commerce", "Mobile", "Live Shopping"], recruiterName: "Isabella Rossi" },

  // ---------------- Education ----------------
  { name: "EduFlow", industry: "Education", website: "eduflow.com", description: "Learning experience platform delivering personalized, skills-based education to learners globally.", headquarters: "Remote, Global", companySize: "201-500", foundedYear: 2016, specialties: ["EdTech", "Personalized Learning", "Skills"], recruiterName: "Rachel Green" },
  { name: "LearnSphere", industry: "Education", website: "learnsphere.com", description: "Online course marketplace empowering creators to teach and monetize their expertise.", headquarters: "San Francisco, CA", companySize: "501-1000", foundedYear: 2014, specialties: ["Marketplace", "Courses", "Creators"], recruiterName: "Kevin Alvarez" },
  { name: "ScholarHub", industry: "Education", website: "scholarhub.io", description: "Adaptive tutoring platform using AI to deliver one-on-one learning at infinite scale.", headquarters: "London, UK", companySize: "51-200", foundedYear: 2019, specialties: ["AI Tutoring", "Adaptive Learning", "K-12"], recruiterName: "Fiona Walsh" },
  { name: "Edutech Nexus", industry: "Education", website: "edutechnexus.com", description: "Workforce upskilling platform partnering with enterprises to close the skills gap.", headquarters: "Bangalore, IN", companySize: "201-500", foundedYear: 2017, specialties: ["Upskilling", "Enterprise", "Career Coaching"], recruiterName: "Anil Gupta" },

  // ---------------- Manufacturing ----------------
  { name: "ForgeTech Industries", industry: "Manufacturing", website: "forgetech.com", description: "Smart manufacturing leader building connected factories powered by IoT and predictive analytics.", headquarters: "Detroit, MI", companySize: "1001-5000", foundedYear: 1995, specialties: ["Industry 4.0", "IoT", "Predictive Maintenance"], recruiterName: "Frank Bauer" },
  { name: "AutoMotive Dynamics", industry: "Manufacturing", website: "automotivedynamics.com", description: "Automotive technology company engineering electric and autonomous vehicle systems.", headquarters: "Stuttgart, DE", companySize: "5000+", foundedYear: 2001, specialties: ["EV", "Autonomous", "Embedded"], recruiterName: "Klaus Weber" },
  { name: "PrecisionWorks", industry: "Manufacturing", website: "precisionworks.com", description: "Precision engineering firm producing critical components for aerospace and defense.", headquarters: "Wichita, KS", companySize: "501-1000", foundedYear: 1989, specialties: ["Aerospace", "Precision", "Robotics"], recruiterName: "Dorothy Pierce" },
  { name: "Industrial IQ", industry: "Manufacturing", website: "industrialiq.com", description: "Industrial AI company optimizing supply chains and factory operations with machine learning.", headquarters: "Houston, TX", companySize: "201-500", foundedYear: 2018, specialties: ["Industrial AI", "Supply Chain", "Optimization"], recruiterName: "Samuel Ortiz" },

  // ---------------- Telecommunications ----------------
  { name: "TeleLink Networks", industry: "Telecommunications", website: "telelink.net", description: "Telecommunications provider deploying next-generation 5G and fiber networks nationwide.", headquarters: "Dallas, TX", companySize: "5000+", foundedYear: 1990, specialties: ["5G", "Fiber", "Networks"], recruiterName: "Diane Cooper" },
  { name: "ConnectPro", industry: "Telecommunications", website: "connectpro.io", description: "Unified communications platform delivering cloud voice, video, and messaging for businesses.", headquarters: "Remote, US", companySize: "501-1000", foundedYear: 2013, specialties: ["UCaaS", "Voice", "Cloud"], recruiterName: "Eric Sullivan" },
  { name: "SignalWave", industry: "Telecommunications", website: "signalwave.com", description: "Wireless infrastructure company expanding broadband access to underserved communities.", headquarters: "Atlanta, GA", companySize: "201-500", foundedYear: 2016, specialties: ["Wireless", "Broadband", "Infrastructure"], recruiterName: "Tasha Williams" },
  { name: "FiberNet Co", industry: "Telecommunications", website: "fibernetco.com", description: "Wholesale fiber provider powering internet, cloud, and enterprise connectivity at scale.", headquarters: "Denver, CO", companySize: "1001-5000", foundedYear: 2008, specialties: ["Fiber", "Wholesale", "Data Centers"], recruiterName: "Bill Thompson" },

  // ---------------- Marketing ----------------
  { name: "BrandBoost Agency", industry: "Marketing", website: "brandboost.agency", description: "Full-service digital marketing agency crafting data-driven campaigns for ambitious brands.", headquarters: "New York, NY", companySize: "51-200", foundedYear: 2014, specialties: ["SEO", "Paid Media", "Branding"], recruiterName: "Monica Davis" },
  { name: "AdVantage Media", industry: "Marketing", website: "advantagemedia.com", description: "Performance marketing agency specializing in growth, lifecycle, and conversion optimization.", headquarters: "Los Angeles, CA", companySize: "51-200", foundedYear: 2016, specialties: ["Growth", "Lifecycle", "CRO"], recruiterName: "Jordan Blake" },
  { name: "GrowthGurus", industry: "Marketing", website: "growthgurus.io", description: "Growth consultancy helping SaaS and consumer startups scale revenue predictably.", headquarters: "Remote, Global", companySize: "1-50", foundedYear: 2019, specialties: ["Growth", "SaaS", "Analytics"], recruiterName: "Vanessa Hart" },

  // ---------------- Cloud / Data / Energy ----------------
  { name: "CloudPeak", industry: "Software", website: "cloudpeak.io", description: "Cloud engineering consultancy helping enterprises migrate, optimize, and secure cloud workloads.", headquarters: "Remote, US", companySize: "201-500", foundedYear: 2015, specialties: ["AWS", "Azure", "Cloud Migration"], recruiterName: "Patrick Stone" },
  { name: "DataDynamics", industry: "Software", website: "datadynamics.io", description: "Data infrastructure company building the warehouse and pipeline tools behind modern analytics.", headquarters: "San Mateo, CA", companySize: "201-500", foundedYear: 2017, specialties: ["Data Warehouse", "ETL", "Analytics"], recruiterName: "Yuki Tanaka" },
  { name: "GreenGrid Energy", industry: "Manufacturing", website: "greengrid.energy", description: "Clean energy company engineering smart grids and battery storage for a sustainable future.", headquarters: "Portland, OR", companySize: "501-1000", foundedYear: 2013, specialties: ["Clean Energy", "Smart Grid", "IoT"], recruiterName: "Lucy Bennett" },
];

// ---------------------------------------------------------------- //
// Job role templates                                              //
// ---------------------------------------------------------------- //
export type JobTemplate = {
  title: string;
  category: string;
  jobType: "Full-time" | "Part-time" | "Contract" | "Internship";
  experienceLevel: string;
  skills: string[];
  description: string;
  responsibilities: string;
  qualifications: string;
  benefits: string;
  baseMin: number;
  baseMax: number;
};

export const JOB_TEMPLATES: JobTemplate[] = [
  {
    title: "Frontend Developer",
    category: "Software Development",
    jobType: "Full-time",
    experienceLevel: "Mid",
    skills: ["JavaScript", "React", "TypeScript", "HTML", "CSS", "REST APIs"],
    description:
      "We are looking for a passionate Frontend Developer to build beautiful, accessible, and high-performance user interfaces. You will collaborate with designers and backend engineers to ship delightful product experiences used by millions.",
    responsibilities:
      "• Build and maintain responsive web applications with React and TypeScript\n• Translate Figma designs into pixel-perfect, accessible UI\n• Optimize applications for speed, SEO, and scalability\n• Write clean, tested, and well-documented code\n• Participate in code reviews and mentor junior developers",
    qualifications:
      "• 2+ years of professional frontend development experience\n• Strong proficiency in JavaScript, React, and TypeScript\n• Experience with modern CSS (Tailwind, CSS-in-JS)\n• Understanding of accessibility (WCAG) and performance best practices\n• Bachelor's degree in Computer Science or equivalent experience",
    benefits: "Health insurance, remote work, learning budget, equity, flexible hours",
    baseMin: 85000,
    baseMax: 130000,
  },
  {
    title: "React Developer",
    category: "Software Development",
    jobType: "Full-time",
    experienceLevel: "Mid",
    skills: ["React", "Redux", "JavaScript", "TypeScript", "Jest", "Webpack"],
    description:
      "Join our frontend guild as a React Developer and own complex features end-to-end. You'll work with the latest React patterns, hooks, and server components to deliver world-class products.",
    responsibilities:
      "• Develop modular, reusable React component libraries\n• Implement state management with Redux Toolkit or Zustand\n• Ensure cross-browser compatibility and responsiveness\n• Collaborate with product managers on feature specifications\n• Improve build tooling and developer experience",
    qualifications:
      "• 3+ years building production React applications\n• Deep understanding of React hooks, context, and rendering\n• Experience with testing libraries (Jest, React Testing Library)\n• Familiarity with CI/CD pipelines\n• Strong problem-solving and communication skills",
    benefits: "Comprehensive health coverage, 401k matching, gym stipend, remote-first",
    baseMin: 90000,
    baseMax: 140000,
  },
  {
    title: "Next.js Developer",
    category: "Software Development",
    jobType: "Full-time",
    experienceLevel: "Senior",
    skills: ["Next.js", "React", "TypeScript", "Node.js", "Vercel", "GraphQL"],
    description:
      "We're seeking a Next.js Developer to architect and build full-stack applications using the App Router. You'll leverage server components, edge functions, and modern rendering strategies.",
    responsibilities:
      "• Build full-stack features with Next.js App Router and server actions\n• Implement SSR, SSG, and ISR strategies for optimal performance\n• Integrate headless CMS and GraphQL APIs\n• Optimize Core Web Vitals and SEO\n• Lead frontend architecture decisions",
    qualifications:
      "• 4+ years of web development with React/Next.js\n• Strong TypeScript and Node.js experience\n• Experience with server components and edge runtime\n• Knowledge of SEO and performance optimization\n• Portfolio of shipped Next.js projects",
    benefits: "Equity package, unlimited PTO, conference budget, top-tier hardware",
    baseMin: 110000,
    baseMax: 165000,
  },
  {
    title: "Full Stack Developer",
    category: "Software Development",
    jobType: "Full-time",
    experienceLevel: "Mid",
    skills: ["React", "Node.js", "TypeScript", "PostgreSQL", "AWS", "Docker"],
    description:
      "As a Full Stack Developer, you'll work across the entire stack to design, build, and ship features that delight users. You'll own end-to-end delivery from database to UI.",
    responsibilities:
      "• Design and develop RESTful APIs and GraphQL services\n• Build responsive frontend interfaces with React\n• Model and optimize PostgreSQL databases\n• Deploy and monitor services on AWS\n• Participate in architectural planning and code reviews",
    qualifications:
      "• 3+ years of full stack development experience\n• Proficiency in React, Node.js, and TypeScript\n• Strong SQL and database design skills\n• Experience with cloud platforms (AWS/GCP/Azure)\n• Familiarity with Docker and CI/CD",
    benefits: "Health, dental, vision, stock options, annual learning stipend",
    baseMin: 95000,
    baseMax: 150000,
  },
  {
    title: "Python Developer",
    category: "Software Development",
    jobType: "Full-time",
    experienceLevel: "Mid",
    skills: ["Python", "Django", "FastAPI", "PostgreSQL", "Redis", "Celery"],
    description:
      "We need a Python Developer to build robust backend services and APIs. You'll work on scalable systems powering our core product, from data processing to business logic.",
    responsibilities:
      "• Develop and maintain Python services with Django or FastAPI\n• Design efficient database schemas and queries\n• Build asynchronous task pipelines with Celery and Redis\n• Write unit and integration tests\n• Collaborate with frontend and data teams",
    qualifications:
      "• 3+ years of Python backend development\n• Experience with Django, Flask, or FastAPI\n• Strong understanding of SQL and ORMs\n• Familiarity with Redis, message queues, and caching\n• Knowledge of RESTful API design",
    benefits: "Remote-friendly, health insurance, retirement plan, wellness budget",
    baseMin: 90000,
    baseMax: 140000,
  },
  {
    title: "Java Developer",
    category: "Software Development",
    jobType: "Full-time",
    experienceLevel: "Senior",
    skills: ["Java", "Spring Boot", "Microservices", "Kafka", "PostgreSQL", "AWS"],
    description:
      "Join our platform team as a Senior Java Developer to build mission-critical microservices. You'll design distributed systems that handle high throughput and strict reliability requirements.",
    responsibilities:
      "• Build scalable microservices with Spring Boot\n• Design event-driven architectures with Kafka\n• Optimize database performance and caching strategies\n• Ensure system reliability, observability, and security\n• Mentor junior engineers and drive best practices",
    qualifications:
      "• 5+ years of Java development experience\n• Expertise in Spring Boot and microservices\n• Experience with Kafka, messaging systems\n• Strong knowledge of distributed systems\n• Cloud experience (AWS preferred)",
    benefits: "Premium health benefits, performance bonus, sabbatical leave, equity",
    baseMin: 120000,
    baseMax: 175000,
  },
  {
    title: "Node.js Developer",
    category: "Software Development",
    jobType: "Full-time",
    experienceLevel: "Mid",
    skills: ["Node.js", "Express", "TypeScript", "MongoDB", "GraphQL", "AWS"],
    description:
      "We're hiring a Node.js Developer to build high-performance backend services and real-time features. You'll work on APIs serving millions of requests daily.",
    responsibilities:
      "• Develop scalable Node.js services and REST/GraphQL APIs\n• Implement real-time features with WebSockets\n• Design data models for MongoDB and PostgreSQL\n• Build CI/CD pipelines and monitoring\n• Optimize for latency and throughput",
    qualifications:
      "• 3+ years of Node.js backend experience\n• Strong TypeScript skills\n• Experience with Express/NestJS and databases\n• Understanding of async programming and performance\n• Familiarity with cloud deployment",
    benefits: "Remote work, health coverage, conference attendance, stock options",
    baseMin: 95000,
    baseMax: 145000,
  },
  {
    title: "Backend Developer",
    category: "Software Development",
    jobType: "Full-time",
    experienceLevel: "Mid",
    skills: ["Go", "Node.js", "PostgreSQL", "gRPC", "Docker", "Kubernetes"],
    description:
      "As a Backend Developer, you'll design and build the services and infrastructure that power our products. You'll focus on reliability, performance, and clean architecture.",
    responsibilities:
      "• Design and implement backend services in Go or Node.js\n• Build and maintain gRPC and REST APIs\n• Work with relational and NoSQL databases\n• Containerize services and deploy to Kubernetes\n• Implement observability and alerting",
    qualifications:
      "• 3+ years of backend engineering experience\n• Proficiency in Go, Node.js, or similar\n• Strong database and API design skills\n• Experience with Docker and Kubernetes\n• Understanding of system design and scalability",
    benefits: "Health insurance, remote options, learning budget, flexible schedule",
    baseMin: 100000,
    baseMax: 155000,
  },
  {
    title: "Data Analyst",
    category: "Data & AI",
    jobType: "Full-time",
    experienceLevel: "Mid",
    skills: ["SQL", "Python", "Tableau", "Excel", "Statistics", "ETL"],
    description:
      "We're looking for a Data Analyst to turn raw data into actionable insights. You'll partner with business teams to drive data-informed decision making across the company.",
    responsibilities:
      "• Build dashboards and reports in Tableau/Looker\n• Write complex SQL queries to analyze product and business data\n• Design and maintain ETL pipelines\n• Conduct ad-hoc analysis to support strategic decisions\n• Communicate findings to stakeholders",
    qualifications:
      "• 2+ years of data analysis experience\n• Strong SQL and Python skills\n• Experience with BI tools (Tableau, Power BI, Looker)\n• Solid understanding of statistics\n• Excellent communication and storytelling skills",
    benefits: "Health benefits, remote-friendly, professional development, 401k",
    baseMin: 70000,
    baseMax: 105000,
  },
  {
    title: "Data Scientist",
    category: "Data & AI",
    jobType: "Full-time",
    experienceLevel: "Senior",
    skills: ["Python", "Machine Learning", "PyTorch", "SQL", "Statistics", "Pandas"],
    description:
      "Join our data science team to build predictive models and ML systems that power core product features. You'll work end-to-end from research to production.",
    responsibilities:
      "• Develop and deploy machine learning models\n• Design experiments and A/B tests\n• Build feature pipelines and model serving infrastructure\n• Communicate insights to product and leadership\n• Stay current with ML research and apply it",
    qualifications:
      "• 3+ years of data science or ML engineering experience\n• Strong Python and ML framework skills (PyTorch, TensorFlow)\n• Solid foundation in statistics and experimentation\n• Experience deploying models to production\n• Advanced degree in a quantitative field preferred",
    benefits: "Equity, premium health, GPU budget, conference travel, flexible PTO",
    baseMin: 120000,
    baseMax: 180000,
  },
  {
    title: "Machine Learning Engineer",
    category: "Data & AI",
    jobType: "Full-time",
    experienceLevel: "Senior",
    skills: ["Python", "TensorFlow", "MLOps", "Docker", "Kubernetes", "AWS"],
    description:
      "We're hiring an ML Engineer to productionize machine learning models at scale. You'll build the pipelines, infrastructure, and serving systems that bring models to users.",
    responsibilities:
      "• Build robust ML training and inference pipelines\n• Deploy and monitor models in production\n• Implement MLOps best practices (versioning, CI/CD, monitoring)\n• Optimize model performance and latency\n• Collaborate with data scientists and engineers",
    qualifications:
      "• 3+ years of ML engineering or backend experience\n• Strong Python and ML framework expertise\n• Experience with MLOps tools (MLflow, Kubeflow)\n• Cloud and containerization experience\n• Solid software engineering practices",
    benefits: "Top compensation, equity, health coverage, remote-friendly, GPU access",
    baseMin: 130000,
    baseMax: 195000,
  },
  {
    title: "AI Engineer",
    category: "Data & AI",
    jobType: "Full-time",
    experienceLevel: "Senior",
    skills: ["LLMs", "Python", "LangChain", "PyTorch", "RAG", "Vector Databases"],
    description:
      "Join us as an AI Engineer to build applications powered by large language models. You'll design retrieval-augmented systems, agents, and fine-tuned models for real-world use.",
    responsibilities:
      "• Build LLM-powered applications and agents\n• Design RAG pipelines with vector databases\n• Fine-tune and evaluate foundation models\n• Optimize prompts, latency, and cost\n• Ensure safety, reliability, and quality",
    qualifications:
      "• 3+ years in AI/ML or backend engineering\n• Experience with LLMs, prompt engineering, and LangChain\n• Strong Python skills\n• Familiarity with vector databases and embeddings\n• Production deployment experience",
    benefits: "Equity, premium health, learning stipend, remote-first, innovation time",
    baseMin: 140000,
    baseMax: 210000,
  },
  {
    title: "DevOps Engineer",
    category: "DevOps & Cloud",
    jobType: "Full-time",
    experienceLevel: "Mid",
    skills: ["AWS", "Docker", "Kubernetes", "Terraform", "CI/CD", "Linux"],
    description:
      "We need a DevOps Engineer to own our infrastructure and deployment pipelines. You'll automate everything, improve reliability, and enable engineers to ship faster and safer.",
    responsibilities:
      "• Build and maintain CI/CD pipelines\n• Manage Kubernetes clusters and cloud infrastructure\n• Implement Infrastructure as Code with Terraform\n• Monitor systems and improve observability\n• Automate deployments and scaling",
    qualifications:
      "• 3+ years of DevOps or SRE experience\n• Expertise in AWS, Docker, and Kubernetes\n• Strong Terraform and IaC skills\n• Experience with CI/CD tools\n• Solid understanding of networking and security",
    benefits: "Remote work, health insurance, on-call compensation, learning budget",
    baseMin: 110000,
    baseMax: 165000,
  },
  {
    title: "Cloud Engineer",
    category: "DevOps & Cloud",
    jobType: "Full-time",
    experienceLevel: "Mid",
    skills: ["AWS", "Azure", "Terraform", "Networking", "Security", "Python"],
    description:
      "As a Cloud Engineer, you'll design and operate secure, scalable cloud infrastructure. You'll help teams migrate, optimize costs, and follow cloud best practices.",
    responsibilities:
      "• Architect and implement cloud solutions on AWS/Azure\n• Design secure network architectures\n• Optimize cloud spend and performance\n• Automate infrastructure with Terraform and Python\n• Support migration and modernization projects",
    qualifications:
      "• 3+ years of cloud engineering experience\n• AWS or Azure certification preferred\n• Strong Terraform and scripting skills\n• Deep networking and security knowledge\n• Experience with cost optimization",
    benefits: "Cloud certification budget, health coverage, remote options, 401k",
    baseMin: 105000,
    baseMax: 160000,
  },
  {
    title: "Cyber Security Analyst",
    category: "Security",
    jobType: "Full-time",
    experienceLevel: "Mid",
    skills: ["Security", "SIEM", "Networking", "Python", "Incident Response", "Linux"],
    description:
      "We're hiring a Cyber Security Analyst to protect our systems and data. You'll monitor threats, respond to incidents, and strengthen our security posture.",
    responsibilities:
      "• Monitor and analyze security events with SIEM tools\n• Respond to and investigate security incidents\n• Conduct vulnerability assessments and penetration testing\n• Develop and enforce security policies\n• Educate teams on security best practices",
    qualifications:
      "• 2+ years of cybersecurity experience\n• Experience with SIEM and threat detection\n• Knowledge of networking and operating systems\n• Relevant certifications (Security+, CISSP) a plus\n• Strong analytical and incident response skills",
    benefits: "Security cert budget, health insurance, remote-friendly, on-call pay",
    baseMin: 90000,
    baseMax: 135000,
  },
  {
    title: "UI/UX Designer",
    category: "Design",
    jobType: "Full-time",
    experienceLevel: "Mid",
    skills: ["Figma", "User Research", "Prototyping", "Design Systems", "UX Writing", "Wireframing"],
    description:
      "We're seeking a UI/UX Designer to craft intuitive, beautiful product experiences. You'll own design end-to-end from research to high-fidelity prototypes.",
    responsibilities:
      "• Conduct user research and usability testing\n• Create wireframes, prototypes, and high-fidelity designs in Figma\n• Maintain and evolve our design system\n• Collaborate closely with engineers and product managers\n• Advocate for users and accessibility",
    qualifications:
      "• 3+ years of product design experience\n• Expert-level Figma skills\n• Strong portfolio showcasing end-to-end design work\n• Experience with design systems and user research\n• Understanding of front-end implementation",
    benefits: "Creative environment, health benefits, design tool budget, remote options",
    baseMin: 80000,
    baseMax: 125000,
  },
  {
    title: "Product Manager",
    category: "Product",
    jobType: "Full-time",
    experienceLevel: "Senior",
    skills: ["Product Strategy", "Roadmapping", "Analytics", "Agile", "User Research", "Stakeholder Management"],
    description:
      "As a Product Manager, you'll define and drive the roadmap for key product areas. You'll blend customer insight, data, and strategy to ship impactful features.",
    responsibilities:
      "• Define product vision, strategy, and roadmap\n• Gather and prioritize customer requirements\n• Work with engineering and design to deliver features\n• Analyze metrics to measure success and iterate\n• Communicate roadmap to stakeholders",
    qualifications:
      "• 4+ years of product management experience\n• Strong analytical and strategic thinking\n• Experience shipping software products\n• Excellent communication and leadership skills\n• Technical background is a plus",
    benefits: "Equity, leadership development, health coverage, flexible work",
    baseMin: 120000,
    baseMax: 180000,
  },
  {
    title: "Business Analyst",
    category: "Product",
    jobType: "Full-time",
    experienceLevel: "Mid",
    skills: ["SQL", "Excel", "Requirements Analysis", "Power BI", "Stakeholder Management", "Process Mapping"],
    description:
      "We're hiring a Business Analyst to bridge business and technology. You'll translate requirements, analyze processes, and drive improvements across teams.",
    responsibilities:
      "• Gather, document, and prioritize business requirements\n• Analyze and optimize business processes\n• Build dashboards and reports for decision making\n• Facilitate workshops with stakeholders\n• Support project delivery and change management",
    qualifications:
      "• 2+ years of business analysis experience\n• Strong SQL and data analysis skills\n• Experience with BI tools and process mapping\n• Excellent stakeholder communication\n• Certified Business Analyst (CBAP) a plus",
    benefits: "Health insurance, remote-friendly, professional certifications, 401k",
    baseMin: 75000,
    baseMax: 110000,
  },
  {
    title: "Digital Marketing Executive",
    category: "Marketing",
    jobType: "Full-time",
    experienceLevel: "Junior",
    skills: ["SEO", "Google Ads", "Content Marketing", "Social Media", "Analytics", "Email Marketing"],
    description:
      "Join our growth team as a Digital Marketing Executive to drive brand awareness and demand. You'll run multi-channel campaigns and analyze performance.",
    responsibilities:
      "• Plan and execute digital marketing campaigns\n• Manage SEO, SEM, and social media channels\n• Create and optimize content for engagement\n• Analyze campaign performance and report on KPIs\n• Collaborate with design and sales teams",
    qualifications:
      "• 1+ years of digital marketing experience\n• Experience with Google Ads and Analytics\n• Strong copywriting and content skills\n• Data-driven and creative mindset\n• Bachelor's degree in Marketing or related field",
    benefits: "Creative culture, health benefits, remote options, marketing tool access",
    baseMin: 55000,
    baseMax: 80000,
  },
  {
    title: "Technical Support Engineer",
    category: "Customer Support",
    jobType: "Full-time",
    experienceLevel: "Junior",
    skills: ["Customer Support", "Troubleshooting", "SQL", "Linux", "Communication", "SaaS"],
    description:
      "We're looking for a Technical Support Engineer to help customers succeed. You'll troubleshoot issues, escalate bugs, and advocate for customers internally.",
    responsibilities:
      "• Resolve customer technical issues via ticketing and chat\n• Reproduce and diagnose software bugs\n• Document solutions and build knowledge base articles\n• Collaborate with engineering on escalations\n• Gather customer feedback to improve products",
    qualifications:
      "• 1+ years of technical support or SRE experience\n• Strong troubleshooting and SQL skills\n• Familiarity with Linux and APIs\n• Excellent communication and empathy\n• Customer-first mindset",
    benefits: "Health insurance, remote-friendly, growth opportunities, wellness stipend",
    baseMin: 60000,
    baseMax: 85000,
  },
  {
    title: "Software Engineering Intern",
    category: "Software Development",
    jobType: "Internship",
    experienceLevel: "Entry level",
    skills: ["JavaScript", "React", "Python", "Git", "Algorithms", "Databases"],
    description:
      "Kick-start your career as a Software Engineering Intern. You'll build real features, learn from senior engineers, and contribute to products used by millions.",
    responsibilities:
      "• Build and ship features alongside a mentor\n• Write clean, tested code\n• Participate in code reviews and standups\n• Learn our tech stack and best practices\n• Present your project at the end of the internship",
    qualifications:
      "• Currently pursuing a CS or related degree\n• Foundation in at least one programming language\n• Familiarity with web technologies\n• Eagerness to learn and collaborate\n• Strong problem-solving skills",
    benefits: "Mentorship, real-world experience, networking, potential return offer",
    baseMin: 35000,
    baseMax: 55000,
  },
  {
    title: "Product Design Intern",
    category: "Design",
    jobType: "Internship",
    experienceLevel: "Entry level",
    skills: ["Figma", "Wireframing", "User Research", "Prototyping", "Visual Design", "Communication"],
    description:
      "Join our design team as a Product Design Intern. You'll work on real product features, conduct research, and build your portfolio with guidance from senior designers.",
    responsibilities:
      "• Assist in designing product features in Figma\n• Conduct user research and usability tests\n• Create prototypes and design assets\n• Participate in design critiques\n• Present your work to the team",
    qualifications:
      "• Pursuing a degree in Design, HCI, or related field\n• Portfolio showing design thinking\n• Proficiency in Figma\n• Curiosity about user-centered design\n• Collaborative attitude",
    benefits: "Mentorship, portfolio building, design tools, potential return offer",
    baseMin: 32000,
    baseMax: 48000,
  },
];

// ---------------------------------------------------------------- //
// Generation helpers                                              //
// ---------------------------------------------------------------- //
const LOCATIONS = [
  "San Francisco, CA", "New York, NY", "Austin, TX", "Seattle, WA", "Boston, MA",
  "Remote (US)", "Remote (Global)", "Chicago, IL", "Denver, CO", "Atlanta, GA",
  "Los Angeles, CA", "London, UK", "Berlin, DE", "Bangalore, IN", "Toronto, CA",
  "Singapore", "Dublin, IE", "Remote (EU)", "Remote (India)", "Charlotte, NC",
];

export const WORK_MODES = ["Remote", "Hybrid", "On-site"] as const;
const WORK_MODE_WEIGHTS = [0.35, 0.3, 0.35];

export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function pickWorkMode(rnd: () => number): (typeof WORK_MODES)[number] {
  const r = rnd();
  let acc = 0;
  for (let i = 0; i < WORK_MODES.length; i++) {
    acc += WORK_MODE_WEIGHTS[i];
    if (r <= acc) return WORK_MODES[i];
  }
  return "On-site";
}

export function pick<T>(arr: readonly T[], rnd: () => number): T {
  return arr[Math.floor(rnd() * arr.length)];
}

export function randomInt(min: number, max: number, rnd: () => number = Math.random) {
  return Math.floor(rnd() * (max - min + 1)) + min;
}

export type GeneratedJob = {
  title: string;
  category: string;
  jobType: JobTemplate["jobType"];
  workMode: (typeof WORK_MODES)[number];
  location: string;
  salaryMin: number;
  salaryMax: number;
  experienceLevel: string;
  skills: string[];
  description: string;
  responsibilities: string;
  qualifications: string;
  benefits: string;
  vacancies: number;
  isFeatured: boolean;
  postedDaysAgo: number;
  deadlineDaysFromNow: number;
  companyIndex: number;
};

/** Deterministically generate exactly 70 jobs across the 50 companies. */
export function generateJobs(rnd: () => number): GeneratedJob[] {
  const jobs: GeneratedJob[] = [];
  const total = 70;
  for (let i = 0; i < total; i++) {
    const tpl = JOB_TEMPLATES[i % JOB_TEMPLATES.length];
    const location = pick(LOCATIONS, rnd);
    const isRemoteDefault = location.startsWith("Remote");
    const workMode = isRemoteDefault && rnd() < 0.7 ? "Remote" : pickWorkMode(rnd);
    const spread = tpl.baseMax - tpl.baseMin;
    const jitter = Math.floor(spread * (rnd() * 0.5 - 0.25));
    const salaryMin = Math.max(20000, tpl.baseMin + jitter);
    const salaryMax = salaryMin + spread + randomInt(-8000, 12000, rnd);
    // spread companies, weighting more jobs toward software/AI companies
    const companyIndex = (i * 7 + Math.floor(rnd() * 5)) % 50;
    jobs.push({
      title: tpl.title,
      category: tpl.category,
      jobType: tpl.jobType,
      workMode,
      location,
      salaryMin,
      salaryMax: Math.max(salaryMax, salaryMin + 10000),
      experienceLevel: tpl.experienceLevel,
      skills: tpl.skills,
      description: tpl.description,
      responsibilities: tpl.responsibilities,
      qualifications: tpl.qualifications,
      benefits: tpl.benefits,
      vacancies: tpl.jobType === "Internship" ? randomInt(3, 8, rnd) : randomInt(1, 5, rnd),
      isFeatured: i % 7 === 0,
      postedDaysAgo: randomInt(1, 45, rnd),
      deadlineDaysFromNow: randomInt(10, 45, rnd),
      companyIndex,
    });
  }
  return jobs;
}

// ---------------------------------------------------------------- //
// Name pools for user generation                                  //
// ---------------------------------------------------------------- //
export const FIRST_NAMES = [
  "Emma", "Liam", "Olivia", "Noah", "Ava", "Ethan", "Sophia", "Mason", "Isabella",
  "Lucas", "Mia", "Jacob", "Charlotte", "Henry", "Amelia", "Daniel", "Harper",
  "Matthew", "Evelyn", "Jackson", "Abigail", "Sebastian", "Emily", "Aiden",
  "Elizabeth", "Owen", "Sofia", "Wyatt", "Madison", "Levi", "Scarlett", "Julian",
  "Victoria", "Isaac", "Aria", "Gabriel", "Grace", "Carter", "Chloe", "Dylan",
  "Camila", "Theodore", "Penelope", "Jaxon", "Riley", "Asher", "Layla", "James",
  "Lillian", "Connor", "Nora", "Eli", "Zoey", "Hunter", "Hannah", "Joseph",
  "Hazel", "David", "Eleanor", "John", "Aubrey", "Oscar", "Ellie", "Leo",
  "Stella", "Max", "Natalie", "Adrian", "Zoe", "Miles", "Leah", "Ashley",
  "Harrison", "Audrey", "Felix", "Samantha", "Nathan", "Caroline", "Ryan",
];

export const LAST_NAMES = [
  "Thompson", "Garcia", "Martinez", "Robinson", "Clark", "Rodriguez", "Lewis",
  "Lee", "Walker", "Hall", "Allen", "Young", "King", "Wright", "Lopez", "Hill",
  "Scott", "Green", "Adams", "Baker", "Nelson", "Carter", "Mitchell", "Perez",
  "Roberts", "Turner", "Phillips", "Campbell", "Parker", "Evans", "Edwards",
  "Collins", "Stewart", "Morris", "Rogers", "Reed", "Cook", "Morgan", "Bell",
  "Murphy", "Bailey", "Cooper", "Richardson", "Cox", "Howard", "Ward", "Torres",
  "Peterson", "Gray", "Ramirez", "James", "Watson", "Brooks", "Kelly", "Sanders",
  "Price", "Bennett", "Wood", "Barnes", "Ross", "Henderson", "Coleman", "Jenkins",
  "Perry", "Powell", "Long", "Patterson", "Hughes", "Washington", "Butler",
];

export const JOB_TITLES_BY_LEVEL = {
  junior: [
    "Junior Frontend Developer", "Junior Backend Developer", "Junior Data Analyst",
    "Junior Software Engineer", "Associate Product Designer", "Junior DevOps Engineer",
  ],
  mid: [
    "Software Engineer", "Full Stack Developer", "Data Analyst", "DevOps Engineer",
    "UI/UX Designer", "Backend Engineer", "Frontend Engineer", "QA Engineer",
  ],
  senior: [
    "Senior Software Engineer", "Senior Data Scientist", "Staff Engineer",
    "Lead Product Designer", "Senior ML Engineer", "Engineering Manager",
    "Senior Cloud Engineer", "Principal Engineer",
  ],
} as const;

export const SKILL_POOL = [
  "JavaScript", "TypeScript", "React", "Node.js", "Python", "Java", "Go",
  "PostgreSQL", "MongoDB", "AWS", "Docker", "Kubernetes", "GraphQL", "Redis",
  "Machine Learning", "TensorFlow", "PyTorch", "Figma", "Tailwind CSS",
  "Next.js", "SQL", "Linux", "Terraform", "CI/CD", "Communication",
  "Problem Solving", "Agile", "Leadership",
];

export const LOCATIONS_USER = [
  "San Francisco, CA", "New York, NY", "Austin, TX", "Seattle, WA", "Boston, MA",
  "Chicago, IL", "Denver, CO", "Atlanta, GA", "Los Angeles, CA", "Remote",
  "London, UK", "Berlin, DE", "Bangalore, IN", "Toronto, CA", "Singapore",
];

export const UNIVERSITIES = [
  "MIT", "Stanford University", "UC Berkeley", "Carnegie Mellon University",
  "University of Washington", "Georgia Tech", "University of Texas at Austin",
  "Harvard University", "Oxford University", "ETH Zurich", "IIT Bombay",
  "University of Toronto", "Imperial College London", "NUS Singapore",
];

export const DEGREES = [
  "B.Sc. Computer Science", "B.Tech Information Technology", "M.Sc Data Science",
  "B.Eng. Software Engineering", "M.Sc Computer Science", "B.A. Design",
  "MBA", "B.Sc. Mathematics",
];
