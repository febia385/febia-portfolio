"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ShieldCheck,
  Terminal,
  GraduationCap,
  ArrowRight,
  Download,
  ChevronDown,
  FileText,
  MapPin,
} from "lucide-react";

const highlights = [
  {
    icon: Terminal,
    title: "Penetration Testing",
    description: "Web, API & Mobile Security",
    location: null,
  },
  {
    icon: ShieldCheck,
    title: "Security Engineering",
    description: "Risk Assessment & Threat Analysis",
    location: null,
  },
  {
    icon: GraduationCap,
    title: "MSc Cyber Security",
    description: "University of Birmingham - OnSite",
    location: "Birmingham, United Kingdom",
  },
  {
    icon: GraduationCap,
    title: "BTech Information Technology",
    description: "Sri Venkateswara College of Engineering",
    location: "Chennai, India",
  },
];
export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="cyber-grid relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-32"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

        <div className="absolute -right-32 bottom-20 h-96 w-96 rounded-full bg-purple-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl">

        {/* Main Hero Section */}
        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Left Section */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, x: -40 }
            }
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >

            {/* Professional Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2">
              <ShieldCheck
                size={16}
                className="text-primary"
              />

              <span className="text-sm font-medium text-primary">
                Cybersecurity Professional
              </span>
            </div>

            {/* Introduction */}
            <p className="mb-3 text-lg font-medium text-muted">
              Hello, I&apos;m
            </p>

            {/* Name */}
            <h1 className="mb-5 text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              Febia{" "}
              <span className="gradient-text">
                Thomas
              </span>
            </h1>

            {/* Job Title */}
            <h2 className="mb-6 text-xl font-semibold text-foreground md:text-2xl">
              Security Analyst (VAPT){" "}
              <span className="text-primary">|</span>{" "}
              Cybersecurity Engineer
            </h2>

            {/* Professional Summary */}
            <p className="mb-8 max-w-xl text-justify text-base leading-relaxed text-muted md:text-lg">
              Cybersecurity professional with an MSc in Cyber
              Security from the University of Birmingham, United Kingdom,
              graduating with Distinction. Specialising in
              penetration testing, vulnerability assessment,
              application security and automotive cybersecurity.
              Passionate about identifying security weaknesses
              and building resilient digital systems.
            </p>

            {/* Certification Badges */}
            <div className="mb-8 flex flex-wrap gap-3">
              {[
                "CEH",
                "CompTIA CySA+",
                "MSc Cyber Security",
                "BTech IT"
              ].map((certification) => (
                <span
                  key={certification}
                  className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium"
                >
                  {certification}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3">

              {/* Explore My Work */}
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-3.5 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-blue-500/20"
              >
                Explore My Work
                <ArrowRight size={18} />
              </a>

              {/* Download CV */}
              <a
                href="/documents/Febia-Thomas-CV.pdf"
                download="Febia-Thomas-CV.pdf"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-primary/50 px-5 py-3.5 font-semibold text-primary transition-all duration-300 hover:-translate-y-1 hover:bg-primary/10"
              >
                <Download size={18} />
                Download CV
              </a>

              {/* View CV */}
              <Link
                href="/cv"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-5 py-3.5 font-semibold text-foreground transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:text-primary"
              >
                <FileText size={18} />
                View CV
              </Link>

            </div>
          </motion.div>

          {/* Right Section - Professional Photograph */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, scale: 0.9 }
            }
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.2,
            }}
            className="relative flex items-center justify-center"
          >
            <div className="relative">

              {/* Background Glow */}
              <div className="absolute -inset-8 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-3xl" />

              {/* Outer Decorative Ring */}
              <div className="absolute -inset-4 rounded-full border border-dashed border-primary/30" />

              {/* Profile Photograph */}
              <div className="animate-glow relative h-64 w-64 overflow-hidden rounded-full border-2 border-primary/30 bg-gradient-to-br from-primary/10 to-accent/20 shadow-2xl sm:h-80 sm:w-80 md:h-96 md:w-96">

                <Image
                  src="/images/profile.png"
                  alt="Febia Thomas - Cybersecurity Professional"
                  fill
                  priority
                  sizes="(max-width: 640px) 256px, (max-width: 768px) 320px, 384px"
                  className="object-cover object-top"
                />

              </div>

              {/* Floating Security Badge */}
              <motion.div
                animate={
                  reduceMotion
                    ? {}
                    : { y: [0, -8, 0] }
                }
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-3 -right-3 flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 shadow-xl sm:-right-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <ShieldCheck
                    size={23}
                    className="text-primary"
                  />
                </div>

                <div>
                  <p className="text-sm font-bold">
                    Offensive Security
                  </p>

                  <p className="text-xs text-muted">
                    Identify. Validate. Secure.
                  </p>
                </div>
              </motion.div>

            </div>
          </motion.div>
        </div>

        {/* Highlight Cards */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 30 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.4,
          }}
          className="mt-20 grid grid-cols-1 gap-5 sm:grid-cols-2"
        >
          {highlights.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="glass-card flex items-center gap-4 p-5"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10">
                  <Icon
                    size={25}
                    className="text-primary"
                  />
                </div>

                <div>
                  <h3 className="mb-1 font-semibold text-foreground">
                    {item.title}
                  </h3>

                  <p className="text-sm text-muted">
                    {item.description}
                  </p>
                  {item.location && (
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
                    <MapPin size={14} className="shrink-0 text-primary" />
                    {item.location}
                  </p>
                )}
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Scroll Indicator */}
        <div className="mt-12 flex justify-center">
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="animate-float flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-primary hover:text-primary"
          >
            <ChevronDown size={22} />
          </a>
        </div>

      </div>
    </section>
  );
}