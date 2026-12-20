const BASE_URL = 'https://mallikarjuna-kanal.vercel.app'

interface StructuredDataProps {
  type: 'Person' | 'WebSite'
  data: Record<string, unknown>
}

export function generateStructuredData({ type, data }: StructuredDataProps) {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    ...data,
  }
}

export function getPersonSchema() {
  return generateStructuredData({
    type: 'Person',
    data: {
      '@id': `${BASE_URL}/#person`,
      name: 'Mallikarjuna Kanal',
      url: BASE_URL,
      jobTitle: 'System Engineer | DevOps & Release Automation',
      description:
        'System Engineer at Tata Consultancy Services (TCS BaNCS) specializing in Linux production operations, Jenkins CI/CD, JFrog Artifactory, JBoss/WebLogic/Tomcat deployments, Kafka/ZooKeeper/Kafdrop, and DevOps automation.',
      email: 'mkanal2023@gmail.com',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Bengaluru',
        addressRegion: 'Karnataka',
        addressCountry: 'IN',
      },
      worksFor: {
        '@type': 'Organization',
        name: 'Tata Consultancy Services',
        url: 'https://www.tcs.com/',
      },
      sameAs: [
        'https://github.com/MKanal2003',
        'https://www.linkedin.com/in/mallikarjuna-kanal',
      ],
      knowsAbout: [
        'DevOps Engineering',
        'Application Operations',
        'Linux Administration',
        'Red Hat Enterprise Linux',
        'Jenkins',
        'CI/CD Automation',
        'Git',
        'GitHub',
        'JFrog Artifactory',
        'Maven',
        'Bash Scripting',
        'Shell Scripting',
        'Production Deployment',
        'Release Management',
        'Incident Triage',
        'Root Cause Analysis',
        'Apache Kafka',
        'ZooKeeper',
        'Kafdrop',
        'JBoss',
        'WebLogic',
        'Apache Tomcat',
        'IBM DB2',
        'SQL',
        'Prometheus',
        'Grafana',
        'Docker',
        'Kubernetes',
        'AWS',
        'Microsoft Azure',
        'Terraform',
        'Ansible',
        'Trivy',
        'SonarQube',
      ],
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Chandigarh University',
      },
    },
  })
}

export function getWebSiteSchema() {
  return generateStructuredData({
    type: 'WebSite',
    data: {
      '@id': `${BASE_URL}/#website`,
      name: 'Mallikarjuna Kanal | DevOps Portfolio',
      alternateName: 'Mallikarjuna Kanal DevOps Portfolio',
      url: BASE_URL,
      description:
        'DevOps engineering portfolio of Mallikarjuna Kanal showcasing Linux production operations, Jenkins CI/CD, release automation, Kafka/ZooKeeper/Kafdrop, and cloud-native projects.',
      inLanguage: 'en-IN',
      publisher: {
        '@id': `${BASE_URL}/#person`,
      },
      author: {
        '@id': `${BASE_URL}/#person`,
      },
    },
  })
}

export function getStructuredData() {
  return [getPersonSchema(), getWebSiteSchema()]
}
