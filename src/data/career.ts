export interface CareerEntry {
  company: string
  link?: string
  badges: string[]
  jobs: {
    title: string
    start: string
    end: string
    description: string[]
  }[]
}

export const CAREER: CareerEntry[] = [
  {
    company: 'Tata Consultancy Services',
    link: 'https://www.tcs.com',
    badges: ['TCS BaNCS', 'Bengaluru'],
    jobs: [
      {
        title: 'Site Reliability & AppOps Engineer (System Engineer)',
        start: 'Dec 2024',
        end: 'Present',
        description: [
          'Incident Response: Led L2/L3 production incident triage and root-cause analysis across Linux (RHEL), Kafka/ZooKeeper, Redis and IBM DB2/Oracle layers for multi-tenant Core Banking and Trade Finance microservices, resolving 250+ live and pre-prod issues while sustaining 99.9% availability.',
          'Observability: Designed and maintained 10+ Prometheus and Grafana dashboards with role-based access control for engineering and QA teams across regions, cutting incident detection time by 30%.',
          'Automation: Automated recurring health checks, log collection and environment validation with Python and Shell/Bash, reducing manual operational toil by 25%.',
          'Release Ownership: Owned twice-weekly application deployments and quarterly major production releases across 4+ global banking client environments, working with Spring Boot backend, QA and DBA teams.',
          'Middleware & Containers: Administered, deployed and troubleshot Java microservices across RHEL virtual machines and Kubernetes pods on WebLogic, JBoss, Tomcat and Nginx.',
          'Databases: Executed production SQL changes, backup/restore workflows and connection-pool verification on IBM DB2 and Oracle during scheduled release windows.',
          'CI/CD & Security: Automated build, security scanning and artifact promotion pipelines with Jenkins, Maven (JAR/WAR), SonarQube, Trivy and JFrog Artifactory, speeding up release readiness by 35%.'
        ]
      }
    ]
  },
  {
    company: 'Chandigarh University',
    badges: ['MCA', 'Pursuing'],
    jobs: [
      {
        title: 'MCA, Master of Computer Applications',
        start: '2025',
        end: '2027 (Pursuing)',
        description: [
          'Master of Computer Applications, currently pursuing.'
        ]
      }
    ]
  },
  {
    company: 'KLES SSMS BCA College',
    badges: ['BCA', '85%'],
    jobs: [
      {
        title: 'BCA, Bachelor of Computer Applications',
        start: '',
        end: '2024',
        description: [
          'Bachelor of Computer Applications, graduated in 2024 with 85%.'
        ]
      }
    ]
  }
]
