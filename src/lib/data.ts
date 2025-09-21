import type { Skill, Experience, Project, SocialLink, SkillCategory } from './types';

export const skillsData: Skill[] = [
  { name: 'C#', level: 85, category: 'languages' },
  { name: 'GDScript', level: 80, category: 'languages' },
  { name: 'PHP', level: 70, category: 'languages' },
  { name: 'HTML', level: 95, category: 'languages' },
  { name: 'CSS', level: 90, category: 'languages' },
  { name: 'JavaScript', level: 88, category: 'languages' },
  { name: 'Python', level: 80, category: 'languages' },
  { name: 'Next.js', level: 95, category: 'frameworks' },
  { name: 'React', level: 90, category: 'frameworks' },
  { name: 'Node.js', level: 85, category: 'frameworks' },
  { name: 'Tailwind CSS', level: 92, category: 'frameworks' },
  { name: 'PostgreSQL', level: 75, category: 'tools' },
  { name: 'MySQL', level: 80, category: 'tools' },
  { name: 'Docker', level: 70, category: 'tools' },
  { name: 'Git', level: 95, category: 'tools' },
  { name: 'Yarn', level: 85, category: 'tools' },
  { name: 'Unity', level: 85, category: '3d' },
  { name: 'Blender', level: 80, category: '3d' },
  { name: 'Figma', level: 90, category: '3d' },
  { name: 'Level Design', level: 85, category: 'game-design' },
  { name: 'Gameplay Mechanics', level: 90, category: 'game-design' },
  { name: 'Capcut', level: 88, category: 'video-editing' },
  { name: 'Alight Motion', level: 75, category: 'video-editing' },
];

export const skillCategories: SkillCategory[] = [
    { id: 'languages', title: "Languages" },
    { id: 'frameworks', title: "Frameworks & Libraries" },
    { id: 'tools', title: "Databases & Tools" },
    { id: '3d', title: "3D & Design" },
    { id: 'game-design', title: "Game Design" },
    { id: 'video-editing', title: "Video Editing" },
]

export const experienceData: Experience[] = [
  {
    id: 'exp1',
    date: '2024',
    title: 'Student at SMKN 1 Bawang',
    company: 'Software and Game Development Major',
    description: 'Enrolled in vocational high school, majoring in software and game development to build a strong foundation in the tech industry.'
  },
  {
    id: 'exp2',
    date: '2025',
    title: 'Video Editor',
    company: 'Freelance',
    description: 'Took on a role as a video editor for a local shop, enhancing their marketing content and visual storytelling.'
  },
  {
    id: 'exp3',
    date: '2025',
    title: 'Independent Game Developer',
    company: 'Personal Project',
    description: 'Independently designed and developed a complete platformer game, handling everything from concept to programming and asset creation.'
  },
  {
    id: 'exp4',
    date: '2025',
    title: '3D Environmental Artist',
    company: 'Personal Project',
    description: 'Showcased 3D modeling skills by creating a detailed, realistic 3D model of the SMKN 1 Bawang school building.'
  },
];

export const portfolioCategories = ['All', 'Game Dev', '3D Modeling', 'Web Dev', 'Video Editing'];

export const portfolioData: Project[] = [
  {
    id: 'proj-game-platformer',
    title: '2D Platformer Game',
    category: 'Game Dev',
    description: 'A classic 2D platformer game developed independently, featuring multiple levels, challenging enemies, and unique game mechanics. Built using the Godot Engine and GDScript.',
    image: 'proj-game-platformer-1',
    images: ['proj-game-platformer-1', 'proj-game-platformer-2'],
    video: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    tags: ['Godot Engine', 'GDScript', 'Game Design', 'Pixel Art']
  },
  {
    id: 'proj-3d-school',
    title: '3D School Model',
    category: '3D Modeling',
    description: 'A detailed and realistic 3D model of the SMKN 1 Bawang school building. This project showcases skills in architectural modeling, texturing, and rendering.',
    image: 'proj-3d-school-1',
    images: ['proj-3d-school-1', 'proj-3d-school-2'],
    tags: ['Blender', '3D Modeling', 'Architectural Visualization', 'Rendering']
  },
  {
    id: 'proj-web-pendaftaran',
    title: 'Online Registration Website',
    category: 'Web Dev',
    description: 'A full-stack web application for online event or school registration. Features user authentication, form handling with validation, and an admin dashboard to manage applicants. Built with Next.js and a PostgreSQL database.',
    image: 'proj-web-pendaftaran-1',
    images: ['proj-web-pendaftaran-1', 'proj-web-pendaftaran-2'],
    tags: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Tailwind CSS']
  },
  {
    id: 'proj-toko-online',
    title: 'E-commerce Store',
    category: 'Web Dev',
    description: 'A modern e-commerce website with features like a product catalog, shopping cart, and a secure checkout process. Developed with a focus on user experience and mobile-first design.',
    image: 'proj-toko-online-1',
    images: ['proj-toko-online-1', 'proj-toko-online-2'],
    tags: ['Next.js', 'React', 'Zustand', 'Stripe', 'UI/UX Design']
  },
  {
    id: 'proj-video-promosi',
    title: 'Promotional Video Editing',
    category: 'Video Editing',
    description: 'A promotional video for a local shop, edited to be engaging and impactful. The project involved cutting, color grading, adding motion graphics, and sound design to create a polished final product.',
    image: 'proj-video-promosi-1',
    images: ['proj-video-promosi-1', 'proj-video-promosi-2'],
    video: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    tags: ['Video Editing', 'Capcut', 'Motion Graphics', 'Color Grading']
  },
];


export const socialLinks: SocialLink[] = [
    { name: 'GitHub', url: 'https://github.com/rezaasigma/reza' },
    { name: 'LinkedIn', url: 'https://linkedin.com' },
    { name: 'Email', url: 'mailto:thoriza.maali@email.com' },
];
