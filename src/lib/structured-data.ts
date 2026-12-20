
const BASE_URL = 'https://mallikarjuna-kanal.vercel.app'

interface StructuredDataProps {
  type: 'Person' | 'WebSite'
  data: Record<string, unknown>
}

export function generateStructuredData({
  type,
  data,
}: StructuredDataProps) {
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

      jobTitle: 'System Engineer | DevOps & Site Reliability Engineering',

      description:
        'System Engineer at Tata Consultancy Services with experience in Linux administration, Jenkins CI/CD, production deployments, application operations, release automation and infrastructure monitoring.',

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
        'Site Reliability Engineering',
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
        'Python Automation',
        'Shell Scripting',
        'Production Deployment',
        'Release Management',
        'Incident Management',
        'Root Cause Analysis',
        'Application Monitoring',
        'Prometheus',
        'Grafana',
        'Docker',
        'Kubernetes',
        'AWS',
        'Microsoft Azure',
        'Terraform',
        'Ansible',
        'WebLogic',
        'JBoss',
        'Apache Tomcat',
        'IBM DB2',
        'Oracle Database',
        'Container Security',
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
      name: 'Mallikarjuna Kanal | Professional Portfolio',
      alternateName: 'Mallikarjuna Kanal DevOps Portfolio',
      url: BASE_URL,

      description:
        'Professional portfolio of Mallikarjuna Kanal, showcasing DevOps engineering, Site Reliability Engineering, Linux administration, CI/CD automation, infrastructure monitoring and cloud-native projects.',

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
  return {
    '@context': 'https://schema.org',
    '@graph': [
      getPersonSchema(),
      getWebSiteSchema(),
    ],
  }
}
