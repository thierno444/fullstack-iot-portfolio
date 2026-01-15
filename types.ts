
export interface Project {
  id: string;
  title: string;
  description: string;
  githubUrl: string;
  demoUrl?: string;
  tags: string[];
  image: string;
  isFeatured?: boolean;
}

export interface SkillGroup {
  category: string;
  skills: string[];
  icon: string;
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  description: string;
}

export interface Education {
  degree: string;
  school: string;
  location: string;
  period?: string;
}

export interface Certificate {
  name: string;
  issuer: string;
  link?: string;
}
