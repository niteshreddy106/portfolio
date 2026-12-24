export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  problemAddressed: string;
  features: string[];
  technologies: string[];
  accentColor: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  tag: string;
}

export const PROFILE = {
  initials: 'NMR',
  shortName: 'Nitesh Reddy',
  fullNameFirst: 'P. Nitesh Manjunadh',
  fullNameLast: 'Reddy',
  title: 'Computer Science Engineering Student | Aspiring Software Engineer',
  heroIntro:
    'Building intelligent solutions through software engineering, artificial intelligence, and computer vision. Passionate about transforming ideas into practical, real-world applications.',
  statusBadge: 'Fresher · Open to Internships & Software Roles',
  aboutSummary:
    'Computer Science Engineering student at SRM University-AP with hands-on experience in Python, C++, Java and MySQL, applied across computer vision, deep learning and database-driven projects. Currently researching Vision Transformers under faculty guidance and a participant in the Smart India Hackathon. Seeking a software engineering internship to build reliable, real-world solutions and grow within a collaborative engineering team.',
  location: 'Guntur, Andhra Pradesh, India',
  email: 'niteshreddy106@gmail.com',
  phone: '+91 8247024943',
  linkedin: 'https://linkedin.com/in/nitesh-manjunadh-reddy-pinnapareddy-a09727325',
  github: 'https://github.com/niteshreddy106',
  resumeUrl: `${import.meta.env.BASE_URL}P_Nitesh_Manjunadh_Reddy_Resume.pdf`,
  resumeFilename: 'P_Nitesh_Manjunadh_Reddy_Resume.pdf',
  exploring: 'Vision Transformers · Computer Vision · DBMS',
  universityShort: 'SRM-AP',
  gradYearShort: "'28",
};

export const HERO_CODE_TABS = [
  {
    id: 'vit',
    label: 'ViT Research',
    filename: 'vision_transformer.py',
    footerLeft: 'TensorFlow / Keras · CIFAR-10',
    lines: [
      { num: '01', text: 'class PatchEncoder(layers.Layer):', highlight: 'keyword' },
      { num: '02', text: '    def __init__(self, n_patches, dim):', highlight: 'def' },
      { num: '03', text: '        self.proj = layers.Dense(dim)', highlight: 'normal' },
      { num: '04', text: '        self.pos_emb = layers.Embedding(', highlight: 'normal' },
      { num: '05', text: '            input_dim=n_patches, output_dim=dim)', highlight: 'normal' },
      { num: '06', text: '', highlight: 'normal' },
      { num: '07', text: '# Multi-head self-attention block', highlight: 'comment' },
      { num: '08', text: 'attn_out = layers.MultiHeadAttention(', highlight: 'normal' },
      { num: '09', text: '    num_heads=heads, key_dim=dim', highlight: 'normal' },
      { num: '10', text: ')(x_norm, x_norm)', highlight: 'normal' },
    ],
  },
  {
    id: 'opencv',
    label: 'OpenCV',
    filename: 'attendance_system.py',
    footerLeft: 'Python · OpenCV · CSV Export',
    lines: [
      { num: '01', text: 'def mark_attendance(student_id, frame):', highlight: 'def' },
      { num: '02', text: '    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)', highlight: 'normal' },
      { num: '03', text: '    faces = detector.detectMultiScale(gray, 1.3, 5)', highlight: 'normal' },
      { num: '04', text: '    if len(faces) > 0:', highlight: 'keyword' },
      { num: '05', text: '        record_timestamp(student_id)', highlight: 'normal' },
      { num: '06', text: '', highlight: 'normal' },
      { num: '07', text: '# Export verified attendance logs', highlight: 'comment' },
      { num: '08', text: 'export_to_csv("attendance_records.csv")', highlight: 'normal' },
      { num: '09', text: 'status_label.config(text="Recorded")', highlight: 'normal' },
      { num: '10', text: 'return True', highlight: 'keyword' },
    ],
  },
  {
    id: 'mysql',
    label: 'MySQL 8.0',
    filename: 'disaster_spatial.sql',
    footerLeft: 'MySQL 8.0 · Spatial Coordinates',
    lines: [
      { num: '01', text: 'CREATE TABLE disaster_locations (', highlight: 'keyword' },
      { num: '02', text: '    location_id INT PRIMARY KEY AUTO_INCREMENT,', highlight: 'normal' },
      { num: '03', text: '    region_name VARCHAR(120) NOT NULL,', highlight: 'normal' },
      { num: '04', text: '    latitude DECIMAL(9, 6) NOT NULL,', highlight: 'normal' },
      { num: '05', text: '    longitude DECIMAL(9, 6) NOT NULL', highlight: 'normal' },
      { num: '06', text: ');', highlight: 'normal' },
      { num: '07', text: '-- Allocate rescue teams to affected zones', highlight: 'comment' },
      { num: '08', text: 'SELECT team_name, region_name, severity', highlight: 'keyword' },
      { num: '09', text: 'FROM rescue_allocations', highlight: 'normal' },
      { num: '10', text: 'ORDER BY severity DESC;', highlight: 'normal' },
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages for systems, algorithms, and AI workflows',
    items: ['C', 'C++', 'Java', 'Python'],
  },
  {
    id: 'ai-concepts',
    title: 'AI & Concepts',
    subtitle: 'Foundations in intelligent systems and data modeling',
    items: ['Machine Learning', 'Computer Vision', 'Deep Learning', 'DBMS'],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Relational schema design, spatial storage, and SQL querying',
    items: ['MySQL 8.0', 'MySQL Workbench'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'attendance-system',
    number: '01',
    title: 'Student Attendance Management System',
    subtitle: 'Computer Vision · Desktop Application',
    category: 'Computer Vision',
    description:
      'A face-recognition-based attendance system developed using Python and OpenCV to automate student registration, live attendance tracking, and structured record management.',
    problemAddressed:
      'Manual attendance processes are slow, error-prone, and susceptible to proxy entries across classrooms and labs.',
    features: [
      'Face-recognition-based attendance capture using Python and OpenCV',
      'Student registration workflow and identity enrollment',
      'Automated attendance tracking with timestamp logging',
      'CSV and Excel export for administrative reporting',
      'Graphical user interface for managing attendance records',
    ],
    technologies: ['Python', 'OpenCV', 'GUI', 'CSV / Excel'],
    accentColor: '#4E5D52',
  },
  {
    id: 'vision-transformer',
    number: '02',
    title: 'Vision Transformer for Image Classification',
    subtitle: 'Research under faculty, SRM University-AP',
    category: 'Deep Learning Research',
    description:
      'An image classification model trained on the CIFAR-10 dataset, implementing patch embeddings and multi-head self-attention mechanisms using Python and TensorFlow/Keras.',
    problemAddressed:
      'Exploring how transformer architectures model global spatial relationships in visual data compared to traditional convolutional pipelines.',
    features: [
      'Image classification pipeline built on the CIFAR-10 dataset',
      'Structured image preprocessing and normalization',
      'Patch embedding layer to project image patches into token vectors',
      'Multi-head self-attention blocks for global feature representation',
      'Implemented in Python with TensorFlow / Keras under faculty guidance',
    ],
    technologies: ['Python', 'TensorFlow', 'Keras', 'CIFAR-10', 'Vision Transformer'],
    accentColor: '#0F172A',
  },
  {
    id: 'spatial-disaster-db',
    number: '03',
    title: 'Spatial Database for Disaster Management',
    subtitle: 'MySQL 8.0 & MySQL Workbench',
    category: 'Database Systems',
    description:
      'A relational and coordinate-aware database system designed in MySQL 8.0 and MySQL Workbench for disaster and location management, rescue team allocation, and affected-area tracking.',
    problemAddressed:
      'Emergency response teams need reliable, queryable location and resource data to dispatch rescue units quickly to affected coordinates.',
    features: [
      'Normalized database schema built with MySQL 8.0 and MySQL Workbench',
      'Disaster event and location management entities',
      'Geographical coordinates (latitude and longitude) representing disaster sites',
      'SQL queries for rescue team allocation',
      'Affected-area tracking and operational status queries',
    ],
    technologies: ['MySQL 8.0', 'MySQL Workbench', 'SQL', 'DBMS'],
    accentColor: '#5B645A',
  },
  {
    id: 'inspectaugment-ai',
    number: '04',
    title: 'InspectAugment AI',
    subtitle: 'Synthetic Defect Generation · Industrial Inspection',
    category: 'AI & Computer Vision',
    description:
      'An AI-based synthetic defect image generation tool designed for industrial inspection, producing realistic defect categories and augmenting training datasets.',
    problemAddressed:
      'Industrial quality inspection models often lack sufficient labeled examples of rare surface defects for robust training.',
    features: [
      'AI-based synthetic defect image generation for industrial inspection',
      'Generates defect categories: crack, corrosion, dent, and scratch',
      'Image augmentation pipeline to expand inspection datasets',
    ],
    technologies: ['Python', 'Deep Learning', 'Computer Vision', 'Image Augmentation'],
    accentColor: '#3E4B41',
  },
];

export const EDUCATION = {
  degree: 'B.Tech – Computer Science and Engineering',
  institution: 'SRM University-AP',
  period: '2024 – 2028',
  cgpa: '7.79 / 10',
  highlights: [
    'Faculty-guided research in Vision Transformers (ViT) for image classification',
    'Smart India Hackathon (SIH) participant',
    'Coursework spanning Data Structures, Algorithms, DBMS, Machine Learning, and Computer Vision',
  ],
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'MongoDB Node.js Developer Certification',
    issuer: 'MONGODB',
    tag: 'Backend & Document Database Development',
  },
  {
    title: 'Introduction to Generative AI',
    issuer: 'GOOGLE',
    tag: 'Generative AI Concepts & Applications',
  },
  {
    title: 'Business Analytics',
    issuer: 'SKILLUP',
    tag: 'Analytical Thinking & Data-Driven Insights',
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'Smart India Hackathon (SIH)',
    role: 'Participant',
    description:
      'Participated in the Smart India Hackathon (SIH), applying software engineering and problem-solving skills in a collaborative, real-world innovation environment.',
  },
];

export const AREAS_OF_INTEREST = [
  {
    title: 'Software Development',
    description:
      'Designing clean, maintainable applications and solving real-world engineering problems.',
  },
  {
    title: 'Artificial Intelligence',
    description:
      'Building practical intelligent tools that combine research insights with usability.',
  },
  {
    title: 'Machine Learning',
    description:
      'Working with data preprocessing, computer vision pipelines, and deep learning models.',
  },
  {
    title: 'Cloud Computing',
    description:
      'Exploring scalable infrastructure and deployment workflows for modern applications.',
  },
];
