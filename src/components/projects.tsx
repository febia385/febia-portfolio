
"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ShieldCheck,
  LockKeyhole,
  Car,
  Smartphone,
  BrainCircuit,
  Radar,
  ChevronDown,
} from "lucide-react";

const categories = [
  "All",
  "Offensive Security",
  "Research",
  "Automotive",
  "Automation",
  "Threat Intelligence",
];

const projects = [
  {
    id: 1,
    icon: ShieldCheck,
    title: "Web & API Penetration Testing",
    category: "Offensive Security",
    type: "Professional",
    status: "Professional Experience",
    description:
      "Security assessments of web applications and REST APIs using manual and automated penetration testing methodologies.",
    highlights: [
      "OWASP Web and API security testing.",
      "Authentication and authorization assessments.",
      "Business logic and input validation testing.",
      "CVSS scoring and vulnerability reporting.",
      "Remediation validation and security retesting.",
    ],
    tools: [
      "Burp Suite",
      "Postman",
      "OWASP",
      "Kali Linux",
      "CVSS",
    ],
  },
  {
    id: 2,
    icon: LockKeyhole,
    title: "Cryptographic Algorithm Benchmarking",
    category: "Research",
    type: "MSc Dissertation",
    status: "Completed",
    description:
      "Comparative performance and security analysis of symmetric cryptographic algorithms across varying data sizes.",
    highlights: [
      "Benchmarked AES, DES, Blowfish and ChaCha20.",
      "Evaluated encryption and decryption performance.",
      "Measured CPU and memory resource consumption.",
      "Explored multithreading and scalability.",
      "Analysed cryptographic security considerations.",
    ],
    tools: [
      "Python",
      "AES",
      "DES",
      "Blowfish",
      "ChaCha20",
      "psutil",
    ],
  },
  {
    id: 3,
    icon: Car,
    title: "Automotive Threat Analysis & Risk Assessment",
    category: "Automotive",
    type: "Professional",
    status: "Completed Engagement",
    description:
      "Cybersecurity risk assessment of electric vehicle inductive charging systems using automotive security standards.",
    highlights: [
      "Identified cybersecurity assets and threat scenarios.",
      "Applied STRIDE threat modelling.",
      "Performed threat analysis and risk assessment.",
      "Evaluated cybersecurity controls.",
      "Supported ISO/SAE 21434 compliance activities.",
    ],
    tools: [
      "ISO/SAE 21434",
      "TARA",
      "STRIDE",
      "Itemis",
      "UNECE R155",
    ],
  },
  {
    id: 4,
    icon: Smartphone,
    title: "Mobile Application Security Assessment",
    category: "Offensive Security",
    type: "Professional",
    status: "Ongoing Practice",
    description:
      "Static and dynamic security analysis of Android applications, alongside static security assessments of iOS applications.",
    highlights: [
      "APK and IPA package inspection.",
      "Android manifest and permission analysis.",
      "Exported component security review.",
      "Application configuration and binary analysis.",
      "Android runtime security testing.",
    ],
    tools: [
      "MobSF",
      "JADX",
      "APKTool",
      "ADB",
      "OWASP MASVS",
    ],
  },
  {
    id: 5,
    icon: BrainCircuit,
    title: "Local AI Integration with Burp Suite",
    category: "Automation",
    type: "Personal Research",
    status: "In Development",
    description:
      "Exploring privacy-focused integration of locally hosted large language models into penetration testing workflows.",
    highlights: [
      "Configured a local Ollama environment.",
      "Deployed the Qwen 2.5 language model.",
      "Validated local model API communication.",
      "Explored Burp Suite extension integration.",
      "Focused on offline processing and data privacy.",
    ],
    tools: [
      "Ollama",
      "Qwen 2.5",
      "Burp Suite",
      "Java",
      "Kotlin",
      "Gradle",
    ],
  },
  {
    id: 6,
    icon: Radar,
    title: "Cyber Threat Intelligence & CVE Analysis",
    category: "Threat Intelligence",
    type: "Professional",
    status: "Ongoing Practice",
    description:
      "Monitoring emerging cybersecurity threats and analysing publicly disclosed vulnerabilities to support security awareness and remediation.",
    highlights: [
      "Research newly disclosed vulnerabilities.",
      "Analyse CVSS severity and exploitation impact.",
      "Review known exploited vulnerabilities.",
      "Prepare technical security advisories.",
      "Identify relevant remediation recommendations.",
    ],
    tools: [
      "CVE",
      "CVSS",
      "NVD",
      "CISA KEV",
      "Threat Intelligence",
    ],
  },
];

export default function Projects() {
  const [category, setCategory] = useState("All");
  const [expanded, setExpanded] = useState<number[]>([]);
  const reduceMotion = useReducedMotion();

  const filteredProjects = projects.filter(
    (project) =>
      category === "All" || project.category === category
  );

  function toggleProject(id: number) {
    setExpanded((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  return (
    <section id="projects" className="relative px-6 py-24">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12">
          <p className="mb-3 font-mono text-sm tracking-widest text-primary">
            05 / FEATURED WORK
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Cybersecurity{" "}
            <span className="gradient-text">Projects</span>
          </h2>

          <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />

          <p className="mt-5 max-w-2xl text-muted">
            Selected professional engagements, academic
            research, and personal projects demonstrating
            practical cybersecurity capabilities.
          </p>
        </div>

        {/* Category filters */}
        <div className="mb-10 flex flex-wrap gap-3">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                category === item
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-border bg-card text-muted hover:border-primary hover:text-primary"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Project cards */}
        <div className="grid items-start gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 20 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.4,
                delay: reduceMotion ? 0 : index * 0.07,
              }}
              className="glass-card overflow-hidden p-6"
            >

              <div className="mb-6 flex items-start justify-between gap-3">

                <div className="rounded-xl bg-primary/10 p-4">
                  <project.icon
                    size={32}
                    className="text-primary"
                  />
                </div>

                <span className="rounded-md border border-border bg-background px-3 py-1 text-xs text-muted">
                  {project.type}
                </span>

              </div>

              <p className="mb-2 font-mono text-xs text-primary">
                {project.category}
              </p>

              <h3 className="mb-4 text-xl font-bold">
                {project.title}
              </h3>

              <p className="mb-5 text-sm leading-relaxed text-muted">
                {project.description}
              </p>

              <div className="mb-5 flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md border border-border bg-background px-2 py-1 text-xs text-muted"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <p className="mb-5 text-xs text-primary">
                {project.status}
              </p>

              <button
                onClick={() => toggleProject(project.id)}
                aria-expanded={expanded.includes(project.id)}
                aria-controls={`project-details-${project.id}`}
                className="flex w-full items-center justify-between border-t border-border pt-4 text-sm font-medium text-primary"
              >
                {expanded.includes(project.id)
                  ? "Hide Details"
                  : "View Project Details"}

                <ChevronDown
                  size={18}
                  className={`transition-transform ${
                    expanded.includes(project.id)
                      ? "rotate-180"
                      : ""
                  }`}
                />
              </button>

              <div
                id={`project-details-${project.id}`}
                hidden={!expanded.includes(project.id)}
              >
                <ul className="mt-5 space-y-3">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 text-sm leading-relaxed text-muted"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>

            </motion.article>
          ))}
        </div>

        <p className="mt-8 text-sm italic text-muted">
          Professional engagements are presented in
          anonymised form to protect client confidentiality.
        </p>

      </div>
    </section>
  );
}
