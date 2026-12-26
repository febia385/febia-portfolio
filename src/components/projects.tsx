
"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  LockKeyhole,
  ShieldCheck,
  MessageSquareLock,
  CalendarDays,
  ChevronRight,
  Smartphone,
} from "lucide-react";

const projects = [
  {
    title:
      "Symmetric Cryptographic Algorithm Performance Testing Framework",
    date: "June 2024",
    category: "Cryptography & Security Research",
    icon: LockKeyhole,
    description:
      "Developed a modular Python benchmarking framework to evaluate the performance, efficiency and scalability of symmetric cryptographic algorithms.",
    highlights: [
      "Evaluated AES, DES, Blowfish and ChaCha20 encryption algorithms.",
      "Measured encryption and decryption speed, CPU usage and memory consumption.",
      "Analysed algorithm scalability across different file sizes.",
      "Implemented multithreading and performance measurement using psutil and timeit.",
    ],
    technologies: [
      "Python",
      "AES",
      "DES",
      "Blowfish",
      "ChaCha20",
      "Multithreading",
      "psutil",
      "timeit",
      "Cryptography",
    ],
  },
  {
    title: "Penetration Testing and Security Assessment",
    date: "January 2024",
    category: "Wireless & IoT Security",
    icon: ShieldCheck,
    description:
      "Conducted a wireless security assessment of a Google Nest Outdoor Camera to identify security weaknesses and evaluate potential risks.",
    highlights: [
      "Performed wireless security testing using Kali Linux.",
      "Evaluated wireless communication security and device resilience.",
      "Identified security weaknesses and assessed their potential impact.",
      "Documented findings and provided remediation recommendations.",
    ],
    technologies: [
      "Kali Linux",
      "Wireless Security",
      "IoT Security",
      "Penetration Testing",
      "Vulnerability Assessment",
      "Security Reporting",
    ],
  },
  {
    title: "Secure Chat Application",
    date: "May 2023",
    category: "Secure Application Development",
    icon: MessageSquareLock,
    description:
      "Developed a secure messaging application incorporating encryption, authentication and role-based access control to protect user communications.",
    highlights: [
      "Implemented Blowfish encryption for secure messaging.",
      "Integrated JWT-based authentication and secure key exchange.",
      "Implemented role-based access control.",
      "Conducted vulnerability assessments covering SQL Injection, XSS and CSRF.",
    ],
    technologies: [
      "Blowfish",
      "JWT",
      "RBAC",
      "Python",
      "Burp Suite",
      "OWASP ZAP",
      "Secure Key Exchange",
      "Application Security",
    ],
  },
  {
  title: "Zrush – Mobile Application Security Assessment",
  date: "December 2026",
  category: "Mobile Application Security",
  icon: Smartphone,
  description:
    "Conducted a mobile application security assessment of Zrush across Android and iOS platforms, focusing on application security controls, configuration weaknesses and potential vulnerabilities.",
  highlights: [
    "Performed static analysis of Android APK and iOS IPA packages.",
    "Reviewed application permissions, exported components and security configurations.",
    "Analysed application binaries, embedded resources and sensitive data exposure.",
    "Assessed mobile security controls against OWASP MASVS guidelines.",
    "Documented security observations and remediation recommendations.",
  ],
  technologies: [
    "Android",
    "iOS",
    "MobSF",
    "JADX",
    "APKTool",
    "ADB",
    "Burp Suite",
    "Frida",
    "OWASP MASVS",
    "Mobile VAPT",
  ],
},
];

export default function Projects() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="projects"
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
            Portfolio
          </span>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white md:text-4xl">
            Featured Projects
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600 dark:text-slate-400">
  Selected professional and academic projects demonstrating
  practical expertise in penetration testing, mobile application
  security, cryptography and secure application development.
</p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.title}
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, y: 24 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: shouldReduceMotion
                    ? 0
                    : index * 0.1,
                }}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : { y: -5 }
                }
                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm transition-colors hover:border-blue-400/50 dark:border-slate-800 dark:bg-slate-900/50"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                  <Icon
                    className="h-6 w-6"
                    aria-hidden="true"
                  />
                </div>

                <span className="mb-3 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  {project.category}
                </span>

                <h3 className="mb-3 text-xl font-semibold leading-snug text-slate-900 dark:text-white">
                  {project.title}
                </h3>

                <div className="mb-4 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                  <CalendarDays
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                  {project.date}
                </div>

                <p className="mb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {project.description}
                </p>

                <div className="mb-6">
                  <h4 className="mb-3 text-sm font-semibold text-slate-900 dark:text-white">
                    Key Highlights
                  </h4>

                  <ul className="space-y-3">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400"
                      >
                        <ChevronRight
                          className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto border-t border-slate-200 pt-5 dark:border-slate-800">
                  <h4 className="mb-3 text-sm font-semibold text-slate-900 dark:text-white">
                    Technologies & Skills
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-blue-400/50 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:text-blue-400"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
