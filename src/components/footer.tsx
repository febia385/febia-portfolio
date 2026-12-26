import {
  Shield,
  Mail,
  BriefcaseBusiness,
  ArrowUp,
} from "lucide-react";

const footerLinks = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Blog", href: "#blog" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card px-6">

      <div className="mx-auto max-w-7xl">

        <div className="grid gap-10 py-12 md:grid-cols-3">

          {/* Brand */}

          <div>
            <a
              href="#home"
              className="mb-4 inline-flex items-center gap-3"
            >
              <div className="rounded-lg bg-blue-500/10 p-2 text-primary">
                <Shield size={25} />
              </div>

              <span className="text-xl font-bold gradient-text">
                Febia Thomas
              </span>
            </a>

            <p className="max-w-sm text-sm leading-relaxed text-muted">
              Cybersecurity professional focused on
              penetration testing, application security,
              security engineering and continuous learning.
            </p>
          </div>

          {/* Navigation */}

          <div>
            <h3 className="mb-4 font-semibold">
              Quick Links
            </h3>

            <div className="grid grid-cols-2 gap-3">
              {footerLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm text-muted transition-colors hover:text-primary"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Social Links */}

          <div>
            <h3 className="mb-4 font-semibold">
              Connect With Me
            </h3>

            <div className="flex gap-3">

              <a
                href="https://www.linkedin.com/in/febia-thomas-bb3415175/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="rounded-lg border border-border bg-background p-3 text-muted transition-colors hover:border-primary hover:text-primary"
              >
                <BriefcaseBusiness size={20} />
              </a>

              <a
                href="mailto:febiathomas446@gmail.com"
                aria-label="Send email"
                className="rounded-lg border border-border bg-background p-3 text-muted transition-colors hover:border-primary hover:text-primary"
              >
                <Mail size={20} />
              </a>

            </div>

            <p className="mt-5 text-sm text-muted">
              Chennai, India
            </p>
          </div>

        </div>

        {/* Copyright */}

        <div className="flex flex-col items-center justify-between gap-4 border-t border-border py-6 md:flex-row">

          <p className="text-xs text-muted">
            © 2026 Febia Thomas. All rights reserved.
          </p>

          <p className="text-xs text-muted">
            Designed & Built by Febia Thomas
          </p>

          <a
            href="#home"
            className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs text-muted transition-colors hover:border-primary hover:text-primary"
          >
            Back to Top
            <ArrowUp size={15} />
          </a>

        </div>

      </div>
    </footer>
  );
}