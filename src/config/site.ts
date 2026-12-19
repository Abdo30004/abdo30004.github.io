export const siteConfig = {
  name: "Yahiaoui Abderrahmane",
  role: "Cyber Security Master's Student, Instructor & Algerian Auto-Entrepreneur",
  description: "Specializing in infrastructure security, backend microservices, and orchestrating robust deployment pipelines.",
  location: "ALGIERS_DZ",
  email: "yahiaoui.abderrahmane.pro@gmail.com",
  socials: {
    github: "https://github.com/Abdo30004",
    linkedin: "https://linkedin.com/in/yahiaoui-abderrahmane"
  }
};

export const SKILLS = {
  "Languages": ["Python", "TypeScript", "JavaScript", "Rust", "C"],
  "Backend": ["FastAPI", "Flask", "Nest.js", "Express.js", "PostgreSQL", "MongoDB", "Redis", "Microservices"],
  "Web Automation": ["Playwright", "Puppeteer", "BeautifulSoup"],
  "Infrastructure": ["Docker", "K8s", "GCP", "Terraform", "CI/CD", "Nginx", "Traefik", "HAProxy", "Grafana"],
  "Security": ["Web Security", "Network Security", "CTF"]
};

export const PROJECTS = [
  {
    name: "MCTF Instancer",
    role: "Infrastructure Lead",
    date: "2025",
    desc: "Orchestrated Docker infrastructure for MCTF 5.0 with per-team isolation, dynamic port allocation, and Prometheus metrics.",
    tags: ["Docker", "Traefik"],
    status: "operational",
    url: "https://github.com/Abdo30004/mctf-instancer",
    blogUrl: "https://mctf-blog.microclub.info/posts/organizing-mctf-infrastructure"
  },
  {
    name: "CVE Monitoring Tool",
    role: "Monitoring",
    date: "2025",
    desc: "Automated vulnerability tracking pipeline with OpenAPI documentation and SQLAlchemy persistence.",
    tags: ["FastAPI", "Python", "Docker", "PostgreSQL"],
    status: "operational",
    url: "https://github.com/Abdo30004/cve-monitoring-tool"
  },
  {
    name: "Docker Monitor TUI",
    role: "Systems Dev",
    date: "2025",
    desc: "Interactive terminal-based Docker monitoring dashboard with real-time resource visualization.",
    tags: ["Rust", "Terminal"],
    status: "beta",
    url: "https://github.com/Abdo30004/docker-monitoring-tool"
  },
  {
    name: "AquaSense",
    role: "Backend & AI",
    date: "2025",
    desc: "Autonomous aquafarm monitoring with IoT sensors, RAG, and AI disease detection. 1st Place Junction X Algiers 2025.",
    tags: ["IoT", "AI", "Backend"],
    status: "archived",
    url: "https://github.com/orgs/aqua-sense-junction"
  }
];

export const PIPELINE_STAGES = [
  {
    title: "BSc_COMPUTER_SCIENCE",
    status: "SUCCESS",
    desc: "USTHB. Foundational build completed."
  },
  {
    title: "CTF_INFRA_LEAD",
    status: "SUCCESS",
    desc: "Architected MCTF 5.0 & CTF El Djazaïr."
  },
  {
    title: "CYBER_SECURITY_INSTRUCTOR",
    status: "SUCCESS",
    desc: "Code and Sens - Red/Blue team training (Ended Sep 2026)."
  },
  {
    title: "VICE_PRESIDENT",
    status: "SUCCESS",
    desc: "MicroClub USTHB - Managed open-source teams (Ended Oct 2026)."
  },
  {
    title: "CODE213_CYBER_INSTRUCTOR",
    status: "RUNNING",
    desc: "Code213 - Teaching Cybersecurity Fundamentals, DevSecOps & Security by Design."
  },
  {
    title: "AUTO_ENTREPRENEUR",
    status: "RUNNING",
    desc: "Active Algerian Auto-Entrepreneur."
  },
  {
    title: "MSc_CYBER_SECURITY",
    status: "PENDING",
    desc: "Infrastructure security specialization."
  }
];
