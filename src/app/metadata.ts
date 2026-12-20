
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title:
    'Mallikarjuna Kanal | DevOps Engineer & Site Reliability Engineer',

  description:
    'Mallikarjuna Kanal is a System Engineer at TCS specializing in Linux administration, Jenkins CI/CD, production deployments, release automation, Bash scripting, application operations and infrastructure monitoring. Exploring DevOps, Cloud and Site Reliability Engineering.',

  keywords: [
    'Mallikarjuna Kanal',
    'DevOps Engineer',
    'Site Reliability Engineer',
    'SRE Engineer',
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
    'Incident Management',
    'Production Troubleshooting',
    'JBoss',
    'WebLogic',
    'Apache Tomcat',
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

  authors: [
    { name: 'Mallikarjuna Kanal' }
  ],

  creator: 'Mallikarjuna Kanal',
  publisher: 'Mallikarjuna Kanal',

  formatDetection: {
    email: false,
    address: false,
    telephone: false
  },

  metadataBase: new URL(
    'https://mallikarjuna-kanal.vercel.app'
  ),

  alternates: {
    canonical: '/'
  },

  openGraph: {
    title:
      'Mallikarjuna Kanal | DevOps Engineer & SRE',

    description:
      'DevOps and Site Reliability Engineering portfolio showcasing Linux administration, Jenkins CI/CD, release automation, production deployments, infrastructure monitoring and cloud-native projects.',

    url: 'https://mallikarjuna-kanal.vercel.app',

    siteName: 'Mallikarjuna Kanal | Professional Portfolio',

    images: [
      {
        url: '/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: 'Mallikarjuna Kanal - DevOps and SRE Portfolio'
      }
    ],

    locale: 'en_US',
    type: 'website'
  },

  twitter: {
    card: 'summary_large_image',

    title:
      'Mallikarjuna Kanal | DevOps Engineer & SRE',

    description:
      'Linux | Jenkins | CI/CD | Release Automation | Docker | Kubernetes | Cloud | Site Reliability Engineering.',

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
