export interface SkillCategory {
  category: string
  label?: string
  items: string[]
}

export const CATEGORIZED_SKILLS: SkillCategory[] = [
  {
    category: 'CI/CD, Build & Artifacts',
    items: ['Jenkins', 'GitHub Actions', 'Maven', 'Git', 'GitHub', 'JFrog Artifactory']
  },
  {
    category: 'Operating Systems & Scripting',
    items: ['Linux (RHEL)', 'Windows', 'Shell / Bash', 'Python', 'SQL']
  },
  {
    category: 'Middleware & Messaging',
    items: ['JBoss', 'WebLogic', 'Apache Tomcat', 'Apache Kafka', 'ZooKeeper', 'Kafdrop', 'Redis', 'Nginx']
  },
  {
    category: 'Containers & Cloud Labs',
    items: ['Docker', 'Podman', 'Kubernetes', 'Microsoft Azure (AZ-104)', 'AWS (EC2, S3, IAM, VPC)']
  },
  {
    category: 'Infrastructure as Code & DevSecOps',
    items: ['Terraform', 'Ansible', 'Trivy', 'SonarQube']
  },
  {
    category: 'Databases & Observability',
    items: ['IBM DB2', 'Oracle Database', 'Prometheus', 'Grafana', 'OpenTelemetry', 'Log Analysis & RCA']
  }
]

export const SPECIALTIES = [
  'DevOps Engineering',
  'Jenkins CI/CD & Release Automation',
  'Linux Production Operations',
  'JFrog Artifactory & JAR/WAR Delivery',
  'Kafka, ZooKeeper & Kafdrop',
  'JBoss, WebLogic & Tomcat',
  'Docker, Kubernetes & IaC Labs',
  'Observability (Prometheus & Grafana)'
]

export const TECH_STACK = CATEGORIZED_SKILLS.map((cat) => ({
  label: cat.category,
  items: cat.items
}))

export const CURRENT_FOCUS = [
  'Jenkins & GitHub Actions Pipelines',
  'Docker & Kubernetes Labs',
  'Terraform & Ansible IaC',
  'Prometheus & Grafana Telemetry',
  'Trivy & SonarQube Quality Gates',
  'AWS & Azure (AZ-104)',
  'MCA at Chandigarh University'
]

export const EXPERTISE = [
  'Linux Production Operations',
  'Jenkins CI/CD Pipelines',
  'JFrog Artifactory Workflows',
  'Release & Rollback Management',
  'Kafka, ZooKeeper & Kafdrop',
  'JBoss, WebLogic & Tomcat',
  'IBM DB2 & SQL Operations',
  'Shell / Bash & Python Scripting',
  'Docker & Kubernetes Labs',
  'Terraform & Ansible',
  'Prometheus & Grafana',
  'Microsoft Azure (AZ-104)'
]
