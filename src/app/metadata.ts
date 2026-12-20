import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Mallikarjuna Kanal | Site Reliability & AppOps Engineer • DevOps & Release Automation',
  description:
    'Site Reliability and Application Operations Engineer at TCS BaNCS keeping multi-tenant banking microservices available, observable and releasing smoothly. Azure AZ-104 certified.',
  keywords: [
    'Site Reliability Engineer',
    'SRE',
    'AppOps',
    'DevOps Engineer',
    'Release Automation',
    'Incident Response',
    'Prometheus',
    'Grafana',
    'Kubernetes',
    'Docker',
    'Jenkins',
    'Azure AZ-104',
    'Linux RHEL',
    'Kafka',
    'Portfolio'
  ],
  authors: [{ name: 'Mallikarjuna Kanal' }],
  creator: 'Mallikarjuna Kanal',
  publisher: 'Mallikarjuna Kanal',
  formatDetection: {
    email: false,
    address: false,
    telephone: false
  },
  metadataBase: new URL('https://mallikarjunakanal.vercel.app'),
  alternates: {
    canonical: '/'
  },
  openGraph: {
    title: 'Mallikarjuna Kanal | Site Reliability & AppOps Engineer • DevOps & Release Automation',
    description:
    'Site Reliability and Application Operations Engineer at TCS BaNCS keeping multi-tenant banking microservices available, observable and releasing smoothly. Azure AZ-104 certified.',
    url: 'https://mallikarjunakanal.vercel.app',
    siteName: 'Mallikarjuna Kanal Portfolio',
    images: [
      {
        url: '/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: 'Mallikarjuna Kanal Portfolio'
      }
    ],
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mallikarjuna Kanal | Site Reliability & AppOps Engineer • DevOps & Release Automation',
    description:
    'Site Reliability and Application Operations Engineer at TCS BaNCS keeping multi-tenant banking microservices available, observable and releasing smoothly. Azure AZ-104 certified.',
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
