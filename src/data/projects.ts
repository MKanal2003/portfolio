import { GitHubIcon } from '@/components/icons/github'
import { GitHubActionsIcon } from '@/components/icons/tags/githubActions'
import { ZomatoIcon } from '@/components/icons/tags/zomato'
import { UberIcon } from '@/components/icons/tags/uber'
import { PrometheusIcon } from '@/components/icons/tags/prometheus'
import { AWSEKSIcon } from '@/components/icons/tags/awsEKS'
import { LinuxIcon } from '@/components/icons/tags/linux'
import { JenkinsIcon } from '@/components/icons/tags/jenkins'
import { KubernetesIcon } from '@/components/icons/tags/kubernetes'
import { DockerIcon } from '@/components/icons/tags/docker'
import { AzureIcon } from '@/components/icons/tags/azure'
import { AWSIcon } from '@/components/icons/tags/aws'
import { TerraformIcon } from '@/components/icons/tags/terraform'
import { AnsibleIcon } from '@/components/icons/tags/ansible'
import { AzureDevOpsIcon } from '@/components/icons/tags/azureDevOps'
import { DevOpsIcon } from '@/components/icons/tags/devops'

export const TAGS = {
  GITHUB: {
    name: 'GitHub',
    icon: GitHubIcon
  },
  GITHUB_ACTIONS: {
    name: 'GitHub Actions',
    icon: GitHubActionsIcon
  },
  ZOMATO: {
    name: 'Zomato',
    icon: ZomatoIcon
  },
  UBER: {
    name: 'Uber',
    icon: UberIcon
  },
  PROMETHEUS: {
    name: 'Prometheus',
    icon: PrometheusIcon
  },
  AWS_EKS: {
    name: 'AWS EKS',
    icon: AWSEKSIcon
  },
  LINUX: {
    name: 'Linux',
    icon: LinuxIcon
  },
  JENKINS: {
    name: 'Jenkins',
    icon: JenkinsIcon
  },
  KUBERNETES: {
    name: 'Kubernetes',
    icon: KubernetesIcon
  },
  DOCKER: {
    name: 'Docker',
    icon: DockerIcon
  },
  AZURE: {
    name: 'Azure',
    icon: AzureIcon
  },
  AWS: {
    name: 'AWS',
    icon: AWSIcon
  },
  TERRAFORM: {
    name: 'Terraform',
    icon: TerraformIcon
  },
  ANSIBLE: {
    name: 'Ansible',
    icon: AnsibleIcon
  },
  AZURE_DEVOPS: {
    name: 'Azure DevOps',
    icon: AzureDevOpsIcon
  },
  DEVOPS: {
    name: 'DevOps',
    icon: DevOpsIcon
  }
}

export const FEATURED_PROJECTS = [
  {
    category: 'Reliability & Operations',
    items: [
      {
        title: 'Multi-Tenant Banking Observability & Alerting',
        description:
          '10+ RBAC-enabled Prometheus and Grafana dashboards plus persistent Docker/Podman log volumes across banking microservices, lowering MTTR by 20%',
        url: '/career'
      },
      {
        title: 'Production Incident Triage & RCA',
        description:
          'L2/L3 triage across Linux, Kafka, Redis and DB2/Oracle layers: 250+ issues resolved at 99.9% availability',
        url: '/career'
      }
    ]
  },
  {
    category: 'Release Automation',
    items: [
      {
        title: 'Zero-Touch Release & Vulnerability Gate Automation',
        description:
          'Standardised Jenkins + Maven + Trivy + SonarQube release workflows with Git delivery branching, cutting manual deployment errors and rollback risk',
        url: '/career'
      },
      {
        title: 'Operational Toil Automation',
        description:
          'Python and Shell/Bash automation for health checks, log collection and environment validation, reducing manual toil by 25%',
        url: '/career'
      }
    ]
  }
]

export const PROJECTS: {
  title: string
  tags: { name: string; icon: React.ComponentType<React.SVGProps<SVGSVGElement>> }[]
  description: string
  link: { github?: string; preview?: string }
}[] = []
