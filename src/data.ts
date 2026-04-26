// ============================================================
//  MUKUND KATE — Cloud Security Engineer & DevSecOps Specialist
// ============================================================

export const profile = {
  name: "Mukund Kate",
  firstName: "Mukund",
  lastName: "Kate",
  title: "Cloud Security Engineer",
  tagline: "Securing enterprise-scale cloud environments that protect millions.",
  subtitle:
    "Cloud Security Engineer · DevSecOps Specialist · Zero Trust Architect",
  location: "Pune, India",
  email: "mukundkate99@gmail.com",
  phone: "+91 9860010228",
  resumeUrl: "/resume.pdf",
  available: true,
  bio: `I engineer security into the fabric of cloud infrastructure — not as an afterthought, but as a foundational design principle. With 4+ years of hands-on experience securing multi-cloud environments across AWS and Azure, I've helped enterprise teams achieve shift-left security maturity while maintaining velocity.`,
  longBio: `My work spans the full security lifecycle — from architecting Zero Trust frameworks and hardening Kubernetes clusters, to building DevSecOps pipelines that catch vulnerabilities before they reach production. I hold AWS Certified Security – Specialty and Microsoft Azure Security Engineer Associate certifications, and I've consistently delivered measurable impact: 45% reduction in vulnerability backlogs, 95% cloud compliance posture, and 200+ engineering hours saved annually through automation. I believe the strongest security is invisible — baked into every commit, every deployment, every access decision.`,
  socials: {
    github: "https://github.com/mukundkate",
    linkedin: "https://linkedin.com/in/mukund-kate-100a75152",
    twitter: "",
    website: "",
  },
};

export const stats = [
  { label: "Vulnerability Reduction", value: 45, suffix: "%" },
  { label: "Cloud Compliance Posture", value: 95, suffix: "%" },
  { label: "Patch Compliance", value: 98, suffix: "%" },
  { label: "Hours Saved via Automation", value: 200, suffix: "+" },
];

export const expertise = [
  {
    title: "Cloud Security Architecture",
    description:
      "Designing and hardening multi-cloud environments across AWS and Azure with defense-in-depth strategies and least-privilege access.",
    icon: "ShieldCheck",
  },
  {
    title: "DevSecOps Pipeline Engineering",
    description:
      "Integrating SAST, DAST, and IaC scanning into CI/CD pipelines to achieve shift-left security maturity and eliminate vulnerabilities at source.",
    icon: "GitBranch",
  },
  {
    title: "Zero Trust & IAM Governance",
    description:
      "Implementing Zero Trust architectures with identity verification, micro-segmentation, and automated least-privilege access across hybrid cloud.",
    icon: "Lock",
  },
  {
    title: "Threat Detection & SIEM",
    description:
      "Configuring SIEM platforms with custom detection rules, automated SOAR workflows, and proactive threat hunting to maintain near-zero critical incidents.",
    icon: "Radar",
  },
  {
    title: "Vulnerability & Compliance",
    description:
      "Driving enterprise vulnerability management and compliance posture aligned to NIST CSF, CIS Benchmarks, ISO 27001, SOC 2, and PCI-DSS.",
    icon: "ClipboardCheck",
  },
  {
    title: "Infrastructure Automation",
    description:
      "Building security-hardened Terraform modules, Ansible playbooks, and Python automation to enforce policy-as-code across all deployments.",
    icon: "Terminal",
  },
];

export const experienceGroups = [
  {
    area: "Cloud Security Architecture & DevSecOps",
    highlights: [
      "Architected and secured AWS and Azure multi-cloud environments spanning 500+ workloads across Dev, QA, and Production — enforcing network segmentation, VPC peering controls, and Security Group hardening.",
      "Integrated SAST, DAST, and IaC security scanning (Checkov, tfsec) into CI/CD pipelines, reducing production security vulnerabilities by 35% and achieving shift-left security maturity.",
      "Designed Terraform-based policy-as-code frameworks (OPA, Sentinel) to enforce security guardrails across infrastructure deployments, eliminating misconfiguration-driven incidents.",
      "Implemented container security hardening for Kubernetes clusters including RBAC policies, Network Policies, Pod Security Standards, image scanning with IaC, and runtime protection.",
    ],
  },
  {
    area: "IAM, Identity Governance & Zero Trust",
    highlights: [
      "Designed least-privilege IAM and RBAC frameworks across AWS IAM, Azure AD, and CyberArk PAM — reduced excessive privileged access by 40% through automated access reviews and just-in-time provisioning.",
      "Led Zero Trust implementation across hybrid cloud, enforcing identity verification, micro-segmentation, and conditional access policies using Azure AD Conditional Access and AWS IAM Conditions.",
      "Managed SSL/TLS certificate lifecycle for 300+ digital assets using Sectigo, automating renewal workflows and reducing expiry-related incidents to near zero.",
    ],
  },
  {
    area: "Vulnerability Management & Compliance",
    highlights: [
      "Spearheaded enterprise vulnerability management using Rapid7 InsightVM — reduced vulnerability backlog by 45% through risk-based prioritization and automated patching.",
      "Achieved 98% patch compliance across Linux and Windows Server fleets; coordinated with platform teams to eliminate critical/high CVEs within SLA windows.",
      "Improved CSPM compliance score from 70% to 95% using AWS Security Hub, Azure Defender, and custom compliance rules aligned to CIS Benchmarks, NIST CSF, and ISO 27001.",
      "Automated compliance reporting pipelines (Python, Ansible), reducing manual effort by 60% and enabling real-time dashboards for security posture visibility.",
    ],
  },
  {
    area: "Threat Detection, SIEM & Incident Response",
    highlights: [
      "Managed CrowdStrike Falcon EDR/XDR deployment across enterprise endpoints; developed custom detection rules and optimized alert tuning to reduce false positives by 30%.",
      "Configured and maintained Microsoft Sentinel SIEM with custom KQL analytics rules, playbooks, and automated SOAR workflows for incident triage and response.",
      "Conducted threat hunting, log analysis, and forensic investigation for cloud security incidents; maintained near-zero critical production security incidents.",
    ],
  },
];

export const experience = {
  role: "Cyber Security Analyst — Cloud Security & DevSecOps",
  company: "Tata Consultancy Services (TCS)",
  period: "Dec 2021 — Present",
  location: "Pune, India",
  summary:
    "Securing enterprise-scale multi-cloud environments, building DevSecOps pipelines, and implementing Zero Trust architecture for one of the world's largest IT services organizations.",
};

export const skills = [
  {
    group: "Cloud Platforms",
    items: [
      "AWS (IAM, EC2, S3, VPC)",
      "CloudTrail",
      "Security Hub",
      "GuardDuty",
      "KMS / WAF",
      "Azure (AD, Defender, Sentinel)",
      "RBAC / Policy",
    ],
  },
  {
    group: "DevSecOps Tools",
    items: [
      "Terraform",
      "Ansible",
      "Jenkins",
      "Azure DevOps",
      "CI/CD",
      "SAST/DAST",
      "IaC Scanning (Checkov, tfsec)",
      "SonarQube",
    ],
  },
  {
    group: "Security Tools",
    items: [
      "Rapid7 InsightVM",
      "CrowdStrike Falcon (EDR/XDR)",
      "CyberArk (PAM)",
      "Sectigo",
      "Burp Suite",
    ],
  },
  {
    group: "SIEM & Monitoring",
    items: [
      "Microsoft Sentinel",
      "Splunk",
      "AWS Security Hub",
      "CloudWatch",
      "GuardDuty",
      "Azure Monitor",
      "Log Analytics",
    ],
  },
  {
    group: "Compliance Frameworks",
    items: [
      "NIST CSF",
      "CIS Benchmarks",
      "ISO 27001",
      "SOC 2",
      "PCI-DSS",
      "GDPR",
      "Zero Trust Architecture",
    ],
  },
  {
    group: "Scripting & Automation",
    items: [
      "Python",
      "PowerShell",
      "Bash",
      "Ansible Playbooks",
      "Terraform Modules",
      "Lambda Functions",
    ],
  },
  {
    group: "Container & K8s Security",
    items: [
      "Docker",
      "Kubernetes (RBAC)",
      "Network Policies",
      "Pod Security",
    ],
  },
  {
    group: "OS & Infrastructure",
    items: [
      "Linux (RHEL/Ubuntu)",
      "Windows Server",
      "Active Directory",
      "PKI",
      "SSL/TLS Certificate Lifecycle",
    ],
  },
];

export const projects = [
  {
    title: "Secure Multi-Account Cloud Architecture",
    category: "Cloud Security",
    description:
      "Architected an AWS Landing Zone with full environment isolation (Dev/QA/Prod) using AWS Organizations, SCPs, and Terraform modules — achieving 95% compliance on day-one deployment.",
    impact: "70% reduction in manual infrastructure effort",
    tech: ["AWS", "Terraform", "OPA Sentinel", "CloudTrail", "CloudWatch", "Security Hub"],
    accent: "from-cyan-500 to-blue-600",
    highlights: [
      "Built reusable, security-hardened Terraform modules with policy-as-code enforcement; automated CI/CD provisioning reducing manual infrastructure effort by 70%.",
      "Implemented centralized logging (CloudTrail, CloudWatch, Security Hub) and automated alerting for compliance drift and anomalous access patterns.",
    ],
  },
  {
    title: "DevSecOps Pipeline Automation",
    category: "DevSecOps",
    description:
      "Designed and implemented end-to-end DevSecOps pipelines integrating SAST (SonarQube), DAST (OWASP ZAP), container scanning, and IaC scanning (Checkov) gates.",
    impact: "200+ engineering hours saved annually",
    tech: ["SonarQube", "OWASP ZAP", "Checkov", "Python", "Ansible", "Jenkins"],
    accent: "from-emerald-500 to-teal-500",
    highlights: [
      "Automated security compliance reporting using Python and Ansible, enabling continuous compliance monitoring and real-time dashboards.",
    ],
  },
];

export const certifications = [
  {
    name: "AWS Certified Security — Specialty",
    issuer: "Amazon Web Services",
    icon: "aws",
  },
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    icon: "aws",
  },
  {
    name: "Microsoft Azure Security Engineer Associate (AZ-500)",
    issuer: "Microsoft",
    icon: "azure",
  },
  {
    name: "Azure Security Operations Analyst (SC-200)",
    issuer: "Microsoft",
    icon: "azure",
  },
  {
    name: "Microsoft Cybersecurity Architect Expert",
    issuer: "Microsoft",
    icon: "azure",
  },
];

export const education = [
  {
    school: "Savitribai Phule Pune University",
    degree: "M.Sc. Computer Science",
    period: "",
  },
  {
    school: "Savitribai Phule Pune University",
    degree: "B.Sc. Computer Science",
    period: "",
  },
];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Arsenal" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Credentials" },
  { id: "contact", label: "Contact" },
];
