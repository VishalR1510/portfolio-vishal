export type LinkItem = { label: string; href: string }

export interface Profile {
  name: string
  mark: string
  headline: string
  role: string[]
  introduction: string
  availability: string
  email: string
  github: string
  linkedin: string
  resume: string
  location: string
  timezone: string
}

export interface Project {
  id: string
  number: string
  title: string
  category: string
  description: string
  stack: string[]
  image: string
  imageAlt: string
  github: string
  live: string
  caseStudy: string
  details: {
    overview: string
    problem: string
    solution: string
    architecture: string
    technologies: string[]
    implementation: string
    challenges: string
    outcome: string
  }
}

export interface Note {
  number: string
  title: string
  category: string
  summary: string
  date: string
  readingTime: string
  href: string
}

export interface SkillCategory {
  number: string
  title: string
  skills: string[]
  projects: string[]
}

export interface TimelineEntry {
  number: string
  organization: string
  role: string
  date: string
  location: string
  description: string
  responsibilities: string[]
  links: LinkItem[]
}
