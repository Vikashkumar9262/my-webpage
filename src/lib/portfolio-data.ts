export const categories = ['Software Engineering', 'AI & ML', 'Data & Quant', 'Salesforce', 'Healthcare AI'] as const;
export type Category = typeof categories[number];
export type Project = {
  title: string;
  categories: Category[];
  description: string;
  highlight: string;
  techStack: string[];
  githubUrl: string;
};
const github = 'https://github.com/Vikashkumar9262/';

export const projects: Project[] = [
  {
    title: 'MediVision AI',
    categories: ['Healthcare AI', 'AI & ML', 'Software Engineering'],
    description: 'Local-first multimodal medical research assistant with document OCR, persistent library retrieval, local language models and evidence-linked responses.',
    highlight: '38 passing V4 tests documented; hybrid semantic and lexical retrieval, retrieval evaluation and optional PyTorch research adapters. Research only.',
    techStack: ['Python', 'FastAPI', 'Ollama', 'RAG', 'SQLite', 'OCR', 'PyTorch', 'NumPy', 'Pytest'],
    githubUrl: github + 'medivision-ai',
  },
  {
    title: 'MediCompare AI',
    categories: ['Healthcare AI', 'Software Engineering', 'Data & Quant'],
    description: 'Medicine catalogue and price intelligence prototype with ingredient, strength and dosage-form matching, OCR and comparison of dated price observations.',
    highlight: 'Strict formulation matching, review gates and source provenance. Not a medicine substitution or prescribing system.',
    techStack: ['Python', 'FastAPI', 'React', 'SQL', 'PostgreSQL', 'OCR', 'Docker', 'Redis', 'Celery'],
    githubUrl: github + 'medicompare-ai',
  },
  {
    title: 'TB-Screen AI',
    categories: ['Healthcare AI', 'AI & ML'],
    description: 'Chest X-ray research workbench for reproducible model training, cross-site evaluation, domain shift analysis and explainability.',
    highlight: '800 validated research images; ResNet-18 external ROC-AUC 0.8336. External sensitivity declined to 63.79%. Research only, not clinically validated.',
    techStack: ['Python', 'PyTorch', 'ResNet-18', 'CNN', 'Grad-CAM', 'FastAPI', 'Streamlit', 'scikit-learn'],
    githubUrl: github + '-tb-screen-ai',
  },
  {
    title: 'JARVIS Local AI',
    categories: ['AI & ML', 'Software Engineering'],
    description: 'Local-first voice assistant with a browser dashboard, document RAG with citations, interchangeable local models and controlled desktop automation.',
    highlight: 'Automated tests with mocked services; approval-gated Gmail replies and allowlisted tools.',
    techStack: ['Python', 'FastAPI', 'JavaScript', 'LangChain', 'LangGraph', 'Ollama', 'SQLite', 'Pytest'],
    githubUrl: github + 'jarvis-local-ai',
  },
  {
    title: 'Salesforce CRM & Service Automation',
    categories: ['Salesforce', 'Software Engineering'],
    description: 'Salesforce-native Case management, SLA tracking, high-priority follow-up tasks, secure search and a Lightning dashboard.',
    highlight: '100% org-wide Apex coverage in the development org; 3/3 tests passed; 200-record bulk test; 3 active Flows.',
    techStack: ['Salesforce', 'Apex', 'LWC', 'SOQL', 'SOSL', 'Flow', 'Salesforce CLI'],
    githubUrl: github + 'salesforce-service-automation',
  },
  {
    title: 'ContentFlow AI',
    categories: ['Software Engineering', 'AI & ML'],
    description: 'Full-stack content management platform with brand templates, document migration, digital assets, role-based approvals and AI-assisted publishing.',
    highlight: 'Audit history, sanitization, quality checks, integration tests and CI configuration.',
    techStack: ['React', 'FastAPI', 'PostgreSQL', 'Python', 'Docker', 'Pytest', 'GitHub Actions'],
    githubUrl: github + 'contentflow-ai',
  },
  {
    title: 'CampaignFlow AI',
    categories: ['Software Engineering', 'Data & Quant'],
    description: 'Marketing automation application with CSV customer import, consent-aware segmentation, personalized templates, scheduling and analytics.',
    highlight: 'Celery/Redis background processing; campaign delivery and engagement are simulated.',
    techStack: ['React', 'FastAPI', 'SQL', 'PostgreSQL', 'Celery', 'Redis', 'Docker'],
    githubUrl: github + 'campaignflow-ai',
  },
  {
    title: 'DealScope AI',
    categories: ['AI & ML', 'Data & Quant', 'Software Engineering'],
    description: 'Financial transactions intelligence MVP with SEC EDGAR document ingestion, structured extraction, evidence validation and analyst review.',
    highlight: 'Human review, audit history, search and CSV/Excel export; example transactions are fictional.',
    techStack: ['React', 'FastAPI', 'SQLite', 'PostgreSQL', 'LLM APIs', 'Pytest'],
    githubUrl: github + 'dealscope-ai',
  },
  {
    title: 'Candlestick AI',
    categories: ['AI & ML', 'Data & Quant'],
    description: '1D CNN for six candlestick pattern classes with chronological evaluation and transaction-cost-aware backtesting.',
    highlight: '63.92% final holdout classification accuracy as documented in the repository; tested strategy did not beat buy-and-hold.',
    techStack: ['PyTorch', 'Python', 'CNN', 'Pandas', 'Time Series', 'Backtesting'],
    githubUrl: github + 'candlestick-ai',
  },
  {
    title: 'Quant Forecasting Terminal',
    categories: ['Data & Quant', 'AI & ML', 'Software Engineering'],
    description: 'Financial analytics dashboard comparing autoregression, linear regression and LSTM forecasts, with CSV preprocessing and visualization.',
    highlight: 'IQR outlier analysis, seasonal decomposition and multivariate correlation heatmaps.',
    techStack: ['React', 'FastAPI', 'TensorFlow', 'Statsmodels', 'Pandas', 'NumPy', 'Recharts'],
    githubUrl: github + 'quant-forecasting-terminal',
  },
  {
    title: 'Supply Chain & Inventory Decision Analytics',
    categories: ['Data & Quant'],
    description: 'Demand forecasting, safety stock, reorder points, supplier performance and replenishment analysis using synthetic operational data.',
    highlight: 'Five-year synthetic dataset spanning 50 products, 5 warehouses and 10 suppliers, as documented in the repository.',
    techStack: ['Python', 'SQL', 'Power BI', 'SARIMA', 'Pandas', 'Statsmodels'],
    githubUrl: github + 'supply-chain-decision-analytics',
  },
  {
    title: 'Predictive Quant Engine',
    categories: ['Data & Quant', 'AI & ML', 'Software Engineering'],
    description: 'Trading simulation with a matching engine, synthetic market activity, real-time order book and quantitative analysis.',
    highlight: 'WebSocket dashboard, LSTM forecasting, Monte Carlo risk simulation and VAR analysis; not live trading.',
    techStack: ['Next.js', 'FastAPI', 'WebSockets', 'SQLAlchemy', 'SQLite', 'TensorFlow'],
    githubUrl: github + 'predictive-quant-engine',
  },
  {
    title: 'MarketGPT',
    categories: ['AI & ML', 'Data & Quant', 'Software Engineering'],
    description: 'Experimental transformer-based quantitative forecasting and financial data visualization terminal.',
    highlight: 'Custom Mini-GPT architecture and statistical telemetry.',
    techStack: ['Python', 'PyTorch', 'Transformers', 'FastAPI', 'Next.js', 'TypeScript'],
    githubUrl: github + 'Quant-Terminal',
  },
  {
    title: 'BankNifty Analytics',
    categories: ['Data & Quant', 'Software Engineering'],
    description: 'Financial analytics application with technical indicators, chart visualization and a Python API backend.',
    highlight: 'Interactive financial analysis dashboard.',
    techStack: ['React', 'Python', 'FastAPI', 'JavaScript', 'Data Visualization'],
    githubUrl: github + 'Stock-banknifty_analytics',
  },
  {
    title: 'TradeAI',
    categories: ['Software Engineering', 'Data & Quant'],
    description: 'Mobile trading application prototype combining portfolio views, market analytics and investment interface experiments.',
    highlight: 'Flutter mobile application and financial analytics interface; not verified live brokerage execution.',
    techStack: ['Flutter', 'Dart', 'Supabase', 'REST APIs'],
    githubUrl: github + 'TradeAI',
  },
  {
    title: 'AiTrade',
    categories: ['AI & ML', 'Software Engineering', 'Data & Quant'],
    description: 'Experimental AI-assisted financial analysis interface with market search, charting and simulated model predictions.',
    highlight: 'Financial AI interface prototype, not investment advice.',
    techStack: ['Next.js', 'TypeScript', 'React', 'Firebase', 'Generative AI'],
    githubUrl: github + 'AiTrade',
  },
  {
    title: 'Khushboo Frames',
    categories: ['Software Engineering'],
    description: 'E-commerce application prototype for browsing custom photo frames, shopping carts and checkout interfaces.',
    highlight: 'Responsive component-based storefront.',
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    githubUrl: github + 'studio',
  },
];

export const skillGroups = [
  { title: 'Healthcare AI & Computer Vision', skills: ['OpenCV (learning)', 'PyTorch', 'ResNet', 'Grad-CAM', 'OCR', 'Document Processing', 'Cross-site Evaluation', 'Domain Shift', 'Retrieval Evaluation'] },
  { title: 'Languages & Web', skills: ['Python', 'JavaScript', 'TypeScript', 'SQL', 'HTML', 'CSS', 'React', 'Next.js', 'Vite'] },
  { title: 'Backend & Databases', skills: ['FastAPI', 'Django', 'REST APIs', 'WebSockets', 'PostgreSQL', 'SQLite', 'SQLAlchemy', 'Celery', 'Redis'] },
  { title: 'Machine Learning', skills: ['PyTorch', 'TensorFlow / Keras', 'scikit-learn', 'XGBoost', 'CNN', 'LSTM', 'Model Evaluation'] },
  { title: 'Generative AI', skills: ['LangChain', 'LangGraph', 'Ollama', 'RAG', 'Hybrid Retrieval', 'BM25', 'Embeddings', 'LLM APIs', 'Prompt Engineering'] },
  { title: 'Data & Quant Analytics', skills: ['Pandas', 'NumPy', 'Statsmodels', 'Power BI', 'Excel', 'Time Series', 'Forecasting', 'Backtesting'] },
  { title: 'Salesforce', skills: ['Apex', 'Apex Triggers', 'LWC', 'SOQL', 'SOSL', 'Salesforce Flow', 'Permission Sets', 'Field-Level Security', 'Reports & Dashboards', 'Agentforce (configuration exposure)'] },
  { title: 'Testing & DevOps', skills: ['Git', 'GitHub', 'Docker', 'Docker Compose', 'Pytest', 'Apex Unit Tests', 'GitHub Actions', 'Salesforce CLI'] },
];
