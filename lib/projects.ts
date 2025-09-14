export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  category: 'ML' | 'AI' | 'Web' | 'IoT';
  date: string;
  status: 'completed' | 'in-progress';
  githubUrl?: string;
  liveUrl?: string;
  imageUrl: string;
  role: string;
  keyFeatures: string[];
  learnings: string[];
}

export const projects: Project[] = [
  {
    id: 'smart-agriculture',
    title: 'AI-Powered Smart Agriculture System',
    description: 'Leading a team of 4 building an AI-based agriculture system using IoT sensors, TensorFlow, and OpenCV for crop monitoring and predictive analytics.',
    longDescription: 'A comprehensive smart agriculture solution that combines IoT sensors, computer vision, and machine learning to provide farmers with real-time insights and predictive analytics. The system monitors soil conditions, weather patterns, and crop health to optimize farming practices.',
    technologies: ['TensorFlow', 'OpenCV', 'IoT Sensors', 'Python', 'React', 'Node.js', 'MongoDB'],
    category: 'IoT',
    date: 'June 2025',
    status: 'in-progress',
    githubUrl: 'https://github.com/Aasimpashaa',
    imageUrl: 'https://images.pexels.com/photos/2132227/pexels-photo-2132227.jpeg?auto=compress&cs=tinysrgb&w=800',
    role: 'Team Lead & Full-Stack Developer',
    keyFeatures: [
      'Real-time IoT sensor data collection and monitoring',
      'Computer vision for crop health assessment',
      'Predictive analytics using TensorFlow models',
      'Interactive dashboard with live farm metrics',
      'Alert system for anomaly detection'
    ],
    learnings: [
      'Advanced IoT integration with cloud platforms',
      'Computer vision techniques for agricultural applications',
      'Team leadership and project management skills',
      'Real-time data processing and visualization'
    ]
  },
  {
    id: 'ai-code-explainer',
    title: 'AI Code Explainer',
    description: 'Built a web app that explains Python code using AI with Streamlit UI and integrated GROQ LLaMA 3 API for natural language explanations.',
    longDescription: 'An intelligent code explanation tool that helps developers understand complex Python code through natural language explanations. The application uses state-of-the-art language models to provide detailed, contextual explanations of code functionality.',
    technologies: ['Python', 'Streamlit', 'GROQ API', 'LLaMA 3', 'NLP'],
    category: 'AI',
    date: 'December 2024',
    status: 'completed',
    githubUrl: 'https://github.com/Aasimpashaa/AI-Code-Explainer',
    liveUrl: 'https://ai-code-explainer-aasim.streamlit.app/',
    imageUrl: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800',
    role: 'Solo Developer',
    keyFeatures: [
      'Code parsing and syntax analysis',
      'Natural language explanations using LLaMA 3',
      'Interactive Streamlit interface',
      'Support for multiple Python constructs',
      'Export explanations to multiple formats'
    ],
    learnings: [
      'Integration with large language models',
      'Streamlit framework for rapid prototyping',
      'API integration and error handling',
      'User experience design for developer tools'
    ]
  }
];

export const skills = [
  {
    category: 'Programming Languages',
    skills: [
      { name: 'Python', level: 85 },
      { name: 'Java', level: 60 },
      { name: 'SQL', level: 70 }
    ]
  },
  {
    category: 'ML & AI',
    skills: [
      { name: 'TensorFlow', level: 80 },
      { name: 'PyTorch', level: 75 },
      { name: 'Scikit-Learn', level: 85 },
      { name: 'LLMs', level: 70 }
    ]
  },
  {
    category: 'CV & NLP',
    skills: [
      { name: 'OpenCV', level: 80 },
      { name: 'Generative AI', level: 75 },
      { name: 'NLP', level: 70 }
    ]
  },
  {
    category: 'Data & Analytics',
    skills: [
      { name: 'Pandas', level: 90 },
      { name: 'NumPy', level: 85 },
      { name: 'Matplotlib', level: 80 },
      { name: 'Seaborn', level: 75 }
    ]
  },
  {
    category: 'Development & Cloud',
    skills: [
      { name: 'GitHub', level: 85 },
      { name: 'Flask', level: 75 },
      { name: 'Streamlit', level: 80 },
      { name: 'Jupyter', level: 90 }
    ]
  },
  {
    category: 'IoT & Hardware',
    skills: [
      { name: 'Arduino', level: 75 },
      { name: 'Raspberry Pi', level: 70 }
    ]
  }
];

export const education = [
  {
    id: 'be-aiml',
    title: 'Bachelor of Engineering - AI & ML',
    institution: 'SJB Institute of Technology, Bengaluru',
    period: '2022 - 2026 (Expected)',
    grade: 'CGPA: 7.61',
    type: 'degree'
  },
  {
    id: 'pre-university',
    title: 'Pre-University (PCMB)',
    institution: 'Bunts Sangha RNS Vidyaniketan',
    period: '2020 - 2022',
    grade: '63.66%',
    type: 'degree'
  }
];

export const certifications = [
  {
    id: 'oracle-dev-gym',
    title: 'Database for Developers: Foundations',
    issuer: 'Oracle Dev Gym',
    date: 'August 2025',
    type: 'certification',
    pdfUrl: '/Oracle_Database_Certificate.pdf' // Replace with actual PDF path
  },
  {
    id: 'google-cloud-genai',
    title: 'GenAI Study Jam Program',
    issuer: 'Google Cloud',
    date: 'October 2024',
    type: 'program',
    pdfUrl: '/GDG_Certificate.pdf' // Replace with actual PDF path
  },
  {
    id: 'deloitte-analytics',
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte',
    date: 'July 2025',
    type: 'certification',
    pdfUrl: '/Deloitte_Forage.pdf' // Replace with actual PDF path
  },
  {
    id: 'bcgx-genai',
    title: 'GenAI Job Simulation',
    issuer: 'BCGX',
    date: 'June 2025',
    type: 'certification',
    pdfUrl: '/BCG_X_Certificate.pdf' // Replace with actual PDF path
  }
];