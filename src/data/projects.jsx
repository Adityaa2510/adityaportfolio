// To add, edit, or remove a project, see CONTENT_GUIDE.md in the project root
// for copy-paste templates and instructions.
import { Cloud, Shield, Activity } from 'lucide-react';

export const PROJECTS = [
  {
    title: "Zero-Trust Cloud Architecture",
    description: "Designed and implemented a scalable, zero-trust network topology across AWS and Azure using Terraform and HashiCorp Vault.",
    tech: ["AWS", "Terraform", "Vault", "Python"],
    icon: <Cloud className="w-6 h-6" />,
    github: "https://github.com/alexmercer/zero-trust-cloud",
    live: "https://zero-trust-demo.example.com"
  },
  {
    title: "Automated K8s Security Scanner",
    description: "Built a CI/CD pipeline integration that automatically scans Kubernetes manifests and container images for vulnerabilities before deployment.",
    tech: ["Kubernetes", "Trivy", "GitHub Actions", "Go"],
    icon: <Shield className="w-6 h-6" />,
    github: "https://github.com/alexmercer/k8s-sec-scanner"
  },
  {
    title: "Real-time SIEM Dashboard",
    description: "Developed a centralized logging and monitoring solution processing 1M+ events/day with real-time alerting for security anomalies.",
    tech: ["ELK Stack", "Grafana", "React", "Node.js"],
    icon: <Activity className="w-6 h-6" />,
    github: "https://github.com/alexmercer/siem-dashboard",
    live: "https://siem-dashboard.example.com"
  },
  {
    title: "Real-time SIEM Dashboard",
    description: "Developed a centralized logging and monitoring solution processing 1M+ events/day with real-time alerting for security anomalies.",
    tech: ["ELK Stack", "Grafana", "React", "Node.js"],
    icon: <Activity className="w-6 h-6" />,
    github: "https://github.com/alexmercer/siem-dashboard",
    live: "https://siem-dashboard.example.com"
  }
];
