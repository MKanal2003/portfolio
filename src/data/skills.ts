export interface SkillCategory {
  category: string
  label?: string
  items: string[]
}

export const CATEGORIZED_SKILLS: SkillCategory[] = [
  {
    category: 'Observability & Reliability',
    items: [
      'Prometheus',
      'Grafana',
      'OpenTelemetry',
      'Production Log Analysis',
      'Incident Triage & RCA',
      'RBAC Dashboards'
    ]
  },
  {
    category: 'Middleware & App Servers',
    items: ['Kafka', 'ZooKeeper', 'Redis', 'WebLogic', 'JBoss', 'Tomcat', 'Nginx']
  },
  {
    category: 'Operating Systems & Scripting',
    items: ['Linux (RHEL)', 'Windows', 'Python', 'Shell / Bash', 'SQL']
  },
  {
    category: 'Containers & Cloud',
    items: [
      'Kubernetes',
      'Docker',
      'Podman',
      'Microsoft Azure (AZ-104)',
      'AWS (EC2, S3, IAM, VPC)'
    ]
  },
  {
    category: 'CI/CD, Build & IaC',
    items: [
      'Jenkins',
      'GitHub Actions',
      'Maven',
      'Git',
      'GitHub',
      'JFrog Artifactory',
      'Terraform',
      'Ansible'
    ]
  },
  {
    category: 'Databases',
    items: [
      'IBM DB2',
      'Oracle Database',
      'SQL Execution',
      'Backup & Restore',
      'Connectivity & Connection Pools'
    ]
  },
  {
    category: 'Security & Code Quality',
    items: ['Trivy (Container Vulnerability Scanning)', 'SonarQube']
  }
]

export const SPECIALTIES = [
  'Site Reliability Engineering',
  'Production Incident Response & RCA',
  'Observability (Prometheus & Grafana)',
  'Release & Deployment Automation',
  'Kubernetes & Docker',
  'Linux (RHEL) Operations',
  'Kafka, Redis & Middleware',
  'Microsoft Azure Administration'
]

// TECH_STACK maps label to category for backward compatibility across components
export const TECH_STACK = CATEGORIZED_SKILLS.map((cat) => ({
  label: cat.category,
  items: cat.items
}))

export const CURRENT_FOCUS = [
  'Observability with Prometheus & Grafana',
  'OpenTelemetry',
  'Kubernetes Operations',
  'Release Automation',
  'Container Vulnerability Scanning (Trivy)',
  'Infrastructure as Code (Terraform)',
  'Ansible Automation',
  'Cloud (Azure & AWS)',
  'MCA at Chandigarh University'
]

export const EXPERTISE = [
  'Production Incident Triage & RCA',
  'Observability Dashboards (RBAC)',
  'Linux (RHEL) Administration',
  'Kafka, ZooKeeper & Redis',
  'WebLogic, JBoss, Tomcat & Nginx',
  'Kubernetes & Docker / Podman',
  'CI/CD (Jenkins, Maven, JFrog)',
  'SonarQube & Trivy Quality Gates',
  'IBM DB2 & Oracle Operations',
  'Python & Shell Automation',
  'Microsoft Azure (AZ-104)',
  'Multi-Tenant Banking Releases'
]
