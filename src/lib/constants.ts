export const SITE = {
  name: "CareerConnect",
  tagline: "Where Careers Connect",
  description:
    "CareerConnect is a modern job portal connecting talent with opportunity. Search thousands of jobs, build your resume, and get AI-powered career guidance.",
};

export const CATEGORIES = [
  { name: "Software Development", icon: "💻", count: 0 },
  { name: "Data & AI", icon: "🤖", count: 0 },
  { name: "Design", icon: "🎨", count: 0 },
  { name: "DevOps & Cloud", icon: "☁️", count: 0 },
  { name: "Product", icon: "📊", count: 0 },
  { name: "Marketing", icon: "📣", count: 0 },
  { name: "Finance & Banking", icon: "🏦", count: 0 },
  { name: "Healthcare", icon: "🩺", count: 0 },
  { name: "Customer Support", icon: "🎧", count: 0 },
  { name: "Security", icon: "🛡️", count: 0 },
];

export const TRENDING_SKILLS = [
  "React", "TypeScript", "Node.js", "Python", "Next.js", "AWS",
  "Machine Learning", "Docker", "Kubernetes", "GraphQL", "PostgreSQL",
  "Tailwind CSS", "Java", "Go", "Terraform", "PyTorch",
];

export const INDUSTRIES = [
  "Software", "AI", "FinTech", "Banking", "Healthcare", "E-Commerce",
  "Education", "Manufacturing", "Telecommunications", "Marketing",
];

export const COMPANY_SIZES = ["1-50", "51-200", "201-500", "501-1000", "1001-5000", "5000+"];

export const WORK_MODES = ["Remote", "Hybrid", "On-site"] as const;
export const JOB_TYPES = ["Full-time", "Part-time", "Contract", "Internship"] as const;
export const EXPERIENCE_LEVELS = [
  "Entry level", "Junior", "Mid", "Senior", "Lead", "Manager", "Director",
];

export const APPLICATION_STATUSES = [
  { value: "submitted", label: "Submitted", color: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300" },
  { value: "reviewed", label: "Reviewed", color: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300" },
  { value: "shortlisted", label: "Shortlisted", color: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300" },
  { value: "interview", label: "Interview", color: "bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300" },
  { value: "hired", label: "Hired", color: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300" },
  { value: "rejected", label: "Rejected", color: "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300" },
] as const;

export const SUBSCRIPTION_PLANS = [
  {
    id: "jobseeker_free",
    name: "Job Seeker",
    price: 0,
    period: "Free forever",
    audience: "Candidates",
    features: [
      "Apply to unlimited jobs",
      "Save & track jobs",
      "Basic resume builder",
      "Email notifications",
    ],
    highlighted: false,
    cta: "Start Free",
  },
  {
    id: "jobseeker_premium",
    name: "Premium Career",
    price: 19,
    period: "/month",
    audience: "Candidates",
    features: [
      "Everything in Free",
      "AI Resume Analyzer",
      "AI Cover Letter Generator",
      "Priority application ranking",
      "AI career chatbot",
      "See who viewed your profile",
    ],
    highlighted: true,
    cta: "Go Premium",
  },
  {
    id: "recruiter_pro",
    name: "Recruiter Pro",
    price: 99,
    period: "/month",
    audience: "Employers",
    features: [
      "Post up to 25 jobs",
      "Featured job postings",
      "Advanced applicant analytics",
      "Bulk resume download",
      "Interview scheduling",
      "Priority support",
    ],
    highlighted: false,
    cta: "Hire Faster",
  },
] as const;

export const DEMO_CREDENTIALS = {
  jobseeker: { email: "emma.thompson@example.com", password: "Password123!" },
  employer: { email: "recruiter@nimustech.com", password: "Password123!" },
  admin: { email: "admin@careerconnect.com", password: "Admin123!" },
};
