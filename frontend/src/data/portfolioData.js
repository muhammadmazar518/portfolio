export const personalInfo = {
  name: 'Muhammad Mazar',
  role: 'Full Stack Developer',
  tagline: 'Building scalable, responsive, and user-friendly web applications',
  email: 'mazarkhan5153@gmail.com',
  phone: '+92 336 4664241',
  location: 'Lahore, Punjab, Pakistan',
  resumeUrl: '/resume.pdf',
  social: {
    github: 'https://github.com/muhammadmazar518',
    linkedin: 'https://www.linkedin.com/in/mazar-khan-b20a6539b/',
    twitter: 'https://github.com/muhammadmazar518',
    email: 'mailto:mazarkhan5153@gmail.com',
  },
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mazar&backgroundColor=D4AF37',
};

export const aboutData = {
  summary: `I am a motivated Full Stack Developer with one year of practical experience in designing and developing responsive web applications. I specialize in React.js, Node.js, Express.js, PostgreSQL, JavaScript, and modern frontend development. I enjoy building scalable, responsive, and user-friendly web applications while following clean code practices.`,
  goals: `I aim to leverage my technical expertise to build innovative full-stack solutions that solve real-world problems. I'm constantly learning new technologies and best practices to stay at the forefront of web development and deliver high-quality digital experiences.`,
  stats: [
    { label: 'Projects Completed', value: 8, suffix: '+' },
    { label: 'Technologies Used', value: 16, suffix: '+' },
    { label: 'Web Apps Built', value: 5, suffix: '+' },
    { label: 'Certifications', value: 2, suffix: '+' },
  ],
};

export const skillsData = {
  frontend: [
    { name: 'React.js', level: 88 },
    { name: 'JavaScript', level: 85 },
    { name: 'HTML5', level: 92 },
    { name: 'CSS3', level: 90 },
    { name: 'Bootstrap', level: 85 },
    { name: 'Vue.js', level: 75 },
    { name: 'Redux', level: 78 },
    { name: 'Pinia', level: 72 },
    { name: 'Responsive Web Design', level: 90 },
  ],
  backend: [
    { name: 'Node.js', level: 82 },
    { name: 'Express.js', level: 80 },
    { name: 'REST APIs', level: 85 },
  ],
  database: [
    { name: 'PostgreSQL', level: 78 },
  ],
  tools: [
    { name: 'Git', level: 85 },
    { name: 'GitHub', level: 88 },
    { name: 'VS Code', level: 92 },
  ],
};

export const projectsData = [
  {
    id: 1,
    title: 'SaaSPanel',
    description: 'Full-stack SaaS management platform built with React.js, Node.js, Express.js, PostgreSQL, Stripe, and Google OAuth. Includes Home, Login, Signup, Dashboard, Profile CRUD, Weather, Courses, Services, and Projects modules with secure authentication and responsive UI.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
    tags: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'Stripe', 'Google OAuth'],
    category: 'fullstack',
    github: 'https://github.com/muhammadmazar518',
    live: 'https://github.com/muhammadmazar518',
    featured: true,
  },
  {
    id: 2,
    title: 'Restaurant & Café Menu App',
    description: 'Responsive restaurant menu application built with Vue 3, Pinia, and Bootstrap. Includes categorized menus, search filters, and detailed item pages with a clean, modern interface.',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop',
    tags: ['Vue 3', 'Pinia', 'Bootstrap', 'JavaScript'],
    category: 'frontend',
    github: 'https://github.com/muhammadmazar518',
    live: 'https://github.com/muhammadmazar518',
    featured: false,
  },
  {
    id: 3,
    title: 'Portfolio Website',
    description: 'Personal portfolio website showcasing projects, skills, and contact information. Built with HTML, CSS, JavaScript, and Vuetify. Responsive design, performance optimized, and deployed using GitHub Actions.',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Vuetify'],
    category: 'frontend',
    github: 'https://github.com/muhammadmazar518',
    live: 'https://github.com/muhammadmazar518',
    featured: false,
  },
];

export const categories = ['all', 'frontend', 'backend', 'fullstack'];

export const experienceData = [
  {
    type: 'education',
    title: 'Bachelor of Science in Computer Science',
    organization: 'Virtual University of Pakistan',
    location: 'Lahore, Punjab, Pakistan',
    period: '2023 – Present',
    description: 'Pursuing a comprehensive degree in Computer Science with a focus on software engineering, web technologies, and modern development practices.',
    achievements: [
      'Building strong foundation in algorithms, data structures, and software design',
      'Hands-on projects in full-stack web development',
      'Practical experience with modern JavaScript frameworks and tools',
    ],
  },
];
