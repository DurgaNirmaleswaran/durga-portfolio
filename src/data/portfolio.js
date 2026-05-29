export const site = {
  name: 'Durga Nirmaleswaran',
  title: 'Durga Nirmaleswaran | AI/ML, NLP & Data Visualization Portfolio',
  description:
    'MS Computer Science student at UMass Amherst building AI/ML, NLP/RAG, data visualization, research engineering, and applied machine learning evaluation systems.',
  email: 'dnirmaleswar@umass.edu',
  location: 'New Jersey, United States',
  linkedin: 'https://www.linkedin.com/in/durga-nirmaleswaran',
  github: '',
  resume: '/resume.pdf',
}

export const navItems = [
  'About',
  'Experience',
  'Research',
  'Projects',
  'Skills',
  'Publications',
  'Contact',
]

export const stats = [
  { value: '3.8', label: 'MS CS GPA' },
  { value: '225+', label: 'ML students supported' },
  { value: '637K+', label: 'rideshare quotes analyzed' },
  { value: '11', label: 'AI, data, research projects' },
]

export const proofPoints = [
  'AI/ML + NLP systems',
  'Real-data evaluation',
  'Research engineering',
  'Interactive visual systems',
]

export const experiences = [
  {
    role: 'Teaching Assistant, Machine Learning',
    org: 'UMass Amherst',
    summary:
      'Supported 225+ graduate and undergraduate students in applying machine learning concepts through structured problem-solving, debugging support, and technical feedback.',
    highlights: [
      'Reviewed submissions for reproducibility, correctness, and required outputs.',
      'Coordinated fair evaluation and regrade workflows with course staff.',
    ],
    tags: ['Machine Learning', 'Python', 'Model Evaluation', 'Debugging', 'Technical Feedback'],
  },
  {
    role: 'Research Assistant',
    org: 'HCI-VIS Lab, UMass Amherst',
    summary: 'Built an AI-driven semantic recovery pipeline for deployed D3/SVG web-based charts.',
    highlights: [
      'Worked on Semantic SVG to make deployed charts more accessible and interpretable.',
      'Combined JavaScript, D3.js, SVG, NLP, multimodal LLMs, HCI, and visualization research.',
    ],
    tags: ['JavaScript', 'D3.js', 'SVG', 'NLP', 'Multimodal LLMs', 'HCI', 'Data Visualization'],
  },
  {
    role: 'Research Assistant',
    org: 'SIMS Lab, UMass Amherst & University College Dublin',
    summary: 'Built a large-scale data pipeline to collect, standardize, and analyze X/Twitter data.',
    highlights: [
      'Standardized raw social media data into consistent JSON structures for downstream analysis.',
      'Supported studies of content patterns, engagement signals, and reproducible data processing.',
    ],
    tags: ['Data Engineering', 'JSON', 'Statistical Analysis', 'Feature Engineering', 'Large-Scale Data Processing'],
  },
  {
    role: 'Graduate Student Intern',
    org: 'The Art(e)facts Project, UMass Amherst',
    summary: 'Worked on an Environmental Humanities initiative examining the material footprint behind AI infrastructure.',
    highlights: [
      'Turned broad research goals into timelines, priorities, and progress updates.',
      'Mentored undergraduate research and coordinated project direction with faculty PIs.',
    ],
    tags: ['Research', 'Project Coordination', 'AI Infrastructure', 'Sustainability', 'Communication'],
  },
  {
    role: 'Web Developer Intern',
    org: 'Ideassions Technology Solutions',
    summary: 'Built responsive front-end components for a hotel booking web application.',
    highlights: [
      'Collaborated with a 4-member team across interface and booking-flow improvements.',
      'Improved usability, responsiveness, and front-end flow consistency.',
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'Front-End Development', 'Responsive Design', 'UI/UX'],
  },
]

export const research = [
  {
    title: 'AI-enabled semantic recovery of deployed SVG charts',
    description:
      'Recovering semantic structure from deployed D3/SVG charts so visualizations can be interpreted, queried, and made more accessible after publication.',
    focus: ['Semantic SVG', 'D3.js', 'SVG parsing', 'HCI', 'Multimodal LLMs'],
    signal: 'Visualization semantics',
  },
  {
    title: 'RAG-based claim verification',
    description:
      'Combining retrieval, evidence extraction, few-shot prompting, and evaluation to classify claims with stronger grounding and clearer error analysis.',
    focus: ['RAG', 'FAISS', 'Sentence-BERT', 'Few-shot ICL', 'Evidence evaluation'],
    signal: 'Grounded NLP systems',
  },
  {
    title: 'Sentiment analysis with NLP and transformer models',
    description:
      'Studying how classical NLP features and transformer models capture customer opinion patterns in product-review data.',
    focus: ['NLTK', 'VADER', 'RoBERTa', 'Transformers', 'Opinion mining'],
    signal: 'Applied NLP',
  },
  {
    title: 'Image captioning with deep learning',
    description:
      'Building vision-language systems that translate image features into natural-language descriptions using CNN-RNN style architectures.',
    focus: ['CNNs', 'RNNs', 'Computer vision', 'Caption generation', 'Deep learning'],
    signal: 'Vision-language modeling',
  },
  {
    title: 'Large-scale social media data pipelines',
    description:
      'Designing structured pipelines for collecting, standardizing, and analyzing X/Twitter data for content and engagement studies.',
    focus: ['Data pipelines', 'JSON', 'Feature engineering', 'Statistical analysis', 'Reproducibility'],
    signal: 'Research data systems',
  },
  {
    title: 'AI infrastructure and material footprint research',
    description:
      'Examining AI as a physical system shaped by minerals, energy, data centers, infrastructure, extraction, and waste.',
    focus: ['AI infrastructure', 'Sustainability', 'Critical minerals', 'Environmental humanities', 'Research communication'],
    signal: 'AI + material systems',
  },
]

export const projectCategories = [
  'All',
  'AI / NLP',
  'Data Visualization',
  'Machine Learning',
  'Data Analytics',
  'Systems',
  'Bioinformatics',
]

export const projects = [
  {
    title: 'RAG-Based Claim Verification System',
    category: 'AI / NLP',
    filterCategory: 'AI / NLP',
    description:
      'Built an evidence-grounded RAG pipeline using Sentence-BERT, FAISS, and LLM prompting to classify claims across four verification labels.',
    highlights: [
      'Led few-shot ICL classification and evaluation on the Averitec dataset.',
      'Used METEOR and Averitec scores to measure evidence quality and label consistency.',
    ],
    tags: ['Python', 'FAISS', 'Hugging Face', 'Sentence-BERT', 'GPT-4o', 'NLP', 'RAG', 'Model Evaluation'],
    visual: 'Evidence retrieval + verdict engine',
    priority: 'Featured AI system',
    github: '',
    demo: '',
  },
  {
    title: 'HCI-VIS Semantic SVG Research',
    category: 'Research / Data Visualization',
    filterCategory: 'Data Visualization',
    description:
      'Built an AI-assisted semantic recovery pipeline for deployed D3/SVG charts so visualizations can be understood after publication.',
    highlights: [
      'Worked on Semantic SVG concepts for recovering chart meaning from deployed SVGs.',
      'Combined D3.js, SVG parsing, NLP, multimodal LLMs, HCI, and visualization research.',
    ],
    tags: ['JavaScript', 'D3.js', 'SVG', 'NLP', 'Multimodal LLMs', 'HCI', 'Data Visualization'],
    visual: 'SVG chart → semantic layer',
    priority: 'Research highlight',
    github: '',
    demo: '#research',
  },
  {
    title: 'Interactive Dashboard for US Traffic Accident Trends',
    category: 'Data Visualization',
    filterCategory: 'Data Visualization',
    description:
      'Developed a D3.js dashboard for exploring accident patterns by state, severity, and road conditions.',
    highlights: [
      'Built dynamic filters, tooltips, animations, and state-level visual exploration.',
      'Designed the interface around public-safety, policy-analysis, and research questions.',
    ],
    tags: ['D3.js', 'JavaScript', 'HTML', 'CSS', 'Data Visualization', 'UI/UX'],
    visual: 'State map + severity filters',
    priority: 'Interactive system',
    github: '',
    demo: '',
  },
  {
    title: 'Rideshare Fare Prediction & Pricing Analysis',
    category: 'Data Analytics',
    filterCategory: 'Data Analytics',
    description:
      'Analyzed 637K+ Uber and Lyft ride quotes from Boston to identify the strongest drivers of ride fare variation.',
    highlights: [
      'Used regression, ANOVA, Tukey HSD, effect-size analysis, and visual exploration.',
      'Built a model explaining 92.87% of fare variation with about $2.49 average test error.',
    ],
    tags: ['R', 'Regression Analysis', 'ANOVA', 'Hypothesis Testing', 'Data Visualization'],
    visual: 'Pricing model + fare drivers',
    priority: 'Real-data analytics',
    github: '',
    demo: '',
  },
  {
    title: 'Enzyme Classification Benchmarking',
    category: 'Bioinformatics',
    filterCategory: 'Bioinformatics',
    description:
      'Compared ML and bioinformatics baselines for predicting enzyme EC classes from amino-acid sequences using DGEB.',
    highlights: [
      'Implemented Logistic Regression, Random Forest, k-mer, BLAST, PSI-BLAST, and DIAMOND baselines.',
      'Showed BLAST reached 0.565 weighted F1 in 3.3 seconds on CPU.',
    ],
    tags: ['Python', 'scikit-learn', 'BLAST', 'PSI-BLAST', 'DIAMOND', 'Bioinformatics'],
    visual: 'Protein sequence benchmark',
    priority: 'Benchmarking depth',
    github: '',
    demo: '',
  },
  {
    title: 'ML Model Comparison Project',
    category: 'Machine Learning',
    filterCategory: 'Machine Learning',
    description:
      'Implemented and compared classical ML models and neural networks from scratch across multiple tabular and image datasets.',
    highlights: [
      'Evaluated models using stratified 10-fold cross-validation, accuracy, F1, and learning curves.',
      'Tuned hyperparameters and analyzed trade-offs between accuracy, generalization, and complexity.',
    ],
    tags: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'Machine Learning', 'Cross-Validation'],
    visual: 'Model lab + evaluation curves',
    priority: 'ML fundamentals',
    github: '',
    demo: '',
  },
  {
    title: 'Automated Image Description Model',
    category: 'AI / NLP',
    filterCategory: 'AI / NLP',
    description:
      'Built an image-captioning model that generates natural-language descriptions from visual inputs.',
    highlights: [
      'Used CNN-based feature extraction to encode image content for caption generation.',
      'Trained on Flickr image-caption data to connect visual features with language output.',
    ],
    tags: ['Python', 'TensorFlow', 'PyTorch', 'CNNs', 'Attention', 'Computer Vision', 'NLP'],
    visual: 'Image encoder + caption decoder',
    priority: 'Vision-language project',
    github: '',
    demo: '',
  },
  {
    title: 'AI-Driven Amazon Review Sentiment Analysis',
    category: 'AI / NLP',
    filterCategory: 'AI / NLP',
    description:
      'Built a sentiment-analysis workflow for Amazon reviews using classical NLP methods and transformer-based models.',
    highlights: [
      'Combined NLTK, VADER, RoBERTa, preprocessing, and model evaluation in one pipeline.',
      'Compared sentiment performance using precision, recall, F1, and AUC.',
    ],
    tags: ['NLTK', 'VADER', 'RoBERTa', 'Transformers', 'NLP', 'Data Preprocessing', 'F1', 'AUC'],
    visual: 'Review text → sentiment signal',
    priority: 'Applied NLP',
    github: '',
    demo: '',
  },
  {
    title: 'Comparative Study of Reinforcement Learning Methods',
    category: 'Machine Learning',
    filterCategory: 'Machine Learning',
    description:
      'Built a compact reinforcement-learning lab in Python/NumPy to compare Actor-Critic, True Online SARSA(λ), and Prioritized Sweeping.',
    highlights: [
      'Evaluated agents on GridWorld and Cat vs. Monsters using multi-seed experiments.',
      'Compared learning speed and final performance with tuning and value-iteration baselines.',
    ],
    tags: ['Python', 'NumPy', 'Reinforcement Learning', 'TD Learning', 'Eligibility Traces', 'Planning'],
    visual: 'GridWorld agents + reward curves',
    priority: 'RL implementation',
    github: '',
    demo: '',
  },
  {
    title: 'RISC-V Simulator',
    category: 'Systems',
    filterCategory: 'Systems',
    description:
      'Developed a cycle-accurate RISC-V simulator for instruction behavior, performance analysis, and pipeline verification.',
    highlights: [
      'Implemented instruction-set features and debugging tools for architecture-level simulation.',
      'Improved traceability for testing pipeline behavior and execution flow.',
    ],
    tags: ['C++', 'RISC-V ISA', 'Computer Architecture', 'Pipeline Simulation', 'Performance Analysis'],
    visual: 'Fetch → decode → execute pipeline',
    priority: 'Systems depth',
    github: '',
    demo: '',
  },
  {
    title: 'E-Commerce Analytics with Global Superstore',
    category: 'Data Analytics',
    filterCategory: 'Data Analytics',
    description:
      'Analyzed 65K+ retail transactions in RStudio to uncover sales, profit, category, and regional performance trends.',
    highlights: [
      'Cleaned retail data and built visual analyses around revenue, profitability, and segment behavior.',
      'Produced a reproducible Quarto report with statistical insights and interactive visuals.',
    ],
    tags: ['R', 'RStudio', 'Quarto', 'Data Visualization', 'Statistical Modeling', 'Interactive Reporting'],
    visual: 'Retail analytics + profit trends',
    priority: 'Reproducible reporting',
    github: '',
    demo: '',
  },
]

export const skills = [
  {
    group: 'Languages',
    summary: 'Core programming and analysis languages used across ML, systems, and visualization work.',
    items: ['Python', 'SQL', 'R', 'JavaScript', 'C++', 'C'],
  },
  {
    group: 'Machine Learning / NLP',
    summary: 'Frameworks and modeling tools for applied ML, NLP, retrieval, and deep learning workflows.',
    items: ['PyTorch', 'TensorFlow', 'Hugging Face', 'Sentence-BERT', 'FAISS', 'scikit-learn', 'NLTK', 'VADER', 'RoBERTa', 'CNNs', 'RNNs', 'Attention'],
  },
  {
    group: 'LLM Systems',
    summary: 'Skills for grounded generation, prompting, evidence use, and model behavior analysis.',
    items: ['RAG', 'Few-shot prompting', 'Evidence-based classification', 'Prompt design', 'Model evaluation', 'Error analysis'],
  },
  {
    group: 'Evaluation',
    summary: 'Metrics and validation methods used to evaluate models, retrieval outputs, and statistical claims.',
    items: ['F1', 'Precision', 'Recall', 'AUC', 'METEOR', 'Averitec score', 'Stratified cross-validation', 'Hypothesis testing', 'Calibration analysis'],
  },
  {
    group: 'Data / Visualization',
    summary: 'Data processing, reporting, and visualization tools for reproducible analysis and interactive dashboards.',
    items: ['Data preprocessing', 'ETL pipelines', 'JSON', 'Matplotlib', 'D3.js', 'Quarto', 'Interactive dashboards'],
  },
  {
    group: 'Tools',
    summary: 'Development tools used for research code, experimentation, version control, and everyday engineering.',
    items: ['Git', 'GitHub', 'Linux', 'RStudio', 'Jupyter', 'VS Code'],
  },
]

export const publications = [
  {
    title: 'Cohort-based Semantic Labeling: AI-Enabled Recovery of Visualization Semantics from Deployed SVGs',
    status: 'Submitted',
    venue: 'IEEE VIS',
    summary:
      'Developed an AI-based approach to recover semantic meaning from SVG charts, enabling richer interpretation and analysis.',
    keywords: ['Semantic SVG', 'D3/SVG', 'Visualization Semantics', 'AI Assistants', 'HCI'],
  },
  {
    title: 'Sentiment Analysis of Amazon Reviews',
    status: 'Published',
    venue: 'IJIIRCCE, Vol. 12, Issue 5, May 2024',
    summary:
      'Explored NLTK and transformer-based sentiment classification for customer opinion mining in Amazon review data.',
    keywords: ['NLTK', 'Transformers', 'Sentiment Analysis', 'Opinion Mining', 'Model Evaluation'],
  },
  {
    title: 'Visual Image Captioner using Deep Learning',
    status: 'Presented',
    venue: 'IC2ACM 2023',
    summary:
      'Developed a CNN-RNN image captioning system for generating natural-language descriptions from images.',
    keywords: ['CNN-RNN', 'Image Captioning', 'Computer Vision', 'NLP', 'Deep Learning'],
  },
]
