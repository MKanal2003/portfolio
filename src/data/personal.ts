import { GitHubIcon } from '@/components/icons/github'
import { LinkedInIcon } from '@/components/icons/linkedin'
import { FileTextIcon, MailIcon } from 'lucide-react'

export const AVATAR = {
  name: 'Mallikarjuna',
  initials: 'MK',
}

export const ABOUT = {
  role: 'DevOps Engineer • Linux Production Operations & CI/CD Release Automation',
  roles: [
    'DevOps Engineer',
    'Linux Production Ops',
    'CI/CD & Release Automation',
    'AppOps Engineer',
  ],
  headline:
    'Automating CI/CD pipelines, Linux application deployments, and core banking release workflows.',
  title:
    'System Engineer at TCS (TCS BaNCS) • DevOps Engineer in Bengaluru, India.',
  description: `System Engineer at Tata Consultancy Services (TCS BaNCS) since December 30, 2024, working in Linux production operations, CI/CD pipelines, release management, and messaging infrastructure.

Delivery & Automation: Build, maintain, and troubleshoot Jenkins pipelines, Shell/Bash scripts, and JFrog Artifactory workflows for JAR/WAR artifacts across enterprise middleware (JBoss, Oracle WebLogic, Apache Tomcat).

Messaging & Data: Support Apache Kafka, ZooKeeper, and Kafdrop message queue configurations alongside approved SQL operations and rollback workflows on IBM DB2.

Independent Labs & Cloud: Hands-on DevOps engineering with Docker, Kubernetes, Terraform, Ansible, GitHub Actions, Prometheus, Grafana, AWS, and Microsoft Azure (AZ-104).`,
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

export const PILLARS = [
  {
    id: 'cicd-releases',
    kicker: 'Delivery',
    title: 'Jenkins CI/CD & Artifacts',
    description:
      'Pipelines, JAR/WAR promotion, Git release branching, and JFrog Artifactory workflows for repeatable banking deployments.',
    tags: ['Jenkins', 'Artifactory', 'Git'],
    icon: 'pipeline',
  },
  {
    id: 'linux-ops',
    kicker: 'Operations',
    title: 'Linux & Middleware Ops',
    description:
      'Production support across Linux service accounts, JBoss, WebLogic, and Tomcat with disciplined rollback and log triage.',
    tags: ['Linux', 'JBoss', 'WebLogic'],
    icon: 'server',
  },
  {
    id: 'messaging-db',
    kicker: 'Messaging',
    title: 'Kafka & DB2 Workflows',
    description:
      'Core banking queue operations with Kafka, ZooKeeper, and Kafdrop plus approved SQL execution and recovery.',
    tags: ['Kafka', 'ZooKeeper', 'IBM DB2'],
    icon: 'network',
  },
  {
    id: 'cloud-labs',
    kicker: 'Cloud Labs',
    title: 'Containers & IaC',
    description:
      'Independent DevOps builds using Docker, Kubernetes, Terraform, Ansible, Prometheus, Grafana, AWS, and Azure.',
    tags: ['Docker', 'Kubernetes', 'Terraform'],
    icon: 'cloud',
  },
]

export const IMPACT_STATS = [
  { label: 'TCS BaNCS', value: 'Dec 2024 – Present' },
  { label: 'Recognition', value: 'Star of the Month' },
  { label: 'Core Stack', value: 'Linux · Jenkins · Kafka' },
]

export const LINK_DESCRIPTIONS: Record<string, string> = {
  GitHub: 'Repositories, automation scripts, and DevOps labs',
  LinkedIn: 'Professional experience and network',
  Resume: 'Downloadable CV / Resume PDF',
  Email: 'Direct email inquiry',
}

export const CV_URL = '/Mallikarjuna_Kanal_Resume.pdf'

export const RESUMES = [
  {
    id: 'devops',
    label: 'DevOps Engineer Resume',
    hint: 'CI/CD · Linux Ops · Release Automation',
    file: '/Mallikarjuna_Kanal_Resume.pdf',
  },
]

export type Resume = (typeof RESUMES)[number]

export function resumePdfUrl(resumeOrId?: Resume | string) {
  if (!resumeOrId) return CV_URL
  const id = typeof resumeOrId === 'string' ? resumeOrId : resumeOrId.id
  const match = RESUMES.find((r) => r.id === id)
  return match ? match.file : CV_URL
}

export function resumeViewUrl(resumeOrId?: Resume | string) {
  return resumePdfUrl(resumeOrId)
}
