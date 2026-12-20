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
    badges: ['TCS BaNCS', 'Bengaluru', 'Star of the Month'],
    jobs: [
      {
        title: 'System Engineer (DevOps, Linux Production Ops & Release Automation)',
        start: 'Dec 30, 2024',
        end: 'Present',
        description: [
          'Linux Production Operations: Administered and supported Linux application environments, monitoring services, processes, and runtime health under enterprise access restrictions (including controlled non-sudo service-account workflows).',
          'Jenkins CI/CD & Release Automation: Created, maintained, and troubleshot Jenkins pipelines and Shell/Bash scripts to automate build, deployment, and validation workflows for JAR/WAR artifacts.',
          'Messaging & Core Banking Config: Supported Apache Kafka, ZooKeeper, and Kafdrop message queue configurations and operations for a large-scale core banking platform.',
          'Application Deployment & Middleware: Performed manual and automated Java deployments, startups, restarts, and post-deployment validation across JBoss, Oracle WebLogic, and Apache Tomcat.',
          'Artifact Management: Managed JAR/WAR artifact retrieval and promotion workflows through JFrog Artifactory across build and deployment environments.',
          'Database & Release Support: Executed approved SQL operations on IBM DB2, supported release rollback procedures, and coordinated database and application recovery.',
          'Incident Troubleshooting: Investigated production and deployment incidents through Linux and application log analysis, collaborating with development and DB teams to restore service.',
          'Recognition: Awarded Star of the Month for contributions to Linux administration, CI/CD, Git deployments, and production deployment work.'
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
        start: '2021',
        end: '2024',
        description: [
          'Bachelor of Computer Applications, graduated in 2024 with 85%.'
        ]
      }
    ]
  }
]
