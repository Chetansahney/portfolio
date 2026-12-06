export const profile = {
  name: 'Chetan Sahney',
  first: 'chetan',
  role: 'Software Engineer',
  tagline:
    'a software engineer building real-time backends, ml systems and open-source internals',
  location: 'Delhi, India',
  email: 'chetansahney19@gmail.com',
  about:
    'I build software systems. The backends, real-time layers, cloud infrastructure and data pipelines that products actually run on. Services for autonomous robot fleets, a ticket tracker running across AWS and Azure with automatic failover, and bug fixes merged into Lance, pandas, statsmodels and sktime. Mathematics and Computing at BIT Mesra. If it has to hold up under load, I want to be the one who built it.',
};

/* Hero centrepiece. Leave null for the generated node field; point it at a
   photo in /public (e.g. '/decor/chetan.jpg') to use a portrait instead. */
export const heroPortrait: string | null = null;

export const links = {
  github: 'https://github.com/Chetansahney',
  linkedin: 'https://www.linkedin.com/in/chetan-sahney-911b3b207',
  leetcode: 'https://leetcode.com/Chetans0407',
  codeforces: 'https://codeforces.com/profile/Tango0407',
  codechef: 'https://www.codechef.com/users/tango2712',
  kaggle: 'https://www.kaggle.com/chetansahney',
};

/* Companies and orgs -- marquee row 1 + logo wall */
export const orgLogos = [
  { src: '/logos/swift-wordmark.png', alt: 'Swift Robotics', pad: 'p-7' },
  { src: '/logos/gsoc.svg', alt: 'Google Summer of Code', pad: 'p-3' },
  { src: '/logos/graphite.svg', alt: 'Graphite', pad: 'p-6' },
  { src: '/logos/ekam.png', alt: 'Ekam Apps', pad: 'p-6' },
  { src: '/logos/cern-hsf.png', alt: 'CERN HEP Software Foundation', pad: 'p-5' },
  { src: '/logos/sktime.png', alt: 'sktime', pad: 'p-8' },
  { src: '/logos/amazon.png', alt: 'Amazon ML Summer School', pad: 'p-6' },
  { src: '/logos/neev.png', alt: 'Neev Herbal Handmade Soaps', pad: 'p-6' },
  { src: '/logos/bitmesra.png', alt: 'BIT Mesra', pad: 'p-6' },
];

/* Stack -- marquee row 2 */
export const stackLogos = [
  { src: '/tech/nodedotjs.svg', alt: 'Node.js' },
  { src: '/tech/express.svg', alt: 'Express' },
  { src: '/tech/react.svg', alt: 'React' },
  { src: '/tech/typescript.svg', alt: 'TypeScript' },
  { src: '/tech/rust.svg', alt: 'Rust' },
  { src: '/tech/python.svg', alt: 'Python' },
  { src: '/tech/mongodb.svg', alt: 'MongoDB' },
  { src: '/tech/postgresql.svg', alt: 'PostgreSQL' },
  { src: '/tech/redis.svg', alt: 'Redis' },
  { src: '/tech/socketdotio.svg', alt: 'Socket.io' },
  { src: '/tech/fastapi.svg', alt: 'FastAPI' },
  { src: '/tech/webassembly.svg', alt: 'WebAssembly' },
  { src: '/tech/openjdk.svg', alt: 'Java' },
  { src: '/tech/cplusplus.svg', alt: 'C++' },
  { src: '/tech/numpy.svg', alt: 'NumPy' },
  { src: '/tech/pandas.svg', alt: 'pandas' },
  { src: '/tech/scikitlearn.svg', alt: 'scikit-learn' },
  { src: '/tech/pytorch.svg', alt: 'PyTorch' },
  { src: '/tech/docker.svg', alt: 'Docker' },
  { src: '/tech/kubernetes.svg', alt: 'Kubernetes' },
  { src: '/tech/springboot.svg', alt: 'Spring Boot' },
  { src: '/tech/mysql.svg', alt: 'MySQL' },
  { src: '/tech/opentofu.svg', alt: 'OpenTofu' },
  { src: '/tech/git.svg', alt: 'Git' },
  { src: '/tech/githubactions.svg', alt: 'GitHub Actions' },
  { src: '/tech/googlemaps.svg', alt: 'Google Maps Platform' },
  { src: '/tech/vercel.svg', alt: 'Vercel' },
  { src: '/tech/render.svg', alt: 'Render' },
  { src: '/tech/tailwindcss.svg', alt: 'Tailwind CSS' },
];

export type Role = {
  company: string;
  logo: string;
  logoPad: string;
  title: string;
  place: string;
  period: string;
  stack: string[];
  bullets: string[];
  href: string;
};

export const experience: Role[] = [
  {
    company: 'Swift Robotics',
    logo: '/logos/swift-wordmark.png',
    logoPad: 'p-6 sm:p-7',
    title: 'Software Development Engineering Intern',
    place: 'London, UK / Remote',
    period: 'Jul 2026 to Present',
    stack: ['Node.js', 'Express', 'MongoDB', 'WebSockets', 'REST'],
    bullets: [
      'Built and maintained REST APIs for fleet task scheduling and delivery tracking of autonomous indoor delivery robots, driving real-time status updates across multiple deployed units.',
      'Designed the WebSocket communication layer streaming live telemetry from robots to a central dashboard, cutting status-update latency by 45% for hospital and facility staff.',
      'Modelled and optimised MongoDB schemas for task queues, delivery logs and device state, working alongside hardware engineers on reliable device-to-cloud sync.',
    ],
    href: 'https://swiftrobotics.ai',
  },
  {
    company: 'Ekam Apps',
    logo: '/logos/ekam.png',
    logoPad: 'p-5 sm:p-6',
    title: 'Software Development Engineering Intern',
    place: 'Gurugram, India',
    period: 'May 2026 to Aug 2026',
    stack: ['React', 'Node.js', 'Express', 'FastAPI', 'PostgreSQL'],
    bullets: [
      'Shipped product features end-to-end across the React front-end and Node.js/Express back-end inside an Agile team of QA, design and senior engineers.',
      'Resolved many GitHub issues spanning bug fixes, UI inconsistencies and API edge cases, cutting production defects by 25%.',
      'Designed and documented RESTful API specifications on PostgreSQL, optimising queries for a 30% system performance gain.',
    ],
    href: 'https://ekamapps.com',
  },
  {
    company: 'Google Summer of Code',
    logo: '/logos/gsoc.svg',
    logoPad: 'p-3 sm:p-4',
    title: 'Open Source Contributor, Graphite',
    place: 'Remote',
    period: 'Jan 2026 to Present',
    stack: ['Rust', 'WebAssembly', 'GitHub Actions'],
    bullets: [
      'Profiled memory allocation patterns in Rust and lifted allocation efficiency by 30% across the editor core.',
      'Scoped and implemented a Marching Ants selection algorithm from first principles, resolving jitter and coordinate drift across Wasm environments.',
      'Expanded regression test coverage by 40% through GitHub Actions, measurably reducing regression incidents at scale.',
    ],
    href: 'https://graphite.rs',
  },
  {
    company: 'sktime',
    logo: '/logos/sktime.png',
    logoPad: 'p-7 sm:p-8',
    title: 'Open Source Contributor, Python Data & ML',
    place: 'Remote',
    period: '2025 to Present',
    stack: ['Python', 'Rust', 'C++', 'pandas', 'PyTorch', 'pytest'],
    bullets: [
      'Fixed bugs in sktime and pytorch-forecasting: Chronos2 truncation, PeakTimeFeature on panel and hierarchical data, and a static categorical/continuous feature mix-up in the tslib v2 pipeline, each with regression tests.',
      'Merged fixes upstream in Lance, pandas, statsmodels, tslearn, category_encoders and HoloViews, from input validation in the Lance Python bindings to a wrong chi-square p-value in statsmodels.',
      'More in review at Apache Arrow (C++ kernels), Apache DataFusion, CPython, OpenVINO, skpro and Nixtla utilsforecast.',
    ],
    href: 'https://github.com/sktime/sktime',
  },
  {
    company: 'Neev Herbal Handmade Soaps',
    logo: '/logos/neev.png',
    logoPad: 'p-5 sm:p-6',
    title: 'Software Development Engineering Intern',
    place: 'Jamshedpur, India',
    period: 'Oct 2024 to Jan 2026',
    stack: ['Node.js', 'Express', 'MongoDB', 'REST'],
    bullets: [
      'Interviewed stakeholders to map day-to-day pain points, then designed scalable backend APIs that automated inventory and cut manual data handling by 50%.',
      'Diagnosed bottlenecks across multiple legacy modules and consolidated them into a single MVC layer for 35% faster average API response.',
      'Optimised MongoDB schema and queries across multiple collections, reducing latency by 40% through index optimisation and normalisation.',
    ],
    href: 'https://neevsoaps.com',
  },
];

/* Skills, straight from the resume */
export const skills = [
  {
    group: 'Languages',
    items: ['Java', 'C++', 'Python', 'Rust', 'JavaScript', 'SQL', 'HTML', 'CSS'],
  },
  {
    group: 'Frameworks & Tools',
    items: ['React', 'Node.js', 'Express', 'Spring Boot', 'WebSockets', 'Redis', 'PostgreSQL', 'MySQL', 'Git', 'CI/CD Pipelines'],
  },
  {
    group: 'Cloud & DevOps',
    items: ['Kubernetes (EKS, AKS)', 'Docker', 'OpenTofu / Terraform', 'AWS', 'Azure', 'GitHub Actions (OIDC)', 'Kustomize', 'k6 Load Testing'],
  },
  {
    group: 'Data & Analytics',
    items: [
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'Streamlit',
      'Matplotlib',
      'Collaborative Filtering',
      'Matrix Factorization',
      'Information Retrieval',
      'Statistical Analysis',
    ],
  },
  {
    group: 'Concepts',
    items: [
      'Data Structures & Algorithms',
      'OOP',
      'System Design',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
      'SDLC',
      'Agile / Scrum',
    ],
  },
];

export const expertise = [
  {
    name: 'Backend & APIs',
    desc: 'REST services in Node.js and Express over MongoDB and PostgreSQL, covering schema modelling, query optimisation and API contracts that survive real traffic.',
  },
  {
    name: 'Real-Time Systems',
    desc: 'WebSocket and Socket.io layers streaming robot telemetry and live driver location, tuned for sub-200ms propagation across fleets and ride flows.',
  },
  {
    name: 'Machine Learning',
    desc: 'Recommender systems, matrix factorisation and time-series forecasting, implemented from first principles and evaluated leakage-free.',
  },
  {
    name: 'Full-Stack Delivery',
    desc: 'React front-ends wired to backends I own, shipped end-to-end with GitHub CI/CD onto Vercel and Render with train-at-build pipelines.',
  },
  {
    name: 'Cloud & Infrastructure',
    desc: 'Multi-cloud Kubernetes on AWS EKS and Azure AKS, provisioned from code with OpenTofu and deployed by GitHub Actions over OIDC, with DNS failover measured in seconds.',
  },
  {
    name: 'Systems & Open Source',
    desc: 'Reading and fixing library internals in Python, Rust and C++, with merged fixes in Lance, pandas, statsmodels, sktime, pytorch-forecasting, tslearn and more.',
  },
];

export type Project = {
  name: string;
  category: string;
  blurb: string;
  metrics: string[];
  live: string;
  liveLabel?: string;
  repo: string;
  col1: [string, string];
  col2: string;
};

export const projects: Project[] = [
  {
    name: 'TrackFlow',
    category: 'Cloud / Full-Stack',
    blurb:
      'A Jira-style ticket tracker (React, Spring Boot, MySQL) that ran on AWS and Azure at the same time: four Kubernetes clusters in four regions behind one URL with automatic DNS failover, built entirely from code with OpenTofu and GitHub Actions. A one-click Deployment Portal provisions a new isolated environment in about three minutes.',
    metrics: ['4 clusters, 2 clouds', '38s regional / 45s cross-cloud failover', '93% backend coverage', '0 stored cloud keys (OIDC)'],
    live: 'https://github.com/Chetansahney/multicloud-tms#results',
    liveLabel: 'Case Study',
    repo: 'https://github.com/Chetansahney/multicloud-tms',
    col1: ['/projects/tf-1.jpg', '/projects/tf-2.jpg'],
    col2: '/projects/tf-3.jpg',
  },
  {
    name: 'RetailRadar',
    category: 'Machine Learning',
    blurb:
      'A hybrid recommendation engine over hundreds of thousands of real e-commerce transactions. Confidence-weighted ALS matrix factorisation written from scratch with closed-form alternating least squares, blended with item-item collaborative filtering and TF-IDF content models for cold-start coverage.',
    metrics: ['+113% NDCG@10', 'Real transaction data', 'Multiple REST endpoints', 'FastAPI on Render'],
    live: 'https://retail-radar-zrv6.onrender.com/',
    repo: 'https://github.com/Chetansahney/RetailRadar',
    col1: ['/projects/rr-1.jpg', '/projects/rr-2.jpg'],
    col2: '/projects/rr-3.jpg',
  },
  {
    name: 'SwiftRide',
    category: 'Full-Stack',
    blurb:
      'A ride-hailing platform owned end-to-end. Socket.io real-time layer for live driver location and OTP-verified trip initiation, Google Maps Distance Matrix for geospatial matching and dynamic fares, JWT auth with role-based access across rider and captain flows.',
    metrics: ['Sub-200ms events', 'Google Maps APIs', 'JWT + RBAC', 'Vercel / Render / Atlas'],
    live: 'https://swiftride-red.vercel.app/',
    repo: 'https://github.com/Chetansahney/SwiftRide',
    col1: ['/projects/sw-1.png', '/projects/sw-2.png'],
    col2: '/projects/sw-3.png',
  },
  {
    name: 'Graphite',
    category: 'Google Summer of Code 2026',
    blurb:
      'My Google Summer of Code 2026 project. Graphite is a Rust and WebAssembly 2D content-creation suite, and I work on its editor internals. A Marching Ants selection algorithm implemented from first principles, 30% better allocation efficiency after memory profiling, and 40% wider regression coverage in CI.',
    metrics: ['GSoC 2026', 'Marching Ants from scratch', '+30% allocation efficiency', '+40% CI coverage', 'Rust to Wasm'],
    live: 'https://graphite.rs/',
    repo: 'https://github.com/GraphiteEditor/Graphite',
    col1: ['/projects/gr-1.jpg', '/projects/gr-3.jpg'],
    col2: '/projects/gr-2.jpg',
  },
];

export const achievements = [
  {
    logo: '/logos/amazon.png',
    pad: 'p-2.5',
    label: 'Amazon ML Summer School 2026',
    note: 'Selected for a highly competitive program for top ML talent, with industry-mentored coursework in machine learning, deep learning and applied data science.',
  },
  {
    logo: '/logos/cern-hsf.png',
    pad: 'p-2',
    label: 'Merged upstream in open source',
    note: '17 pull requests merged across Lance, pandas, statsmodels, sktime, pytorch-forecasting, tslearn, category_encoders and HoloViews, with more in review at Apache Arrow, DataFusion and CPython.',
  },
];

/* Competitive programming: one card per platform, each linking to the profile */
export const platforms = [
  {
    logo: '/logos/codeforces.svg',
    pad: 'p-3',
    name: 'Codeforces',
    rank: 'Specialist',
    note: 'Specialist rating band (1400+), earned across rated contests.',
    handle: 'Tango0407',
    href: links.codeforces,
  },
  {
    logo: '/logos/codechef.svg',
    pad: 'p-2.5',
    name: 'CodeChef',
    rank: '3 Star',
    note: 'Three-star rated, competing in Division contests.',
    handle: 'tango2712',
    href: links.codechef,
  },
  {
    logo: '/logos/leetcode.svg',
    pad: 'p-3',
    name: 'LeetCode',
    rank: '400+',
    note: 'Problems solved across data structures, algorithms and system-design patterns.',
    handle: 'Chetans0407',
    href: links.leetcode,
  },
  {
    logo: '/logos/kaggle.svg',
    pad: 'p-1.5',
    name: 'Kaggle',
    rank: 'Silver',
    note: 'Silver-medal ranked competitor on applied machine-learning competitions.',
    handle: 'chetansahney',
    href: links.kaggle,
  },
];

export const contestNote =
  'Ranked 2,123 of 30,000+ in CodeCraft 2026, top 8% of the field.';

export const stats = [
  { value: '8.86', label: 'CGPA, Maths & Computing at BIT Mesra' },
  { value: '17', label: 'Pull requests merged across 8 open-source projects' },
  { value: 'GSoC', label: 'Contributor in 2025 and 2026' },
  { value: '38s', label: 'Regional failover across 4 Kubernetes clusters' },
];

/* Open source: merged upstream pull requests, newest first. Refresh with
   gh search prs --author Chetansahney --merged */
export type Contribution = { repo: string; title: string; href: string; date: string };

/* Display name and homepage for each upstream project */
export const projectInfo: Record<string, { name: string; href: string }> = {
  'lance-format/lance': { name: 'Lance', href: 'https://github.com/lance-format/lance' },
  'statsmodels/statsmodels': { name: 'statsmodels', href: 'https://github.com/statsmodels/statsmodels' },
  'sktime/sktime': { name: 'sktime', href: 'https://github.com/sktime/sktime' },
  'pandas-dev/pandas': { name: 'pandas', href: 'https://github.com/pandas-dev/pandas' },
  'sktime/pytorch-forecasting': { name: 'pytorch-forecasting', href: 'https://github.com/sktime/pytorch-forecasting' },
  'tslearn-team/tslearn': { name: 'tslearn', href: 'https://github.com/tslearn-team/tslearn' },
  'scikit-learn-contrib/category_encoders': { name: 'category_encoders', href: 'https://github.com/scikit-learn-contrib/category_encoders' },
  'holoviz/holoviews': { name: 'HoloViews', href: 'https://github.com/holoviz/holoviews' },
};

export const merged: Contribution[] = [
  { repo: 'lance-format/lance', title: 'Reject null take indices with a clear error', href: 'https://github.com/lance-format/lance/pull/11941', date: 'Dec 2026' },
  { repo: 'lance-format/lance', title: 'Reject negative scanner batch and buffer sizes', href: 'https://github.com/lance-format/lance/pull/11940', date: 'Dec 2026' },
  { repo: 'lance-format/lance', title: 'Raise ValueError for out-of-range write options', href: 'https://github.com/lance-format/lance/pull/11939', date: 'Dec 2026' },
  { repo: 'lance-format/lance', title: 'Raise ValueError for negative version numbers', href: 'https://github.com/lance-format/lance/pull/11938', date: 'Dec 2026' },
  { repo: 'lance-format/lance', title: 'Fix create_scalar_index validation errors', href: 'https://github.com/lance-format/lance/pull/11937', date: 'Dec 2026' },
  { repo: 'lance-format/lance', title: 'Reject negative take indices with a clear error', href: 'https://github.com/lance-format/lance/pull/11885', date: 'Dec 2026' },
  { repo: 'lance-format/lance', title: 'Apply write_dataset schema to Arrow inputs', href: 'https://github.com/lance-format/lance/pull/11875', date: 'Dec 2026' },
  { repo: 'lance-format/lance', title: 'Report out-of-bounds take indices clearly', href: 'https://github.com/lance-format/lance/pull/11705', date: 'Dec 2026' },
  { repo: 'tslearn-team/tslearn', title: 'Z-normalize the input in KShape.fit, as predict does', href: 'https://github.com/tslearn-team/tslearn/pull/807', date: 'Nov 2026' },
  { repo: 'scikit-learn-contrib/category_encoders', title: 'Fix SummaryEncoder missing set_output', href: 'https://github.com/scikit-learn-contrib/category_encoders/pull/562', date: 'Nov 2026' },
  { repo: 'statsmodels/statsmodels', title: 'Return zero from the tricube kernel outside [-1, 1]', href: 'https://github.com/statsmodels/statsmodels/pull/10547', date: 'Oct 2026' },
  { repo: 'pandas-dev/pandas', title: 'infer_freq did not infer semi-monthly frequencies', href: 'https://github.com/pandas-dev/pandas/pull/69464', date: 'Oct 2026' },
  { repo: 'sktime/pytorch-forecasting', title: 'Fix tslib v2 static categorical/continuous feature mix-up', href: 'https://github.com/sktime/pytorch-forecasting/pull/2262', date: 'Oct 2026' },
  { repo: 'statsmodels/statsmodels', title: 'Use chi2.sf for contingency table p-values', href: 'https://github.com/statsmodels/statsmodels/pull/10276', date: 'Sep 2026' },
  { repo: 'sktime/sktime', title: 'Fix PeakTimeFeature on panel and hierarchical input', href: 'https://github.com/sktime/sktime/pull/10919', date: 'Sep 2026' },
  { repo: 'sktime/sktime', title: 'Chronos2 truncation axis fix with a regression test', href: 'https://github.com/sktime/sktime/pull/9955', date: 'Apr 2026' },
  { repo: 'holoviz/holoviews', title: 'Check for zero height in get_aspect to prevent ZeroDivisionError', href: 'https://github.com/holoviz/holoviews/pull/6779', date: 'Jan 2026' },
];

/* Projects with open pull requests in review */
export const inReview = [
  'Apache Arrow',
  'Apache DataFusion',
  'CPython',
  'OpenVINO',
  'pandas',
  'sktime',
  'pytorch-forecasting',
  'skpro',
  'Lance',
  'Nixtla utilsforecast',
  'feature_engine',
];

export const contributionsLink =
  'https://github.com/pulls?q=is%3Apr+author%3AChetansahney+is%3Amerged+-user%3AChetansahney';
