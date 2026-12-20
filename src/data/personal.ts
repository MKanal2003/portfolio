import { GitHubIcon } from '@/components/icons/github'
import { LinkedInIcon } from '@/components/icons/linkedin'
import { TelegramIcon } from '@/components/icons/telegram'
import { FileTextIcon, LinkIcon, MailIcon } from 'lucide-react'

export const AVATAR = {
  name: 'Mallikarjuna',
  initials: 'MK',
}

export const ABOUT = {
  role: 'Site Reliability & Application Operations Engineer • DevOps & Release Automation',
  roles: [
    'Site Reliability Engineer',
    'AppOps Engineer',
    'DevOps Engineer',
    'Release Automation',
  ],
  headline:
    'Keeping multi-tenant core banking and trade finance microservices available, observable and releasing smoothly.',
  title:
    'Site Reliability & Application Operations Engineer • DevOps & Release Automation. Based in Bengaluru, India.',
  description: `Keeping multi-tenant core banking and trade finance microservices available, observable and releasing smoothly.

Site Reliability: Site Reliability and Application Operations Engineer at Tata Consultancy Services (TCS BaNCS Product Engineering) with ~2 years of experience sustaining 99.9% availability for multi-tenant Core Banking and Trade Finance microservices, with 250+ production incidents triaged.

Observability: I have built 10+ Prometheus and Grafana dashboards with role-based access for engineering and QA teams across regions, which cut incident detection time by 30%.

Automation & Releases: I cut manual operational toil by 25% with Python and Shell/Bash automation, own twice-weekly deployments and quarterly major releases across 4+ global banking client environments, and run Jenkins, Maven, SonarQube, Trivy and JFrog pipelines that sped up release readiness by 35%.

Platform & Data: Linux (RHEL), Kubernetes, Docker, Kafka, Redis, WebLogic, JBoss, Tomcat and Nginx, plus IBM DB2 and Oracle databases. Microsoft Certified Azure Administrator (AZ-104).`,
}

export const LINKS = [
  {
    title: 'GitHub',
    url: 'https://github.com/MKanal2003',
    icon: GitHubIcon,
  },
  {
    title: 'LinkedIn',
    url: 'https://linkedin.com/in/mallikarjuna-kanal',
    icon: LinkedInIcon,
  },
  {
    title: 'Resume',
    url: '/Mallikarjuna_Kanal_Resume.pdf',
    icon: FileTextIcon,
  },
  {
    title: 'Email',
    url: 'mailto:mkanal2023@gmail.com',
    icon: MailIcon,
  },
]

/** Four capability pillars shown on the home page. */
export const PILLARS = [
  {
    id: 'reliability',
    kicker: 'Reliability',
    title: 'Incident Response',
    description:
      'L2/L3 production triage and root-cause analysis across Linux, Kafka, Redis and database layers, sustaining 99.9% availability for banking microservices.',
    tags: ['RCA', 'Kafka', 'RHEL'],
    icon: 'network',
  },
  {
    id: 'observability',
    kicker: 'Observability',
    title: 'Monitoring & Dashboards',
    description:
      'Prometheus and Grafana dashboards with role-based access, persistent container log volumes and production log analysis that shorten detection and resolution time.',
    tags: ['Prometheus', 'Grafana', 'OpenTelemetry'],
    icon: 'sparkles',
  },
  {
    id: 'releases',
    kicker: 'Release Automation',
    title: 'CI/CD & Delivery',
    description:
      'Jenkins, Maven, SonarQube, Trivy and JFrog pipelines with Git delivery branching for twice-weekly deployments and quarterly production releases.',
    tags: ['Jenkins', 'Trivy', 'JFrog'],
    icon: 'layers',
  },
  {
    id: 'platform',
    kicker: 'Platform',
    title: 'Containers & Middleware',
    description:
      'Java microservices on RHEL VMs and Kubernetes pods across WebLogic, JBoss, Tomcat and Nginx, with Docker and Podman, plus DB2 and Oracle operations.',
    tags: ['Kubernetes', 'Docker', 'DB2'],
    icon: 'cpu',
  },
] as const

/** Headline metrics pulled from the longer About copy. */
export const IMPACT_STATS = [
  { value: '99.9%', label: 'Availability sustained' },
  { value: '250+', label: 'Production incidents triaged' },
  { value: '10+', label: 'Grafana dashboards built' },
  { value: '35%', label: 'Faster release readiness' },
] as const

/** Short descriptions for the social links shown on the home page. */
export const LINK_DESCRIPTIONS: Record<string, string> = {
  GitHub: 'Code & projects',
  LinkedIn: 'Professional timeline & network',
  Resume: 'SRE & AppOps resume (PDF)',
}

/** Resume PDF shipped in /public. */
export const RESUMES = [
  {
    id: 'sre-appops',
    label: 'SRE & AppOps Engineer',
    hint: 'Reliability · Observability · Release automation',
    file: '/Mallikarjuna_Kanal_Resume.pdf',
  },
] as const

export type Resume = (typeof RESUMES)[number]

export const resumePdfUrl = (r: Resume) => r.file

export const resumeViewUrl = (r: Resume) => r.file

/** Resume used as the "full CV" link. */
export const CV_URL = '/Mallikarjuna_Kanal_Resume.pdf'
