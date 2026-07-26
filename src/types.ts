export type Language = 'vi' | 'en'

export interface NavItem {
  id: string
  label: string
}

export interface HeroData {
  greeting: string
  name: string
  role: string
  summary?: string
  highlights: string[]
  secondaryCta: string
  photoPlaceholder: string
}

export interface AboutData {
  title: string
  subtitle: string
  description: string
  values: string[]
}

export interface SkillGroup {
  title: string
  items: string[]
}

export interface SkillsData {
  title: string
  subtitle: string
  groups: SkillGroup[]
}

export interface HoverPreview {
  imageSrc: string
  alt: string
  caption: string
}

export interface ExperienceItem {
  period: string
  company: string
  position: string
  description: string
  technologies: string[]
  hoverPreview?: HoverPreview
}

export interface ExperienceData {
  title: string
  subtitle: string
  items: ExperienceItem[]
}

export interface ProjectItem {
  period: string
  name: string
  client: string
  role: string
  teamSize: number
  summary: string
  technologies: string[]
  highlights: string[]
}

export interface ProjectsData {
  title: string
  subtitle: string
  items: ProjectItem[]
}

export interface RecognitionLink {
  title: string
  url: string
}

export interface EducationItem {
  period: string
  school: string
  major: string
  achievement?: string
}

export interface EducationData {
  title: string
  subtitle: string
  items: EducationItem[]
  recognitionTitle: string
  recognitionLinks: RecognitionLink[]
}

export interface ContactData {
  title: string
  subtitle: string
  description: string
  emailLabel: string
  phoneLabel: string
  addressLabel: string
  email: string
  phone: string
  address: string
}

export interface SiteContent {
  navigation: NavItem[]
  hero: HeroData
  about: AboutData
  skills: SkillsData
  experience: ExperienceData
  projects: ProjectsData
  education: EducationData
  contact: ContactData
  footer: string
}
