
"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  Globe,
  Network,
  Smartphone,
  Server,
  Car,
  Radar,
  Code,
  Binary,
} from "lucide-react";

const skillCategories = [
  {
    icon: Globe,
    title: "Web Application Security",
    description:
      "Manual and automated security assessments of web applications.",
    skills: [
      "OWASP Top 10",
      "Burp Suite Professional",
      "SQL Injection",
      "XSS",
      "SSRF",
      "CSRF",
      "IDOR",
      "Access Control",
      "Session Management",
      "File Upload Security",
    ],
  },
  {
    icon: Network,
    title: "API Security",
    description:
      "Security testing of REST APIs, authentication and business logic.",
    skills: [
      "Postman",
      "REST APIs",
      "OWASP API Top 10",
      "JWT",
      "BOLA",
      "Rate Limiting",
      "CORS",
      "Authentication",
      "Authorization",
      "Business Logic Testing",
    ],
  },
  {
    icon: Smartphone,
    title: "Mobile Application Security",
    description:
      "Android and iOS application security assessments.",
    skills: [
      "MobSF",
      "JADX",
      "APKTool",
      "ADB",
      "Static Analysis",
      "Dynamic Analysis",
      "Manifest Analysis",
      "OWASP MASVS",
      "OWASP MASTG",
    ],
  },
  {
    icon: Server,
    title: "Network & Infrastructure Security",
    description:
      "Network reconnaissance, vulnerability scanning and traffic analysis.",
    skills: [
      "Nmap",
      "Nessus",
      "Wireshark",
      "Nikto",
      "Gobuster",
      "FFUF",
      "Kali Linux",
      "Linux",
      "TLS Analysis",
      "OpenSSL",
    ],
  },
  {
    icon: Car,
    title: "Automotive Cybersecurity",
    description:
      "Threat modelling, risk assessment and automotive security engineering.",
    skills: [
      "ISO/SAE 21434",
      "UNECE R155",
      "UNECE R156",
      "TARA",
      "STRIDE",
      "Itemis",
      "ECU Security",
      "ASPICE",
    ],
  },
  {
    icon: Radar,
    title: "Threat Intelligence & SOC",
    description:
      "Security monitoring, vulnerability intelligence and incident analysis.",
    skills: [
      "Splunk",
      "SIEM",
      "EDR",
      "IOC Analysis",
      "CVE Research",
      "CVSS",
      "Security Advisories",
      "Incident Response",
      "Threat Analysis",
    ],
  },
  {
    icon: Code,
    title: "Programming & Automation",
    description:
      "Scripting, security automation and local AI integration.",
    skills: [
      "Python",
      "Bash",
      "PowerShell",
      "Git",
      "GitHub",
      "Ollama",
      "Security Automation",
      "Cryptographic Benchmarking",
    ],
  },
  {
    icon: Binary,
    title: "Reverse Engineering",
    description:
      "Binary inspection, application analysis and security research.",
    skills: [
      "Ghidra",
      "IDA",
      "GHex",
      "Binary Analysis",
      "Malware Analysis",
      "Digital Forensics",
    ],
  },
];

export default function Skills() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="skills" className="relative px-6 py-24">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12">
          <p className="mb-3 font-mono text-sm tracking-widest text-primary">
            03 / TECHNICAL EXPERTISE
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Technical{" "}
            <span className="gradient-text">Skills</span>
          </h2>

          <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />

          <p className="mt-5 max-w-2xl text-muted">
            A collection of cybersecurity tools, technologies,
            frameworks, and methodologies developed through
            professional experience, academic research,
            and hands-on security assessments.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

          {skillCategories.map((category, index) => (
            <motion.article
              key={category.title}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 25 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
                delay: reduceMotion ? 0 : (index % 3) * 0.1,
              }}
              className="glass-card p-6"
            >

              <div className="mb-5 inline-flex rounded-xl bg-primary/10 p-3">
                <category.icon
                  size={28}
                  className="text-primary"
                />
              </div>

              <h3 className="mb-3 text-xl font-bold">
                {category.title}
              </h3>

              <p className="mb-6 text-sm leading-relaxed text-muted">
                {category.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-border bg-background px-3 py-1.5 text-xs text-muted transition-colors hover:border-primary hover:text-primary"
                  >
                    {skill}
                  </span>
                ))}
              </div>

            </motion.article>
          ))}

        </div>
      </div>
    </section>
  );
}
