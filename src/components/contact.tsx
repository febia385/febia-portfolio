"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { motion, useReducedMotion } from "motion/react";

import {
  Mail,
  BriefcaseBusiness,
  GitBranch,
  MapPin,
  Send,
  ShieldCheck,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
} from "lucide-react";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

export default function Contact() {
  const reduceMotion = useReducedMotion();

  const [form, setForm] = useState(initialForm);

  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const [feedback, setFeedback] = useState("");

  const inputClass =
    "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20";

  function updateField(
    field: keyof typeof initialForm,
    value: string
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (status === "loading") return;

    setStatus("loading");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to send message."
        );
      }

      setStatus("success");
      setFeedback(
        "Thank you! Your message has been sent successfully."
      );
      setForm(initialForm);
    } catch (error) {
      setStatus("error");

      setFeedback(
        error instanceof Error &&
        !(error instanceof SyntaxError)
          ? error.message
          : "Unable to send your message. Please try again later."
      );
    }
  }

  return (
    <section
      id="contact"
      className="relative px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}

        <div className="mb-12">
          <p className="mb-3 font-mono text-sm tracking-widest text-primary">
            09 / LET&apos;S CONNECT
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Get In{" "}
            <span className="gradient-text">
              Touch
            </span>
          </h2>

          <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />

          <p className="mt-5 max-w-2xl leading-relaxed text-muted">
            Interested in cybersecurity, professional
            collaborations or security research?
            I would love to hear from you.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">

          {/* Contact Information */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, x: -20 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.5,
            }}
            className="space-y-5"
          >

            {/* Email */}

            <a
              href="mailto:febiathomas446@gmail.com"
              className="glass-card flex items-center gap-4 p-5"
            >
              <div className="rounded-xl bg-blue-500/10 p-4 text-primary">
                <Mail size={25} />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="mb-1 font-semibold">
                  Email
                </h3>

                <p className="break-all text-sm text-muted">
                  febiathomas446@gmail.com
                </p>
              </div>

              <ArrowUpRight
                size={18}
                className="shrink-0 text-muted"
              />
            </a>

            {/* LinkedIn */}

            <a
              href="https://www.linkedin.com/in/febia-thomas-bb3415175/"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card flex items-center gap-4 p-5"
            >
              <div className="rounded-xl bg-blue-500/10 p-4 text-primary">
                <BriefcaseBusiness size={25} />
              </div>

              <div className="flex-1">
                <h3 className="mb-1 font-semibold">
                  LinkedIn
                </h3>

                <p className="text-sm text-muted">
                  Connect with me professionally
                </p>
              </div>

              <ArrowUpRight
                size={18}
                className="text-muted"
              />
            </a>

            {/* GitHub Placeholder */}

            <div className="glass-card flex items-center gap-4 p-5">
              <div className="rounded-xl bg-purple-500/10 p-4 text-accent">
                <GitBranch size={25} />
              </div>

              <div className="flex-1">
                <h3 className="mb-1 font-semibold">
                  GitHub
                </h3>

                <p className="text-sm text-muted">
                  Projects and repositories coming soon
                </p>
              </div>
            </div>

            {/* Location */}

            <div className="glass-card flex items-center gap-4 p-5">
              <div className="rounded-xl bg-blue-500/10 p-4 text-primary">
                <MapPin size={25} />
              </div>

              <div>
                <h3 className="mb-1 font-semibold">
                  Location
                </h3>

                <p className="text-sm text-muted">
                  Chennai, India
                </p>
              </div>
            </div>

            {/* Professional Interests */}

            <div className="rounded-2xl border border-border bg-gradient-to-br from-blue-500/5 to-purple-500/10 p-6">

              <div className="mb-4 flex items-center gap-3">
                <ShieldCheck
                  size={23}
                  className="text-primary"
                />

                <h3 className="font-semibold">
                  Professional Interests
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  "Penetration Testing",
                  "Application Security",
                  "Cybersecurity",
                  "Security Research",
                  "Threat Intelligence",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-border bg-card px-3 py-2 text-xs text-muted"
                  >
                    {item}
                  </span>
                ))}
              </div>

            </div>
          </motion.div>

          {/* Contact Form */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, x: 20 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.5,
            }}
            className="rounded-2xl border border-border bg-card p-6 md:p-8"
          >

            <h3 className="mb-2 text-2xl font-bold">
              Send a Message
            </h3>

            <p className="mb-7 text-sm text-muted">
              Fill in the details below to get in touch.
            </p>

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              {/* Full Name */}

              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-medium"
                >
                  Full Name
                </label>

                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={100}
                  value={form.name}
                  onChange={(event) =>
                    updateField("name", event.target.value)
                  }
                  placeholder="Your full name"
                  className={inputClass}
                />
              </div>

              {/* Email */}

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-medium"
                >
                  Email Address
                </label>

                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  value={form.email}
                  onChange={(event) =>
                    updateField("email", event.target.value)
                  }
                  placeholder="you@example.com"
                  className={inputClass}
                />
              </div>

              {/* Subject */}

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm font-medium"
                >
                  Subject
                </label>

                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  minLength={3}
                  maxLength={150}
                  value={form.subject}
                  onChange={(event) =>
                    updateField("subject", event.target.value)
                  }
                  placeholder="Professional enquiry"
                  className={inputClass}
                />
              </div>

              {/* Message */}

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-medium"
                >
                  Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  required
                  minLength={10}
                  maxLength={2000}
                  rows={5}
                  value={form.message}
                  onChange={(event) =>
                    updateField("message", event.target.value)
                  }
                  placeholder="Write your message here..."
                  className={inputClass + " resize-y"}
                />

                <p className="mt-2 text-right text-xs text-muted">
                  {form.message.length}/2000 characters
                </p>
              </div>

              {/* Honeypot Field */}

              <div
                className="hidden"
                aria-hidden="true"
              >
                <label htmlFor="contact-website">
                  Website
                </label>

                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(event) =>
                    updateField("website", event.target.value)
                  }
                />
              </div>

              {/* Submit Button */}

              <button
                type="submit"
                disabled={status === "loading"}
                className="flex w-full items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3.5 font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              >

                {status === "loading" ? (
                  <>
                    <LoaderCircle
                      size={19}
                      className="animate-spin"
                    />
                    Sending Message...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}

              </button>

              {/* Submission Feedback */}

              {status === "success" && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-lg border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-600 dark:text-green-400"
                >
                  <CheckCircle2
                    size={20}
                    className="shrink-0"
                  />
                  {feedback}
                </div>
              )}

              {status === "error" && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-600 dark:text-red-400"
                >
                  <AlertCircle
                    size={20}
                    className="shrink-0"
                  />
                  {feedback}
                </div>
              )}

              <p className="flex items-center justify-center gap-2 text-center text-xs text-muted">
                <ShieldCheck size={15} />
                Your details are used to respond to your enquiry.
              </p>

            </form>

          </motion.div>

        </div>
      </div>
    </section>
  );
}