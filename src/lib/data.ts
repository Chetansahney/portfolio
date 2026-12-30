export const profile = {
  name: 'Chetan Sahney',
  first: 'chetan',
  role: 'Software Engineer',
  tagline:
    'a software engineer building real-time backends, ml systems and open-source internals',
  location: 'Delhi, India',
  email: 'chetansahney19@gmail.com',
  about:
    'I build software systems. The backends, real-time layers, cloud infrastructure and data pipelines that products actually run on. Services for autonomous robot fleets, a ticket tracker running across AWS and Azure with automatic failover, and bug fixes merged into the Kubernetes Python client, pandas, Lance and projects from Microsoft, Apache and AWS. Mathematics and Computing at BIT Mesra. If it has to hold up under load, I want to be the one who built it.',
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
    company: 'sktime',
    logo: '/logos/sktime.png',
    logoPad: 'p-7 sm:p-8',
    title: 'Open Source Contributor, Python Data & ML',
    place: 'Remote',
    period: '2025 to Present',
    stack: ['Python', 'Rust', 'C++', 'pandas', 'PyTorch', 'pytest'],
    bullets: [
      'Fixed bugs in sktime and pytorch-forecasting: Chronos2 truncation, PeakTimeFeature on panel and hierarchical data, and a static categorical/continuous feature mix-up in the tslib v2 pipeline, each with regression tests.',
      'Merged fixes upstream in the Kubernetes Python client, pandas, Lance, statsmodels, PyIceberg, Microsoft FLAML and AWS LLRT, from a paging loop that never ended to a wrong chi-square p-value.',
      'More in review at Apache Arrow (C++ kernels), Redis clients, CPython, OpenVINO, Ray and skpro.',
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
    desc: 'Reading and fixing library internals in Python, Rust and C++, with merged fixes in the Kubernetes Python client, pandas, Lance, PyIceberg, AWS LLRT, FLAML, sktime and more.',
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
    name: 'Kubernetes Python Client',
    category: 'Open Source / Cloud',
    blurb:
      'Six bug fixes merged into the official Python client for Kubernetes. They cover a paging loop that never ended, watches that resumed from another stream\'s position, manifests that failed to load because their kind contains "List", and resource lookups that failed on clusters serving two resources of the same kind.',
    metrics: ['6 merged fixes', 'Official Kubernetes client', 'Sync + asyncio', 'Regression tests with every fix'],
    live: 'https://github.com/kubernetes-client/python/pulls?q=is%3Apr+author%3AChetansahney+is%3Amerged',
    liveLabel: 'Merged PRs',
    repo: 'https://github.com/kubernetes-client/python',
    col1: ['/projects/k8s-1.png', '/projects/k8s-2.png'],
    col2: '/projects/k8s-3.png',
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
    note: 'Pull requests merged across Kubernetes, Microsoft, Apache, AWS, Uber and Netflix projects, plus pandas, Lance, statsmodels and sktime, with more in review at Apache Arrow, Redis and CPython.',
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

/* Projects with merged pull requests; the page replaces it with the live count */
export const mergedProjects = 32;

/* A null value shows the number of merged projects */
export const stats = [
  { value: '8.86', label: 'CGPA, Maths & Computing at BIT Mesra' },
  { value: null, label: 'Open-source projects with merged pull requests' },
  { value: 'GSoC', label: 'Contributor in 2025 and 2026' },
  { value: '38s', label: 'Regional failover across 4 Kubernetes clusters' },
];

/* Open source: merged upstream pull requests, grouped by organisation,
   best-known names first. The page gets live counts from /api/oss (src/lib/useOss.ts);
   these are the fallback, and the highlights are always used. Check with
   gh search prs --author Chetansahney --merged */
export type OrgContributions = {
  name: string;
  count: number;
  repos: string[];
  highlights: { title: string; href: string }[];
};

export const contributions: OrgContributions[] = [
  {
    name: 'Kubernetes',
    count: 6,
    repos: ['kubernetes-client/python'],
    highlights: [
      { title: 'Python client: stop a paging loop that never ended', href: 'https://github.com/kubernetes-client/python/pull/2902' },
      { title: 'Python client: fix deepcopy of dynamic client objects', href: 'https://github.com/kubernetes-client/python/pull/2900' },
    ],
  },
  {
    name: 'Microsoft',
    count: 35,
    repos: ['microsoft/msticpy', 'microsoft/FLAML', 'microsoft/SkillOpt', 'microsoft/tgrep', 'microsoft/typespec', 'microsoft/garnet', 'microsoft/PyRIT', 'microsoft/debugpy'],
    highlights: [
      { title: 'FLAML: pick an AutoML model that meets the metric constraints', href: 'https://github.com/microsoft/FLAML/pull/1714' },
      { title: 'Garnet: keep the expiration on in-place updates', href: 'https://github.com/microsoft/garnet/pull/2528' },
    ],
  },
  {
    name: 'AWS',
    count: 8,
    repos: ['awslabs/llrt', 'aws-cloudformation/cfn-lint', 'aws/aws-cdk-cli'],
    highlights: [
      { title: 'LLRT: follow the spec for toJSON in JSON.stringify', href: 'https://github.com/awslabs/llrt/pull/2033' },
      { title: 'CDK CLI: watch files outside the project directory', href: 'https://github.com/aws/aws-cdk-cli/pull/2306' },
    ],
  },
  {
    name: 'Apache',
    count: 16,
    repos: ['apache/paimon-rust', 'apache/sedona-db', 'apache/iceberg-python', 'apache/hudi-rs'],
    highlights: [
      { title: 'PyIceberg: fix nanosecond precision loss in times', href: 'https://github.com/apache/iceberg-python/pull/5066' },
      { title: 'Paimon Rust: enforce filters on BOOLEAN partitions', href: 'https://github.com/apache/paimon-rust/pull/1906' },
    ],
  },
  {
    name: 'Netflix',
    count: 2,
    repos: ['Netflix/sureal'],
    highlights: [
      { title: 'Sureal: support missing votes in LeastSquaresModel', href: 'https://github.com/Netflix/sureal/pull/71' },
      { title: 'Sureal: make written datasets with missing votes readable', href: 'https://github.com/Netflix/sureal/pull/72' },
    ],
  },
  {
    name: 'Uber',
    count: 2,
    repos: ['uber/h3-js', 'uber/causalml'],
    highlights: [
      { title: 'CausalML: avoid integer overflow in the F and LR filters', href: 'https://github.com/uber/causalml/pull/1300' },
    ],
  },
  {
    name: 'pandas',
    count: 2,
    repos: ['pandas-dev/pandas'],
    highlights: [
      { title: 'Fix timedelta_range losing precision far from zero', href: 'https://github.com/pandas-dev/pandas/pull/72501' },
      { title: 'Infer semi-monthly frequencies in infer_freq', href: 'https://github.com/pandas-dev/pandas/pull/69464' },
    ],
  },
  {
    name: 'Lance',
    count: 13,
    repos: ['lance-format/lance'],
    highlights: [
      { title: 'Apply the write_dataset schema to Arrow inputs', href: 'https://github.com/lance-format/lance/pull/11875' },
      { title: 'Report out-of-bounds take indices clearly', href: 'https://github.com/lance-format/lance/pull/11705' },
    ],
  },
  {
    name: 'statsmodels',
    count: 2,
    repos: ['statsmodels/statsmodels'],
    highlights: [
      { title: 'Use chi2.sf for contingency table p-values', href: 'https://github.com/statsmodels/statsmodels/pull/10276' },
      { title: 'Return zero from the tricube kernel outside [-1, 1]', href: 'https://github.com/statsmodels/statsmodels/pull/10547' },
    ],
  },
  {
    name: 'sktime',
    count: 3,
    repos: ['sktime/sktime', 'sktime/pytorch-forecasting'],
    highlights: [
      { title: 'Fix PeakTimeFeature on panel and hierarchical input', href: 'https://github.com/sktime/sktime/pull/10919' },
      { title: 'pytorch-forecasting: fix tslib v2 feature mix-up', href: 'https://github.com/sktime/pytorch-forecasting/pull/2262' },
    ],
  },
  {
    name: 'PyMC',
    count: 1,
    repos: ['pymc-devs/pytensor'],
    highlights: [
      { title: 'PyTensor: fix wrong simplification of arccosh(cosh(x))', href: 'https://github.com/pymc-devs/pytensor/pull/2810' },
    ],
  },
  {
    name: 'scikit-learn-contrib',
    count: 1,
    repos: ['scikit-learn-contrib/category_encoders'],
    highlights: [
      { title: 'category_encoders: fix SummaryEncoder missing set_output', href: 'https://github.com/scikit-learn-contrib/category_encoders/pull/562' },
    ],
  },
];

/* Smaller sets of merged fixes, shown as chips */
export const alsoMerged = [
  { name: 'mpmath', repo: 'mpmath/mpmath' },
  { name: 'cftime', repo: 'Unidata/cftime' },
  { name: 'PreliZ', repo: 'arviz-devs/preliz' },
  { name: 'HoloViews', repo: 'holoviz/holoviews' },
  { name: 'tslearn', repo: 'tslearn-team/tslearn' },
  { name: 'lmfit', repo: 'lmfit/lmfit-py' },
];

/* Projects with open pull requests in review */
export const inReview = [
  'Google Cloud',
  'DeepMind Optax',
  'Meta Yoga',
  'Meta Prophet',
  'NVIDIA',
  'Redis',
  'Spotify Luigi',
  'Slack',
  'Twilio',
  'Tableau',
  'ClickHouse',
  'Apache Arrow',
  'CPython',
  'Svelte',
  'Ant Design',
  'Ray',
  'OpenVINO',
  'SciPy',
  'Jenkins',
  'Ceph',
];

/* Search, not /pulls: that page needs a GitHub login */
export const mergedPrsUrl = (repos: string[] = []) =>
  'https://github.com/search?type=pullrequests&q=' +
  encodeURIComponent(
    ['is:pr is:merged author:Chetansahney', ...(repos.length ? repos.map((r) => `repo:${r}`) : ['-user:Chetansahney'])].join(' '),
  );
