export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectTech {
  name: string;
  icon: string;
}

export interface Project {
  name: string;
  image?: string;
  images?: string[];
  description: string;
  role: string;
  tech: ProjectTech[];
  link?: string;
  repo?: string;
  links?: ProjectLink[];
  featured?: boolean;
  icon?: string;
  apk?: string;

  category?: string;
  year?: string;
  background?: string;
  problem?: string;
  solution?: string;
  objectives?: string[];
  features?: ProjectFeature[];
  architecture?: string;
  contributions?: string[];
  challenges?: string[];
  applications?: ProjectApplication[];

}

export interface ExperienceItem {
  org: string;
  role: string;
  period: string;
  bullets: string[];
}

export interface EducationItem {
  level: string;
  school: string;
  credential: string;
  period: string;
  note?: string;
}

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectApplication {
  name: string;
  description: string;
  images: string[];
  technologies: ProjectTech[];
}
