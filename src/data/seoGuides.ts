export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  example?: {
    label: string;
    before: string;
    after: string;
  };
}

export interface SEOGuideConfig {
  slug: string; // e.g. '/ats-resume-checker-freshers' or '/guides/how-to-beat-ats-2026'
  shortName: string;
  category: 'Tool Landing' | 'Resume Guide' | 'Interview Guide' | 'Campus & Outreach';
  title: string;
  metaDescription: string;
  h1: string;
  lead: string;
  readTime: string;
  primaryCta: {
    label: string;
    to: string;
  };
  secondaryCta: {
    label: string;
    to: string;
  };
  sections: GuideSection[];
  faqs: { q: string; a: string }[];
  relatedSlugs: string[];
}

export const SEO_GUIDES: SEOGuideConfig[] = [
  {
    slug: '/campus-placement-prep',
    shortName: 'Campus Placement Prep',
    category: 'Campus & Outreach',
    title: 'Free AI Campus Placement Prep — Company Rounds & Aptitude | AI HireFlow',
    metaDescription: 'Prepare for Indian campus placements (TCS, Infosys, Wipro, Amazon, startups) with AI company briefs, quantitative & logical aptitude drills, and startup challenges.',
    h1: 'AI Campus Placement Prep for College Students & Freshers',
    lead: 'Crack on-campus and off-campus placement drives with structured company-specific round breakdowns, adaptive aptitude drills, coding/system thinking challenges, and ATS resume verification.',
    readTime: 'Interactive Tool',
    primaryCta: { label: 'Open Campus Prep Workspace', to: '/campus' },
    secondaryCta: { label: 'Check Fresher ATS Resume', to: '/analyzer' },
    sections: [
      {
        heading: 'What Recruiters Test in Campus Placement Drives',
        paragraphs: [
          'Most college placement drives in India follow a predictable 4-stage elimination funnel: ATS Resume Shortlisting, Online Aptitude & Coding Assessment, Technical Interview (DSA + Projects + CS Fundamentals), and HR / Managerial Round.',
          'AI HireFlow Campus Prep lets you search any hiring company to get a tailored round-by-round breakdown, high-frequency interview topics, and interactive timed aptitude drills so you walk into placement week prepared.'
        ],
        bullets: [
          'Company-Specific Blueprint: Get hiring rounds, syllabus weightage, and key topics for service-based and product-based employers.',
          'Adaptive Aptitude Drills: Practice Quantitative Aptitude, Logical Reasoning, Verbal Ability, and Core CS MCQs with instant explanations.',
          'Startup Engineering Challenges: Practice real-world system & product architecture mini-cases graded by AI feedback.'
        ]
      },
      {
        heading: 'How Freshers Pass the Resume Shortlist Before Round 1',
        paragraphs: [
          'Before you even receive an online assessment link, your resume is filtered by an Applicant Tracking System (ATS) or college placement coordinator rubric. Two-column Canva templates, photo headers, and generic project bullets cause automatic rejections.',
          'Use AI HireFlow to convert college projects and internships into quantified XYZ bullets and export a clean single-column ATS PDF.'
        ],
        example: {
          label: 'Fresher Project Bullet Upgrade',
          before: 'Made a college ecommerce website using React and Node.js with login and cart features.',
          after: 'Built a full-stack e-commerce web app using React, Node.js, and MongoDB with JWT auth and Redis cart caching, supporting 500+ simulated concurrent users with sub-180ms API responses.'
        }
      }
    ],
    faqs: [
      {
        q: 'Is AI HireFlow Campus Placement Prep free for college students?',
        a: 'Yes. Every account receives 150 renewing daily free AI credits with no credit card required, covering company prep plans, aptitude drills, ATS resume scans, and mock interviews.'
      },
      {
        q: 'Which companies can I prepare for in Campus Prep?',
        a: 'You can generate custom placement prep plans for any company — including TCS, Infosys, Wipro, Accenture, Cognizant, Amazon, Microsoft, Flipkart, Swiggy, Razorpay, Zomato, and early-stage startups.'
      },
      {
        q: 'Can I practice HR and Technical placement interviews too?',
        a: 'Yes. Pair Campus Prep with our AI Interview Lab to rehearse fresher HR questions, project deep-dives, and DSA/CS fundamentals with instant 100-point rubric feedback.'
      }
    ],
    relatedSlugs: ['/ats-resume-checker-freshers', '/guides/star-method-interview-guide', '/outreach-hub']
  },
  {
    slug: '/outreach-hub',
    shortName: 'AI Recruiter Outreach Hub',
    category: 'Campus & Outreach',
    title: 'AI Cold Email & Job Referral Outreach Generator — AI HireFlow',
    metaDescription: 'Draft personalized recruiter cold emails, LinkedIn referral messages, and follow-ups grounded in your real resume. Track outreach statuses in one free workspace.',
    h1: 'AI Recruiter Cold Email & Referral Outreach Hub',
    lead: 'Cold-applying on job portals gets lost in 500-applicant queues. Generate concise, non-spammy referral requests and hiring manager cold emails anchored in your actual resume achievements.',
    readTime: 'Interactive Tool',
    primaryCta: { label: 'Open Outreach Hub', to: '/outreach' },
    secondaryCta: { label: 'Find Matching Live Jobs', to: '/finder' },
    sections: [
      {
        heading: 'Why Personalized Referral Outreach Beats Blind Applying',
        paragraphs: [
          'Referred candidates are statistically far more likely to receive an initial recruiter screen than cold portal applicants. The catch is that generic "Hi sir, please refer me, resume attached" messages get ignored.',
          'AI HireFlow reads your saved resume context and crafts short, high-signal outreach notes tailored to the target company, role, and tone (Concise, Warm Peer, or Direct Hiring Manager).'
        ],
        bullets: [
          'Resume-Grounded Personalization: Automatically pulls 1–2 relevant technical achievements from your latest analyzed resume.',
          'Multiple Outreach Tones: Switch between Peer Referral, Hiring Manager Direct Pitch, and Post-Application Follow-Up.',
          'Built-In Contact Status Tracker: Keep track of Pending Response, Requested, and Referred contacts without messy spreadsheets.'
        ]
      },
      {
        heading: 'What Makes a High-Reply Referral Message',
        paragraphs: [
          'Keep referral messages under 90 words, mention the exact Job ID or role title, prove fit with one concrete metric or stack match, and make saying "yes" effortless.'
        ],
        example: {
          label: 'Cold Referral Message Upgrade',
          before: 'Hello, I am a B.Tech student looking for a React job. Please check my resume and refer me if any openings are there in your company.',
          after: 'Hi Priya — saw your team is hiring a Frontend Engineer (React/TypeScript). I recently cut dashboard load latency by 42% across 120k users at my internship and shipped a Vite/Next.js design system. Would you be open to a quick referral for Job #FE-204?'
        }
      }
    ],
    faqs: [
      {
        q: 'Does Outreach Hub send emails automatically without my permission?',
        a: 'No. AI HireFlow drafts tailored subject lines and message bodies so you can review, edit, copy, or launch directly in your own email client — you stay 100% in control.'
      },
      {
        q: 'Can freshers use Outreach Hub for off-campus referrals?',
        a: 'Yes. Off-campus job seekers and college students use Outreach Hub to contact alumni, engineering managers, and recruiters with concise project-backed pitches.'
      }
    ],
    relatedSlugs: ['/campus-placement-prep', '/guides/xyz-resume-bullet-examples', '/ats-resume-checker-freshers']
  },
  {
    slug: '/ats-resume-checker-freshers',
    shortName: 'ATS Checker for Freshers',
    category: 'Tool Landing',
    title: 'Free ATS Resume Checker for Freshers & Students (India 2026) | AI HireFlow',
    metaDescription: 'Free ATS resume checker built for freshers, B.Tech/MCA/MBA students, and 0–2 year graduates in India. Check ATS score, missing skills, and project bullet impact.',
    h1: 'Free ATS Resume Checker for Freshers & College Students',
    lead: 'Check if your fresher resume passes Workday, Greenhouse, Lever, and Naukri ATS filters before campus placements or off-campus applications. Get a transparent 4-part score and truthful project bullet rewrites.',
    readTime: '5 min read + Free Tool',
    primaryCta: { label: 'Check My Fresher Resume Free', to: '/analyzer' },
    secondaryCta: { label: 'Build Single-Column Fresher Resume', to: '/editor' },
    sections: [
      {
        heading: 'Why 70% of Fresher Resumes Fail ATS Screening',
        paragraphs: [
          'Many freshers download colorful two-column Canva or Overleaf templates with skill progress bars, profile photos, and icons. Automated ATS parsers read left-to-right across columns, scrambling your education dates, internship titles, and skills into unreadable text.',
          'Even when formatting is clean, fresher resumes often list generic coursework ("Built a Weather App") instead of engineering scope, tools used, and measurable outcomes.'
        ],
        bullets: [
          'Use a strict single-column layout with standard headers: Education, Experience / Internships, Projects, Technical Skills.',
          'Never use star ratings or percentage bars for skills (e.g., "Java: 4/5") — ATS software cannot read graphics.',
          'Mirror exact stack terms from the Job Description (e.g., "REST APIs", "PostgreSQL", "Spring Boot", "React.js").',
          'Keep fresher resumes strictly to 1 page in clean text-selectable PDF format.'
        ]
      },
      {
        heading: 'How AI HireFlow Scores a Fresher Resume (Transparent 4-Part Formula)',
        paragraphs: [
          'Unlike black-box checkers that output a random number, AI HireFlow breaks your fresher resume score into four explainable pillars: Core Technical & Skill Match (40%), Measurable Impact & Project Depth (30%), Role & Domain Alignment (15%), and ATS Readability & Structure (15%).',
          'You can either upload your PDF/DOCX or paste your resume text directly — even from your phone — and get line-by-line fixes in 15 seconds.'
        ],
        example: {
          label: 'Internship Bullet Rewrite for Freshers',
          before: 'Worked as a backend intern and created APIs for user authentication and database storage.',
          after: 'Developed 12 RESTful authentication and billing APIs in Node.js and PostgreSQL with JWT refresh rotation, reducing duplicate login failures by 35% during QA load testing.'
        }
      }
    ],
    faqs: [
      {
        q: 'What is a good ATS score for a fresher resume in India?',
        a: 'Aim for 75–85+ when scanning against a specific Job Description. Scores above 80 indicate strong technical keyword alignment, clean single-column parsability, and concrete project/internship impact.'
      },
      {
        q: 'Can I check my fresher resume without uploading a PDF?',
        a: 'Yes! AI HireFlow Resume Analyzer includes a Paste Resume Text tab so you can copy-paste your resume from Google Docs, Word, or your phone and run a full ATS audit immediately.'
      },
      {
        q: 'Is it really free for students?',
        a: 'Yes. You get 150 free AI credits every single day (an ATS resume audit costs 20 credits), so you can scan and refine multiple versions of your resume free without a credit card.'
      }
    ],
    relatedSlugs: ['/campus-placement-prep', '/guides/how-to-beat-ats-2026', '/guides/xyz-resume-bullet-examples']
  },
  {
    slug: '/software-engineer-resume-checker',
    shortName: 'SDE ATS Resume Checker',
    category: 'Tool Landing',
    title: 'Free ATS Resume Checker for Software Engineers & SDEs | AI HireFlow',
    metaDescription: 'Audit your Software Engineer, Frontend, Backend, Full-Stack, or AI/ML resume against real JD requirements. Get technical skill gap checks and XYZ impact rewrites.',
    h1: 'ATS Resume Checker Built for Software Engineers & SDEs',
    lead: 'Evaluate your engineering resume like a Staff Engineer and technical recruiter. Detect missing stack keywords, measure system scale & latency metrics, and eliminate ATS parsing issues across Workday, Greenhouse, and Lever.',
    readTime: '5 min read + Free Tool',
    primaryCta: { label: 'Audit My SDE Resume Free', to: '/analyzer' },
    secondaryCta: { label: 'Practice Technical Mock Interview', to: '/interview' },
    sections: [
      {
        heading: 'What Tech Recruiters & Engineering Managers Scan in 15 Seconds',
        paragraphs: [
          'For SDE-1, SDE-2, Senior Frontend, Backend, and ML Engineer roles, generic keyword matching is not enough. Hiring managers look for verifiable ownership: system throughput (TPS/QPS), latency reductions (p95/p99), cloud infrastructure scale, test coverage, and architectural trade-offs.',
          'AI HireFlow checks whether the technologies in your Skills section are actually evidenced inside your Experience bullets — catching "keyword dumping" before a recruiter does.'
        ],
        bullets: [
          'Stack Evidence Verification: Flags skills listed in your header that never appear in real work or project bullets.',
          'Engineering Metric Density: Highlights vague task bullets and suggests truthful XYZ upgrades (latency, uptime, cost, MAU, CI speed).',
          'Seniority Calibration: Checks whether your verbs and scope match SDE-1, SDE-2, Senior, or Staff expectations.'
        ]
      },
      {
        heading: 'Before & After: Turning Task Bullets Into Senior Engineering Impact',
        paragraphs: [
          'Strong engineering bullets pair a crisp action verb with architectural specificity and a real outcome.'
        ],
        example: {
          label: 'Backend / Full-Stack SDE Bullet Upgrade',
          before: 'Built microservices in Go and optimized PostgreSQL database queries for the checkout page.',
          after: 'Engineered idempotent payment settlement services in Go and added composite PostgreSQL indexes, sustaining 14,500 TPS at 99.99% availability and cutting checkout p99 latency by 48%.'
        }
      }
    ],
    faqs: [
      {
        q: 'Which engineering stacks does AI HireFlow support?',
        a: 'AI HireFlow evaluates Frontend (React, Next.js, TypeScript), Backend (Node.js, Go, Java, Spring Boot, Python, Django), Data/AI (PyTorch, RAG, SQL, Spark), DevOps/Cloud (AWS, Kubernetes, Terraform), and Mobile (Flutter, React Native, Swift/Kotlin).'
      },
      {
        q: 'Will the AI invent fake metrics on my software engineer resume?',
        a: 'Never. AI HireFlow strictly anchors rewrites in your real resume content and prompts you to fill in verified figures where numbers are missing, preventing awkward technical interview follow-ups.'
      }
    ],
    relatedSlugs: ['/guides/xyz-resume-bullet-examples', '/guides/how-to-beat-ats-2026', '/guides/star-method-interview-guide']
  },
  {
    slug: '/guides/how-to-beat-ats-2026',
    shortName: 'How to Beat ATS in 2026',
    category: 'Resume Guide',
    title: 'How to Beat ATS Resume Filters in 2026 (Workday, Greenhouse, Naukri) | AI HireFlow',
    metaDescription: 'Complete 2026 guide to passing ATS resume screening on Workday, Greenhouse, Lever, Taleo, and Naukri. Formatting checklist, keyword rules, and free ATS audit tool.',
    h1: 'How to Beat ATS Resume Filters in 2026: The Practical Checklist',
    lead: 'Applicant Tracking Systems do not "auto-reject" resumes with a secret AI — they parse text into structured fields and rank candidates by recruiter search filters. Here is exactly how to make your resume parse cleanly and rank at the top.',
    readTime: '6 min read',
    primaryCta: { label: 'Test Your Resume Against ATS Free', to: '/analyzer' },
    secondaryCta: { label: 'Use Single-Column ATS Builder', to: '/editor' },
    sections: [
      {
        heading: '1. How Modern ATS Parsers Actually Read Your PDF',
        paragraphs: [
          'Platforms like Workday, Greenhouse, Lever, iCIMS, Taleo, and Naukri Recruiter extract raw text streams from your uploaded PDF or DOCX and map them into fields: Name, Contact Info, Work History, Skills, and Education.',
          'When you use multi-column sidebars, tables, floating text boxes, or embedded icons, the PDF text extractor often merges lines from Column A and Column B together — corrupting your job titles and hiding your skills from recruiter keyword searches.'
        ],
        bullets: [
          'Use a single-column layout with clear left-aligned margins (0.5–0.75 in).',
          'Keep contact details in the main document body — not inside Word headers or footers (which some parsers skip).',
          'Use standard section names: Summary, Experience, Projects, Skills, Education.',
          'Export a text-selectable PDF (test by pressing Ctrl+A and copying text into Notepad — if it scrambles, ATS will scramble it too).'
        ]
      },
      {
        heading: '2. Exact Keyword Matching vs. Keyword Stuffing',
        paragraphs: [
          'Recruiters search ATS databases using Boolean queries like ("React" OR "Next.js") AND "TypeScript" AND "REST". Include both the full phrase and common acronym where relevant (e.g., "Amazon Web Services (AWS)", "Continuous Integration (CI/CD)").',
          'Never hide white-text keywords in your resume — modern ATS viewers strip text styling and display hidden keywords in plain black text directly to the recruiter.'
        ]
      },
      {
        heading: '3. Quantify Every Top Bullet With Verifiable Scope',
        paragraphs: [
          'Once your resume passes ATS parsing and keyword filters, a human recruiter spends 7–15 seconds scanning your top bullets. Numbers act as visual anchors that immediately signal real ownership.'
        ],
        example: {
          label: 'ATS-Friendly + Recruiter-Ready Rewrite',
          before: 'Responsible for managing CI/CD pipelines and helping the team deploy faster to AWS.',
          after: 'Automated Docker and GitHub Actions CI/CD pipelines on AWS ECS, reducing production deployment time from 45 minutes to 8 minutes across 6 microservices.'
        }
      }
    ],
    faqs: [
      {
        q: 'Should I submit a PDF or DOCX for ATS systems in 2026?',
        a: 'A clean, single-column, text-selectable PDF works smoothly across 99% of modern ATS platforms (Greenhouse, Lever, Workday, Naukri) while preserving your exact typography. Only upload DOCX if a legacy portal explicitly requests it.'
      },
      {
        q: 'Do ATS systems reject resumes with color or bold text?',
        a: 'No. Standard bold headings, clean bullet points, and subtle accent colors are completely fine. Only structural traps like tables, text boxes, graphics, and multi-column layouts break parsing.'
      }
    ],
    relatedSlugs: ['/ats-resume-checker-freshers', '/software-engineer-resume-checker', '/guides/xyz-resume-bullet-examples']
  },
  {
    slug: '/guides/xyz-resume-bullet-examples',
    shortName: 'XYZ Resume Bullet Formula',
    category: 'Resume Guide',
    title: 'Google XYZ Resume Bullet Formula: Before & After Examples | AI HireFlow',
    metaDescription: 'Learn the Google XYZ resume bullet formula ("Accomplished X as measured by Y, by doing Z") with real Software, Data, Product, and Fresher before/after examples.',
    h1: 'The Google XYZ Resume Bullet Formula (With Before & After Examples)',
    lead: 'Recruiters skip duty-based resumes ("Worked on...", "Responsible for..."). The XYZ formula turns ordinary tasks into high-impact accomplishment bullets that pass both ATS and hiring managers.',
    readTime: '5 min read',
    primaryCta: { label: 'Rewrite My Bullets With AI Free', to: '/editor' },
    secondaryCta: { label: 'Audit My Resume Score', to: '/analyzer' },
    sections: [
      {
        heading: 'What Is the XYZ Formula?',
        paragraphs: [
          'Popularized by Google recruiters, the XYZ formula structures every resume bullet around three concrete elements: Accomplished [X] as measured by [Y], by doing [Z].',
          'Starting with a strong past-tense engineering or leadership verb (Architected, Reduced, Shipped, Automated, Scaled) immediately signals ownership instead of passive participation.'
        ],
        bullets: [
          'X (Outcome): What changed for the user, system, or business?',
          'Y (Metric / Scale): By how much? (Latency %, users served, revenue, hours saved, bugs reduced, dataset size)',
          'Z (Method / Stack): Exactly what technical or operational approach did you execute?'
        ]
      },
      {
        heading: 'Frontend & Full-Stack XYZ Example',
        paragraphs: [
          'Notice how replacing "improved page loading performance" with p95 latency and user scale immediately builds credibility.'
        ],
        example: {
          label: 'Frontend Engineer Transformation',
          before: 'Worked on the customer dashboard and improved page loading performance.',
          after: 'Architected modular React data-fetching and Vite route code-splitting, reducing p95 page load latency by 42% across 120,000 monthly active users.'
        }
      },
      {
        heading: 'Data / AI & Product XYZ Example',
        paragraphs: [
          'If you do not have revenue numbers, use technical metrics you CAN verify: accuracy/precision lift, query time reduction, corpus size, test coverage, or onboarding conversion.'
        ],
        example: {
          label: 'AI / ML Engineer Transformation',
          before: 'Created RAG pipelines using Python and vector databases for internal document search.',
          after: 'Designed a hybrid RAG retrieval pipeline with Python, Qdrant, and cross-encoder reranking, lifting top-3 answer precision from 61% to 89% across 2.4M indexed documents.'
        }
      }
    ],
    faqs: [
      {
        q: 'What if I do not have exact percentage metrics for my college project?',
        a: 'Use real engineering scale instead of inventing fake percentages: number of API endpoints built, database records indexed, Lighthouse performance score, response time in milliseconds, or number of test cases automated.'
      },
      {
        q: 'Can AI HireFlow rewrite my bullets in XYZ format automatically?',
        a: 'Yes! Open AI HireFlow Resume Editor, click the AI Rewrite button beside any bullet, and choose from XYZ impact variations grounded strictly in your real experience.'
      }
    ],
    relatedSlugs: ['/software-engineer-resume-checker', '/guides/how-to-beat-ats-2026', '/ats-resume-checker-freshers']
  },
  {
    slug: '/guides/star-method-interview-guide',
    shortName: 'STAR Method Interview Guide',
    category: 'Interview Guide',
    title: 'STAR Method Interview Answers: Technical & Behavioral Guide | AI HireFlow',
    metaDescription: 'Master the STAR interview framework (Situation, Task, Action, Result) with concrete software engineering & fresher examples, plus free AI mock interview practice.',
    h1: 'STAR Method Interview Answers: Structure That Gets Offers',
    lead: 'Most candidates ramble for 5 minutes during behavioral and project deep-dive interviews without stating what THEY personally did or what changed. The STAR framework keeps your answers sharp, structured, and memorable.',
    readTime: '6 min read',
    primaryCta: { label: 'Practice STAR Mock Interview Free', to: '/interview' },
    secondaryCta: { label: 'Explore Campus Placement Prep', to: '/campus' },
    sections: [
      {
        heading: 'The 4-Part STAR Breakdown (With Ideal Timing)',
        paragraphs: [
          'A strong STAR answer takes 90 to 120 seconds. Spend 60% of your speaking time on Action (what YOU specifically decided and executed) and Result (the measurable outcome and lesson learned).'
        ],
        bullets: [
          'Situation (15% — 15 sec): Brief context of the project, team, or production incident.',
          'Task (15% — 15 sec): Your specific responsibility or constraint.',
          'Action (55% — 60 sec): Exact steps, trade-offs, and technical/interpersonal decisions YOU drove (use "I", not just "we").',
          'Result (15% — 20 sec): Concrete metric, shipped outcome, and what you would improve next time.'
        ]
      },
      {
        heading: 'High-Scoring STAR Example ("Tell me about a tough bug or deadline")',
        paragraphs: [
          'Compare a rambling answer against a crisp, interviewer-ready STAR response:'
        ],
        example: {
          label: 'Behavioral + Technical STAR Answer',
          before: 'Our checkout API was slow before a big launch and our team worked late to fix the database queries so it worked fine on launch day.',
          after: 'Situation: 48 hours before our Diwali sale, checkout p99 latency spiked to 4.2s under load testing. Task: I owned diagnosing the bottleneck without risking schema downtime. Action: I profiled slow PostgreSQL queries via EXPLAIN ANALYZE, replaced an N+1 order lookup with a single composite index + Redis read-through cache, and added automated k6 regression checks. Result: p99 dropped to 210ms, and checkout handled 3.5x peak traffic with zero downtime.'
        }
      }
    ],
    faqs: [
      {
        q: 'How many STAR stories should I prepare before interviews?',
        a: 'Prepare 5 versatile core stories covering: (1) toughest technical problem/bug, (2) conflict or disagreement with a teammate, (3) tight deadline/ambiguity, (4) failure or mistake & what you learned, and (5) proudest project or leadership initiative.'
      },
      {
        q: 'Can I practice STAR answers and get scored by AI?',
        a: 'Yes. AI HireFlow Interview Lab evaluates every answer across Situation, Task, Action, and Result (100-point rubric), flags missing points, and shows a polished model response.'
      }
    ],
    relatedSlugs: ['/campus-placement-prep', '/software-engineer-resume-checker', '/guides/xyz-resume-bullet-examples']
  }
];

export const SEO_GUIDE_BY_SLUG: Record<string, SEOGuideConfig> = Object.fromEntries(
  SEO_GUIDES.map((g) => [g.slug, g])
);
