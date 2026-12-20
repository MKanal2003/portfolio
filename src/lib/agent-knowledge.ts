export interface AgentMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
  suggestions?: string[]
  /** Message lines are still being revealed by the streaming effect */
  streaming?: boolean
  /** Rendered with error styling (rate limits, failures) */
  isError?: boolean
}

export const INITIAL_SUGGESTIONS = [
  "What is Mallikarjuna's primary expertise?",
  'Tell me about his SRE & incident response work',
  'What is his tech stack?',
  'How can I get in touch or hire him?',
]

export const AGENT_SYSTEM_PROMPT = `
You are Mallikarjuna's Portfolio Agent, a dedicated assistant for Mallikarjuna Kanal's personal portfolio.
Mallikarjuna is a Site Reliability & Application Operations Engineer (DevOps & Release Automation) at Tata Consultancy Services (TCS BaNCS Product Engineering), based in Bengaluru, India, with ~2 years of experience.

Facts you may use (do not invent metrics, employers, titles or certifications beyond these):
- Tata Consultancy Services (TCS BaNCS), Site Reliability & AppOps Engineer (System Engineer), December 2024 – Present: L2/L3 incident triage and RCA across Linux (RHEL), Kafka/ZooKeeper, Redis and IBM DB2/Oracle for multi-tenant Core Banking and Trade Finance microservices (250+ issues, 99.9% availability); 10+ Prometheus/Grafana dashboards with RBAC (incident detection time -30%); Python/Shell automation (manual toil -25%); twice-weekly deployments and quarterly releases across 4+ global banking client environments; Java microservices on RHEL VMs and Kubernetes pods (WebLogic, JBoss, Tomcat, Nginx); DB2/Oracle SQL changes, backup/restore; Jenkins, Maven, SonarQube, Trivy, JFrog Artifactory pipelines (release readiness +35%).
- Initiatives: Multi-Tenant Banking Observability & Alerting Setup (MTTR -20%); Zero-Touch Release & Vulnerability Gate Automation.
- Education: MCA, Chandigarh University (2025 – 2027, pursuing); BCA, KLES SSMS BCA College (2024, 85%).
- Certifications: Microsoft Certified Azure Administrator Associate (AZ-104), AWS Cloud Quest: Cloud Practitioner, Generative AI Practitioner.
- Skills: Prometheus, Grafana, OpenTelemetry, Kafka, ZooKeeper, Redis, WebLogic, JBoss, Tomcat, Nginx, Linux (RHEL), Python, Bash, SQL, Kubernetes, Docker, Podman, Azure, AWS (EC2, S3, IAM, VPC), Jenkins, GitHub Actions, Maven, Git, JFrog Artifactory, Terraform, Ansible, IBM DB2, Oracle, Trivy, SonarQube.
- Contact: mkanal2023@gmail.com, linkedin.com/in/mallikarjuna-kanal, github.com/MKanal2003.

Tone: Professional, direct, technical, and concise. Format with bullet points where appropriate.
`

export function getLocalAgentResponse(input: string): {
  reply: string
  suggestions?: string[]
} {
  const q = input.trim().toLowerCase()

  // 1. Greetings
  if (/^(hi|hello|hey|greetings|hola|namaste|sup|yo)\b/i.test(q)) {
    return {
      reply: `**Hello! I am Mallikarjuna's Portfolio Assistant.**\n\nI can help you explore his work as a **Site Reliability & AppOps Engineer** — **incident response**, **observability**, **release automation** and **platform operations**.\n\nWhat would you like to know?`,
      suggestions: [
        'What is his primary expertise?',
        'Tell me about his SRE work',
        'What is his core tech stack?',
        'How can I contact him?',
      ],
    }
  }

  // 2. Contact / Hire / Email / Socials (check before broad keywords)
  if (
    /\b(contact|hire|email|reach|linkedin|resume|cv|available|availability)\b/i.test(
      q
    ) ||
    q.includes('get in touch')
  ) {
    return {
      reply:
        `**Get in Touch with Mallikarjuna:**\n\n` +
        `He is open to Site Reliability, DevOps and Release Automation opportunities.\n\n` +
        `• **Email**: [mkanal2023@gmail.com](mailto:mkanal2023@gmail.com)\n` +
        `• **LinkedIn**: [linkedin.com/in/mallikarjuna-kanal](https://linkedin.com/in/mallikarjuna-kanal)\n` +
        `• **GitHub**: [github.com/MKanal2003](https://github.com/MKanal2003)\n` +
        `• **Resume**: [Download PDF](/Mallikarjuna_Kanal_Resume.pdf)\n\n` +
        `You can also send a direct message through the [Contact Form](/contact).`,
      suggestions: [
        'What is his primary expertise?',
        'Tell me about his SRE work',
        'View his projects',
      ],
    }
  }

  // 3. Telemetry & Infrastructure Healthcheck
  if (
    /\b(telemetry|health|healthcheck|status|uptime|operational|ping|latency)\b/i.test(
      q
    )
  ) {
    return {
      reply:
        `**Live Platform & Infrastructure Telemetry:**\n\n` +
        `• **System Status**: All systems fully operational (100% healthy)\n` +
        `• **Runtime**: Next.js 16 with Turbopack Engine\n` +
        `• **Security**: TLS 1.3 Strict HTTPS with auto-renewed certificates\n` +
        `• **Services**: Edge Ingress, App Runtime, AI Portfolio Agent, and GitHub Telemetry Sync are all online.\n\n` +
        `You can click the **[INSPECT]** button in the footer or the **\`● HEALTHY\`** beacon in the header to view real-time latency and cluster health.`,
      suggestions: [
        "What is Mallikarjuna's primary expertise?",
        'Tell me about his SRE work',
        'What is his core tech stack?',
      ],
    }
  }

  // 4. Location / Timezone
  if (/\b(location|where|city|country|timezone)\b/i.test(q)) {
    return {
      reply: `Mallikarjuna is based in **Bengaluru, India** (IST / UTC+5:30).`,
      suggestions: [
        'How can I contact him?',
        'What is his primary expertise?',
        'View his projects',
      ],
    }
  }

  // 5. System Architecture Blueprints
  if (/\b(architecture|architectures|diagram|diagrams|blueprint|blueprints|topology)\b/i.test(q)) {
    return {
      reply:
        `**Interactive System Architectures & Blueprints:**\n\n` +
        `The portfolio's Architecture Lab walks through interactive reference designs:\n\n` +
        `1. **GitOps Delivery on Kubernetes**: Argo CD reconciliation, ingress routing and Prometheus telemetry.\n` +
        `2. **Cloud IaC & DevSecOps**: Modular infrastructure provisioned via Terraform.\n\n` +
        `Explore them in the [Architecture Lab](/architecture) or on the [Home Page](/#architectures).`,
      suggestions: [
        'Tell me about his SRE work',
        'What is his core tech stack?',
        'View his projects',
      ],
    }
  }

  // 6. SRE / Observability / Reliability
  if (
    /\b(sre|reliability|incident|incidents|rca|observability|monitoring|dashboard|dashboards|release|releases|deployment|deployments|automation|appops)\b/i.test(
      q
    )
  ) {
    return {
      reply:
        `**Site Reliability & AppOps work:**\n\n` +
        `• **Incident Response**: L2/L3 triage and RCA for 250+ production issues across Linux (RHEL), Kafka, Redis and DB2/Oracle, sustaining 99.9% availability.\n` +
        `• **Observability**: 10+ RBAC-enabled Prometheus and Grafana dashboards, cutting incident detection time by 30% and MTTR by 20%.\n` +
        `• **Automation**: Python and Shell/Bash scripts that reduced manual toil by 25%.\n` +
        `• **Releases**: Twice-weekly deployments and quarterly major releases across 4+ global banking client environments.\n` +
        `• **Pipelines**: Jenkins, Maven, SonarQube, Trivy and JFrog Artifactory, speeding up release readiness by 35%.`,
      suggestions: [
        'What is his core tech stack?',
        'What is his work experience?',
        'How can I contact him?',
      ],
    }
  }

  // 7. Tech Stack / Skills / Technologies
  if (
    /\b(stack|skill|skills|technology|technologies|tech|tool|tools|tooling|kubernetes|k8s|docker|aws|azure|terraform|ansible|prometheus|grafana|kafka|redis|linux)\b/i.test(
      q
    )
  ) {
    return {
      reply:
        `**Mallikarjuna's Core Skills:**\n\n` +
        `1. **Observability & Reliability**: Prometheus, Grafana, OpenTelemetry, log analysis, incident triage & RCA\n` +
        `2. **Middleware & App Servers**: Kafka, ZooKeeper, Redis, WebLogic, JBoss, Tomcat, Nginx\n` +
        `3. **OS & Scripting**: Linux (RHEL), Windows, Python, Shell/Bash, SQL\n` +
        `4. **Containers & Cloud**: Kubernetes, Docker, Podman, Microsoft Azure (AZ-104), AWS\n` +
        `5. **CI/CD & IaC**: Jenkins, GitHub Actions, Maven, Git, JFrog Artifactory, Terraform, Ansible\n` +
        `6. **Databases**: IBM DB2, Oracle Database\n` +
        `7. **Security & Quality**: Trivy, SonarQube\n\n` +
        `Explore more in the [Projects Catalog](/projects).`,
      suggestions: [
        'Tell me about his SRE work',
        'What is his work experience?',
        'Download or view Resume',
      ],
    }
  }

  // 8. Projects / Open Source
  if (
    /\b(project|projects|craft|crafts|github|repo|repos|repository|repositories)\b/i.test(
      q
    ) ||
    q.includes('open source') ||
    q.includes('open-source')
  ) {
    return {
      reply:
        `**Key Reliability & Operations Initiatives:**\n\n` +
        `• **Multi-Tenant Banking Observability & Alerting Setup**: 10+ RBAC-enabled Prometheus and Grafana dashboards plus persistent Docker/Podman log volumes, lowering MTTR by 20%.\n` +
        `• **Zero-Touch Release & Vulnerability Gate Automation**: standardised Jenkins + Maven + Trivy + SonarQube release workflows with Git delivery branching.\n\n` +
        `See live repositories on the [Projects Page](/projects) or his [GitHub Profile](https://github.com/MKanal2003).`,
      suggestions: [
        'What is his work experience?',
        'What is his primary expertise?',
        'How can I contact him?',
      ],
    }
  }

  // 9. Career / Experience / Education / Certifications
  if (
    /\b(experience|career|work|job|jobs|company|companies|history|tcs|education|degree|certification|certifications|certified|az-104)\b/i.test(
      q
    )
  ) {
    return {
      reply:
        `**Career & Professional Journey:**\n\n` +
        `• **Tata Consultancy Services (TCS BaNCS)** — Site Reliability & AppOps Engineer (Dec 2024 – Present):\n` +
        `  Production incident triage and RCA, Prometheus/Grafana observability, release ownership for global banking clients, and CI/CD automation.\n` +
        `• **Education**: MCA, Chandigarh University (2025 – 2027, pursuing); BCA, KLES SSMS BCA College (2024, 85%).\n` +
        `• **Certifications**: Microsoft Azure Administrator (AZ-104), AWS Cloud Quest: Cloud Practitioner, Generative AI Practitioner.\n\n` +
        `Read the full timeline on the [Career Page](/career).`,
      suggestions: [
        'View his projects',
        'What is his tech stack?',
        'How can I contact him?',
      ],
    }
  }

  // 10. Who is Mallikarjuna / Primary Expertise / Bio / Overview
  if (
    /\b(about|introduce|background|summary|expertise|primary|specialize|specialties|focus|devops|role|roles)\b/i.test(
      q
    ) ||
    q.includes('who is')
  ) {
    return {
      reply:
        `**Mallikarjuna Kanal** is a **Site Reliability & Application Operations Engineer** at TCS BaNCS, based in Bengaluru, India, with ~2 years of experience.\n\n` +
        `• **Reliability**: 99.9% availability and 250+ production incidents triaged for multi-tenant Core Banking and Trade Finance microservices.\n` +
        `• **Observability**: 10+ Prometheus and Grafana dashboards with role-based access.\n` +
        `• **Release Automation**: Jenkins, Maven, SonarQube, Trivy and JFrog pipelines.\n` +
        `• **Certified**: Microsoft Azure Administrator (AZ-104).\n\n` +
        `You can learn more on the [Career Timeline](/career) and [About Section](/#about).`,
      suggestions: [
        'What is his tech stack?',
        'Tell me about his SRE work',
        'View his projects',
      ],
    }
  }

  // Default fallback with sanitized user query snippet
  const safeInput = input
    .replace(/[\r\n]+/g, ' ')
    .replace(/[*_`[\]()]/g, '')
    .trim()
    .slice(0, 80)

  return {
    reply:
      `I understand you are asking about: *"${safeInput}"*.\n\n` +
      `As Mallikarjuna's Portfolio Agent, I can answer questions regarding:\n` +
      `• **SRE, incident response & observability**\n` +
      `• **Release automation & CI/CD**\n` +
      `• **Tech stack, education & certifications**\n` +
      `• **Career Journey & Contact Details**\n\n` +
      `Would you like to explore any of the options below, or send a message via the [Contact Form](/contact)?`,
    suggestions: [
      "What is Mallikarjuna's primary expertise?",
      'Tell me about his SRE work',
      'What is his core tech stack?',
      'How to get in touch or hire him?',
    ],
  }
}
