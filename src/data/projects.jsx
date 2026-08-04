// To add, edit, or remove a project, see CONTENT_GUIDE.md in the project root
// for copy-paste templates and instructions.
import { Cloud, Shield, Activity } from 'lucide-react';

export const PROJECTS = [
  {
    title: "NetScope — Chrome DevTools Security Extension",
    description: " Developed a Manifest V3 Chrome DevTools extension that passively analyzes a web application's network traffic",
    tech: ["React", "TypeScript" ,"Vite" ,"Zustand"],
    icon: <Cloud className="w-6 h-6" />,
    github: "https://github.com/Adityaa2510/NETSCOPE.git",
    live: "https://zero-trust-demo.example.com"
  },
  {
    title: "AMSHunt — Attack Surface Management Platform",
    description: " Built a self-hosted Attack Surface Management (ASM) platform automating reconnaissance, asset discovery, technology fingerprinting, vulnerability scanning, and reporting.",
    tech: ["React", "FastAPI", "PostgreSQL", "Docker ", "Celery", "Redis"],
    icon: <Shield className="w-6 h-6" />,
    github: "https://github.com/Adityaa2510/AMSHunt.git"
  },
  {
    title: "Real-time SIEM Dashboard",
    description: "Developed a centralized logging and monitoring solution processing 1M+ events/day with real-time alerting for security anomalies.",
    tech: ["ELK Stack", "Grafana", "React", "Node.js"],
    icon: <Activity className="w-6 h-6" />,
    github: "https://github.com/Adityaa2510/siem-dashboard-module.git",
    live: "https://siem-dashboard.example.com"
  },
  
  {
    title: "Multi-Cloud Cost Governance Platform",
    description: "Built a FastAPI platform that prices infrastructure across Azure, AWS, and GCP from uploaded Terraform or Kubernetes manifests, with a migration and hybrid-allocation engine, waste/security detection, and a CI bot that blocks cost-regressing pull requests.",
    tech: ["FastAPI", "Python", "Docker", "Tailwind CSS"],
    icon: <Cloud className="w-6 h-6" />,
    github: "https://github.com/Adityaa2510/Cloud-Price-platform.git",
    live: "https://cloud-cost-platform.com"
  }
];
