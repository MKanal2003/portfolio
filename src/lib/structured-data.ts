interface StructuredDataProps {
  type: 'Person' | 'WebSite' | 'Organization'
  data: Record<string, unknown>
}

export function generateStructuredData({ type, data }: StructuredDataProps) {
  const baseSchema = {
    '@context': 'https://schema.org',
    '@type': type,
    ...data
  }

  return baseSchema
}

export function getPersonSchema() {
  return generateStructuredData({
    type: 'Person',
    data: {
      name: 'Mallikarjuna Kanal',
      jobTitle: 'Site Reliability & AppOps Engineer',
      url: 'https://mallikarjunakanal.vercel.app',
      sameAs: [
        'https://github.com/MKanal2003',
        'https://linkedin.com/in/mallikarjuna-kanal'
      ],
      email: 'mkanal2023@gmail.com',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Bengaluru',
        addressCountry: 'IN'
      },
      knowsAbout: [
        'Site Reliability Engineering',
        'Incident Response',
        'Observability',
        'Prometheus',
        'Grafana',
        'Kubernetes',
        'Docker',
        'Jenkins',
        'Linux',
        'Microsoft Azure'
      ]
    }
  })
}

export function getWebSiteSchema() {
  return generateStructuredData({
    type: 'WebSite',
    data: {
      name: 'Mallikarjuna Kanal Portfolio',
      url: 'https://mallikarjunakanal.vercel.app',
      description:
        'Site Reliability and AppOps Engineer focused on observability, incident response and release automation.',
      publisher: {
        '@type': 'Person',
        name: 'Mallikarjuna Kanal'
      }
    }
  })
}

export function getOrganizationSchema() {
  return generateStructuredData({
    type: 'Organization',
    data: {
      name: 'Mallikarjuna Kanal Portfolio',
      url: 'https://mallikarjunakanal.vercel.app',
      logo: 'https://mallikarjunakanal.vercel.app/logo.svg',
      sameAs: [
        'https://github.com/MKanal2003',
        'https://linkedin.com/in/mallikarjuna-kanal'
      ]
    }
  })
}
