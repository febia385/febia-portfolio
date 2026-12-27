
"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  ShieldCheck,
  GraduationCap,
  Code2,
  Award,
  Fingerprint,
  Globe,
  Smartphone,
  Car,
} from "lucide-react";

const achievements = [
  {
    icon: GraduationCap,
    value: "Distinction",
    label: "MSc Cyber Security",
  },
  {
    icon: Award,
    value: "CEH & CySA+",
    label: "Professional Certifications",
  },
  {
    icon: ShieldCheck,
    value: "VAPT",
    label: "Security Assessments",
  },
  {
    icon: Code2,
    value: "9.14 / 10",
    label: "B.Tech CGPA",
  },
];

const domains = [
  { icon: Globe, name: "Web & API Security" },
  { icon: Smartphone, name: "Mobile Security" },
  { icon: Car, name: "Automotive Cybersecurity" },
  { icon: Fingerprint, name: "Threat Intelligence" },
];

export default function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="about" className="relative px-6 py-24">
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.6 }}
          className="mb-12"
        >
          <p className="mb-3 font-mono text-sm tracking-widest text-primary">
            01 / WHO AM I
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            About <span className="gradient-text">Me</span>
          </h2>

          <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: reduceMotion ? 0 : 0.6 }}
          >
            <h3 className="mb-6 text-2xl font-semibold">
              Exploring vulnerabilities.
              <br />
              <span className="text-primary">
                Engineering security.
              </span>
            </h3>

            <div className="space-y-5 leading-relaxed text-muted text-justify">
              <p>
                A Cybersecurity Professional
                with hands-on experience in penetration testing,
                vulnerability assessment, security engineering,
                and threat analysis.
              </p>

              <p>
                I hold an MSc in Cyber Security with Distinction
                from the University of Birmingham, United Kingdom,
                and a Bachelor&apos;s degree in Information Technology
                from Sri Venkateswara College of Engineering, Anna University.
              </p>

              <p>
                My professional experience spans Web application,
                API, Mobile application, and Automotive cybersecurity.
                I focus on identifying security weaknesses,
                evaluating their business impact, and recommending
                effective remediation strategies.
              </p>

              <p>
                My interests are around Offensive security,
                Application security, Threat intelligence, and the
                integration of emerging technologies into
                Cybersecurity workflows.
              </p>

            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {domains.map((domain) => (
                <div
                  key={domain.name}
                  className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-3 text-sm"
                >
                  <domain.icon size={18} className="text-primary" />
                  {domain.name}
                </div>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-5">
            {achievements.map((item, index) => (
              <motion.div
                key={item.label}
                initial={reduceMotion ? false : { opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.5,
                  delay: reduceMotion ? 0 : index * 0.1,
                }}
                className="glass-card flex flex-col justify-center p-6"
              >
                <item.icon
                  size={32}
                  className="mb-5 text-primary"
                />

                <h3 className="gradient-text text-xl font-bold md:text-2xl">
                  {item.value}
                </h3>

                <p className="mt-2 text-sm text-muted">
                  {item.label}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
