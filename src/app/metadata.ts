import type { Metadata } from 'next'

export const metadata: Metadata = {
  title:
    'Mallikarjuna Kanal | DevOps Engineer & Release Automation',

  description:
    'Mallikarjuna Kanal is a System Engineer at Tata Consultancy Services (TCS BaNCS) specializing in Linux production operations, Jenkins CI/CD, JFrog Artifactory, middleware deployments, Kafka/ZooKeeper/Kafdrop, and DevOps automation.',

  keywords: [
    'Mallikarjuna Kanal',
    'DevOps Engineer',
    'Release Automation Engineer',
    'Platform Engineer',
    'Cloud DevOps Engineer',
    'Linux Administration',
    'Red Hat Linux',
    'RHEL',
    'Jenkins',
    'CI/CD Pipeline',
    'Release Automation',
    'Bash Scripting',
    'Shell Scripting',
    'JFrog Artifactory',
    'Production Deployment',
    'Application Support',
    'Application Operations',
    'Incident Triage',
    'Production Troubleshooting',
    'JBoss',
    'WebLogic',
    'Apache Tomcat',
    'Apache Kafka',
    'ZooKeeper',
    'Kafdrop',
    'IBM DB2',
    'SQL',
    'Docker',
    'Kubernetes',
    'AWS',
    'Azure',
    'Prometheus',
    'Grafana',
    'Git',
    'GitHub',
    'Infrastructure Automation',
    'DevOps Portfolio'
  ],

  authors: [{ name: 'Mallikarjuna Kanal' }],
  creator: 'Mallikarjuna Kanal',
  publisher: 'Mallikarjuna Kanal',

  formatDetection: {
    email: false,
    address: false,
    telephone: false
  },

  metadataBase: new URL('https://mallikarjuna-kanal.vercel.app'),

  alternates: {
    canonical: '/'
  },

  openGraph: {
    title: 'Mallikarjuna Kanal | DevOps Engineer',
    description:
      'DevOps engineering portfolio showcasing Linux production operations, Jenkins CI/CD, JFrog Artifactory, Kafka/ZooKeeper/Kafdrop, release automation, and cloud-native labs.',
    url: 'https://mallikarjuna-kanal.vercel.app',
    siteName: 'Mallikarjuna Kanal | DevOps Portfolio',
    images: [
      {
        url: '/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: 'Mallikarjuna Kanal - DevOps Engineer Portfolio'
      }
    ],
    locale: 'en_US',
    type: 'website'
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Mallikarjuna Kanal | DevOps Engineer',
    description:
      'Linux | Jenkins | CI/CD | JFrog Artifactory | Kafka & Kafdrop | Release Automation | Docker | Kubernetes | Cloud.',
    images: ['/opengraph-image.png']
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  }
}
