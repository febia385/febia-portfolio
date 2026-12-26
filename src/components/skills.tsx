
"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  ShieldCheck,
  Globe,
  Smartphone,
  Network,
  Car,
  Code2,
  Terminal,
  LockKeyhole,
} from "lucide-react";

const skillCategories = [
  {
    title: "Vulnerability Assessment & Penetration Testing",
    icon: ShieldCheck,
    description:
      "Manual and automated security assessments, vulnerability validation and technical reporting.",
    skills: [
      "VAPT",
      "Burp Suite Professional",
      "Nessus",
      "OWASP Top 10",
      "Vulnerability Validation",
      "CVSS",
      "PoC Development",
      "Security Reporting",
      "Remediation Retesting",
    ],
  },
  {
    title: "Web & API Security",
    icon: Globe,
    description:
      "Security assessment of web applications, REST APIs, authentication and access control mechanisms.",
    skills: [
      "Postman",
      "REST APIs",
      "OWASP API Top 10",
      "Broken Access Control",
      "IDOR",
      "SQL Injection",
      "NoSQL Injection",
      "XSS",
      "CSRF",
      "SSRF",
      "JWT",
      "Rate Limiting",
      "Security Headers",
      "File Upload Security",
    ],
  },
  {
    title: "Mobile Application Security",
    icon: Smartphone,
    description:
      "Static and dynamic security assessments of Android and iOS applications.",
    skills: [
      "Android Security",
      "iOS Security",
      "MobSF",
      "Frida",
      "JADX",
      "APKTool",
      "ADB",
      "Static Analysis",
      "Dynamic Analysis",
      "OWASP MASVS",
    ],
  },
  {
    title: "Network Security",
    icon: Network,
    description:
      "Network assessment, service enumeration, traffic analysis and vulnerability identification.",
    skills: [
      "Nmap",
      "Wireshark",
      "FFUF",
      "Gobuster",
      "TCP/IP",
      "DNS",
      "HTTP/HTTPS",
      "TLS/SSL",
      "Network Enumeration",
      "Vulnerability Scanning",
    ],
  },
  {
    title: "Automotive Cybersecurity",
    icon: Car,
    description:
      "Automotive security engineering, threat modelling, risk assessment and security validation.",
    skills: [
      "TARA",
      "STRIDE",
      "MATLAB",
      "Itemis",
      "ECU Security",
      "Automotive VAPT",
      "Attack Path Analysis",
      "ISO/SAE 21434",
      "UNECE R155",
      "UNECE R156",
    ],
  },
  {
    title: "Programming & Scripting",
    icon: Code2,
    description:
      "Programming and scripting for security testing, automation and technical analysis.",
    skills: [
      "Python",
      "Bash",
      "PowerShell",
      "SQL",
      "JavaScript",
      "MATLAB",
      "Security Automation",
    ],
  },
  {
    title: "Operating Systems & Security Tools",
    icon: Terminal,
    description:
      "Security testing across different operating systems and technical environments.",
    skills: [
      "Kali Linux",
      "Ubuntu",
      "Windows",
      "WSL",
      "Git",
      "SQLMap",
      "BloodHound",
      "PowerView",
      "OWASP ZAP",
    ],
  },
  {
    title: "Cryptography & Security Standards",
    icon: LockKeyhole,
    description:
      "Cryptographic principles, secure communication and industry cybersecurity standards.",
    skills: [
      "AES",
      "DES",
      "Blowfish",
      "ChaCha20",
      "Encryption",
      "Hashing",
      "Digital Signatures",
      "ISO/IEC 27001",
      "GDPR",
      "OWASP",
    ],
  },
];

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="relative scroll-mt-24 px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Expertise
          </span>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white md:text-4xl">
            Technical Skills
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600 dark:text-slate-400">
            A comprehensive technical skill set spanning
            penetration testing, application security,
            automotive cybersecurity and security engineering.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.article
                key={category.title}
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, y: 24 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: shouldReduceMotion
                    ? 0
                    : index * 0.06,
                }}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : { y: -5 }
                }
                className="group rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm transition-colors hover:border-blue-400/50 dark:border-slate-800 dark:bg-slate-900/50"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                  <Icon
                    className="h-6 w-6"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mb-3 text-lg font-semibold text-slate-900 dark:text-white">
                  {category.title}
                </h3>

                <p className="mb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {category.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-blue-400/50 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:text-blue-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
