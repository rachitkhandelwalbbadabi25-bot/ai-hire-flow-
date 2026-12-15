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
  category: 'Tool Landing' | 'Resume Guide' | 'Interview Guide' | 'Campus & Outreach' | 'Comparison';
  title: string;
  metaDescription: string;
  keywords?: string[];
  h1: string;
  lead: string;
  readTime: string;
  author?: string;
  datePublished?: string;
  dateModified?: string;
  noindex?: boolean;
  sources?: { label: string; url: string }[];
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
    shortName: 'Fresher Resume Audit',
    category: 'Tool Landing',
    title: 'Fresher & Campus Placement Resume Audit (India 2026) — AI HireFlow',
    metaDescription: 'Audit your fresher or final-year college resume for B.Tech, BCA, MCA, and MBA campus placements in India. Score academic projects, internships, and single-column formatting.',
    h1: 'Fresher & Campus Placement Resume Audit for Indian Graduates',
    lead: 'Check whether your fresher resume follows single-column formatting practices that Workday, Greenhouse, Lever, and Naukri parse cleanly before campus placements or off-campus drives.',
    datePublished: '2026-11-18',
    dateModified: '2026-12-15',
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
    shortName: 'SDE Resume Review',
    category: 'Tool Landing',
    title: 'Software Engineer (SDE) Resume Review & Tech Stack Audit — AI HireFlow',
    metaDescription: 'Review your Software Engineer, Frontend, Backend, Full-Stack, or AI/ML resume against real JD requirements. Audit technical stack evidence and XYZ scale metrics.',
    h1: 'Software Engineer (SDE) Resume Review & Tech Stack Audit',
    lead: 'Evaluate your engineering resume like a Staff Engineer and technical recruiter. Detect missing stack keywords, measure system scale & latency metrics, and follow clean formatting practices for modern recruiting portals.',
    datePublished: '2026-11-20',
    dateModified: '2026-12-15',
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
    title: 'How ATS Resume Screening Works in 2026: Formatting & Keyword Guide — AI HireFlow',
    metaDescription: 'In-depth 2026 guide to ATS resume parsing on Workday, Greenhouse, Lever, iCIMS, and Naukri. Single-column formatting rules, Boolean search tips, real before/after rewrites, and sources.',
    h1: 'How ATS Resume Screening Works in 2026: The Practical Formatting & Keyword Guide',
    lead: 'Applicant Tracking Systems do not use a secret robot to auto-reject resumes — they extract text into searchable candidate fields so recruiters can filter, sort, and read applications at scale. Here is how modern ATS parsing works and how to structure your resume so neither parsers nor human recruiters miss your best work.',
    readTime: '9 min read',
    author: 'Rachit Khandelwal, Founder of AI HireFlow',
    datePublished: '2026-12-01',
    dateModified: '2026-12-15',
    sources: [
      { label: 'W3C — PDF Techniques for Logical Reading Order & Text Extraction (PDF3)', url: 'https://www.w3.org/WAI/WCAG21/Techniques/pdf/PDF3' },
      { label: 'Google / Laszlo Bock — My Personal Formula for a Winning Resume (XYZ Method)', url: 'https://www.linkedin.com/pulse/20140929001534-24454816-my-personal-formula-for-a-winning-resume/' },
      { label: 'Adobe — PDF Structure, Tagging & Text Extractability Reference', url: 'https://helpx.adobe.com/acrobat/using/create-verify-pdf-accessibility.html' }
    ],
    primaryCta: { label: 'Run a 4-Part Resume Audit Free', to: '/analyzer' },
    secondaryCta: { label: 'Open Single-Column Resume Builder', to: '/editor' },
    sections: [
      {
        heading: '1. Myth vs. Reality: How ATS Parsers Actually Process Your Resume',
        paragraphs: [
          'A persistent myth among job seekers is that Applicant Tracking Systems run a hidden AI judge that automatically deletes 75% of resumes before a human ever looks. In practice, enterprise platforms such as Workday, Greenhouse, Lever, iCIMS, Taleo, and Naukri Recruiter primarily act as structured databases and workflow engines.',
          'When you upload a PDF or DOCX file, the system runs a text-extraction parser to map raw character streams into structured profile fields: Full Name, Contact Details, Employment History (Employer, Title, Dates), Education, and Skills. Recruiters then query that database using keyword filters, role-title filters, knockout questions (such as work authorization or years of experience), and manual review queues.',
          'Where candidates genuinely lose interviews is not a mythical robot — it is broken text extraction and weak keyword alignment. If a multi-column layout causes your React and PostgreSQL experience to merge with your college dates or drop out of the Skills field entirely, you simply will not appear when a recruiter searches their pipeline.'
        ],
        bullets: [
          'Use a clean single-column layout with standard left-aligned margins (0.5 to 0.75 inches) so text flows strictly top-to-bottom.',
          'Place your name, phone number, email, LinkedIn, and GitHub inside the main document body rather than Word headers or footers, which older parsers frequently skip.',
          'Stick to conventional section labels: Summary, Experience, Projects, Skills, and Education instead of creative titles like "My Journey" or "Toolbox".',
          'Run the 5-second copy-paste check: open your exported PDF, press Ctrl+A and Ctrl+C, and paste into Notepad or VS Code. If lines jump across columns or words lose spaces, ATS text extractors will struggle too.'
        ]
      },
      {
        heading: '2. File Format, Typography & Structural Traps to Avoid',
        paragraphs: [
          'In 2026, a clean, text-selectable PDF generated from a word processor, LaTeX, or a single-column web builder is widely accepted across modern recruiting portals while locking in your exact typography and spacing. However, scanned image PDFs (or design-tool exports where text is rasterized into outlines) return blank text to parsers and should never be used.',
          'If an older enterprise portal explicitly asks for Microsoft Word (.docx), submit a clean single-column DOCX without nested tables. Avoid skill-rating progress bars (e.g., "Python: 4/5 stars"), icons replacing text labels, and two-column sidebar templates exported from graphic design apps.'
        ],
        bullets: [
          'Use standard, readable fonts such as Inter, Plus Jakarta Sans, Calibri, Arial, Georgia, or Garamond at 10–11pt for body text and 13–15pt for section headings.',
          'Format employment dates consistently on the right side using standard month-year notation (e.g., "Jun 2024 – Present" or "06/2024 – 12/2025") so duration calculators compute your total experience accurately.',
          'Avoid embedding tables, floating text boxes, headshots (for tech/corporate roles in India and the US), or decorative charts inside your resume.'
        ]
      },
      {
        heading: '3. Boolean Recruiter Search & Natural Keyword Alignment',
        paragraphs: [
          'Recruiters and sourcing specialists regularly filter high-volume applicant pools using Boolean search strings such as ("React" OR "Next.js") AND "TypeScript" AND ("REST" OR "GraphQL"). If a job description explicitly requires TypeScript and PostgreSQL and you worked with both, writing only "modern web stack" or "relational databases" hides your real qualifications from exact-match filters.',
          'A reliable practice is to include both the full term and its standard industry acronym at least once in context — for example, "Amazon Web Services (AWS)", "Continuous Integration / Continuous Deployment (CI/CD)", or "Structured Query Language (SQL)". Always weave keywords into concrete experience and project bullets rather than dumping an uncontextualized wall of 60 buzzwords at the bottom of the page.',
          'Never attempt adversarial tricks like white-colored hidden text or microscopic font keyword stuffing. Modern ATS previewers strip styling and render hidden text visibly in plain black, which immediately flags an application for manual rejection.'
        ],
        example: {
          label: 'Keyword-Aligned Engineering Bullet (Before vs. After)',
          before: 'Worked on backend services and cloud deployment for our web platform.',
          after: 'Engineered Node.js and TypeScript REST APIs backed by PostgreSQL and Redis caching, deployed via Docker and GitHub Actions CI/CD on AWS ECS to serve 85,000 monthly active users.'
        }
      },
      {
        heading: '4. Passing the 10-Second Human Recruiter Scan With Quantified Impact',
        paragraphs: [
          'Passing ATS text extraction only gets your resume onto a recruiter’s screen. Once there, hiring managers and recruiters typically spend 7 to 15 seconds scanning the top third of page one before deciding whether to read further. Duty-based bullets ("Responsible for managing...", "Assisted with...") blend together because they describe a job description rather than your personal outcome.',
          'Structure your strongest bullets using the Google XYZ formula: Accomplished [X] as measured by [Y], by doing [Z]. Even if you are a fresher or student without revenue metrics, you can quantify latency reductions, test coverage, dataset size, user count, build time saved, or bug count resolved.'
        ],
        example: {
          label: 'Quantified DevOps / Full-Stack Rewrite',
          before: 'Responsible for managing CI/CD pipelines and helping the team deploy faster to AWS.',
          after: 'Automated Docker and GitHub Actions CI/CD pipelines on AWS ECS, reducing production deployment time from 45 minutes to 8 minutes across 6 microservices.'
        }
      },
      {
        heading: '5. How AI HireFlow Audits Your Resume (Transparent 4-Pillar Rubric)',
        paragraphs: [
          'When you run a scan in AI HireFlow, we do not hand you an opaque black-box percentage. Every audit is calculated across four fixed, weighted categories so you can see exactly which dimension needs work:',
          '1. Core Technical & Skill Match (40%): Measures explicit and contextual overlap between your documented skills and the target job description. 2. Measurable Impact & Hard Metrics (25%): Evaluates whether your bullets show concrete outcomes, scale, or percentages anchored in your real work. 3. Role & Domain Relevance (20%): Checks title alignment, seniority scope, and domain fit. 4. Structure & ATS Parsability (15%): Audits single-column flow, section hierarchy, date consistency, and clean text extractability.'
        ],
        bullets: [
          'Tailor your top 3 experience or project bullets and your Skills section for each high-priority role instead of sending one generic PDF to 100 portals.',
          'Keep fresher and early-career resumes strictly to 1 page; experienced engineers (5+ years) may use 2 pages only if every bullet carries measurable scope.',
          'Always verify links (GitHub, live portfolio, LinkedIn) are clickable and lead to active, clean profiles.'
        ]
      }
    ],
    faqs: [
      {
        q: 'Should I submit a PDF or DOCX for ATS systems in 2026?',
        a: 'A clean, single-column, text-selectable PDF works reliably across modern ATS platforms like Greenhouse, Lever, Workday, iCIMS, and Naukri while preserving your exact layout. Upload DOCX only when a specific application portal explicitly requests a Word document.'
      },
      {
        q: 'Do ATS systems reject resumes with color or bold text?',
        a: 'No. Standard bold headings, clean bullet points, and restrained accent colors do not break parsing. Structural traps — such as multi-column sidebars, tables, floating text boxes, and text embedded inside images — are what cause parsing errors.'
      },
      {
        q: 'What is a good ATS resume score before applying?',
        a: 'Aim for 75+ on a transparent weighted rubric with strong overlap on the role’s core technical skills and clean single-column parsability. Chasing 100% by stuffing unrelated keywords hurts human readability.'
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
  },
  {
    slug: '/data-analyst-resume-checker',
    shortName: 'Data Analyst Resume Grader',
    category: 'Tool Landing',
    title: 'Data Analyst & SQL/BI Portfolio Resume Grader — AI HireFlow',
    metaDescription: 'Grade your Data Analyst, Business Analyst, or Data Scientist resume for SQL, Python, Power BI, Tableau, and quantified analytics impact.',
    h1: 'Data Analyst & BI Portfolio Resume Grader',
    datePublished: '2026-11-22',
    dateModified: '2026-12-15',
    lead: 'Data Analyst and Data Science roles receive hundreds of applications within hours. Audit your SQL, Python, Power BI, Tableau, Excel, and experimentation keywords against real job descriptions in seconds.',
    readTime: 'Interactive Tool',
    primaryCta: { label: 'Scan Data Analyst Resume Free', to: '/analyzer?targetRole=Data%20Analyst' },
    secondaryCta: { label: 'Build Clean ATS Resume', to: '/editor' },
    sections: [
      {
        heading: 'What Recruiters & ATS Parsers Look For in Data Analyst Resumes',
        paragraphs: [
          'Generic statements like "analyzed data and created dashboards" fail both ATS keyword filters and hiring manager screens. Recruiters scan for specific tooling paired with business decisions unlocked.',
          'AI HireFlow checks your Data Analyst resume against target job descriptions across four transparent pillars: Core Technical & Skill Match (40%), Measurable Impact & Hard Metrics (25%), Role & Domain Relevance (20%), and Structure & ATS Parsability (15%).'
        ],
        bullets: [
          'Core Query & BI Stack: SQL (CTEs, window functions, PostgreSQL/BigQuery), Excel (Pivot Tables, VBA), Power BI (DAX, Power Query), Tableau, Looker.',
          'Programming & Statistics: Python (Pandas, NumPy, Scikit-learn), R, A/B testing, cohort analysis, funnel diagnostics, forecasting.',
          'Business Outcomes: Revenue leakage caught, churn reduction %, reporting hours automated, SLA or conversion lift.'
        ]
      },
      {
        heading: 'Before & After: Data Analyst Resume Bullet Upgrade',
        paragraphs: [
          'Turn passive dashboard tasks into decision-driving analytics bullets:'
        ],
        example: {
          label: 'Data Analyst Bullet Transformation',
          before: 'Created Power BI dashboards and wrote SQL queries for the sales team every week.',
          after: 'Automated weekly regional sales & churn reporting using PostgreSQL window functions and Power BI (DAX), cutting manual Excel effort by 9 hrs/week and identifying ₹42L in at-risk renewals.'
        }
      }
    ],
    faqs: [
      {
        q: 'Which keywords matter most on a fresher Data Analyst resume in India?',
        a: 'Highlight SQL, Excel, Power BI or Tableau, Python (Pandas/NumPy), data cleaning, EDA, KPI dashboards, and 2–3 end-to-end portfolio projects using real public or business datasets with clear findings.'
      },
      {
        q: 'Can I check my Data Analyst resume against a specific Naukri or LinkedIn JD?',
        a: 'Yes. Paste the exact job description into AI HireFlow Resume Analyzer to see matched analytics keywords, missing skills, and tailored bullet rewrites grounded in your actual work.'
      }
    ],
    relatedSlugs: ['/resume-vs-job-description-matcher', '/software-engineer-resume-checker', '/guides/xyz-resume-bullet-examples']
  },
  {
    slug: '/product-manager-resume-checker',
    shortName: 'PM & APM Resume Review',
    category: 'Tool Landing',
    title: 'Product Manager (PM & APM) Resume & Metrics Review — AI HireFlow',
    metaDescription: 'Review your Product Manager, APM, or Growth PM resume for PRD ownership, funnel metrics, A/B testing, and measurable ARR impact.',
    h1: 'Product Manager & APM Resume Metrics Review',
    datePublished: '2026-11-24',
    dateModified: '2026-12-15',
    lead: 'Product hiring managers reject resumes that read like project coordinator checklists. Verify that your PM or APM resume proves customer discovery, prioritization trade-offs, cross-functional shipping, and measurable business lift.',
    readTime: 'Interactive Tool',
    primaryCta: { label: 'Check PM Resume Free', to: '/analyzer?targetRole=Product%20Manager' },
    secondaryCta: { label: 'Practice PM Mock Interview', to: '/interview' },
    sections: [
      {
        heading: 'High-Signal Product Manager Keywords & Metrics ATS Systems Expect',
        paragraphs: [
          'Whether you are applying for Associate Product Manager (APM) cohorts or Senior PM roles, recruiters look for outcome ownership rather than feature factories.',
          'AI HireFlow scores your resume against your target PM job description and flags missing product signals like activation lift, retention cohorts, ARR impact, funnel conversion, and experimentation rigor.'
        ],
        bullets: [
          'Discovery & Strategy: User research, PRDs, JTBD, competitive teardowns, roadmap prioritization (RICE/ICE), GTM launch.',
          'Analytics & Growth: SQL, Mixpanel, Amplitude, GA4, A/B experimentation, Day-7/Day-30 retention, CAC/LTV, PLG onboarding.',
          'Execution Scope: Engineering pods led, design/data alignment, sprint velocity, and post-launch metric ownership.'
        ]
      },
      {
        heading: 'Before & After: Product Manager Bullet Rewrite',
        paragraphs: [
          'Shift from shipping features to moving a north-star business metric:'
        ],
        example: {
          label: 'PM Onboarding Impact Bullet',
          before: 'Managed the onboarding roadmap and worked with engineers and designers to improve user signup.',
          after: 'Spearheaded self-serve onboarding redesign across 3 engineering pods using Mixpanel funnel drop-off analysis, lifting Day-7 activation by 28% and adding ₹1.2Cr in annualized self-serve ARR.'
        }
      }
    ],
    faqs: [
      {
        q: 'How can an APM or fresher show product impact without prior PM titles?',
        a: 'Highlight product teardowns, campus/startup side projects, growth experiments, internships where you owned a user metric, or engineering/analytics work where you shaped feature scope based on user feedback.'
      },
      {
        q: 'Does AI HireFlow also help with Product Manager interviews?',
        a: 'Yes. Use AI Interview Lab to practice product sense, root-cause analysis (RCA), metrics/guesstimates, and behavioral STAR rounds with 100-point rubric feedback.'
      }
    ],
    relatedSlugs: ['/guides/xyz-resume-bullet-examples', '/guides/star-method-interview-guide', '/resume-vs-job-description-matcher']
  },
  {
    slug: '/resume-vs-job-description-matcher',
    shortName: 'Resume vs JD Matcher',
    category: 'Tool Landing',
    title: 'Resume vs Job Description Keyword Gap Matcher — AI HireFlow',
    metaDescription: 'Compare your resume side-by-side against any job description. Find missing required skills, check keyword overlap, and get evidence-based bullet rewrites.',
    h1: 'Resume vs Job Description Keyword Gap Matcher',
    datePublished: '2026-11-25',
    dateModified: '2026-12-15',
    lead: 'Sending the exact same resume to every role is the fastest way to get filtered out. Compare your resume side-by-side against any job description to uncover missing hard skills, phrasing gaps, and instant tailoring edits.',
    readTime: 'Interactive Tool',
    primaryCta: { label: 'Match Resume to JD Free', to: '/analyzer' },
    secondaryCta: { label: 'Find Matched Live Jobs', to: '/finder' },
    sections: [
      {
        heading: 'How Our Resume-to-JD Keyword Scanner Works',
        paragraphs: [
          'Unlike basic word-counting tools that reward spammy keyword stuffing, AI HireFlow separates explicit skills (directly proven in your bullets), inferred skills, and genuine missing requirements.',
          'You get a transparent 4-part score plus copy-ready bullet suggestions that integrate relevant keywords naturally without inventing fake experience.'
        ],
        bullets: [
          'Upload PDF/DOCX or Paste Resume Text: Instant client-side extraction with zero formatting guesswork.',
          'Paste Any Job Description: Works with LinkedIn, Naukri, Internshala, Wellfound, Workday, Greenhouse, and Lever postings.',
          'Actionable Gap Report: See matched keywords, missing priority terms, seniority fit, and section-level fixes.'
        ]
      },
      {
        heading: 'Smart Tailoring vs. Keyword Stuffing',
        paragraphs: [
          'Never hide white text or paste a wall of buzzwords at the bottom of your resume. Modern ATS systems and human recruiters immediately flag keyword stuffing. Instead, weave verified skills directly into 2–3 high-impact bullets and your Skills section.'
        ],
        example: {
          label: 'Natural JD Keyword Alignment',
          before: 'Built backend APIs for an e-commerce app.',
          after: 'Built RESTful backend APIs in Node.js and TypeScript with PostgreSQL indexing and Redis caching, cutting checkout p95 latency by 38%.'
        }
      }
    ],
    faqs: [
      {
        q: 'What is a good resume-to-job-description match score?',
        a: 'Aim for 75% to 88% on roles where you genuinely hold the core skills. You do not need 100% — recruiters expect some learn-on-the-job growth, and chasing 100% often leads to unnatural keyword stuffing.'
      },
      {
        q: 'Is the Resume vs JD Matcher really free?',
        a: 'Yes. Every AI HireFlow account receives 150 free AI credits that refresh daily — no credit card required.'
      }
    ],
    relatedSlugs: ['/guides/how-to-beat-ats-2026', '/ats-resume-checker-freshers', '/ai-hireflow-vs-jobscan-resume-worded']
  },
  {
    slug: '/tcs-infosys-wipro-placement-prep',
    shortName: 'TCS, Infosys & Wipro Prep',
    category: 'Campus & Outreach',
    title: 'TCS NQT, Infosys, Wipro & Accenture Placement Prep 2026 — AI HireFlow',
    metaDescription: 'Free 2026 placement prep for TCS NQT (Ninja/Digital/Prime), Infosys SP/DSE, Wipro Elite, Cognizant & Accenture. Practice aptitude, coding, ATS resume & HR rounds.',
    keywords: [
      'tcs nqt preparation 2026',
      'infosys placement preparation',
      'wipro elite placement prep',
      'accenture campus placement aptitude',
      'indian engineering campus placement prep free'
    ],
    h1: 'TCS NQT, Infosys, Wipro & Accenture Placement Prep (2026)',
    lead: 'Preparing for mass recruiters and product-tier campus drives in India? Master the exact online assessment syllabus, timed aptitude drills, DSA/CS fundamentals, fresher ATS resume rules, and HR interview rounds in one free workspace.',
    readTime: 'Interactive Tool',
    primaryCta: { label: 'Start Company Placement Prep', to: '/campus' },
    secondaryCta: { label: 'Check Fresher ATS Resume', to: '/analyzer?targetRole=Software%20Engineer%20Fresher' },
    sections: [
      {
        heading: '2026 Hiring Pattern Across Top Indian Campus Recruiters',
        paragraphs: [
          'Most Indian IT and product campus drives filter 70–85% of applicants in the first two stages: Resume Shortlisting and Online Aptitude + Coding Assessments.',
          'AI HireFlow Campus Prep generates company-specific preparation plans so you focus on the exact weightage and question style tested by each employer.'
        ],
        bullets: [
          'TCS NQT (Ninja, Digital, Prime): Numerical Ability, Verbal, Reasoning, plus 2 timed coding questions (arrays, strings, DP/greedy for Digital & Prime).',
          'Infosys (System Engineer, DSE, SP): Logical Reasoning, Mathematical Ability, Verbal, Pseudocode, Puzzle Solving, and competitive coding for SP/DSE.',
          'Wipro Elite / Cognizant GenC / Accenture: Cognitive & Technical Assessment, SQL/DBMS/OS/OOPs fundamentals, communication round, and project-based Technical + HR interview.'
        ]
      },
      {
        heading: 'How to Stand Out in Technical + HR Campus Interviews',
        paragraphs: [
          'Interviewers for fresher roles spend 60% of the call drilling into the 2–3 projects on your resume. Be ready to explain your database schema, API flow, toughest bug, and why you chose your stack.'
        ],
        example: {
          label: 'Campus Project Explanation Upgrade',
          before: 'I made a library management system in Java for my 5th semester project.',
          after: 'I designed a Spring Boot + MySQL library management system with role-based JWT auth, automated overdue fine triggers, and indexed ISBN search returning results in under 40ms across 25,000 test records.'
        }
      }
    ],
    faqs: [
      {
        q: 'Can I practice Quantitative Aptitude and Logical Reasoning for TCS NQT & Infosys free?',
        a: 'Yes. Open AI HireFlow Campus Prep to run interactive timed aptitude drills covering percentages, profit & loss, time & work, syllogisms, number series, and core CS MCQs with step-by-step explanations.'
      },
      {
        q: 'What resume format works best for TCS, Infosys, Wipro, and off-campus drives?',
        a: 'Use a clean 1-page single-column ATS resume with Education (CGPA/percentage), Technical Skills, 2–3 quantified projects, Internships/Certifications, and Achievements — no photos, no skill bars, and no multi-column Canva templates.'
      }
    ],
    relatedSlugs: ['/campus-placement-prep', '/guides/fresher-resume-format-india-2026', '/ats-resume-checker-freshers']
  },
  {
    slug: '/guides/fresher-resume-format-india-2026',
    shortName: 'Fresher Resume Format India 2026',
    category: 'Resume Guide',
    title: 'Best ATS Fresher Resume Format India 2026 (B.Tech, BCA, MCA, MBA)',
    metaDescription: 'Complete 2026 guide to the best ATS-friendly fresher resume format in India with no work experience. Section order, project bullet examples & free single-column PDF builder.',
    keywords: [
      'fresher resume format india 2026',
      'ats resume format for freshers',
      'btech fresher resume template free',
      'resume format for freshers with no experience',
      'single column ats resume india'
    ],
    h1: 'Best ATS Fresher Resume Format in India (2026 Guide)',
    lead: 'Applying for your first job or internship with zero full-time experience? Here is the exact 1-page single-column resume structure that passes Indian campus shortlists, Naukri/LinkedIn ATS parsers, and startup engineering screens.',
    readTime: '6 min read',
    primaryCta: { label: 'Build Fresher ATS Resume Free', to: '/editor' },
    secondaryCta: { label: 'Check Fresher ATS Score', to: '/analyzer?targetRole=Fresher' },
    sections: [
      {
        heading: 'The Ideal 1-Page Section Order for Indian Freshers',
        paragraphs: [
          'When you have 0–1 years of experience, recruiters care most about your technical skills, real hands-on projects, and internships — not a 5-line "Career Objective" copied from the internet.'
        ],
        bullets: [
          '1. Clean Header: Full Name, Phone, Email, City/State, LinkedIn, GitHub/Portfolio link (no passport photo, DOB, father’s name, or marital status).',
          '2. Education: Degree, College, Graduation Year, and CGPA/Percentage (keep 10th/12th concise if required for campus drives).',
          '3. Technical Skills (Categorized): Languages, Frameworks, Databases, Cloud/Tools — never use star ratings or percentage bars.',
          '4. Internships or Hands-On Projects (Top Priority): 2–3 strong projects with tech stack, live/GitHub link, and 2–3 quantified XYZ bullets each.',
          '5. Achievements & Certifications: Hackathons, LeetCode/CodeChef ratings, open-source PRs, or verified cloud certifications.'
        ]
      },
      {
        heading: '5 Fresher Resume Mistakes That Trigger Instant Rejection',
        paragraphs: [
          'Fix these five common mistakes before applying on Naukri, LinkedIn, Internshala, or college placement portals:'
        ],
        bullets: [
          'Using two-column Canva or graphic templates with icons and progress bars (breaks ATS parsing).',
          'Writing a generic Career Objective ("Seeking a challenging position in a reputed organization...").',
          'Listing 25 buzzwords in Skills without proving them inside any Project or Internship bullet.',
          'Stretching a fresher resume to 2 pages with hobbies, declarations ("I hereby declare..."), and full street addresses.',
          'Uploading a scanned image PDF where text cannot be highlighted or parsed.'
        ],
        example: {
          label: 'Fresher Summary / Project Upgrade',
          before: 'Career Objective: Looking for a challenging role in a growth-oriented company to utilize my skills.',
          after: 'B.Tech CSE final-year student (8.7 CGPA) specializing in React, TypeScript, and Node.js; built 3 deployed full-stack apps and solved 450+ DSA problems.'
        }
      }
    ],
    faqs: [
      {
        q: 'Should Indian freshers include a photo or declaration at the bottom of their resume?',
        a: 'No. Modern tech companies, startups, and MNCs in India prefer clean, bias-free single-column resumes without photos, full postal addresses, or "I hereby declare" signatures.'
      },
      {
        q: 'Can I create and download a free ATS-friendly fresher resume PDF?',
        a: 'Yes. AI HireFlow Resume Editor gives you a clean single-column ATS template with AI XYZ bullet rewriting and instant text-selectable vector PDF export.'
      }
    ],
    relatedSlugs: ['/ats-resume-checker-freshers', '/tcs-infosys-wipro-placement-prep', '/guides/how-to-beat-ats-2026']
  },
  {
    slug: '/guides/cold-email-recruiter-templates-india',
    shortName: 'Recruiter Cold Email Templates',
    category: 'Campus & Outreach',
    title: 'Recruiter Cold Email & LinkedIn Referral Templates (2026) — AI HireFlow',
    metaDescription: 'Copy-paste cold email templates for recruiters, hiring managers, and LinkedIn job referrals in 2026. Short, high-reply scripts + free AI outreach generator.',
    keywords: [
      'cold email to recruiter template india',
      'linkedin referral message template',
      'how to ask for job referral on linkedin',
      'cold email for internship template',
      'follow up email after job application'
    ],
    h1: 'Recruiter Cold Email & LinkedIn Referral Templates That Get Replies',
    lead: 'Over 60% of high-growth startup and product interviews come from referrals or direct hiring-manager outreach rather than crowded job portals. Use these concise, under-90-word templates — or generate personalized messages from your resume in one click.',
    readTime: '5 min read',
    primaryCta: { label: 'Generate Personalized Outreach Free', to: '/outreach' },
    secondaryCta: { label: 'Check ATS Resume Before Sending', to: '/analyzer' },
    sections: [
      {
        heading: 'The 4-Line Formula for High-Reply Job Outreach',
        paragraphs: [
          'Recruiters and engineers read cold messages on their phones in under 10 seconds. Long life stories get archived immediately. Stick to four crisp lines:'
        ],
        bullets: [
          'Line 1 (Context): Exact role title and Job ID (or team name) you are reaching out about.',
          'Line 2 (Proof of Fit): One concrete achievement or project metric matching their tech stack.',
          'Line 3 (Relevant Link): Direct link to your ATS PDF resume, GitHub, or live demo.',
          'Line 4 (Low-Friction Ask): "Would you be open to a quick referral or pointing me to the right hiring manager?"'
        ]
      },
      {
        heading: 'Copy-Paste LinkedIn Referral & Cold Email Template',
        paragraphs: [
          'Notice how replacing generic begging with specific technical proof dramatically lifts reply rates:'
        ],
        example: {
          label: 'Hiring Manager / Engineer Cold Pitch',
          before: 'Hi Sir/Ma’am, I am a 2026 graduate looking for software developer roles. Please find my resume attached and let me know if there are any vacancies.',
          after: 'Hi Rohan — saw your team is hiring a Backend Engineer (Node.js/PostgreSQL, Job #BE-118). I recently built a multi-tenant billing API handling 12k req/min with 99.95% uptime during my internship. Happy to share my 1-page resume if you think it’s a fit for a referral!'
        }
      }
    ],
    faqs: [
      {
        q: 'When should I follow up if a recruiter or referrer does not reply?',
        a: 'Send one polite, 2-sentence bump 4–5 business days later in the same thread. If there is still no reply after 2 follow-ups, move on to another contact at the company.'
      },
      {
        q: 'Can AI HireFlow write personalized cold emails using my resume automatically?',
        a: 'Yes. AI HireFlow Outreach Hub reads your saved resume context and drafts tailored Peer Referral, Hiring Manager Direct Pitch, and Follow-Up messages with a built-in contact tracker.'
      }
    ],
    relatedSlugs: ['/outreach-hub', '/campus-placement-prep', '/resume-vs-job-description-matcher']
  },
  {
    slug: '/ai-hireflow-vs-jobscan-resume-worded',
    shortName: 'AI HireFlow vs Jobscan & Resume Worded',
    category: 'Comparison',
    title: 'AI HireFlow vs Jobscan vs Resume Worded (Dec 2026 Comparison)',
    metaDescription: 'Side-by-side Dec 2026 comparison of AI HireFlow, Jobscan, and Resume Worded across daily free credits, transparent 4-part scoring, single-column PDF builder, and INR pricing.',
    h1: 'AI HireFlow vs Jobscan vs Resume Worded (December 2026 Comparison)',
    lead: 'Comparing resume optimization tools should be transparent. As of December 2026, legacy US-priced tools such as Jobscan and Resume Worded typically gate unlimited scans behind monthly USD subscriptions (see official pricing pages below), while AI HireFlow offers 150 renewing daily free credits plus INR plans starting at ₹149/month.',
    readTime: '6 min read',
    author: 'Rachit Khandelwal, Founder of AI HireFlow',
    datePublished: '2026-12-05',
    dateModified: '2026-12-15',
    sources: [
      { label: 'Jobscan Official Pricing (as of Dec 2026)', url: 'https://www.jobscan.co/pricing' },
      { label: 'Resume Worded Official Pricing (as of Dec 2026)', url: 'https://resumeworded.com/pricing' },
      { label: 'AI HireFlow Pricing & Free Daily Credits', url: 'https://www.aihireflow.in/pricing' }
    ],
    primaryCta: { label: 'Try AI HireFlow Free (150 Credits/Day)', to: '/analyzer' },
    secondaryCta: { label: 'View Transparent INR Pricing', to: '/pricing' },
    sections: [
      {
        heading: 'Why Job Seekers Choose AI HireFlow in 2026',
        paragraphs: [
          'Instead of paying separately for a resume scanner, a resume builder, a job tracker spreadsheet, and a mock interview coach, AI HireFlow combines the full job-search workflow in one workspace with 150 renewing daily free AI credits.',
          'Every ATS score uses one consistent, transparent four-category rubric: Core Technical & Skill Match (40%), Measurable Impact & Hard Metrics (25%), Role & Domain Relevance (20%), and Structure & ATS Parsability (15%) — so you always know exactly why your score changed.'
        ],
        bullets: [
          'Daily Renewing Free Tier: 150 free AI credits every day (no credit card required), compared to limited free-tier scan caps on legacy tools (as of Dec 2026).',
          'Evidence-Grounded XYZ Rewrites: Upgrades weak bullets using your actual project and work evidence without fabricating metrics.',
          'Connected Career Suite: Single-Column ATS PDF Editor, Live Semantic Job Finder, Kanban Job Tracker, Campus Placement Prep, Recruiter Outreach Hub, and AI Mock Interview Lab.',
          'India-Friendly INR Pricing: Free forever tier (₹0, 150 daily credits), optional Pro plan at ₹149/month (500 daily credits), and Premium plan at ₹249/month (800 daily credits) via Razorpay — published transparently on our Pricing page.'
        ]
      },
      {
        heading: 'When Another Tool Might Still Fit You',
        paragraphs: [
          'If you specifically want a standalone LinkedIn profile grading extension, Resume Worded offers a dedicated LinkedIn review tool. If you want an end-to-end free-to-start ATS resume checker, single-column PDF builder, live job matcher, campus prep, and AI mock interview platform with transparent INR pricing, AI HireFlow is built for you.'
        ]
      }
    ],
    faqs: [
      {
        q: 'Is AI HireFlow free to start without a credit card?',
        a: 'Yes. Every account receives 150 free AI credits that refresh daily, allowing you to scan resumes against job descriptions, rewrite bullets, build single-column PDFs, and practice mock interviews without adding a payment card.'
      },
      {
        q: 'How does AI HireFlow handle formatting for Workday, Greenhouse, Lever, iCIMS, and Taleo?',
        a: 'Our Resume Analyzer and single-column Resume Editor follow formatting practices that systems like Workday, Greenhouse, Lever, iCIMS, and Taleo parse reliably — single-column text flow, standard section headings, consistent date formatting, and text-selectable vector PDFs.'
      }
    ],
    relatedSlugs: ['/resume-vs-job-description-matcher', '/guides/how-to-beat-ats-2026', '/ats-resume-checker-freshers']
  },
  {
    slug: '/guides/canva-resume-ats-friendly-india',
    shortName: 'Is Canva Resume ATS Friendly?',
    category: 'Resume Guide',
    title: 'Is a Canva Resume ATS Friendly in India (2026)? How to Test & Fix Parsing Errors — AI HireFlow',
    metaDescription: 'Detailed 2026 guide on why two-column Canva resumes scramble text during PDF extraction on Indian and global portals — with a 5-second copy-paste test, real before/after rewrites, and single-column fixes.',
    h1: 'Is a Canva Resume ATS Friendly in India? Why Two-Column Templates Fail & How to Fix Them',
    lead: 'Canva resumes look polished to human eyes, which is why thousands of Indian college students and working professionals download them before campus placements or job switches. Yet multi-column Canva PDFs are one of the most common causes of garbled text extraction inside recruiting portals. Here is how PDF text extraction actually works, how to test your Canva file in 5 seconds, and how to rebuild it cleanly without losing visual polish.',
    readTime: '9 min read',
    author: 'Rachit Khandelwal, Founder of AI HireFlow',
    datePublished: '2026-12-10',
    dateModified: '2026-12-15',
    sources: [
      { label: 'W3C — Ensuring Correct Tab and Reading Order in PDF Documents (PDF3)', url: 'https://www.w3.org/WAI/WCAG21/Techniques/pdf/PDF3' },
      { label: 'Adobe Acrobat Help — Creating & Verifying Extractable PDF Text Layers', url: 'https://helpx.adobe.com/acrobat/using/create-verify-pdf-accessibility.html' }
    ],
    primaryCta: { label: 'Check My Canva PDF for ATS Issues Free', to: '/analyzer' },
    secondaryCta: { label: 'Rebuild in Single-Column ATS Editor', to: '/editor' },
    sections: [
      {
        heading: '1. Why Multi-Column Canva Resumes Scramble During PDF Text Extraction',
        paragraphs: [
          'Most graphic design tools — including Canva, Figma, and Photoshop — are built for visual page layout rather than semantic document structure. Instead of storing your resume as a continuous top-to-bottom text stream (the way a word processor or structured HTML/LaTeX template does), Canva places every heading, date, skill tag, and bullet block inside an independent absolutely positioned bounding box.',
          'When you upload that PDF to a recruiting portal used by Indian startups, IT services firms, or global MNCs (such as Workday, Greenhouse, Lever, Darwinbox, or Naukri Recruiter), the portal runs a PDF text-extraction library to convert visual coordinates into plain text fields: Name, Contact Info, Skills, Experience, and Education.',
          'In a two-column sidebar template, a line on the left sidebar (for example, "Skills: Python, SQL") often shares the exact same vertical Y-coordinate as a line in your right column (for example, "Software Engineer Intern — Jun 2025"). Many parsers read across the entire page width line-by-line, merging unrelated columns into a single broken string. As a result, your real job title, dates, or programming languages can fail to map into the recruiter search index.'
        ],
        bullets: [
          'Floating Text Boxes: Because Canva lets you drag text boxes anywhere on the canvas, their underlying PDF stream order often reflects the order in which you created or duplicated boxes — not the visual top-to-bottom order.',
          'Visual Skill Bars & Star Ratings: Progress bars ("Java: 80%" or 4 out of 5 stars) are drawn as vector rectangles or SVG paths. Text extractors ignore shapes completely, leaving either a blank space or an unexplained keyword.',
          'Icon Fonts & Custom Glyphs: Replacing plain labels ("Phone:", "Email:", "GitHub:") with decorative icons frequently produces broken Unicode characters (□ or ?) right next to your email address or phone number.',
          'Flattened or Outlined Text Exports: Exporting with Canva’s "Flatten PDF" option or using non-standard display fonts can rasterize text into images or vector outlines, making the entire file return zero extractable words.'
        ]
      },
      {
        heading: '2. The 5-Second Plain-Text Copy-Paste Diagnostic',
        paragraphs: [
          'You do not need to guess whether your Canva PDF parses cleanly. Run this simple plain-text diagnostic before sending your resume to a single recruiter or campus placement cell:',
          'Open your exported Canva PDF in Google Chrome, Edge, or Adobe Acrobat Reader. Press Ctrl+A (or Cmd+A on Mac) to select all text, press Ctrl+C to copy it, and paste the output directly into a plain-text editor like Notepad, TextEdit (plain text mode), or VS Code.',
          'Read the pasted output strictly from line 1 to the bottom. This plain text is a close approximation of what text-extraction parsers receive. Look specifically for four failure modes: (1) missing contact details, (2) left-sidebar skills interleaved inside right-column job descriptions, (3) words glued together without spaces ("ReactNodejsMongoDB"), or (4) bullet points appearing out of chronological order.'
        ],
        bullets: [
          'Pass Condition: Your Name and Contact line appear first, followed cleanly by Summary/Education, Skills, Experience, and Projects in exact chronological order with normal word spacing.',
          'Fail Condition (Column Bleed): If "Languages: English, Hindi" appears in the middle of your B.Tech final-year project description, switch immediately to a single-column layout.',
          'Fail Condition (Zero Selection): If Ctrl+A selects nothing or only highlights half the page, parts of your resume were exported as flattened images and must be rebuilt as real text.'
        ]
      },
      {
        heading: '3. Export Settings If You Must Use Canva Temporarily',
        paragraphs: [
          'For creative roles like Graphic Designer, UI/UX Designer, or Brand Marketer, a tasteful portfolio link matters far more than decorating your resume PDF. Even if you temporarily keep a resume in Canva before migrating to a dedicated single-column builder, changing four export and layout habits prevents the worst parsing failures:'
        ],
        bullets: [
          'Choose a strictly single-column Canva layout with zero sidebars, zero tables, and zero decorative background shapes behind text.',
          'Always export using "PDF Standard" — never check "Flatten PDF" and never export as PNG/JPG converted back into PDF.',
          'Use clean system-friendly sans-serif or serif fonts (Inter, Lato, Roboto, Open Sans, Georgia) instead of thin script or display fonts that break ligatures ("fi", "fl") during extraction.',
          'Write plain-text contact links ("linkedin.com/in/yourname | github.com/yourname") instead of hiding URLs behind tiny clickable icons.'
        ]
      },
      {
        heading: '4. Real Before & After: Converting a Two-Column Canva Resume',
        paragraphs: [
          'Many Indian students worry that dropping a colourful Canva sidebar will make their resume look "plain". In practice, engineering managers and campus recruiters prefer clean, high-density single-column resumes because they can locate your tech stack, college CGPA, internships, and project impact in under 10 seconds without scanning back and forth across columns.'
        ],
        example: {
          label: 'Canva Sidebar Layout vs. Single-Column ATS Structure (Fresher SDE)',
          before: '[Left Sidebar] Contact Icons | Python ★★★★☆ | React ★★★☆☆ | [Right Column] College Project: E-commerce Website — Made frontend and backend for shopping site with login and cart.',
          after: 'Skills: Python, JavaScript, TypeScript, React, Node.js, PostgreSQL, Git | Project — Campus Marketplace (React, Node.js, PostgreSQL): Built a full-stack student marketplace with JWT authentication, indexed product search (<150ms query time), and image compression, tested across 120+ student listings.'
        }
      },
      {
        heading: '5. How to Audit Your Converted Single-Column PDF',
        paragraphs: [
          'Once you convert your Canva resume into a single-column PDF (using AI HireFlow Resume Editor, Google Docs, or clean LaTeX), test it against a real job description rather than relying on visual guesswork. AI HireFlow evaluates every uploaded PDF across four transparent pillars: Core Technical & Skill Match (40%), Measurable Impact & Hard Metrics (25%), Role & Domain Relevance (20%), and Structure & ATS Parsability (15%). Fixing parsing structure recovers that 15% foundation immediately, while quantifying your actual projects lifts the remaining 85%.'
        ]
      }
    ],
    faqs: [
      {
        q: 'Can I make a Canva resume ATS-friendly if I use a single-column template?',
        a: 'A strictly single-column Canva template with standard fonts, no icons, no skill bars, and "PDF Standard" export (unflattened) can sometimes extract cleanly — but always verify it with the Ctrl+A copy-paste test into Notepad. A dedicated single-column ATS builder or Google Docs/Word is still more reliable.'
      },
      {
        q: 'Why did my Canva resume lose spaces between words when I pasted it?',
        a: 'Custom letter-spacing (tracking), certain decorative web fonts, and grouped text boxes in Canva can cause PDF viewers and parsers to miscalculate character glyph boundaries, merging adjacent words together.'
      },
      {
        q: 'How can I check if my current Canva PDF is readable by ATS for free?',
        a: 'Upload your PDF to the AI HireFlow Resume Analyzer (150 free renewing daily credits). It inspects your extracted text flow under Structure & ATS Parsability (15%) alongside keyword and impact gaps.'
      }
    ],
    relatedSlugs: ['/guides/how-to-beat-ats-2026', '/guides/fresher-resume-format-india-2026', '/ats-resume-checker-freshers']
  },
  {
    slug: '/guides/90-day-notice-period-resume-india',
    noindex: true,
    shortName: '90-Day Notice Period Resume Guide',
    category: 'Resume Guide',
    title: 'How to Handle a 90-Day Notice Period on Your Resume & Naukri (India 2026) — AI HireFlow',
    metaDescription: 'Stuck in a 90-day notice period at TCS, Infosys, Wipro, or Cognizant? Learn how to frame notice period negotiability, buyout options, and recruiter outreach in India.',
    h1: '90-Day Notice Period in India: How to Frame Your Resume, Naukri Profile & Recruiter Outreach',
    lead: 'In India’s lateral tech hiring market, thousands of qualified engineers with 2–8 years of experience get filtered out before round one because of a 90-day notice period. Here is how to present your availability honestly while maximizing recruiter callbacks.',
    readTime: '7 min read',
    author: 'Rachit Khandelwal, Founder of AI HireFlow',
    datePublished: '2026-12-15',
    dateModified: '2026-12-15',
    sources: [
      { label: 'AI HireFlow Recruiter Cold Email Templates (India)', url: 'https://www.aihireflow.in/guides/cold-email-recruiter-templates-india' },
      { label: 'AI HireFlow Outreach Hub', url: 'https://www.aihireflow.in/outreach-hub' }
    ],
    primaryCta: { label: 'Audit My Lateral Switch Resume Free', to: '/analyzer' },
    secondaryCta: { label: 'Draft Recruiter Outreach Messages', to: '/outreach' },
    sections: [
      {
        heading: '1. Should You Mention a 90-Day Notice Period on Your Resume PDF?',
        paragraphs: [
          'Do not put "Notice Period: 90 Days" in bold at the top of your resume PDF. A resume’s job is to prove technical ownership and business impact so a hiring manager wants to interview you — notice period logistics belong in the screening call or Naukri profile field, unless you are already serving your notice period or are an immediate joiner.',
          'If you are ALREADY serving your notice period (for example, 30 days left) or can join within 15–30 days via buyout/leave adjustment, putting "Serving Notice Period (Available in 30 Days)" cleanly in your header line significantly increases recruiter response rates.'
        ],
        bullets: [
          'Active 90-day policy (not yet resigned): Keep notice period off the resume PDF; mention "Negotiable to 45–60 days / Buyout possible" only when asked on portal forms or screening calls.',
          'Serving notice period: Add "Serving Notice — Last Working Day: [Month Date]" directly below your name and location.',
          'Immediate joiner: Highlight "Immediate Joiner" cleanly in your Naukri resume headline and summary.'
        ]
      },
      {
        heading: '2. Why Strong Resume Metrics Overcome Notice Period Friction',
        paragraphs: [
          'Recruiters filter strictly on "Immediate to 30 days" only when a candidate looks interchangeable with 50 other applicants. When your resume demonstrates rare production depth — such as distributed system scale, latency reduction, cloud cost optimization, or owning end-to-end architecture — hiring managers routinely wait 60–90 days or approve notice buyouts.'
        ],
        example: {
          label: 'Recruiter Screening Message (90-Day Negotiable Framing)',
          before: 'Hi, I am interested in the SDE-2 role. I have a 90 day notice period so let me know if that is okay.',
          after: 'Hi [Name] — I lead backend settlement APIs in Java/Spring Boot & Kafka (12k TPS) and saw your SDE-2 opening. While my policy is 90 days, my current team allows buyout/early release down to ~45 days. Happy to share my 1-page resume if relevant.'
        }
      },
      {
        heading: '3. Aligning Your Naukri & LinkedIn Signals Without Lying',
        paragraphs: [
          'Never falsify your notice period as "15 days" if your employer enforces a non-negotiable 90-day release — offers get rescinded during background verification or HR rollout. Instead, use transparent phrasing like "90 days (Negotiable / Buyout option available)" on portal forms, and target product companies and GCCs (Global Capability Centers) that routinely hire 60–90 day candidates.'
        ]
      }
    ],
    faqs: [
      {
        q: 'Should I write "Immediate Joiner" on my resume if my notice period is 90 days?',
        a: 'No. Misstating your notice period leads to rescinded offers once HR checks your relieving timeline. Instead, strengthen your technical impact bullets so hiring managers are willing to wait or sponsor a buyout.'
      },
      {
        q: 'Which companies in India are more open to 60–90 day notice periods?',
        a: 'Large product companies, Global Capability Centers (GCCs), and well-funded Series B+ startups with structured quarterly hiring plans are much more open to 60–90 day notice periods than urgent agency or consulting backfills.'
      }
    ],
    relatedSlugs: ['/guides/service-to-product-company-resume-india', '/guides/cold-email-recruiter-templates-india', '/guides/naukri-ats-resume-score-optimization']
  },
  {
    slug: '/guides/service-to-product-company-resume-india',
    noindex: true,
    shortName: 'Service to Product Resume Switch',
    category: 'Resume Guide',
    title: 'TCS, Infosys & Wipro to Product-Based Company Resume Guide (India 2026) — AI HireFlow',
    metaDescription: 'How to rewrite a service-based IT resume (TCS, Infosys, Wipro, Cognizant) for product-based companies in India. Shift from Jira tickets to ownership, scale metrics & clean ATS structure.',
    h1: 'Switching From Service-Based (TCS, Infosys, Wipro) to Product-Based Companies: Resume Rewrite Guide',
    lead: 'Engineers at TCS, Infosys, Wipro, Cognizant, and Accenture often build real production systems — yet get rejected by product-based startups and MNCs because their resumes read like support-ticket logs. Here is how to reframe your experience around engineering ownership and scale.',
    readTime: '8 min read',
    author: 'Rachit Khandelwal, Founder of AI HireFlow',
    datePublished: '2026-12-15',
    dateModified: '2026-12-15',
    sources: [
      { label: 'AI HireFlow Software Engineer Resume Review', url: 'https://www.aihireflow.in/software-engineer-resume-checker' },
      { label: 'Google XYZ Resume Bullet Examples', url: 'https://www.aihireflow.in/guides/xyz-resume-bullet-examples' }
    ],
    primaryCta: { label: 'Audit My Switch Resume Free', to: '/analyzer' },
    secondaryCta: { label: 'Practice Product SDE Mock Interview', to: '/interview' },
    sections: [
      {
        heading: '1. Shatter the "Maintenance & Support" Bias in 10 Seconds',
        paragraphs: [
          'Product company hiring managers scan service-based resumes looking for one signal: did you design, build, and optimize software, or did you only close assigned L2 tickets? Replacing passive phrases like "Worked on client requirements", "Fixed bugs in Jira", and "Attended daily standups" with architectural ownership immediately changes how recruiters classify your profile.'
        ],
        example: {
          label: 'Service-Based Ticket Bullet → Product Engineering Ownership',
          before: 'Worked for a US banking client at Infosys, resolved Spring Boot Jira tickets, and wrote SQL queries for production issues.',
          after: 'Engineered idempotent Spring Boot payment reconciliation microservices for a high-volume banking platform, optimizing PostgreSQL composite indexes to cut batch settlement time by 46% across 1.2M daily transactions.'
        }
      },
      {
        heading: '2. How to Present Client Projects Without Breaking NDAs',
        paragraphs: [
          'Never list confidential client names if restricted by NDA. Instead, describe the product domain and scale clearly — for example, "Software Engineer — FinTech Payments Platform (Enterprise Banking Client)" — and focus 90% of the bullet on the tech stack, bottlenecks solved, latency/throughput numbers, and testing reliability.'
        ],
        bullets: [
          'Highlight internal automation tools, CI/CD pipelines, or monitoring dashboards you built — product teams value engineers who eliminate manual toil.',
          'Quantify real scale: requests per second (RPS), database row volume, test coverage %, deployment time saved, or SLA uptime.',
          'Keep your Technical Skills block crisp and modern (Languages, Backend/Frontend Frameworks, Databases, Cloud/DevOps) — remove outdated college-era tools you no longer use.'
        ]
      },
      {
        heading: '3. Bridge Legacy Work With 1–2 Production-Grade Personal Projects',
        paragraphs: [
          'If your current project uses legacy monoliths or proprietary enterprise tools, add a focused "Engineering Projects" section showcasing 1–2 deployed full-stack or backend systems built with modern stacks (TypeScript, React/Next.js, Go/Node/Spring Boot, Docker, Redis, PostgreSQL) with clean GitHub READMEs and architecture diagrams.'
        ]
      }
    ],
    faqs: [
      {
        q: 'Can I switch from TCS or Infosys to a product company with 1–3 years of experience?',
        a: 'Yes. Hundreds of engineers make this switch every quarter by combining a metrics-driven single-column resume, solid DSA & system design fundamentals, and 1–2 strong deployed projects if their current project stack is legacy.'
      },
      {
        q: 'How does AI HireFlow score my switch resume against a product company JD?',
        a: 'Upload your resume and paste the target product company JD into AI HireFlow Resume Analyzer. We grade across Core Technical & Skill Match (40%), Measurable Impact & Hard Metrics (25%), Role & Domain Relevance (20%), and Structure & ATS Parsability (15%).'
      }
    ],
    relatedSlugs: ['/software-engineer-resume-checker', '/guides/90-day-notice-period-resume-india', '/guides/xyz-resume-bullet-examples']
  },
  {
    slug: '/guides/naukri-ats-resume-score-optimization',
    shortName: 'Naukri Resume & Headline Guide',
    category: 'Resume Guide',
    title: 'Naukri Resume & Headline Optimization Guide (India 2026) — AI HireFlow',
    metaDescription: 'Practical 2026 guide to optimizing your Naukri profile, resume headline, key skills, and single-column PDF attachment so Indian recruiters find your profile in search results.',
    h1: 'Naukri Resume & Profile Optimization (2026): Headlines, Key Skills & Clean PDF Structure',
    lead: 'Naukri remains one of the highest-volume hiring channels for software, analytics, finance, and operations roles across India. Yet many strong candidates get almost zero recruiter calls because their Naukri profile fields, resume headline, and attached PDF contradict each other. Here is a practical, field-by-field playbook to align your profile and resume for Indian recruiter searches.',
    readTime: '9 min read',
    author: 'Rachit Khandelwal, Founder of AI HireFlow',
    datePublished: '2026-12-12',
    dateModified: '2026-12-15',
    sources: [
      { label: 'Naukri.com — Official Job Seeker Help & Profile FAQ', url: 'https://www.naukri.com/faq/job-seeker' },
      { label: 'W3C — PDF Techniques for Logical Reading Order & Text Extraction (PDF3)', url: 'https://www.w3.org/WAI/WCAG21/Techniques/pdf/PDF3' }
    ],
    primaryCta: { label: 'Check My Resume Keyword Match Free', to: '/analyzer' },
    secondaryCta: { label: 'Export Clean Single-Column PDF', to: '/editor' },
    sections: [
      {
        heading: '1. How Indian Recruiters Typically Search Profiles on Naukri',
        paragraphs: [
          'Unlike job boards where recruiters only review incoming applications, Indian staffing agencies and in-house talent teams heavily use recruiter database search tools (such as Naukri’s recruiter search interface) to proactively source candidates. In a typical search session, a recruiter filters by core technical skills, total years of experience, current or preferred city, salary expectations, notice period, and recent profile activity.',
          'Before a recruiter ever clicks to download your attached PDF, they scan a compact search result card showing your Name, Current Designation, Experience, Notice Period, Key Skills tags, and your short Resume Headline. If your headline is generic ("Seeking a challenging position in a growth-oriented company") or your Key Skills tags are incomplete, recruiters scroll past without opening your resume.',
          'The most common mistake Indian candidates make is uploading a well-written PDF while leaving their Naukri Key Skills, Profile Summary, and Employment designations outdated. Keep both your web profile fields and your uploaded PDF synchronized around the exact same target role and skill vocabulary.'
        ],
        bullets: [
          'Match Profile Tags to Your PDF: Every core skill you want to be found for (for example, "React", "TypeScript", "Spring Boot", "SQL", "Power BI", "AWS") should appear both in your Naukri Key Skills list and inside concrete bullet points in your uploaded resume.',
          'Include Standard Synonyms Naturally: If target job descriptions mention both "Node.js" and "Express.js", or "PostgreSQL" and "SQL", reflect the exact tools you actually used rather than vague umbrella labels like "Web Technologies".',
          'Keep Notice Period & Location Accurate: Recruiters frequently filter strictly by location (Bengaluru, Hyderabad, Pune, Delhi NCR, Chennai, Remote) and availability. Leaving notice period blank or outdated causes mismatches during the first screening call.'
        ]
      },
      {
        heading: '2. Writing a Concise, High-Signal Naukri Resume Headline',
        paragraphs: [
          'Naukri’s Resume Headline field is intentionally brief — keeping it tight and scannable (typically around 180 to 240 characters so the core stack stays visible without truncation) gives recruiters an instant snapshot of your fit. Avoid filler adjectives like "hardworking", "self-motivated", or "passionate learner".',
          'Use a structured pipe-separated format that answers four recruiter questions in one glance: (1) What role do you do? (2) How much experience do you have? (3) What is your primary technical or functional stack? (4) What is one concrete proof point or your preferred location/availability?'
        ],
        example: {
          label: 'Generic Headline vs. High-Signal Naukri Headline (Experienced SDE)',
          before: 'B.Tech graduate with 2.5 years experience seeking a challenging software developer role in a reputed IT organization.',
          after: 'Full-Stack Software Engineer (2.5 YOE) | React, TypeScript, Node.js, PostgreSQL, AWS, Docker | Built APIs serving 100k+ MAU | Bengaluru / Remote'
        }
      },
      {
        heading: '3. Fresher & Career-Switcher Headline Examples That Actually Convert',
        paragraphs: [
          'If you are a final-year B.Tech, BCA, MCA, or MBA fresher with zero full-time corporate experience, do not write "Fresher looking for any IT job". Recruiters search by specific role tracks (Java Backend, Frontend React, Data Analyst, QA Automation, Business Analyst). Anchor your headline to the exact track your projects and coursework prove:'
        ],
        example: {
          label: 'Fresher Data Analyst Naukri Headline Upgrade',
          before: 'Fresher graduate looking for entry-level opportunity in IT or Analytics field. Good communication skills.',
          after: 'Data Analyst Fresher (B.Tech 2026) | SQL, Python (Pandas), Power BI, Excel, Tableau | Built 3 end-to-end KPI dashboards on 50k+ row datasets | Immediate Joiner'
        }
      },
      {
        heading: '4. Formatting Your Attached PDF for Clean Portal Parsing',
        paragraphs: [
          'When you upload your resume file to Naukri, the portal attempts to parse text from the document and also forwards that exact file to hiring managers when you apply. Two-column Canva templates, embedded tables, skill progress bars, and scanned image PDFs frequently extract out of order or render poorly in recruiter preview panes.',
          'Use a clean single-column, text-selectable PDF with standard section headings (Summary, Skills, Experience, Projects, Education), consistent month-year date formatting (e.g., "Jul 2023 – Present"), and plain text contact details inside the document body rather than Word headers or footers.'
        ],
        bullets: [
          'Use a clear, professional filename such as "FirstName_LastName_Role_Resume.pdf" instead of "Resume_final_v3_edited.pdf".',
          'Test text extractability before uploading by pressing Ctrl+A and Ctrl+C in your PDF viewer and pasting into Notepad.',
          'Keep fresher resumes strictly to 1 page; experienced professionals (3+ years) should stay within 1 to 2 tight, impact-focused pages.'
        ]
      },
      {
        heading: '5. Aligning Your Resume Against Real Target Job Descriptions',
        paragraphs: [
          'Before refreshing your Naukri profile, pick 3 to 5 live job descriptions on Naukri for the exact role you want next. Note the recurring technical skills, tools, and domain responsibilities that appear across at least half of those listings. Then run your resume through AI HireFlow’s 4-pillar audit — Core Technical & Skill Match (40%), Measurable Impact & Hard Metrics (25%), Role & Domain Relevance (20%), and Structure & ATS Parsability (15%) — to close honest skill-evidence gaps without inventing fake metrics.'
        ]
      }
    ],
    faqs: [
      {
        q: 'Does keeping my Naukri profile updated help recruiter visibility?',
        a: 'Yes. Recruiter search tools commonly allow filtering by recently active profiles. Making genuine updates — such as refining your headline, adding newly completed projects, or uploading a freshly audited PDF — helps keep your profile visible to active recruiters.'
      },
      {
        q: 'Should I upload a PDF or DOCX resume on Naukri?',
        a: 'A clean, single-column, text-selectable PDF is generally the safest choice because it preserves your exact margins and typography when recruiters download and forward it to hiring managers, while still extracting cleanly as plain text.'
      },
      {
        q: 'How many skills should I add in the Naukri Key Skills section?',
        a: 'Focus on 12 to 20 genuine, high-relevance technical and domain skills that you can comfortably defend in an interview. Stuffing 50 unrelated buzzwords may trigger irrelevant recruiter calls and hurt screening conversion.'
      }
    ],
    relatedSlugs: ['/guides/canva-resume-ats-friendly-india', '/guides/how-to-beat-ats-2026', '/resume-vs-job-description-matcher']
  },
  {
    slug: '/guides/overleaf-latex-resume-ats-friendly-india',
    noindex: true,
    shortName: 'Overleaf LaTeX ATS Check',
    category: 'Resume Guide',
    title: 'Is Overleaf LaTeX Resume ATS Friendly (2026)? Fix Ligatures & Encoding — AI HireFlow',
    metaDescription: 'Using Jake’s Resume or Deedy on Overleaf? Learn why some LaTeX PDFs break ATS parsing on Workday & Greenhouse (ligatures, two-column macros) and how to fix them.',
    h1: 'Is an Overleaf LaTeX Resume ATS Friendly? How to Fix Ligature, Column & Font Encoding Issues',
    lead: 'Overleaf templates like Jake’s Resume and Deedy CV are hugely popular among B.Tech CSE and software engineering candidates in India. While single-column LaTeX PDFs can parse cleanly, specific LaTeX templates silently break text extraction. Here is what to check before applying.',
    readTime: '7 min read',
    author: 'Rachit Khandelwal, Founder of AI HireFlow',
    datePublished: '2026-12-15',
    dateModified: '2026-12-15',
    sources: [
      { label: 'AI HireFlow Software Engineer Resume Review', url: 'https://www.aihireflow.in/software-engineer-resume-checker' },
      { label: 'AI HireFlow How ATS Screening Works (2026)', url: 'https://www.aihireflow.in/guides/how-to-beat-ats-2026' }
    ],
    primaryCta: { label: 'Test My Overleaf PDF for ATS Issues Free', to: '/analyzer' },
    secondaryCta: { label: 'Open Single-Column Web ATS Builder', to: '/editor' },
    sections: [
      {
        heading: '1. Single-Column (Jake’s Resume) vs. Two-Column (Deedy / AltaCV) Templates',
        paragraphs: [
          'Not all Overleaf templates behave the same inside ATS text extractors. Clean single-column templates like Jake’s Resume keep text strictly top-to-bottom and generally parse reliably on Workday, Greenhouse, Lever, and Naukri.',
          'By contrast, two-column LaTeX templates such as Deedy CV or AltaCV use minipage/tabular sidebars. When an ATS extracts raw text line-by-line, your left-column Education and Skills frequently collide with your right-column Work Experience.'
        ],
        bullets: [
          'Add \\input{glyphtounicode} and \\pdfgentounicode=1 in your LaTeX preamble so PDF text extractors map every glyph to clean Unicode characters.',
          'Watch out for ligatures ("fi", "fl", "ff" in words like "Workflow", "Profile", "Swift"): without Unicode mapping, parsers may read "Pro le" instead of "Profile".',
          'Avoid FontAwesome icon macros directly glued to email or phone strings — leave a clean space or use plain text labels ("Email:", "GitHub:").',
          'Run the Ctrl+A copy-paste check into Notepad after compiling in Overleaf to verify zero missing spaces or scrambled lines.'
        ]
      },
      {
        heading: '2. Fixing a Broken LaTeX Bullet for Both Parsers & Hiring Managers',
        paragraphs: [
          'Even if your Overleaf formatting is 100% clean, recruiters still evaluate Core Technical & Skill Match (40%) and Measurable Impact & Hard Metrics (25%) in the first 10 seconds.'
        ],
        example: {
          label: 'LaTeX Project Bullet Upgrade (Before vs. After)',
          before: 'Built a real-time chat application using MERN stack with authentication and deployed it on cloud.',
          after: 'Built a WebSocket real-time messaging app in React, TypeScript, Node.js, and Redis Pub/Sub on AWS EC2, supporting 1,200 concurrent connections at <45ms median message delivery.'
        }
      }
    ],
    faqs: [
      {
        q: 'Is Jake’s Resume template on Overleaf ATS friendly in 2026?',
        a: 'Yes — Jake’s Resume is single-column and includes \\pdfgentounicode=1 by default, so it follows formatting practices modern ATS systems parse well. Always test the compiled PDF with Ctrl+A copy-paste and a Resume Analyzer scan before submitting.'
      },
      {
        q: 'Why does my Overleaf PDF lose spaces when copied into Notepad?',
        a: 'Some custom LaTeX fonts and microtype/kerning packages compress inter-word spacing so PDF extractors merge adjacent words. Switch to standard Computer Modern, Latin Modern, or lmodern with \\pdfgentounicode=1 enabled.'
      }
    ],
    relatedSlugs: ['/guides/canva-resume-ats-friendly-india', '/software-engineer-resume-checker', '/guides/how-to-beat-ats-2026']
  },
  {
    slug: '/guides/career-gap-resume-explanation-india-2026',
    noindex: true,
    shortName: 'Career Gap Resume Guide (India)',
    category: 'Resume Guide',
    title: 'How to Explain a Career Gap (UPSC, GATE, Layoff) on Your Resume in India (2026) — AI HireFlow',
    metaDescription: 'Honest, recruiter-tested guide to formatting a 6-month to 3-year career gap on your resume in India — covering UPSC/GATE/CAT prep, layoffs, upskilling & return-to-work.',
    h1: 'How to Explain a Career Gap on Your Resume in India (UPSC, GATE, Layoffs & Career Breaks)',
    lead: 'Whether you took 1–3 years for UPSC, GATE, or CAT preparation, experienced a tech layoff, or stepped away for family or health reasons, a career gap does not disqualify you — hiding it or apologizing for it does. Here is how to present your gap cleanly and prove current job readiness.',
    readTime: '7 min read',
    author: 'Rachit Khandelwal, Founder of AI HireFlow',
    datePublished: '2026-12-15',
    dateModified: '2026-12-15',
    sources: [
      { label: 'AI HireFlow Career Advisor & Skill Roadmaps', url: 'https://www.aihireflow.in/career-advisor' },
      { label: 'STAR Method Behavioral Interview Guide', url: 'https://www.aihireflow.in/guides/star-method-interview-guide' }
    ],
    primaryCta: { label: 'Audit My Return-to-Work Resume Free', to: '/analyzer' },
    secondaryCta: { label: 'Practice Gap-Explanation Interview Drills', to: '/interview' },
    sections: [
      {
        heading: '1. Never Hide Dates or Fabricate Fake Experience',
        paragraphs: [
          'Indian employers and MNCs run strict background verification (BGV) through agencies that verify PF/UAN history, Form 16, and relieving letters. Never stretch previous job dates or list fake startup internships to cover a gap — that causes immediate BGV failure.',
          'Instead, use a clean 1-line factual entry in your Experience or Career Sabbatical section that states the timeframe, what you focused on, and transitions directly into your recent deployed projects or certifications.'
        ],
        bullets: [
          'UPSC / GATE / CAT Preparation Gap: State "Full-Time Competitive Exam Preparation & Technical Upskilling (Month YYYY – Month YYYY)" followed by 2 concrete recent projects built with current industry tools.',
          'Layoff / Restructuring Gap: Keep it neutral and brief; highlight freelance builds, open-source PRs, or structured upskilling completed during the search.',
          'Health / Family Caregiving Break: Use a simple 1-line "Planned Career Break (Family / Personal)" entry — recruiters respect concise honesty without oversharing private details.'
        ]
      },
      {
        heading: '2. Shift Focus to Recent Proof-of-Work',
        paragraphs: [
          'Hiring managers care primarily about one question: can you deliver value today using current tools? Placing 2–3 recently built, live-deployed projects (with GitHub links and measurable benchmarks) near the top of your resume immediately proves current technical fluency.'
        ],
        example: {
          label: 'Apologetic Gap Note vs. Confident Proof-of-Work Framing',
          before: '2023–2025: Unemployed due to UPSC preparation. Now looking for any entry-level software or analyst job.',
          after: 'Career Sabbatical & Engineering Upskilling (Jul 2023 – Nov 2025): Prepared for national civil services exams while completing full-stack TypeScript/PostgreSQL training; shipped 2 production-deployed analytics web apps (GitHub links below).'
        }
      }
    ],
    faqs: [
      {
        q: 'Will ATS automatically reject my resume if there is a 1–2 year career gap?',
        a: 'No. Standard ATS parsers extract your dates and keywords — they do not have a universal auto-reject rule for career gaps. Strong Core Technical & Skill Match (40%) and recent project evidence are what get your profile shortlisted.'
      },
      {
        q: 'How should I answer "Why do you have a career gap?" in an HR interview?',
        a: 'Use a 30-second 3-part answer: 1 sentence stating the reason neutrally, 1 sentence on the skills or projects you built to stay sharp, and 1 sentence explaining why you are excited and ready for this specific role.'
      }
    ],
    relatedSlugs: ['/guides/non-tech-to-tech-resume-switch-india', '/guides/star-method-interview-guide', '/career-advisor']
  },
  {
    slug: '/guides/final-year-btech-project-resume-examples',
    shortName: 'B.Tech Project Resume Examples',
    category: 'Resume Guide',
    title: 'How to Write College Projects on a B.Tech Fresher Resume (2026 Examples) — AI HireFlow',
    metaDescription: 'No internship yet? Detailed 2026 guide showing B.Tech, BCA, and MCA students how to write engineering project bullets across CSE, AI/ML, and ECE with real before/after rewrites.',
    h1: 'How to Write Final-Year B.Tech & College Projects on Your Fresher Resume (With Branch Examples)',
    lead: 'If you are a final-year B.Tech, BCA, or MCA student applying for Indian campus placements or off-campus roles with zero corporate internships, your Projects section IS your Experience section. Here is how to replace vague academic summaries with specific architecture, testing, and deployment bullets that impress technical interviewers.',
    readTime: '9 min read',
    author: 'Rachit Khandelwal, Founder of AI HireFlow',
    datePublished: '2026-12-08',
    dateModified: '2026-12-15',
    sources: [
      { label: 'Google / Laszlo Bock — XYZ Formula for High-Impact Resume Bullets', url: 'https://www.linkedin.com/pulse/20140929001534-24454816-my-personal-formula-for-a-winning-resume/' },
      { label: 'GitHub Docs — About READMEs & Project Documentation Best Practices', url: 'https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes' }
    ],
    primaryCta: { label: 'Score My Fresher Projects Free', to: '/analyzer' },
    secondaryCta: { label: 'Build 1-Page Fresher Resume', to: '/editor' },
    sections: [
      {
        heading: '1. Why Most Indian College Project Descriptions Fail Technical Screening',
        paragraphs: [
          'During campus placement drives and off-campus hiring, engineering reviewers read hundreds of fresher resumes listing the exact same titles: "E-Commerce Website", "Weather App", "Library Management System", or "Movie Recommendation System". Having a familiar project topic is not automatically fatal — describing it like a college lab report is.',
          'Weak project bullets only list surface UI features ("Made a login page, admin dashboard, and database"). They never tell the interviewer what engineering problem you solved, how you structured your schema or API, how you tested edge cases, or whether anyone actually ran the software outside localhost.'
        ],
        bullets: [
          'Bullet 1 (System Scope + Exact Stack): Name the problem solved and the exact languages, frameworks, and databases used (e.g., React, TypeScript, FastAPI, PostgreSQL, Spring Boot, Docker).',
          'Bullet 2 (Core Engineering Decision): Highlight one concrete technical mechanism — JWT/OAuth authentication, SQL indexing, Redis caching, pagination, rate limiting, CI tests, or model evaluation methodology.',
          'Bullet 3 (Verifiable Proof — Zero Fake Numbers): Cite real, honest measurements from your own testing or pilot: query latency from Postman/DevTools, dataset size, unit test coverage, or a live deployed link + documented GitHub repo.'
        ]
      },
      {
        heading: '2. Example 1 — B.Tech CSE / Full-Stack Web Project',
        paragraphs: [
          'Notice how upgrading a standard college attendance app shifts focus from "made a website" to backend data modelling, role-based access control, and an honest department pilot metric:'
        ],
        example: {
          label: 'CSE Full-Stack Project Rewrite (Before → After)',
          before: 'Smart Campus Attendance System: Made a web app using Python and React for teachers to take attendance easily and store it in a database.',
          after: 'Campus Attendance & Analytics Platform (React, FastAPI, PostgreSQL, Docker): Built role-based QR attendance tracking with JWT authentication and composite SQL indexes, cutting manual roll-call time by ~70% during a 180-student department pilot; deployed live with Swagger API docs.'
        }
      },
      {
        heading: '3. Example 2 — Data Science / AI-ML Final-Year Project',
        paragraphs: [
          'For AI/ML and Data Analyst roles, recruiters immediately filter out resumes that only write "Achieved 98% accuracy using Random Forest" without mentioning data cleaning, class imbalance, baseline comparison, or deployment. Show your full ML workflow:'
        ],
        example: {
          label: 'AI/ML & Data Project Rewrite (Before → After)',
          before: 'Credit Default Prediction: Used Python and machine learning algorithms on Kaggle dataset to predict loan default with high accuracy.',
          after: 'Loan Default Risk Classifier (Python, scikit-learn, XGBoost, FastAPI): Cleaned and feature-engineered a 45,000-row imbalanced credit dataset using SMOTE and stratified 5-fold CV, improving ROC-AUC from 0.74 (Logistic Regression baseline) to 0.87 and serving real-time risk scores via a REST endpoint.'
        }
      },
      {
        heading: '4. Example 3 — ECE / Embedded Systems / IoT Capstone Project',
        paragraphs: [
          'ECE, EEE, and Mechanical students targeting embedded software, IoT, or core engineering roles should specify microcontroller protocols, sampling rates, latency, and power or memory constraints rather than vague hardware summaries:'
        ],
        example: {
          label: 'ECE / Embedded IoT Capstone Rewrite (Before → After)',
          before: 'IoT Smart Energy Meter: Connected ESP32 with current sensor to monitor electricity usage on a mobile app.',
          after: 'Real-Time IoT Power Monitor (C++, ESP32, MQTT, InfluxDB): Programmed 1 kHz current/voltage sampling over SPI with ring-buffer smoothing and MQTT telemetry to a Grafana dashboard, achieving <2.5% measurement error against a calibrated bench multimeter.'
        }
      },
      {
        heading: '5. Making Your GitHub & Live Links Interview-Ready',
        paragraphs: [
          'If a technical interviewer clicks a GitHub link on your resume and lands on an empty README or a single "initial commit" with hardcoded API keys, it hurts more than helps. Before submitting your resume, spend 30 minutes cleaning your top 2 repositories:'
        ],
        bullets: [
          'Write a crisp README.md with: 1-sentence problem statement, architecture diagram or folder overview, tech stack, local setup steps, and 2 clean screenshots.',
          'Deploy at least one project on a free tier (Vercel, Render, Railway, or Hugging Face Spaces) so recruiters can click and test it in 10 seconds.',
          'Never fabricate user numbers or revenue. Honest benchmarks ("tested with 500 concurrent Locust requests", "benchmarked on 20k records") are respected far more in technical interviews than unbelievable claims.'
        ]
      }
    ],
    faqs: [
      {
        q: 'How many projects should a B.Tech fresher include on a 1-page resume?',
        a: 'Include 2 to 3 substantial, well-documented projects rather than 5 or 6 tiny tutorial clones. Depth, live deployment links, and your ability to explain architecture trade-offs in interviews matter far more than project count.'
      },
      {
        q: 'Should I put college projects above Education if I have no internship?',
        a: 'For final-year students, keep Education (with CGPA if 7.0+) at the top, followed immediately by Technical Skills and Projects so campus recruiters see your degree, graduation year, and hands-on stack within 5 seconds.'
      },
      {
        q: 'Is it okay to list a team capstone project on my resume?',
        a: 'Yes — just make sure your bullets clearly state what YOU specifically built (for example, "Designed the PostgreSQL schema and REST endpoints in a 3-member capstone team") so you can confidently defend every line in the technical round.'
      }
    ],
    relatedSlugs: ['/ats-resume-checker-freshers', '/guides/fresher-resume-format-india-2026', '/tcs-infosys-wipro-placement-prep']
  },
  {
    slug: '/guides/non-tech-to-tech-resume-switch-india',
    noindex: true,
    shortName: 'Non-IT to IT Resume Switch',
    category: 'Resume Guide',
    title: 'Non-IT to IT Resume Format in India (Mechanical, Civil, B.Sc to Tech 2026) — AI HireFlow',
    metaDescription: 'Switching from Mechanical, Civil, Electrical, B.Com, or non-tech operations into Software Development or Data Analytics in India? Use this skills-first single-column ATS resume blueprint.',
    h1: 'Non-IT to IT Resume Format in India: Switching Into Software & Data Roles in 2026',
    lead: 'Transitioning from Mechanical, Civil, Electrical, B.Com, or non-tech operations into Software Engineering or Data Analytics is common across India — but sending a degree-heavy traditional resume gets filtered out immediately. Here is how to structure a skills-and-projects-first ATS resume.',
    readTime: '7 min read',
    author: 'Rachit Khandelwal, Founder of AI HireFlow',
    datePublished: '2026-12-15',
    dateModified: '2026-12-15',
    sources: [
      { label: 'AI HireFlow Data Analyst Resume Grader', url: 'https://www.aihireflow.in/data-analyst-resume-checker' },
      { label: 'AI HireFlow Career Advisor Roadmaps', url: 'https://www.aihireflow.in/career-advisor' }
    ],
    primaryCta: { label: 'Check My Career-Switch Resume Free', to: '/analyzer' },
    secondaryCta: { label: 'Generate My Skill-Gap Roadmap', to: '/learning' },
    sections: [
      {
        heading: '1. Reorder Your Resume Around Target Tech Proof',
        paragraphs: [
          'When your degree or prior job title is non-IT, do not bury your technical skills at the bottom of the page. Lead with a crisp 2-line target summary, a categorized Technical Skills block matching your target JD, and 2–3 strong deployed tech or analytics projects right in the top half of page one.'
        ],
        bullets: [
          'Section Order for Career Switchers: Header → 2-Line Target Summary → Technical Skills → Deployed Tech / Data Projects → Prior Experience (transferable impact) → Education & Certifications.',
          'Translate Non-Tech Work Into Analytical Impact: Highlight Excel/SQL automation, process optimization, KPI reporting, stakeholder coordination, or quality metrics from your previous domain.',
          'Match the Target JD Vocabulary: Run your resume against 3 target Junior Developer or Data Analyst JDs to verify Core Technical & Skill Match (40%) before applying.'
        ]
      },
      {
        heading: '2. Turning Non-Tech Operations Experience Into Tech-Relevant Proof',
        paragraphs: [
          'Recruiters value domain knowledge when paired with concrete technical execution:'
        ],
        example: {
          label: 'Mechanical / Operations Role → Data & Automation Impact',
          before: 'Worked as Production Engineer at an auto parts plant, supervised shifts and maintained daily Excel sheets.',
          after: 'Production Operations Engineer: Automated daily defect and downtime tracking across 3 assembly lines using Python (Pandas) and Power BI dashboards, reducing weekly reporting effort by 8 hours and surfacing a 12% scrap-rate bottleneck.'
        }
      }
    ],
    faqs: [
      {
        q: 'Which tech roles are most accessible for non-IT graduates switching in India?',
        a: 'Data Analyst (SQL, Excel, Power BI/Tableau, Python), Frontend Developer (React, TypeScript), QA Automation Engineer (Playwright/Selenium), and Business Analyst roles have the highest callback rates when backed by 2–3 real portfolio projects.'
      },
      {
        q: 'Do I need a paid bootcamp certificate on my resume to switch into IT?',
        a: 'No. Hiring managers weigh deployed GitHub projects, clean SQL/code fluency, and a well-structured single-column resume far higher than generic course completion certificates.'
      }
    ],
    relatedSlugs: ['/data-analyst-resume-checker', '/guides/career-gap-resume-explanation-india-2026', '/career-advisor']
  },
  {
    slug: '/guides/off-campus-placement-roadmap-tier-3-india',
    noindex: true,
    shortName: 'Tier-3 Off-Campus Roadmap',
    category: 'Campus & Outreach',
    title: 'Off-Campus Placement Roadmap for Tier-3 College Students in India (2026) — AI HireFlow',
    metaDescription: 'Practical 2026 off-campus placement playbook for Tier-2 and Tier-3 B.Tech/MCA/BCA students in India: ATS-clean resume, proof-of-work projects, cold referrals & interview prep.',
    h1: 'Off-Campus Placement Roadmap for Tier-3 College Students in India (2026 Playbook)',
    lead: 'When top product companies do not visit your college campus, your resume, deployed projects, and direct outreach replace your college brand name. Here is a step-by-step off-campus strategy that actually generates interview callbacks in 2026.',
    readTime: '8 min read',
    author: 'Rachit Khandelwal, Founder of AI HireFlow',
    datePublished: '2026-12-15',
    dateModified: '2026-12-15',
    sources: [
      { label: 'AI HireFlow Campus Placement Prep', url: 'https://www.aihireflow.in/campus-placement-prep' },
      { label: 'Recruiter Cold Email & Referral Templates (India)', url: 'https://www.aihireflow.in/guides/cold-email-recruiter-templates-india' }
    ],
    primaryCta: { label: 'Audit My Off-Campus Resume Free', to: '/analyzer' },
    secondaryCta: { label: 'Start Campus & Tech Prep', to: '/campus' },
    sections: [
      {
        heading: '1. Why Cold Portal Applications Alone Fail for Tier-3 Graduates',
        paragraphs: [
          'Applying to 200 LinkedIn Easy Apply listings with a generic Canva resume almost always results in silence. Without an IIT/NIT tag to trigger instant shortlist bias, off-campus candidates must pass two strict gates: ATS keyword relevance (Core Technical & Skill Match 40%) and verifiable engineering proof.',
          'The winning off-campus system combines three weekly habits: a clean 1-page ATS resume tailored per role track, 2 deployed full-stack or data projects with live URLs, and targeted peer-referral outreach to engineers at Series A–C startups and GCCs.'
        ],
        bullets: [
          'Pick 1 primary role track (Frontend, Backend, Full-Stack, or Data Analyst) instead of mixing Android, ML, Web, and Blockchain on one unfocused resume.',
          'Build 2 real deployed projects with authentication, database queries, and measurable benchmarks — avoid unhosted CRUD tutorial clones.',
          'Apply via direct company career pages (Wellfound, Greenhouse, Lever, Naukri) within 48 hours of job posting, paired with 1 polite 4-line referral DM.'
        ]
      },
      {
        heading: '2. Turning a Tier-3 Profile Into a Shortlist-Ready Resume',
        paragraphs: [
          'Replace college-centric fluff with engineering proof that looks identical to a top-tier candidate:'
        ],
        example: {
          label: 'Generic Tier-3 Entry vs. Proof-of-Work Off-Campus Entry',
          before: 'Completed B.Tech in CSE. Good knowledge of Java, Python, HTML, CSS, and SQL. Built e-commerce website as final project.',
          after: 'Full-Stack E-Commerce Engine (Next.js, TypeScript, Node.js, PostgreSQL, Razorpay Test API): Implemented JWT auth, Redis product caching, and webhook order verification; benchmarked at 320 req/sec on a single container.'
        }
      }
    ],
    faqs: [
      {
        q: 'Can a Tier-3 college student get a product-based off-campus job as a fresher?',
        a: 'Yes. Startups (Seed to Series C) and many mid-size product companies shortlist heavily on GitHub proof-of-work, live demos, clean single-column resumes, and DSA/machine-coding performance rather than college tier.'
      },
      {
        q: 'How many applications and referrals should I send each week?',
        a: 'Focus on 15–20 high-fit roles per week where your resume scores 75+ against the JD, paired with 10–15 concise referral or hiring-manager messages — quality beats spamming 300 unmatched roles.'
      }
    ],
    relatedSlugs: ['/guides/final-year-btech-project-resume-examples', '/guides/cold-email-recruiter-templates-india', '/campus-placement-prep']
  },
  {
    slug: '/guides/google-docs-vs-word-ats-resume-format',
    noindex: true,
    shortName: 'Google Docs vs Word ATS PDF',
    category: 'Resume Guide',
    title: 'Google Docs vs Microsoft Word for ATS Resumes (2026 PDF Parsing Test) — AI HireFlow',
    metaDescription: 'Does Google Docs export an ATS-friendly PDF in 2026, or is Microsoft Word better? Compare text extraction, tables, fonts, and single-column parsing across portals.',
    h1: 'Google Docs vs Microsoft Word for ATS Resumes: Which Exports Cleaner PDFs in 2026?',
    lead: 'Both Google Docs and Microsoft Word can produce clean, ATS-readable resumes — or completely break parsing depending on how you structure columns, tables, and headers. Here is an honest comparison so you export a reliable file every time.',
    readTime: '6 min read',
    author: 'Rachit Khandelwal, Founder of AI HireFlow',
    datePublished: '2026-12-15',
    dateModified: '2026-12-15',
    sources: [
      { label: 'AI HireFlow Single-Column Resume Editor', url: 'https://www.aihireflow.in/resume-editor' },
      { label: 'Is a Canva Resume ATS Friendly?', url: 'https://www.aihireflow.in/guides/canva-resume-ats-friendly-india' }
    ],
    primaryCta: { label: 'Check My Exported PDF Free', to: '/analyzer' },
    secondaryCta: { label: 'Export Clean Vector PDF in Editor', to: '/editor' },
    sections: [
      {
        heading: '1. Google Docs PDF Export: Strengths & Hidden Traps',
        paragraphs: [
          'Google Docs is free, fast, and exports crisp text-selectable PDFs when you use a single-column document without invisible layout tables. However, many popular Google Docs resume templates (like "Swiss" or "Coral") secretly use 2-column borderless tables to align dates and sections — which can scramble reading order in older ATS parsers.',
          'To keep a Google Docs resume ATS-safe, avoid multi-column templates, use standard right-aligned tab stops for dates instead of tables, and keep contact info in the main body rather than the page header.'
        ],
        bullets: [
          'Best Google Docs Fonts for ATS: Arial, Roboto, Georgia, Calibri-compatible Carlito, or Lato at 10–11pt.',
          'Always use File → Download → PDF Document (.pdf) — never "Print to PDF" with image rasterization.',
          'Avoid placing your name or phone number inside the Google Docs Header area.'
        ]
      },
      {
        heading: '2. Microsoft Word (.docx & PDF): When to Choose Each',
        paragraphs: [
          'Microsoft Word remains the safest option when a legacy enterprise portal explicitly requests a .docx upload. Word’s native Save as PDF preserves clean logical reading order as long as you avoid floating Text Boxes, SmartArt, and multi-column section breaks.'
        ],
        example: {
          label: 'Table-Based Header Trap vs. Clean Tab-Stop Layout',
          before: '[2-Column Invisible Table] Left Cell: Software Engineer | Right Cell: Jun 2024 – Present (extracts on broken separate lines).',
          after: 'Software Engineer, Acme Tech (Tab Stop →) Jun 2024 – Present — extracts cleanly on one single logical line in both Google Docs and Word.'
        }
      }
    ],
    faqs: [
      {
        q: 'Is Google Docs PDF export ATS friendly in 2026?',
        a: 'Yes, provided you use a strictly single-column layout without borderless layout tables, floating text boxes, or header-embedded contact details.'
      },
      {
        q: 'When should I upload a .docx instead of a .pdf?',
        a: 'Upload a clean single-column PDF by default; switch to .docx only when a specific job application form explicitly states "Word (.docx) preferred".'
      }
    ],
    relatedSlugs: ['/guides/canva-resume-ats-friendly-india', '/guides/overleaf-latex-resume-ats-friendly-india', '/resume-editor']
  },
  {
    slug: '/guides/resume-summary-examples-freshers-india',
    noindex: true,
    shortName: 'Fresher Resume Summary Examples',
    category: 'Resume Guide',
    title: 'ATS Resume Summary vs Career Objective for Freshers (India 2026 Examples) — AI HireFlow',
    metaDescription: 'Stop using outdated "Career Objective" lines on fresher resumes. Copy 2026 ATS-friendly 2-line resume summary examples for B.Tech CSE, Data Analyst, MBA & BCA freshers in India.',
    h1: 'Resume Summary vs Career Objective for Freshers in India (2026 ATS Examples)',
    lead: 'Generic career objectives like "To work in a challenging environment where I can utilize my skills for organizational growth" waste the most valuable 3 lines on your resume. Replace them with a crisp 2-line skills-and-proof summary tailored to your target role.',
    readTime: '6 min read',
    author: 'Rachit Khandelwal, Founder of AI HireFlow',
    datePublished: '2026-12-15',
    dateModified: '2026-12-15',
    sources: [
      { label: 'AI HireFlow Fresher Resume Audit', url: 'https://www.aihireflow.in/ats-resume-checker-freshers' },
      { label: 'Fresher Resume Format India 2026', url: 'https://www.aihireflow.in/guides/fresher-resume-format-india-2026' }
    ],
    primaryCta: { label: 'Score My Fresher Resume Free', to: '/analyzer' },
    secondaryCta: { label: 'Polish My Summary in Resume Editor', to: '/editor' },
    sections: [
      {
        heading: '1. Why Recruiters Skip Traditional "Career Objectives"',
        paragraphs: [
          'A Career Objective talks about what YOU want from the company ("seeking growth and learning opportunities"). A Professional Summary talks about what YOU bring to the team in concrete keywords: your degree, your core technical stack, and 1 verifiable project or internship result.',
          'Because ATS search previews and Naukri recruiters scan the top 50 words of your resume first, packing your real stack keywords naturally into a 2-line summary boosts both Core Technical & Skill Match (40%) and human recruiter interest.'
        ],
        bullets: [
          'Software Engineer Fresher Formula: [Degree + Grad Year] specializing in [3–4 Core Technologies]; built [1 Flagship Project with Metric/Scale] and solved [DSA/Internship Proof].',
          'Data Analyst Fresher Formula: [Degree] skilled in SQL, Python (Pandas), Excel, and Power BI; analyzed [Dataset/Business Domain] to uncover [Specific Insight].',
          'MBA Fresher Formula: MBA ([Specialization]) graduate with internship experience in [Domain]; delivered [Quantified Campaign/Financial/Ops Outcome].'
        ]
      },
      {
        heading: '2. Before & After: Career Objective → High-Impact Fresher Summary',
        paragraphs: [
          'Compare how a hiring manager reads an outdated objective versus a crisp 2-line summary:'
        ],
        example: {
          label: 'Outdated Objective vs. 2026 ATS Fresher Summary',
          before: 'Career Objective: Hardworking B.Tech student looking for an entry-level position in a reputed organization to enhance my skills and contribute to company success.',
          after: 'B.Tech CSE (2026) graduate specializing in React, TypeScript, Node.js, and PostgreSQL. Built a deployed campus placement portal used by 400+ students and completed a 3-month backend internship optimizing REST APIs.'
        }
      }
    ],
    faqs: [
      {
        q: 'Should freshers include a summary at all on a 1-page resume?',
        a: 'Include a tight 2-line summary only if it adds role-specific keywords and concrete proof. If your Education, Skills, and Projects already fill a full page cleanly, keeping the summary to 2 concise lines (or omitting filler) is best.'
      },
      {
        q: 'How long should a fresher resume summary be?',
        a: 'Strictly 2 to 3 lines (30–45 words). Never write a 6-line paragraph full of soft-skill clichés like "team player" or "fast learner".'
      }
    ],
    relatedSlugs: ['/guides/final-year-btech-project-resume-examples', '/guides/fresher-resume-format-india-2026', '/ats-resume-checker-freshers']
  },
  {
    slug: '/guides/internship-resume-format-2nd-3rd-year-india',
    noindex: true,
    shortName: '2nd/3rd Year Internship Resume',
    category: 'Campus & Outreach',
    title: 'Internship Resume Format for 2nd & 3rd Year B.Tech Students (India 2026) — AI HireFlow',
    metaDescription: 'Applying for summer internships in 2nd or 3rd year with zero work experience? Use this 1-page ATS internship resume structure for Internshala, LinkedIn & tech startups.',
    h1: 'Internship Resume Format for 2nd & 3rd Year College Students in India (No Prior Experience)',
    lead: 'Landing your first summer or remote tech internship in 2nd or 3rd year is the highest-leverage step before final placements. Here is how to build a sharp 1-page resume even when you have zero prior work experience.',
    readTime: '6 min read',
    author: 'Rachit Khandelwal, Founder of AI HireFlow',
    datePublished: '2026-12-15',
    dateModified: '2026-12-15',
    sources: [
      { label: 'AI HireFlow Single-Column Resume Builder', url: 'https://www.aihireflow.in/resume-editor' },
      { label: 'B.Tech Project Resume Examples', url: 'https://www.aihireflow.in/guides/final-year-btech-project-resume-examples' }
    ],
    primaryCta: { label: 'Check My Internship Resume Free', to: '/analyzer' },
    secondaryCta: { label: 'Build 1-Page Internship PDF', to: '/editor' },
    sections: [
      {
        heading: '1. The Ideal 1-Page Section Order for 2nd & 3rd Year Students',
        paragraphs: [
          'When hiring interns, startup CTOs and campus recruiters do not expect 2 years of job history — they look for curiosity, clean code, and evidence that you can ship working software with minimal hand-holding.',
          'Order your 1-page single-column resume so your strongest technical proof sits right at the top: Header (with clickable GitHub + Portfolio) → Education (Degree, Expected Graduation Year, CGPA) → Technical Skills → 2–3 Deployed Projects → Hackathons / Open Source / Coding Profiles.'
        ],
        bullets: [
          'Include Expected Graduation Month & Year (e.g., "B.Tech Computer Science · Expected May 2028") so recruiters know your internship eligibility window.',
          'Replace "10th & 12th marks table" with 1 compact line under Education — save space for Projects and GitHub links.',
          'Highlight hackathon builds, GSoC/open-source PRs, or active technical club projects with concrete deliverables.'
        ]
      },
      {
        heading: '2. Upgrading a Classroom Assignment Into an Internship-Ready Project Bullet',
        paragraphs: [
          'Even a 2nd-year DBMS or web project stands out when you document the technical implementation cleanly:'
        ],
        example: {
          label: 'Classroom Assignment vs. Internship-Ready Bullet',
          before: 'Made a Library Management System in 4th semester DBMS lab using MySQL and PHP.',
          after: 'Library Catalog & Issue Tracker (Node.js, Express, MySQL, React): Designed normalized 3NF schema with indexed ISBN/member search and automated overdue fine calculation; deployed live demo with 12 Jest API tests.'
        }
      }
    ],
    faqs: [
      {
        q: 'Can 2nd-year students apply for software internships on Internshala and LinkedIn?',
        a: 'Yes. Early-stage startups and remote product teams routinely hire 2nd and 3rd-year interns who have 2 working deployed projects and clean GitHub repositories.'
      },
      {
        q: 'Should I put my LeetCode or Codeforces rating on an internship resume?',
        a: 'Yes — include a concise Achievements line if you have a verifiable milestone (e.g., 300+ DSA problems solved, Knight/Specialist rating, or Top 5 finish in a college/national hackathon).'
      }
    ],
    relatedSlugs: ['/guides/final-year-btech-project-resume-examples', '/guides/resume-summary-examples-freshers-india', '/guides/off-campus-placement-roadmap-tier-3-india']
  },
  {
    slug: '/guides/salary-negotiation-email-templates-india-ctc',
    noindex: true,
    shortName: 'India CTC Salary Negotiation',
    category: 'Interview Guide',
    title: 'Salary Negotiation Email Templates for India (Fixed vs Variable CTC 2026) — AI HireFlow',
    metaDescription: 'Polite, professional salary negotiation email templates tailored for Indian CTC structures (Fixed Base, Variable Bonus, Joining Bonus, ESOPs & competing offers).',
    h1: 'Salary Negotiation Email Templates in India: Negotiating Fixed CTC, Joining Bonus & Counter-Offers',
    lead: 'In India, a "₹18 LPA CTC" offer can mean ₹11 LPA fixed in-hand or ₹16 LPA fixed depending on variable pay, ESOP vesting, and joining bonuses. Here is how to evaluate your real fixed compensation and send a calm, professional counter-offer email.',
    readTime: '7 min read',
    author: 'Rachit Khandelwal, Founder of AI HireFlow',
    datePublished: '2026-12-15',
    dateModified: '2026-12-15',
    sources: [
      { label: 'AI HireFlow Outreach Hub', url: 'https://www.aihireflow.in/outreach-hub' },
      { label: 'AI HireFlow Interview Prep Lab', url: 'https://www.aihireflow.in/interview-lab' }
    ],
    primaryCta: { label: 'Ask AI Career Advisor About Your Offer', to: '/dashboard' },
    secondaryCta: { label: 'Track Competing Offers in Job Tracker', to: '/jobs' },
    sections: [
      {
        heading: '1. Always Audit the Fixed vs. Variable CTC Split Before Saying Yes',
        paragraphs: [
          'Before negotiating, ask HR for the complete CTC breakup sheet. Separate guaranteed Fixed Base Salary from performance-linked Variable Bonus (often 10–20%), 4-year vested ESOPs/RSUs, retention bonuses with clawback clauses, and employer PF/Gratuity.',
          'Negotiate politely around Fixed Base first; if the hiring band is genuinely capped on fixed pay, ask for a one-time Joining Bonus (to offset lost annual bonus or notice buyout) or an early 6-month compensation review.'
        ],
        bullets: [
          'Never negotiate aggressively over phone calls — review the written breakup for 24 hours and respond via a concise, appreciative email.',
          'Anchor your request on 3 objective inputs: interview performance, role scope/skills, and verified market range or a real competing written offer.',
          'Keep your tone collaborative ("Excited to join the team — would love to see if we can align closer to ₹X LPA fixed").'
        ]
      },
      {
        heading: '2. Ready-to-Use Counter-Offer Email Template (India CTC)',
        paragraphs: [
          'Use this respectful structure when negotiating fixed base or a joining bonus:'
        ],
        example: {
          label: 'Weak Verbal Pushback vs. Professional Written Counter-Offer',
          before: 'The CTC is too low compared to my expectations, please increase it to 20 LPA otherwise I cannot join.',
          after: 'Hi [HR Name], thank you for sharing the offer for [Role] — I really enjoyed speaking with the engineering team and am excited about the role. After reviewing the CTC breakup, given my experience in [2 Key Skills] and current market benchmarks (and competing stage at ₹X LPA fixed), would there be flexibility to revise the fixed component to ₹[Target] LPA or include a joining bonus? Looking forward to finalizing this together.'
        }
      }
    ],
    faqs: [
      {
        q: 'Will a company revoke my offer in India if I politely negotiate salary?',
        a: 'Reputable tech companies and MNCs expect candidates to ask clarifying questions about the CTC breakup and politely discuss fixed base once. Offers are only risked if negotiations become rude, dishonest about fake counter-offers, or repeatedly reopened after agreeing.'
      },
      {
        q: 'Can freshers negotiate campus placement offers?',
        a: 'Standard on-campus mass packages are usually fixed by college placement policy, but off-campus startup offers and lateral switches (1+ YOE) almost always have a 10–20% negotiation band.'
      }
    ],
    relatedSlugs: ['/guides/90-day-notice-period-resume-india', '/guides/service-to-product-company-resume-india', '/outreach-hub']
  },
  {
    slug: '/guides/ats-resume-checklist-mba-freshers-india',
    noindex: true,
    shortName: 'MBA Fresher ATS Resume Guide',
    category: 'Resume Guide',
    title: 'MBA Fresher ATS Resume Checklist in India (Finance, Marketing, Consulting 2026) — AI HireFlow',
    metaDescription: 'ATS resume checklist and bullet examples for MBA freshers in India (Finance, Marketing, Consulting, Product & Operations). Quantify summer internships, live projects & case competitions.',
    h1: 'MBA Fresher ATS Resume Checklist in India (Finance, Marketing, Consulting & Operations)',
    lead: 'Whether you are preparing for IIM/B-School campus placements or off-campus Management Trainee and Analyst roles, MBA resumes are judged on crisp business metrics, structured leadership proof, and clean 1-page ATS readability.',
    readTime: '7 min read',
    author: 'Rachit Khandelwal, Founder of AI HireFlow',
    datePublished: '2026-12-15',
    dateModified: '2026-12-15',
    sources: [
      { label: 'AI HireFlow Product Manager & APM Resume Review', url: 'https://www.aihireflow.in/product-manager-resume-checker' },
      { label: 'AI HireFlow Resume Analyzer', url: 'https://www.aihireflow.in/resume-analyzer' }
    ],
    primaryCta: { label: 'Audit My MBA Resume Free', to: '/analyzer' },
    secondaryCta: { label: 'Practice Consulting & HR Mock Interviews', to: '/interview' },
    sections: [
      {
        heading: '1. What Recruiters & ATS Filters Scan on MBA Fresher Resumes',
        paragraphs: [
          'Consulting, FMCG, BFSI, and SaaS recruiters scan MBA resumes for structured business thinking: revenue/cost impact, market sizing, financial modeling, funnel conversion, and cross-functional leadership.',
          'Keep your resume strictly 1 page, single-column (avoid dense 3-column academic tables that break ATS text extraction), and lead every bullet with a sharp action verb + measurable business scope.'
        ],
        bullets: [
          'Finance Track Keywords: DCF Valuation, Financial Modeling, Ratio Analysis, Excel (VBA/Macros), Bloomberg/Capital IQ, Credit Risk, M&A Due Diligence.',
          'Marketing & Growth Track Keywords: GTM Strategy, CAC/LTV, Performance Marketing, Market Research, Brand Positioning, Funnel Conversion, CRM/SQL.',
          'Consulting & Ops Track Keywords: Supply Chain Optimization, Root-Cause Analysis, SOP Design, Stakeholder Management, Power BI/Tableau, Process Bottlenecks.'
        ]
      },
      {
        heading: '2. Turning an MBA Summer Internship Into Quantified Business Impact',
        paragraphs: [
          'Replace generic internship descriptions with concrete commercial metrics:'
        ],
        example: {
          label: 'MBA Summer Internship Bullet Upgrade',
          before: 'Did summer internship in marketing team, conducted customer surveys, and presented suggestions to regional manager.',
          after: 'Marketing Intern (FMCG): Surveyed 240+ retail distributors across 3 Tier-2 cities and redesigned point-of-sale display bundling, driving an 18% lift in pilot-store sell-through over 6 weeks.'
        }
      }
    ],
    faqs: [
      {
        q: 'Should MBA freshers use the college master CV table format for off-campus portals?',
        a: 'No. Many B-school placement templates use tightly packed multi-column tables designed for printed campus dossiers, which often scramble inside Workday, Greenhouse, and Naukri parsers. Maintain a clean single-column ATS version for off-campus applications.'
      },
      {
        q: 'How does AI HireFlow score MBA resumes?',
        a: 'AI HireFlow evaluates your MBA resume against any target JD using our transparent 4-pillar rubric: Core Technical & Skill Match (40%), Measurable Impact & Hard Metrics (25%), Role & Domain Relevance (20%), and Structure & ATS Parsability (15%).'
      }
    ],
    relatedSlugs: ['/product-manager-resume-checker', '/data-analyst-resume-checker', '/guides/resume-summary-examples-freshers-india']
  }
];

export const SEO_GUIDE_BY_SLUG: Record<string, SEOGuideConfig> = Object.fromEntries(
  SEO_GUIDES.map((g) => [g.slug, g])
);
