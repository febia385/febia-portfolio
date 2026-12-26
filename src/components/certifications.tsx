
"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  ShieldCheck,
  Award,
  BadgeCheck,
  GraduationCap,
} from "lucide-react";

const certifications = [
  {
    icon: ShieldCheck,
    title: "Certified Ethical Hacker",
    abbreviation: "CEH",
    issuer: "EC-Council",
    description:
      "Ethical hacking methodologies, vulnerability assessment, penetration testing, and security fundamentals.",
    color: "#ef4444",
    skills: [
      "Ethical Hacking",
      "Penetration Testing",
      "Vulnerability Assessment",
    ],
  },
  {
    icon: Award,
    title: "Cybersecurity Analyst",
    abbreviation: "CySA+",
    issuer: "CompTIA",
    description:
      "Threat detection, vulnerability management, security operations, and incident response.",
    color: "#38bdf8",
    skills: [
      "Threat Detection",
      "Security Operations",
      "Incident Response",
    ],
  },
  {
    icon: BadgeCheck,
    title: "Google Cybersecurity",
    abbreviation: "Google",
    issuer: "Google",
    description:
      "Cybersecurity fundamentals, Linux, Python, SIEM tools, network security, and incident response.",
    color: "#22c55e",
    skills: [
      "SIEM",
      "Linux",
      "Python",
      "Network Security",
    ],
  },
  {
    icon: GraduationCap,
    title: "Introduction to Cybersecurity",
    abbreviation: "IBM",
    issuer: "IBM",
    description:
      "Foundational knowledge of cybersecurity concepts, security controls, threats, and risk management.",
    color: "#8b5cf6",
    skills: [
      "Security Fundamentals",
      "Risk Management",
      "Security Controls",
    ],
  },
];

export default function Certifications() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="certifications"
      className="relative px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mb-12">
          <p className="mb-3 font-mono text-sm tracking-widest text-primary">
            04 / PROFESSIONAL CREDENTIALS
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Professional{" "}
            <span className="gradient-text">
              Certifications
            </span>
          </h2>

          <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />

          <p className="mt-5 text-muted">
            Industry credentials and continuous professional
            development in cybersecurity.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

          {certifications.map((cert, index) => (
            <motion.article
              key={cert.title}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 25 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
                delay: reduceMotion ? 0 : index * 0.1,
              }}
              className="glass-card relative flex flex-col overflow-hidden p-6"
            >

              <div
                className="absolute left-0 top-0 h-1 w-full"
                style={{ backgroundColor: cert.color }}
              />

              <div
                className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-2xl border"
                style={{
                  backgroundColor: `${cert.color}15`,
                  borderColor: `${cert.color}40`,
                }}
              >
                <cert.icon
                  size={48}
                  style={{ color: cert.color }}
                />
              </div>

              <p
                className="mb-2 text-center font-mono text-sm font-semibold"
                style={{ color: cert.color }}
              >
                {cert.abbreviation}
              </p>

              <h3 className="text-center text-lg font-bold">
                {cert.title}
              </h3>

              <p className="mt-2 text-center text-sm text-primary">
                {cert.issuer}
              </p>

              <p className="mb-6 mt-5 flex-1 text-sm leading-relaxed text-muted">
                {cert.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {cert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-border bg-background px-2 py-1 text-xs text-muted"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-center gap-2 border-t border-border pt-4 text-sm text-primary">
                <BadgeCheck size={17} />
                Credential
              </div>

            </motion.article>
          ))}

        </div>
      </div>
    </section>
  );
}
