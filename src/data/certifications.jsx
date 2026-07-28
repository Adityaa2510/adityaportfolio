import { Cloud, Shield, Lock } from 'lucide-react';

export const CERTIFICATIONS = [
  {
    title: "AWS Certified Security – Specialty",
    issuer: "Amazon Web Services",
    date: "2024",
    id: "AWS-SEC-9482",
    icon: <Cloud className="w-6 h-6 text-[#D2FF00]" />
  },
  {
    title: "Certified Ethical Hacker (CEH)",
    issuer: "EC-Council",
    date: "2023",
    id: "ECC-7731",
    icon: <Shield className="w-6 h-6 text-[#D2FF00]" />
  },
  {
    title: "CompTIA Security+",
    issuer: "CompTIA",
    date: "2023",
    id: "COMP-5544",
    icon: <Lock className="w-6 h-6 text-[#D2FF00]" />
  }
];
