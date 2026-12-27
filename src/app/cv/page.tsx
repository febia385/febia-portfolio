import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import {
  ArrowLeft,
  Download,
  FileText,
  ExternalLink,
  ShieldCheck,
  GraduationCap,
  Award,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Curriculum Vitae",
  description:
    "View and download the professional CV of Febia Thomas, specialising in cybersecurity, penetration testing and security engineering.",
  alternates: {
    canonical: siteConfig.url + "/cv",
  },
};

const cvPath = "/documents/Febia-Thomas-CV.pdf";

const credentials = [
  {
    icon: GraduationCap,
    title: "MSc Cyber Security",
    description: "University of Birmingham - Distinction",
  },
  {
    icon: Award,
    title: "Professional Certifications",
    description: "CEH and CompTIA CySA+",
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity Expertise",
    description: "VAPT and Security Engineering",
  },
];

export default function CVPage() {
  return (
    <main className="cyber-grid relative min-h-screen overflow-hidden px-6 py-12 md:py-20">

      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

        <div className="absolute -right-32 bottom-20 h-96 w-96 rounded-full bg-purple-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* Back Button */}
        <Link
  href="/#home"
  scroll={true}
  className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-primary"
>
  <ArrowLeft size={18} />
  Back to Portfolio
</Link>

        {/* Page Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2">
              <FileText
                size={16}
                className="text-primary"
              />

              <span className="text-xs font-semibold tracking-wider text-primary">
                PROFESSIONAL PROFILE
              </span>
            </div>

            <h1 className="mb-4 text-4xl font-extrabold tracking-tight md:text-6xl">
              Curriculum{" "}
              <span className="gradient-text">
                Vitae
              </span>
            </h1>

            <p className="mb-2 text-xl font-semibold">
              Febia Thomas
            </p>

            <p className="max-w-xl leading-relaxed text-muted">
              Cybersecurity professional specialising in
              penetration testing, vulnerability assessment
              and security engineering.
            </p>
          </div>

          {/* Download Button */}
          <a
            href={cvPath}
            download="Febia-Thomas-CV.pdf"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3.5 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1"
          >
            <Download size={20} />
            Download CV
          </a>
        </div>

        {/* Professional Highlights */}
        <div className="mb-10 grid gap-4 md:grid-cols-3">
          {credentials.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="glass-card flex items-center gap-4 p-5"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  <Icon
                    size={24}
                    className="text-primary"
                  />
                </div>

                <div>
                  <h2 className="mb-1 text-sm font-semibold">
                    {item.title}
                  </h2>

                  <p className="text-xs leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* PDF Viewer */}
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">

          {/* PDF Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border px-5 py-4">

            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-primary/10 p-2">
                <FileText
                  size={22}
                  className="text-primary"
                />
              </div>

              <div>
                <p className="text-sm font-semibold">
                  Febia-Thomas-CV.pdf
                </p>

                <p className="text-xs text-muted">
                  PDF Document
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">

              <a
                href={cvPath}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open CV in a new tab"
                title="Open in new tab"
                className="rounded-lg border border-border p-2.5 text-muted transition-colors hover:border-primary hover:text-primary"
              >
                <ExternalLink size={18} />
              </a>

              <a
                href={cvPath}
                download="Febia-Thomas-CV.pdf"
                aria-label="Download CV"
                title="Download PDF"
                className="rounded-lg border border-border p-2.5 text-muted transition-colors hover:border-primary hover:text-primary"
              >
                <Download size={18} />
              </a>

            </div>
          </div>

          {/* Embedded PDF - Desktop */}
          <div className="hidden bg-slate-800 md:block">
            <iframe
              src={cvPath}
              title="Febia Thomas Curriculum Vitae"
              className="h-[850px] w-full border-0"
            />
          </div>

          {/* Mobile PDF Fallback */}
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center md:hidden">

            <div className="mb-6 rounded-2xl bg-primary/10 p-6">
              <FileText
                size={52}
                className="text-primary"
              />
            </div>

            <h2 className="mb-3 text-xl font-bold">
              View My Curriculum Vitae
            </h2>

            <p className="mb-6 max-w-sm text-sm leading-relaxed text-muted">
              Open the PDF in your browser or download
              a copy to view my professional experience,
              qualifications and technical expertise.
            </p>

            <a
              href={cvPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 font-semibold text-white"
            >
              View CV
              <ExternalLink size={18} />
            </a>

            <a
              href={cvPath}
              download="Febia-Thomas-CV.pdf"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary"
            >
              <Download size={16} />
              Download PDF
            </a>
          </div>
        </div>

        {/* Viewer Fallback */}
        <p className="mt-5 text-center text-sm text-muted">
          Having trouble viewing the PDF?{" "}
          <a
            href={cvPath}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary hover:underline"
          >
            Open it in a new tab.
          </a>
        </p>

        {/* Contact Section */}
        <div className="mt-12 rounded-2xl border border-border bg-card p-8 text-center">

          <h2 className="mb-3 text-2xl font-bold">
            Interested in Connecting?
          </h2>

          <p className="mb-6 text-muted">
            Get in touch to discuss cybersecurity,
            professional opportunities or collaboration.
          </p>

          <Link
            href="/#contact"
            className="inline-flex items-center justify-center rounded-xl border border-primary/40 bg-primary/10 px-6 py-3 font-semibold text-primary transition-colors hover:bg-primary/20"
          >
            Get In Touch
          </Link>

        </div>
      </div>
    </main>
  );
}