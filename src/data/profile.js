export const RESUME_PATH = "/Gary_Llil_Resume.pdf";

export const profile = {
  name: "Gary Llil",
  location: "Orlando / Polk City, FL",
  headline: "Database & Full-Stack Software Engineer",
  headlineDetail: "Java, Spring Boot, SQL/MySQL, AWS, React, TypeScript",
  email: "garyjllil@gmail.com",
  phone: "(801) 604-7223",
  linkedin: "https://www.linkedin.com/in/gary-llil-17012746/",
  github: "https://github.com/gllil",
  portfolio: "https://garyllil.com",
  summary:
    "Full-Stack Software and Database Engineer with 6+ years of software development lifecycle experience building and maintaining web applications, relational and NoSQL databases (MySQL, PostgreSQL, MongoDB, Firestore), REST APIs, and AWS cloud environments. Currently maintaining the partner portal and MySQL database at Dynatrace using Java Spring Boot, React, and AWS (RDS, Elastic Beanstalk, Route 53, CodeCommit), alongside freelance full-stack web development across e-commerce, Stripe billing, GraphQL (Firebase Data Connect), automated testing, and CI/CD.",
};

export const experience = [
  {
    company: "Dynatrace",
    title: "Database Engineer",
    location: "Orlando, FL",
    dates: "Oct 2024 – Present",
    bullets: [
      "Maintain and support the Dynatrace partner portal and its MySQL relational database, ensuring data integrity, query performance, and reliability.",
      "Develop and maintain full-stack features across Java Spring Boot backend services and React, JavaScript, HTML, and CSS front-end interfaces.",
      "Manage AWS cloud infrastructure, deployments, and version control using RDS, Elastic Beanstalk, Route 53, and CodeCommit.",
      "Troubleshoot database and application issues across lower and production environments in collaboration with cross-functional teams.",
    ],
  },
  {
    company: "Freelance & Contract",
    title: "Full-Stack Web Developer",
    location: "Orlando, FL",
    dates: "Jun 2020 – Present",
    bullets: [
      "Built Blooms & Bakes, a full-stack commerce web application with React, TypeScript, Express, Node.js Cloud Functions, and Firestore, including Stripe checkout, subscriptions, signature-verified webhooks, refunds, and transactional discount-code pricing.",
      "Assisted with web application development for a multi-tenant Next.js, TypeScript, and PostgreSQL (Prisma) SaaS platform with role-based authentication, Stripe billing, health checks, Sentry monitoring, PostgreSQL integration tests, and GitHub Actions CI/CD.",
      "Contributed to a pest control scheduling and management web application built with React, TypeScript, TanStack Query (React Query), and Firebase Data Connect (GraphQL).",
      "Built an Express/Firestore OAuth 2.0 integration that runs scheduled daily syncs between DoorLoop and Xero.",
    ],
  },
  {
    company: "Impartner",
    title: "Project Manager of Implementation",
    location: "Orlando, FL",
    dates: "May 2022 – Aug 2024",
    bullets: [
      "Led 25+ enterprise SaaS implementations (including Mastercard and Elastic) on 90-day timelines.",
      "Coordinated front-end and back-end requirements with development teams for technical SaaS implementations, integrations, and data migrations.",
      "Troubleshot live technical and configuration issues during client deployments and delivered Agile onboarding projects.",
    ],
  },
  {
    company: "Capco",
    title: "QA Engineer",
    location: "Orlando, FL",
    dates: "Sep 2020 – May 2022",
    bullets: [
      "Automated testing (JavaScript/Ruby, Selenium, Cucumber, Appium, Watir) for Huntington Bank's mobile app and legacy platform upgrade; reduced critical defects by 30% and improved release efficiency by 20%.",
      "Participated in design sessions, code reviews, and continuous testing workflows alongside engineers, product owners, and Scrum Masters.",
    ],
  },
];

export const education = [
  {
    school: "University of Central Florida",
    credential: "Certificate in Full Stack Web Development",
    year: "2019",
  },
  {
    school: "Ensign College",
    credential: "Associate's Degree in Business Entrepreneurship",
    year: "",
  },
];

export const skillGroups = [
  {
    title: "Backend & Databases",
    skills: [
      "Java",
      "Spring Boot",
      "MySQL",
      "PostgreSQL",
      "Prisma",
      "MongoDB",
      "Firestore",
      "REST APIs",
      "GraphQL (Firebase Data Connect)",
      "Node.js",
      "Express",
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      "AWS (RDS, Elastic Beanstalk, Route 53, CodeCommit)",
      "Firebase",
      "GitHub Actions CI/CD",
      "Git",
    ],
  },
  {
    title: "Front-End",
    skills: [
      "React",
      "TypeScript",
      "Next.js",
      "TanStack Query (React Query)",
      "JavaScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
    ],
  },
  {
    title: "Testing & Quality",
    skills: [
      "Automated Testing (Selenium, Cucumber, Appium, Watir)",
      "Postgres Integration Tests",
      "Sentry",
    ],
  },
];

export const featuredProjects = [
  {
    id: "blooms-and-bakes",
    title: "Blooms & Bakes",
    subtitle: "E-Commerce Web App · 2026",
    role: "Full-Stack Developer",
    description:
      "Full-stack commerce platform built with React, TypeScript, Vite, Tailwind CSS, Express/Node Cloud Functions, and Firestore. Includes Stripe checkout, subscriptions, signature-verified webhooks, refunds, transactional discount codes/quotes/holds, and GitHub Actions CI/CD.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Express",
      "Node.js Cloud Functions",
      "Firestore",
      "Stripe",
      "GitHub Actions CI/CD",
    ],
  },
  {
    id: "property-management-platform",
    title: "Property Management Web Platform",
    subtitle: "Web Application Development · 2026",
    role: "Full-Stack Web Application Development",
    description:
      "Assisted with building a full-stack SaaS web application using Next.js, React, TypeScript, Tailwind CSS, PostgreSQL (Neon) + Prisma ORM (29 models, 16 REST API routes, schema migrations, transactions), role-based multi-tenant auth, Stripe billing, /api/health and Sentry monitoring, Postgres integration tests, and GitHub Actions CI/CD.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL (Neon)",
      "Prisma ORM",
      "Stripe",
      "Sentry",
      "GitHub Actions CI/CD",
    ],
  },
  {
    id: "pest-control-scheduling",
    title: "Pest Control Scheduling & Management App",
    subtitle: "Contributor · 2026",
    role: "Contributor",
    description:
      "GorillaDesk-style pest control scheduling and operations web application built with React, TypeScript, TanStack Query (React Query), and Firebase Data Connect (GraphQL).",
    technologies: [
      "React",
      "TypeScript",
      "TanStack Query (React Query)",
      "Firebase Data Connect (GraphQL)",
    ],
  },
  {
    id: "xero-doorloop-sync",
    title: "Accounting & Property Data Sync",
    subtitle: "Xero–DoorLoop Integration · 2026",
    role: "Full-Stack Developer",
    description:
      "Full-stack integration app using React, Express Cloud Functions, Firestore, and Xero OAuth 2.0 with scheduled daily data syncs.",
    technologies: [
      "React",
      "Express Cloud Functions",
      "Firestore",
      "Xero OAuth 2.0",
    ],
  },
];
