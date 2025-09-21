export interface Skill {
  name: string;
  level: number;
  category: 'languages' | 'frameworks' | 'tools' | '3d' | 'game-design' | 'video-editing';
}

export interface SkillCategory {
    id: Skill['category'];
    title: string;
}

export interface Experience {
  id: string;
  date: string;
  title: string;
  company: string;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  category: 'Web Dev' | 'Game Dev' | '3D Modeling' | 'Video Editing';
  description: string;
  image: string;
  images: string[];
  video?: string;
  tags: string[];
}

export interface SocialLink {
    name: string;
    url: string;
}
