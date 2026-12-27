
"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  ChevronRight,
} from "lucide-react";

const experiences = [
  {
    role: "Security Analyst (VAPT)",
    company: "Strongbox IT",
    location: "Chennai, India",
    duration: "February 2026 – Present",
    current: true,
    responsibilities: [
      "Conduct web application, API, and mobile application penetration testing.",
      "Identify and validate vulnerabilities using manual and automated testing methodologies.",
      "Perform vulnerability severity assessment using CVSS and evaluate business impact.",
      "Prepare technical VAPT reports with proof of concept and remediation recommendations.",
      "Conduct remediation retesting and communicate security observations to clients.",
      "Perform CVE analysis, threat intelligence research, and security advisory preparation.",
    ],
    tools: [
      "Burp Suite",
      "Postman",
      "OWASP",
      "MobSF",
      "Kali Linux",
      "CVSS",
    ],
  },
  {
    role: "Cyber Security Engineer",
    company: "Test Base Solutions",
    location: "Coventry, United Kingdom",
    duration: "July 2024 – July 2025",
    current: false,
    responsibilities: [
      "Conducted Threat Analysis and Risk Assessments (TARA) for automotive inductive charging systems.",
      "Performed vulnerability assessment and penetration testing to identify and validate security weaknesses in automotive systems.",
      "Identified assets, threats, attack paths, and security risks across vehicle ECUs and wireless interfaces.",
      "Implemented and validated cybersecurity controls to mitigate identified attack scenarios.",
      "Utilised MATLAB for automotive system analysis and security validation.",
      "Contributed to threat modelling, cybersecurity requirements, and security control definition in alignment with ISO/SAE 21434 and UNECE R155/R156.",
    ],
    tools: [
      "MATLAB",
      "Burp Suite",
      "TARA",
      "STRIDE",
      "ISO/SAE 21434",
      "UNECE R155/R156",
    ],
  },
  {
    role: "Web Application Penetration Testing Intern",
    company: "Indian Server",
    location: "Chennai, India",
    duration: "August 2022 – October 2022",
    current: false,
    responsibilities: [
      "Performed security assessments across more than 20 web applications.",
      "Identified common web vulnerabilities including SQL injection and cross-site scripting.",
      "Used penetration testing tools to validate security weaknesses.",
      "Documented vulnerability findings and recommended remediation measures.",
    ],
    tools: [
      "Burp Suite",
      "Nmap",
      "SQL Injection",
      "XSS",
      "OWASP",
    ],
  },
];

export default function Experience() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mb-14">
          <p className="mb-3 font-mono text-sm tracking-widest text-primary">
            02 / CAREER JOURNEY
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Professional{" "}
            <span className="gradient-text">
              Experience
            </span>
          </h2>

          <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
        </div>

        <div className="relative border-l-2 border-primary/30 pl-7 md:ml-5 md:pl-12">

          {experiences.map((job, index) => (
            <motion.article
              key={job.role}
              initial={reduceMotion ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.6,
                delay: reduceMotion ? 0 : index * 0.1,
              }}
              className="relative mb-10 last:mb-0"
            >

              <div className="absolute -left-[43px] top-6 flex h-7 w-7 items-center justify-center rounded-full border-2 border-primary bg-background md:-left-[63px]">
                <div className="h-2.5 w-2.5 rounded-full bg-primary" />
              </div>

              <div className="glass-card p-6 md:p-8">

                <div className="mb-5 flex flex-wrap items-start justify-between gap-4">

                  <div className="flex items-start gap-4">

                    <div className="rounded-xl bg-primary/10 p-3">
                      <BriefcaseBusiness
                        size={25}
                        className="text-primary"
                      />
                    </div>

                    <div>
                      <h3 className="text-xl font-bold md:text-2xl">
                        {job.role}
                      </h3>

                      <p className="mt-1 font-medium text-primary">
                        {job.company}
                      </p>
                    </div>

                  </div>

                  {job.current && (
                    <span className="rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-xs text-green-600 dark:text-green-400">
                      Current Role
                    </span>
                  )}

                </div>

                <div className="mb-6 flex flex-wrap gap-5 text-sm text-muted">

                  <span className="flex items-center gap-2">
                    <CalendarDays size={16} />
                    {job.duration}
                  </span>

                  <span className="flex items-center gap-2">
                    <MapPin size={16} />
                    {job.location}
                  </span>

                </div>

                <div className="space-y-3">
                  {job.responsibilities.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-muted md:text-base"
                    >
                      <ChevronRight
                        size={18}
                        className="mt-1 shrink-0 text-primary"
                      />
                      <p>{item}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap gap-2">
                  {job.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-border bg-background px-3 py-1.5 font-mono text-xs text-primary"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

              </div>
            </motion.article>
          ))}

        </div>
      </div>
    </section>
  );
}
