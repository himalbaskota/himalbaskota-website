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
    "Portfolio of Himal Baskota, a database and data operations professional focused on SQL, data reconciliation, analytics and workflow automation.",
  location: "Kathmandu, Nepal",
  showLocation: true, // ⚠ CONFIRM — set to false to hide the location everywhere
  email: "himalbaskota@gmail.com",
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
    // { label: "GitHub", url: "https://github.com/your-handle" },   // ⚠ add when ready
  ],
};

export const hero = {
  eyebrow: "Database Specialist · Data & Automation",
  headline: ["Turning complex data", "into ", "clear, reliable", " decisions."],
  lede:
    "I work across databases, data validation, reconciliation and automation—building dependable workflows that make information easier to trust and act on.",
};

export const capabilities = [
  "SQL & Databases",
  "Data Reconciliation",
  "Reporting Automation",
  "Analytics",
  "Telecom Operations",
];

export const services = [
  {
    title: "Database & SQL",
    lines: [
      "Writing and tuning queries that pull the right records from large operational databases.",
      "Parameterised, reusable query patterns instead of one-off scripts.",
      "Careful handling of access, credentials and sensitive fields.",
    ],
  },
  {
    title: "Data Quality & Reconciliation",
    lines: [
      "Comparing usage across network, mediation and billing sources to surface gaps.",
      "Clear variance rules, thresholds and exception lists that others can review.",
      "Checks that make a number defensible before it reaches a report.",
    ],
  },
  {
    title: "Reporting & Workflow Automation",
    lines: [
      "Turning repeated manual steps into Python and Excel workflows that run the same way every time.",
      "Structured output workbooks with summaries, detail sheets and exceptions.",
      "Small internal tools that let colleagues run approved queries safely.",
    ],
  },
  {
    title: "Analytics & Visualisation",
    lines: [
      "Exploring behaviour and trends with Python, PySpark and dashboards.",
      "Pairing every chart with a short, plain-language insight.",
      "Choosing the simplest view that answers the actual question.",
    ],
  },
];

export const principles = [
  { title: "Accuracy before automation", text: "A fast process that produces the wrong number is worse than a slow one. Validation logic is designed first; automation follows." },
  { title: "Repeatable by design", text: "Every workflow should run the same way next month, for someone else, with the same inputs giving the same outputs." },
  { title: "Explainable outputs", text: "Each figure should trace back to its source and rule. Exceptions are listed, not hidden inside a total." },
  { title: "Practical business impact", text: "The goal is a decision someone can make with confidence—not a more complicated pipeline." },
];

// Experience — reverse chronological. ⚠ CONFIRM titles, employer and dates against your CV.
export const experience = [
  {
    title: "Database Specialist — Revenue Assurance & Fraud Management",
    org: "Telecommunications operator, Nepal", // ⚠ CONFIRM — name the employer only with permission
    period: "Current role", // ⚠ CONFIRM — e.g. "2023 — Present"
    current: true,
    summary:
      "Database querying, data validation and reconciliation for revenue assurance and fraud management, with a focus on automating recurring checks and reports.",
    points: [
      "Query and validate usage and billing data across operational databases.",
      "Build reconciliation workflows comparing network/core usage with billing aggregates.",
      "Automate recurring reports and exception lists using SQL, Python and Excel.",
      "Support fraud-management analysis with reliable, well-documented data extracts.",
    ],
    tags: ["SQL", "Python", "Excel automation", "ODBC", "RAFM"],
  },
  {
    title: "Analytics Trainee / Data Analyst", // ⚠ CONFIRM exact title
    org: "Telecommunications operator, Nepal", // ⚠ CONFIRM
    period: "Earlier role", // ⚠ CONFIRM dates
    current: false,
    summary:
      "Analytics and reporting work that built the foundation for later database and RAFM responsibilities.",
    points: [
      "Prepared recurring operational reports and data extracts.",
      "Learned the telecom data landscape across network, mediation and billing.",
    ],
    tags: ["SQL", "Excel", "Reporting"],
  },
];

export const skills = [
  { group: "Databases & Querying", items: ["SQL", "Query optimisation", "ODBC connectivity", "Relational data modelling", "Data extraction"] },
  { group: "Data Quality", items: ["Reconciliation", "Validation rules", "Variance analysis", "Exception handling", "Data lineage notes"] },
  { group: "Automation & Engineering", items: ["Python", "pandas", "Excel automation", "PyInstaller", "Scheduled workflows"] },
  { group: "Analytics & Big Data", items: ["PySpark", "Spark MLlib", "Exploratory analysis", "Tableau", "Dashboard design"] },
  { group: "Domain", items: ["Telecom operations", "Revenue assurance", "Fraud management", "Usage & billing data"] },
  { group: "Ways of working", items: ["Clear documentation", "Stakeholder reporting", "Confidential data handling", "Process improvement"] },
];

export const about = {
  intro:
    "I’m a database and data operations professional focused on making business data more reliable, useful and easier to work with. My experience spans SQL-based analysis, reconciliation, reporting automation and operational data workflows in telecommunications.",
  story: [
    "Most of my work sits between systems that are supposed to agree with each other—network records, mediation outputs and billing aggregates. When they don’t, someone needs to find out why, explain it clearly and make sure the check can be repeated next time.",
    "That is the kind of problem I enjoy: building the query, the validation rule and the small piece of automation that turns a tedious manual comparison into a workflow people can trust.",
    "Alongside operational work I keep building my analytics skills—from PySpark and machine-learning experiments to dashboards that explain behaviour in plain language.",
  ],
  approach: [
    { k: "Understand the source", v: "Before writing a query, I learn where the data comes from, how it is produced and where it can go wrong." },
    { k: "Define the rule", v: "Reconciliation starts with an explicit definition of what ‘matching’ means, including tolerances and known exceptions." },
    { k: "Automate the repeatable", v: "Once a check is right, it is scripted so it runs identically every cycle and leaves an audit trail." },
    { k: "Explain the result", v: "Outputs are structured so a reviewer can go from summary to detail to source without asking me." },
  ],
  interests: ["Data engineering", "Workflow automation", "Analytics & ML", "Clean reporting design", "Vedic astrology — I also run Dirghayu Astro"],
};

// Projects — case studies. Never add internal names, schemas, customer data or unapproved metrics.
export const projects = [
  {
    slug: "telecom-reconciliation",
    title: "Telecom Core vs Billing Reconciliation Automation",
    short: "Core vs Billing Reconciliation",
    subtitle: "An automated, repeatable comparison of network usage against billing aggregates—with exceptions surfaced, not buried.",
    problem: "Comparing core-network usage with billing totals was manual, slow and hard to verify consistently.",
    category: "Automation",
    year: "Ongoing", // ⚠ CONFIRM
    role: "Designer & developer",
    status: "Anonymised",
    tools: ["Python", "SQL", "Excel automation", "ODBC"],
    featured: true,
    flow: ["Core usage reports", "Billing aggregates", "Normalise & align", "Validate & compare", "Exception workbook"],
    context:
      "In a telecom operator, the volume of usage recorded by the network should line up with what reaches billing. Revenue assurance teams compare the two regularly to detect leakage, configuration issues or processing gaps.",
    challenge:
      "The comparison relied on manually exporting reports from different sources, aligning them by hand and eyeballing differences. It was time-consuming, sensitive to human error and difficult for a reviewer to retrace.",
    approach:
      "I designed a workflow that collects the core usage reports and the billing aggregates, normalises them to a common structure and period, then applies explicit comparison rules. Each run produces a structured output workbook rather than an ad-hoc spreadsheet.",
    implementation: [
      "Billing aggregates are pulled with parameterised SQL over an approved ODBC connection—no credentials in code.",
      "Core-side reports are parsed and normalised with Python (dates, units, service categories).",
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
    slug: "voice-data-reconciliation",
    title: "Voice / Data Reconciliation Reporting",
    short: "Voice & Data Reconciliation",
    subtitle: "A repeatable reporting workflow that compares voice and data traffic across operational and billing sources.",
    problem: "Variances in voice and data traffic between sources were hard to spot and harder to explain over time.",
    category: "Reconciliation",
    year: "Ongoing", // ⚠ CONFIRM
    role: "Analyst & developer",
    status: "Anonymised",
    tools: ["SQL", "Python", "Excel", "Data validation"],
    featured: true,
    flow: ["Operational traffic", "Billing traffic", "Aggregate by service", "Variance & trend", "Report"],
    context:
      "Voice and data services generate traffic records in operational systems and, separately, in billing. Both views need to tell the same story, and movements over time need to be understood.",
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
      "A consistent voice/data reconciliation report that shows current variances alongside their trend, making it easier to prioritise what to investigate.",
    learned:
      "Trend context turns a list of differences into a story. A future version would add configurable thresholds per service.",
  },
  {
    slug: "sql-query-utility",
    title: "SQL Query Utility / Database Reporting Tool",
    short: "SQL Query Utility",
    subtitle: "A small desktop utility for running parameterised queries against approved sources and exporting clean results.",
    problem: "Colleagues needed repeatable data pulls without editing raw SQL or handling connection details.",
    category: "Tooling",
    year: "Ongoing", // ⚠ CONFIRM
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
    slug: "ecommerce-behaviour-analytics",
    title: "E-commerce Behaviour Analytics",
    short: "E-commerce Behaviour Analytics",
    subtitle: "An academic analytics project exploring customer behaviour and value with Spark and dashboards.",
    problem: "Understanding which customer behaviours relate to value in a large public e-commerce dataset.",
    category: "Analytics",
    year: "Academic", // ⚠ CONFIRM year
    role: "Analyst",
    status: "Public dataset",
    tools: ["PySpark", "Spark MLlib", "Python", "Tableau"], // ⚠ CONFIRM exact stack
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
      "Exploratory modelling and segmentation with Spark MLlib.",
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
