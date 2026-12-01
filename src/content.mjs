// ─────────────────────────────────────────────────────────────────────────────
//  SITE CONTENT — edit this file to update the website, then run `node build.mjs`
//  Anything marked  ⚠ CONFIRM  is a placeholder that must be checked before launch.
// ─────────────────────────────────────────────────────────────────────────────

export const site = {
  name: "Himal Baskota",
  initials: "HB",
  role: "Database Specialist",
  positioning: "Database Specialist | Data, Analytics & Automation",
  domain: "https://himalbaskota.com.np",
  title: "Himal Baskota | Database Specialist · Data & Automation",
  description:
    "Himal Baskota — Database Specialist crafting high-integrity data reconciliation, revenue assurance analytics and intelligent automation across enterprise telecom data.",
  location: "Kirtipur, Kathmandu, Nepal",
  showLocation: true,
  email: "himalbaskota@gmail.com",
  // Phone is kept off the public site by default (it attracts spam calls once published).
  // Set showPhone to true to show it on the Contact and CV pages.
  phone: "+977 9860673699",
  showPhone: false,
  // Contact form: paste a Formspree / Web3Forms / Basin endpoint here.
  // Left empty, the form opens the visitor's email app with the message pre-filled.
  formEndpoint: "",
  // CV: drop your PDF in src/static/assets/ and set the path, e.g. "/assets/Himal-Baskota-CV.pdf".
  // Left empty, "Download CV" opens the printable /cv/ page (Save as PDF from there).
  cvPdf: "",
  portrait: "/assets/img/himal-baskota.webp",
  social: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/himal-baskota-b4848421a" },
    { label: "Instagram", url: "https://www.instagram.com/himal_baskota/" },
    { label: "GitHub", url: "https://github.com/himalbaskota" },
  ],
};

export const hero = {
  eyebrow: "Database Specialist · Data, Analytics & Automation",
  headline: ["Engineering complex data", "into ", "clear, trusted", " decisions."],
  lede:
    "I architect high-integrity data workflows across enterprise telecom systems—orchestrating reconciliation, fortifying revenue assurance and automating the repetitive, so every figure that reaches a decision-maker is precise, traceable and beyond doubt.",
};

// Honest, verifiable facts only — no invented metrics.
export const facts = [
  { v: "2022", k: "Building in technology since" },
  { v: "5", k: "Roles across development, QA & data" },
  { v: "MSc", k: "Data Science & Computational Intelligence" },
  { v: "Hive · Impala", k: "Big-data SQL at enterprise scale" },
];

export const capabilities = [
  "SQL · Impala · Hive",
  "Data Reconciliation",
  "Revenue Assurance",
  "Fraud Management",
  "Reporting Automation",
  "Predictive Analytics",
  "Selenium Test Automation",
  "Python · Java · .NET",
];

export const services = [
  {
    title: "Database Engineering & SQL",
    lines: [
      "Precision-crafted queries across Cloudera Impala, Hive, MySQL and PostgreSQL at enterprise scale.",
      "Parameterised, reusable query architecture in place of fragile one-off scripts.",
      "Disciplined stewardship of access, credentials and sensitive fields.",
    ],
  },
  {
    title: "Reconciliation & Revenue Assurance",
    lines: [
      "Multi-source reconciliation across network, mediation and billing to expose hidden revenue leakage.",
      "Explicit variance rules, tolerances and exception registers built for audit and review.",
      "Validation that makes every number defensible before it reaches a report.",
    ],
  },
  {
    title: "Fraud Intelligence & Analytics",
    lines: [
      "Proactive monitoring and analytics that surface and contain fraudulent activity early.",
      "Predictive techniques that forecast trends and sharpen strategic planning.",
      "Visual narratives that turn raw records into confident, decision-ready insight.",
    ],
  },
  {
    title: "Intelligent Automation",
    lines: [
      "Transforming repetitive validation and reporting into self-running Python, Power Query and Excel workflows.",
      "Selenium-powered test automation engineered in Java and Maven.",
      "Elegant internal tools that let colleagues run approved queries safely.",
    ],
  },
];

export const principles = [
  { title: "Accuracy before automation", text: "A fast process that produces the wrong number is worse than a slow one. The validation logic is perfected first; automation follows." },
  { title: "Repeatable by design", text: "Every workflow is engineered to run identically next month, for anyone, with the same inputs yielding the same outputs." },
  { title: "Explainable outputs", text: "Each figure traces cleanly back to its source and rule. Exceptions are surfaced and named—never buried inside a total." },
  { title: "Decisive business impact", text: "The goal is a decision made with complete confidence—not a more complicated pipeline." },
];

// Experience — reverse chronological.
export const experience = [
  {
    title: "Database Specialist & Data Analyst",
    org: "Ncell Pvt. Ltd.",
    place: "Kathmandu",
    period: "Sep 2024 — Present",
    current: true,
    summary:
      "Safeguarding the integrity of enterprise telecom data at the heart of revenue assurance and fraud management—reconciling high-volume datasets, hunting down revenue leakage and automating the controls that keep every figure trustworthy.",
    points: [
      "Orchestrate end-to-end data reconciliation that guarantees consistency and accuracy across multiple datasets and systems.",
      "Detect and contain fraudulent activity through proactive monitoring and purpose-built analytics.",
      "Fortify revenue assurance by uncovering and resolving revenue-leakage issues at their source.",
      "Architect advanced SQL for extraction, validation and analysis that powers reconciliation and fraud detection.",
      "Automate repetitive validation and reporting workflows, elevating operational efficiency.",
      "Partner across teams to deliver accurate reporting and uncompromising compliance with organisational standards.",
    ],
    tags: ["SQL", "Impala", "Hive", "Python", "Excel automation", "Revenue assurance", "Fraud management"],
  },
  {
    title: "Data Analyst",
    org: "Ncell Pvt. Ltd.",
    place: "Kathmandu",
    period: "Nov 2023 — Dec 2023",
    current: false,
    summary:
      "Transformed complex operational data into decisive business intelligence through rigorous analysis, refined databases and compelling visual storytelling.",
    points: [
      "Delivered comprehensive analysis and reporting that drove actionable business insight.",
      "Managed and optimised complex databases, preserving uncompromising data integrity.",
      "Designed data visualisations that empowered informed decision-making across teams.",
      "Applied predictive analytics to forecast trends and inform strategic planning.",
      "Crafted efficient SQL to extract, shape and analyse data with precision.",
    ],
    tags: ["SQL", "Data visualisation", "Predictive analytics", "Database management"],
  },
  {
    title: "IT Business Partnership Trainee",
    org: "Ncell Pvt. Ltd.",
    place: "Kathmandu",
    period: "May 2023 — Oct 2023",
    current: false,
    summary:
      "Bridged business and technology inside Nepal’s leading telecom operator—modelling processes, engineering test automation and refining internal software.",
    points: [
      "Modelled business processes (BPM) to bring clarity and structure to operational workflows.",
      "Engineered a test automation project with Selenium (Java), Java Swing and Maven.",
      "Diagnosed and resolved issues across internal software platforms.",
      "Collaborated with cross-functional teams to shape more intuitive, user-friendly software and updates.",
    ],
    tags: ["Selenium", "Java", "Maven", "Java Swing", "BPM"],
  },
  {
    title: ".NET Developer",
    org: "Percoid IT Solutions",
    place: "Lalitpur",
    period: "Aug 2022 — Oct 2022",
    current: false,
    summary:
      "Built and delivered .NET solutions tailored to evolving organisational requirements.",
    points: [
      "Developed application features on the .NET Framework to meet business requirements.",
    ],
    tags: [".NET Framework", "C#"],
  },
  {
    title: "Frontend Developer · React JS Intern",
    org: "Treeleaf Technologies Pvt. Ltd.",
    place: "Lalitpur",
    period: "Apr 2022 — Jun 2022",
    current: false,
    summary:
      "Launched my professional journey crafting responsive, component-driven interfaces in React.",
    points: [
      "Built frontend features in React JS under the guidance of senior mentors.",
      "Delivered every assigned task to completion.",
    ],
    tags: ["React JS", "JavaScript", "HTML", "CSS"],
  },
];

export const education = [
  {
    title: "MSc Data Science and Computational Intelligence",
    org: "Softwarica College of IT & E-Commerce · Coventry University, UK",
    place: "Kathmandu",
    period: "Completed 2026",
  },
  {
    title: "Bachelor of Information Management (BIM)",
    org: "National College of Computer Studies (NCCS) · Tribhuvan University",
    place: "Kathmandu",
    period: "2017 — 2022",
  },
  {
    title: "Higher Secondary Education (NEB)",
    org: "National College of Computer Studies (NCCS)",
    place: "Kathmandu",
    period: "2015 — 2017",
  },
  {
    title: "School Leaving Certificate (SLC)",
    org: "Pushpasadan Boarding High School",
    place: "Kathmandu",
    period: "Graduated 2015",
  },
];

export const certifications = [
  { title: "SQL Intermediate Certification", org: "SoloLearn", year: "2023" },
  { title: "Java Intermediate Certification", org: "SoloLearn", year: "2023" },
  { title: "Workshop on JavaScript", org: "NCCS", year: "2021" },
  { title: "Workshop on Python", org: "NCCS", year: "2020" },
  { title: "Workshop on Laravel", org: "NCCS", year: "2019" },
];

export const languages = ["English", "Nepali", "Hindi"];

export const skills = [
  { group: "SQL & Databases", level: "Expert", items: ["Cloudera Impala", "Hive / HiveQL", "MySQL", "PostgreSQL", "Query optimisation", "Data extraction"] },
  { group: "ETL & Data Quality", level: "Experienced", items: ["Data reconciliation", "Power Query", "Data cleaning", "Data transformation", "Validation rules", "Variance analysis"] },
  { group: "Automation", level: "Experienced", items: ["Excel automation", "Report automation", "Selenium with Java", "Maven", "API testing"] },
  { group: "Programming", level: "Experienced", items: ["Python", "Java", "C", "C++", "PHP", "C# / .NET Framework", "Django"] },
  { group: "Frontend", level: "Experienced", items: ["HTML", "CSS", "JavaScript", "React JS"] },
  { group: "Analytics", level: "Experienced", items: ["Data visualisation", "Predictive analytics", "PySpark", "Jupyter Notebook", "Exploratory analysis"] },
  { group: "Machine Learning & AI", level: "Experienced", items: ["TensorFlow / Keras", "scikit-learn", "Spark MLlib", "SMOTE balancing", "TF-IDF text classification", "R statistics"] },
  { group: "Tools & Version Control", level: "Experienced", items: ["Git", "GitHub", "Postman", "Visual Studio", "VS Code"] },
  { group: "Domain", level: "Experienced", items: ["Telecom operations", "Revenue assurance", "Fraud management", "Usage & billing data", "Business process modelling"] },
];

export const about = {
  intro:
    "I’m a Database Specialist who turns sprawling enterprise data into intelligence people can trust. From reconciling high-volume telecom datasets to engineering the automation behind them, I bring precision, discipline and a builder’s instinct to every figure I touch.",
  story: [
    "My journey began in software—crafting React interfaces at Treeleaf Technologies and building .NET solutions at Percoid IT Solutions. That engineering foundation still shapes how I approach data: as systems to be designed, tested and made reliable.",
    "At Ncell, I moved from IT Business Partnership—modelling business processes and engineering Selenium test automation—into data analysis, and then into my current role as Database Specialist, where I safeguard revenue assurance and fraud management through reconciliation, advanced SQL and automation.",
    "Alongside my role I completed an MSc in Data Science and Computational Intelligence at Softwarica College, awarded by Coventry University—deepening my command of machine learning, big-data analytics and information retrieval, from neural-network fraud detection to Spark-scale customer analytics.",
    "Most of my work lives between systems that are supposed to agree—network records, mediation outputs and billing aggregates. When they don’t, I find out why, explain it with clarity and make sure the check runs flawlessly next time.",
  ],
  approach: [
    { k: "Understand the source", v: "Before a single query, I learn where the data originates, how it is produced and where it can go wrong." },
    { k: "Define the rule", v: "Reconciliation begins with an explicit definition of what ‘matching’ means—tolerances and known exceptions included." },
    { k: "Automate the repeatable", v: "Once a check is right, it is scripted to run identically every cycle, leaving a complete audit trail." },
    { k: "Explain the result", v: "Outputs are structured so any reviewer can move from summary to detail to source—without needing to ask." },
  ],
  interests: ["Data engineering", "Intelligent automation", "Analytics & ML", "Elegant reporting design", "Vedic astrology — I also run Dirghayu Astro"],
};

// Projects — case studies. Never add internal names, schemas, customer data or unapproved metrics.
export const projects = [
  {
    slug: "revenue-reconciliation-automation",
    title: "Revenue Reconciliation Automation",
    short: "Revenue Reconciliation",
    subtitle: "An automated, repeatable reconciliation across enterprise data sources—with every exception surfaced, never buried.",
    problem: "Reconciling usage across systems was manual, slow and hard to verify consistently.",
    category: "Automation",
    year: "2024 — Present", // ⚠ CONFIRM
    role: "Designer & developer",
    status: "Anonymised",
    tools: ["Python", "SQL", "Excel automation", "ODBC"],
    featured: true,
    flow: ["Source A extract", "Source B extract", "Normalise & align", "Validate & compare", "Exception workbook"],
    context:
      "In a telecom operator, usage recorded in one system should line up with what is reflected in another. Revenue assurance teams compare them regularly to detect leakage, configuration issues or processing gaps.",
    challenge:
      "The comparison relied on manually exporting reports from different sources, aligning them by hand and eyeballing differences. It was time-consuming, sensitive to human error and difficult for a reviewer to retrace.",
    approach:
      "I designed a workflow that collects the extracts from each source, normalises them to a common structure and period, then applies explicit comparison rules. Each run produces a structured output workbook rather than an ad-hoc spreadsheet.",
    implementation: [
      "Source data is pulled with parameterised SQL over an approved ODBC connection—no credentials in code.",
      "Report files are parsed and normalised with Python (dates, units, service categories).",
      "Records are aligned on shared dimensions and compared using defined tolerance rules.",
      "Results are written to a formatted Excel workbook: summary, detailed comparison and an exception sheet.",
    ],
    validation:
      "Outputs were checked against manually reconciled periods, edge cases such as missing days and late-arriving files were handled explicitly, and the same inputs were re-run to confirm identical results.",
    outcome:
      "A repeatable reconciliation workflow and standard output workbook that replaces the manual comparison, makes variances visible on one sheet and gives reviewers a clear trail from summary to detail.",
    learned:
      "Agreeing the exact definition of a ‘match’ with stakeholders up front saved more time than any optimisation. Next, I’d add automated run logs and trend tracking across periods.",
  },
  {
    slug: "usage-variance-reporting",
    title: "Usage Variance Intelligence",
    short: "Usage Variance Intelligence",
    subtitle: "A repeatable reporting workflow that tracks how usage variances between systems move over time.",
    problem: "Variances in usage between systems were hard to spot and harder to explain over time.",
    category: "Reconciliation",
    year: "2024 — Present", // ⚠ CONFIRM
    role: "Analyst & developer",
    status: "Anonymised",
    tools: ["SQL", "Impala", "Python", "Excel"],
    featured: true,
    flow: ["System A usage", "System B usage", "Aggregate by service", "Variance & trend", "Report"],
    context:
      "Usage is recorded independently in more than one system. Every view needs to tell the same story, and movements over time need to be understood.",
    challenge:
      "Each source had its own granularity and timing. Point-in-time comparisons missed gradual drift, and investigating a variance meant rebuilding the comparison from scratch.",
    approach:
      "I built a workflow that aggregates both sources to the same service and time grain, calculates variances, and tracks how those variances move across periods so unusual shifts stand out.",
    implementation: [
      "SQL extracts aggregate traffic by service type and period from each source.",
      "Python combines the extracts, aligns time windows and computes absolute and relative variances.",
      "Validation checks flag missing periods, duplicate loads and out-of-range values before reporting.",
      "Excel output highlights variances with both colour and explicit labels for accessibility.",
    ],
    validation:
      "Each run includes completeness checks per source and period. Results were spot-checked against known periods and source totals before the report was used.",
    outcome:
      "A consistent variance report that shows current variances alongside their trend, making it easier to prioritise what to investigate.",
    learned:
      "Trend context turns a list of differences into a story. A future version would add configurable thresholds per service.",
  },
  {
    slug: "sql-query-utility",
    title: "SQL Query Utility / Database Reporting Tool",
    short: "SQL Query Utility",
    subtitle: "An elegant desktop utility for running parameterised queries against approved sources and exporting clean results.",
    problem: "Colleagues needed repeatable data pulls without editing raw SQL or handling connection details.",
    category: "Tooling",
    year: "2024 — Present", // ⚠ CONFIRM
    role: "Developer",
    status: "Anonymised",
    tools: ["Python", "SQL", "ODBC", "PyInstaller"],
    featured: true,
    flow: ["Choose report", "Enter parameters", "Approved ODBC source", "Run & validate", "Export file"],
    context:
      "Recurring data requests often use the same queries with different dates or filters. Running them by hand means copying SQL, editing values and exporting results manually.",
    challenge:
      "Manual edits to SQL are error-prone, results arrive in inconsistent formats, and sharing connection details is not acceptable.",
    approach:
      "I packaged a set of approved, parameterised queries into a simple desktop utility. Users choose a report, fill in parameters and receive a consistently formatted export.",
    implementation: [
      "Queries are stored as templates with typed parameters, never assembled from free text.",
      "Connections use the existing ODBC configuration on the user’s machine—no secrets bundled in the app.",
      "Input validation catches empty or invalid parameters before a query runs.",
      "Packaged with PyInstaller so colleagues can run it without installing Python.",
    ],
    validation:
      "Each query template was tested against known results, and parameter validation was exercised with empty, malformed and boundary inputs.",
    outcome:
      "A shareable utility that makes routine data pulls faster to request and consistent in format, while keeping query logic and access under control.",
    learned:
      "Small tools get adopted when they remove one annoying step well. Next I’d add a run history and simple logging.",
  },
  {
    // ⚠ CONFIRM — written from the CV line about the Selenium project; check the details.
    slug: "selenium-test-automation",
    title: "Selenium Test Automation Framework",
    short: "Selenium Test Automation",
    subtitle: "A Java-based test automation project that replaces repetitive manual checks of internal software with reliable, repeatable test runs.",
    problem: "Internal software updates were verified by hand, which was slow and easy to get inconsistent.",
    category: "Automation",
    year: "2023",
    role: "Developer",
    status: "Anonymised",
    tools: ["Selenium", "Java", "Maven", "Java Swing"],
    featured: false,
    flow: ["Define test cases", "Selenium scripts", "Maven build", "Run suite", "Results report"],
    context:
      "During my IT Business Partnership traineeship at Ncell, internal applications were updated regularly, and each change needed to be checked before release.",
    challenge:
      "Manual regression checks consumed time and depended on whoever ran them, so the same issue could be caught one week and missed the next.",
    approach:
      "I built a test automation project in Java with Selenium, organised as a Maven build, with a simple Java Swing interface for running the suite.",
    implementation: [
      "Test cases written as Selenium WebDriver scripts in Java.",
      "Project structured and built with Maven for repeatable dependency management.",
      "A Java Swing front end to launch tests without touching code.",
      "Clear pass/fail output to support quick follow-up with the development team.",
    ],
    validation:
      "Each automated test was verified against the expected manual result before being added to the suite.",
    outcome:
      "A reusable automation project that made regression checks faster and more consistent for the team.",
    learned:
      "Automation earns trust when its results are easy to read. That lesson carried straight into my reconciliation work.",
  },
  {
    slug: "ecommerce-behaviour-analytics",
    title: "E-commerce Behaviour Analytics",
    short: "E-commerce Behaviour Analytics",
    subtitle: "An MSc big-data project exploring customer behaviour and value with PySpark, Spark MLlib and Tableau.",
    problem: "Understanding which customer behaviours relate to value in a large public e-commerce dataset.",
    category: "Analytics",
    year: "2026",
    repo: "https://github.com/himalbaskota/Big-Data-Management-and-Data-Visualization",
    role: "Analyst",
    status: "Public dataset",
    tools: ["PySpark", "Spark MLlib", "Python", "Tableau"],
    featured: false,
    flow: ["Public dataset", "Clean with PySpark", "Feature engineering", "MLlib models", "Tableau dashboard"],
    context:
      "An academic project using a public e-commerce dataset to practise large-scale data processing and communicate behavioural insights.",
    challenge:
      "The dataset was large enough that single-machine tools were awkward, and raw event data needed substantial cleaning before analysis.",
    approach:
      "I used PySpark to clean and aggregate the event data, engineered behavioural features, explored segments with MLlib and presented findings in dashboards with short written insights.",
    implementation: [
      "Data cleaning and aggregation with PySpark DataFrames.",
      "Customer-level features such as activity frequency and purchase behaviour.",
      "K-Means segmentation, Random Forest classification and linear regression with Spark MLlib.",
      "Dashboards pairing each view with a one-line interpretation.",
    ],
    validation:
      "Aggregations were cross-checked on samples, and model results were evaluated on held-out data rather than the training set.",
    outcome:
      "A documented analysis and dashboard set communicating customer behaviour patterns from a public dataset.",
    learned:
      "Clear framing of the question mattered more than model complexity. I’d spend more time on feature documentation next time.",
  },
];

// Personal, team and academic builds — shown on the Projects page (and CV).
// type: "Solo" | "Team" | "Academic" | "Internship"
export const builds = [
  {
    title: "Dirghayu Astro",
    type: "Solo",
    year: "2025",
    featured: true,
    text: "A refined learning platform for Vedic astrology—structured courses from fundamentals to advanced predictive techniques, plus personal consultations. Designed, built and deployed end-to-end on my own.",
    tools: ["HTML", "CSS", "JavaScript", "Cloudflare Pages"],
    live: "https://dirghayuastro.pages.dev",
    repo: "https://github.com/himalbaskota/dirghayu-astro",
  },
  {
    title: "SIMBOX Fraud Detection with Neural Networks",
    type: "Academic",
    year: "2026",
    text: "MSc project: a deep-learning model that flags SIMBOX (interconnect bypass) fraud from call-detail records—balancing rare fraud cases with SMOTE and training a regularised neural network with early stopping.",
    tools: ["Python", "TensorFlow / Keras", "scikit-learn", "SMOTE"],
    repo: "https://github.com/himalbaskota/SIMBOX-Detection-ANN-",
  },
  {
    title: "Academic Publication Search Engine",
    type: "Academic",
    year: "2025",
    text: "MSc project: a vertical search engine that crawls research publications, builds an inverted index and serves ranked results through a lightweight web app.",
    tools: ["Python", "Web crawling", "Indexing", "Information retrieval"],
    repo: "https://github.com/himalbaskota/IR_Task_1",
  },
  {
    title: "News Subject Classifier",
    type: "Academic",
    year: "2025",
    text: "MSc project: a text classifier that sorts BBC news into Politics, Business and Health using word and character TF-IDF features, comparing Naïve Bayes with Logistic Regression.",
    tools: ["Python", "scikit-learn", "TF-IDF", "NLP"],
    repo: "https://github.com/himalbaskota/IR_Task_2",
  },
  {
    title: "Statistical Analysis in R",
    type: "Academic",
    year: "2025",
    text: "MSc project: a reproducible statistical analysis written in R Markdown, from raw data to a published HTML report.",
    tools: ["R", "R Markdown", "Statistics"],
    repo: "https://github.com/himalbaskota/StatisticsAssignment",
  },
  {
    title: "Auctioneer — Online Auction Platform",
    type: "Team",
    year: "2021",
    text: "A real-time online auction web app with live countdowns and bidding, built as a college team project.",
    tools: ["React", "Firebase", "React Bootstrap"],
    live: "https://auctioneer.vercel.app",
    repo: "https://github.com/himalbaskota/auctioneer",
  },
  {
    title: "Futsal Web Application",
    type: "Team",
    year: "2022",
    text: "A futsal web application built with the Laravel framework as a college team project.",
    tools: ["Laravel", "PHP"],
    live: "https://futsal-lilac.vercel.app",
    repo: "https://github.com/himalbaskota/Futsal",
  },
  {
    title: "Hamro Dhobi — Laundry Management System",
    type: "Team",
    year: "2022",
    text: "A laundry and dry-cleaning management system built with Django as a college team project.",
    tools: ["Django", "Python", "SQLite"],
    repo: "https://github.com/himalbaskota/Laundry-Management-System",
  },
  {
    title: "Space Decorer",
    type: "Solo",
    year: "2023",
    text: "A modern web front end built with Next.js and TypeScript.",
    tools: ["Next.js", "TypeScript", "React"],
    repo: "https://github.com/himalbaskota/Space-Decorer",
  },
  {
    title: "Treeleaf Website Clone",
    type: "Internship",
    year: "2022",
    text: "The qualification task for my Treeleaf internship—a faithful website rebuild in React JS and Bootstrap.",
    tools: ["React JS", "Bootstrap"],
    repo: "https://github.com/himalbaskota/Treeleaf_website_clone",
  },
  {
    title: "React Practice Suite",
    type: "Solo",
    year: "2022",
    text: "A set of React exercises—a Redux to-do app, a form-based CRUD app, a dynamic button component and a UI clone.",
    tools: ["React", "Redux", "JavaScript"],
    repo: "https://github.com/himalbaskota?tab=repositories",
  },
];
