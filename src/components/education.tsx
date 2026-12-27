
"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  GraduationCap,
  CalendarDays,
  MapPin,
  BookOpen,
  Award,
} from "lucide-react";

const education = [
  {
    degree: "MSc Cyber Security",
    university: "University of Birmingham",
    location: "Birmingham, United Kingdom",
    duration: "September 2023 – December 2024",
    grade: "Distinction",
    description:
      "Advanced postgraduate study covering offensive security, cryptography, digital forensics, and secure system design.",
    modules: [
      "Network Security & Cryptography",
      "Forensics, Malware & Penetration Testing",
      "Designing & Managing Secure Systems",
      "Secure Software & Hardware Systems",
    ],
    dissertation:
      "Symmetric Cryptographic Algorithm Performance Testing Framework",
  },
  {
    degree: "Bachelor's in Information Technology",
    university: "Sri Venkateswara College of Engineering, Anna University",
    location: "Chennai, India",
    duration: "August 2019 – June 2023",
    grade: "CGPA: 9.14 / 10",
    description:
      "Undergraduate education in information technology, programming, computer networks, databases, and software engineering.",
    modules: [
      "Computer Networks",
      "Programming",
      "Database Management",
      "Operating Systems",
      "Software Engineering",
    ],
    dissertation: "Secure Chat Application with End-to-End Encryption",
  },
];

export default function Education() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="education" className="relative px-6 py-24">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12">
          <p className="mb-3 font-mono text-sm tracking-widest text-primary">
            06 / ACADEMIC BACKGROUND
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            My{" "}
            <span className="gradient-text">Education</span>
          </h2>

          <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">

          {education.map((item, index) => (
            <motion.article
              key={item.degree}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 25 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.6,
                delay: reduceMotion ? 0 : index * 0.15,
              }}
              className="glass-card p-6 md:p-8"
            >

              <div className="mb-6 flex items-start gap-4">

                <div className="rounded-xl bg-primary/10 p-4">
                  <GraduationCap
                    size={35}
                    className="text-primary"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-bold md:text-2xl">
                    {item.degree}
                  </h3>

                  <p className="mt-2 font-medium text-primary">
                    {item.university}
                  </p>
                </div>

              </div>

              <div className="mb-5 space-y-3 text-sm text-muted">

                <p className="flex items-center gap-2">
                  <CalendarDays size={17} />
                  {item.duration}
                </p>

                <p className="flex items-center gap-2">
                  <MapPin size={17} />
                  {item.location}
                </p>

              </div>

              <div className="mb-6 inline-flex items-center gap-2 rounded-lg border border-accent/30 bg-accent/10 px-4 py-2">
                <Award size={20} className="text-accent" />

                <span className="font-semibold text-accent">
                  {item.grade}
                </span>
              </div>

              <p className="mb-6 text-sm leading-relaxed text-muted">
                {item.description}
              </p>

              <h4 className="mb-4 flex items-center gap-2 font-semibold">
                <BookOpen size={19} className="text-primary" />
                Relevant Modules
              </h4>

              <div className="flex flex-wrap gap-2">
                {item.modules.map((module) => (
                  <span
                    key={module}
                    className="rounded-md border border-border bg-background px-3 py-2 text-xs text-muted"
                  >
                    {module}
                  </span>
                ))}
              </div>

              {item.dissertation && (
                <div className="mt-6 border-t border-border pt-5">
                  <p className="mb-2 font-mono text-xs text-primary">
                    DISSERTATION
                  </p>

                  <p className="text-sm leading-relaxed">
                    {item.dissertation}
                  </p>
                </div>
              )}

            </motion.article>
          ))}

        </div>
      </div>
    </section>
  );
}
