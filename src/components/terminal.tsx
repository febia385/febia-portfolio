"use client";
import { useRouter } from "next/navigation";
import {
  useState,
  useRef,
  useEffect,
  type KeyboardEvent,
  type FormEvent,
} from "react";

import {
  Terminal as TerminalIcon,
  Trash2,
  ChevronRight,
} from "lucide-react";

type TerminalEntry = {
  command: string;
  output: string;
};

const cvPath = "/documents/Febia-Thomas-CV.pdf";

const linkedinUrl =
  "https://www.linkedin.com/in/febia-thomas-bb3415175/";

const commands = [
  "help",
  "whoami",
  "skills",
  "experience",
  "education",
  "certs",
  "projects",
  "contact",
  "resume",
  "cv",
  "download",
  "linkedin",
  "ls",
  "pwd",
  "date",
  "history",
  "clear",
  "sudo",
  "hack",
  "exit",
  "cd",
];

const allowedSections = [
  "home",
  "about",
  "experience",
  "skills",
  "certifications",
  "projects",
  "education",
  "terminal",
  "blog",
  "contact",
];

const responses: Record<string, string> = {
  help: [
    "AVAILABLE COMMANDS",
    "",
    "whoami      - About me",
    "skills      - Technical skills",
    "experience  - Professional experience",
    "education   - Academic qualifications",
    "certs       - Professional certifications",
    "projects    - Featured projects",
    "contact     - Contact information",
    "resume      - CV information",
    "cv          - View curriculum vitae",
    "download    - Download CV",
    "linkedin    - Open LinkedIn profile",
    "ls          - List portfolio sections",
    "cd <name>   - Navigate to a section",
    "pwd         - Current terminal location",
    "date        - Current date and time",
    "history     - Command history",
    "clear       - Clear terminal",
    "sudo        - Request elevated privileges",
    "hack        - Security reminder",
    "exit        - Exit message",
    "",
    "KEYBOARD SHORTCUTS",
    "Up/Down Arrow - Command history",
    "Tab           - Command autocomplete",
    "Ctrl + L      - Clear terminal",
  ].join("\n"),

  whoami: [
    "Name: Febia Thomas",
    "Role: VAPT Tester | Cybersecurity Engineer",
    "Location: Chennai, India",
    "",
    "Cybersecurity professional specialising in:",
    "- Web application penetration testing",
    "- API security testing",
    "- Mobile application security",
    "- Automotive cybersecurity",
    "- Threat intelligence",
    "",
    "MSc Cyber Security - Distinction",
    "University of Birmingham",
  ].join("\n"),

  skills: [
    "TECHNICAL SKILLS",
    "",
    "[+] Web Application Security",
    "    Burp Suite, OWASP Top 10, SQLi, XSS",
    "    SSRF, CSRF, IDOR, Access Control",
    "",
    "[+] API Security",
    "    Postman, REST APIs, JWT, BOLA",
    "",
    "[+] Mobile Security",
    "    MobSF, JADX, APKTool, ADB",
    "",
    "[+] Network Security",
    "    Nmap, Nessus, Wireshark, Kali Linux",
    "",
    "[+] Automotive Cybersecurity",
    "    ISO/SAE 21434, TARA, STRIDE",
    "",
    "[+] Threat Intelligence",
    "    VAPT, MATLAB, CVE, CVSS, Threat Intelligence",
    "",
    "[+] Programming",
    "    Python, Bash, PowerShell",
    "",
    "[+] Reverse Engineering",
    "    Ghidra, IDA, Binary Analysis",
  ].join("\n"),

  experience: [
    "PROFESSIONAL EXPERIENCE",
    "",
    "[1] Junior VAPT Tester",
    "    Web, API and Mobile Security",
    "    Vulnerability Assessment",
    "    Penetration Testing and Reporting",
    "",
    "[2] Cyber Security Engineer",
    "    Test Base Solutions, Coventry, UK",
    "    Automotive Cybersecurity",
    "    TARA, VAPT, MATLAB and Automotive Cybersecurity",
    "",
    "[3] Web Application Penetration Testing Intern",
    "    Indian Server, Chennai",
    "    Web Application Security Testing",
    "",
    "Type 'cd experience' for more details.",
  ].join("\n"),

  education: [
    "ACADEMIC QUALIFICATIONS",
    "",
    "[+] MSc Cyber Security",
    "    University of Birmingham, UK",
    "    Grade: Distinction",
    "    2023 - 2024",
    "",
    "[+] Bachelor's in Information Technology",
    "    Anna University, India",
    "    CGPA: 9.14/10",
    "    2019 - 2023",
  ].join("\n"),

  certs: [
    "PROFESSIONAL CERTIFICATIONS",
    "",
    "[+] Certified Ethical Hacker (CEH)",
    "[+] CompTIA CySA+",
    "[+] Google Cybersecurity",
    "[+] IBM Introduction to Cybersecurity",
    "",
    "Type 'cd certifications' for more details.",
  ].join("\n"),

  projects: [
    "FEATURED PROJECTS",
    "",
    "[1] Web & API Penetration Testing",
    "[2] Cryptographic Algorithm Benchmarking",
    "[3] Automotive Threat Analysis",
    "[4] Mobile Application Security Assessment",
    "[5] Local AI Integration with Burp Suite",
    "[6] Cyber Threat Intelligence & CVE Analysis",
    "",
    "Type 'cd projects' to explore my work.",
  ].join("\n"),

  contact: [
    "CONTACT INFORMATION",
    "",
    "Email: febiathomas446@gmail.com",
    "Location: Chennai, India",
    "",
    "LinkedIn:",
    linkedinUrl,
    "",
    "Type 'linkedin' to open my profile.",
    "Type 'cd contact' to send me a message.",
  ].join("\n"),

  resume: [
    "CURRICULUM VITAE",
    "",
    "Name: Febia Thomas",
    "Role: Cybersecurity Professional",
    "",
    "My CV is available in PDF format.",
    "",
    "Type 'cv' to view my CV.",
    "Type 'download' to download a copy.",
  ].join("\n"),

  ls: [
    "PORTFOLIO DIRECTORY",
    "",
    "home/",
    "about/",
    "experience/",
    "skills/",
    "certifications/",
    "projects/",
    "education/",
    "terminal/",
    "blog/",
    "contact/",
    "cv/",
    "",
    "Use 'cd <directory>' to navigate.",
  ].join("\n"),

  pwd: "/home/febia/portfolio",

  sudo: [
    "Permission denied.",
    "",
    "Nice try!",
    "Principle of Least Privilege enforced.",
  ].join("\n"),

  hack: [
    "Access denied.",
    "",
    "Ethical hacking requires authorisation.",
    "Stay curious. Stay ethical. Stay secure.",
  ].join("\n"),

  exit: [
    "Session remains active.",
    "",
    "Thank you for exploring my portfolio!",
    "Type 'clear' to start fresh.",
  ].join("\n"),
};

const quickCommands = [
  "help",
  "whoami",
  "skills",
  "projects",
  "resume",
  "cv",
  "contact",
  "clear",
];

export default function Terminal() {
  const router = useRouter();

  const [input, setInput] = useState("");

  const [entries, setEntries] = useState<TerminalEntry[]>([]);

  const [history, setHistory] = useState<string[]>([]);

  const [historyIndex, setHistoryIndex] = useState(-1);

  const inputRef = useRef<HTMLInputElement>(null);

  const outputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop =
        outputRef.current.scrollHeight;
    }
  }, [entries]);

  function clearTerminal() {
    setEntries([]);
    setInput("");
    setHistoryIndex(-1);
  }

  function executeCommand(rawCommand: string) {
    const trimmedCommand = rawCommand.trim();

    if (!trimmedCommand) return;

    const command = trimmedCommand.toLowerCase();

    setHistory((previous) =>
      [...previous, trimmedCommand].slice(-100)
    );

    setHistoryIndex(-1);
    setInput("");

    if (command === "clear") {
      clearTerminal();
      return;
    }

    let output = "";

    if (command === "cv" || command === "cd cv") {
      output = "Opening professional CV...";

      router.push("/cv");

    } else if (command === "download") {
      const link = document.createElement("a");

      link.href = cvPath;
      link.download = "Febia-Thomas-CV.pdf";

      document.body.appendChild(link);
      link.click();
      link.remove();

      output = "CV download requested.";

    } else if (command === "linkedin") {
      window.open(
        linkedinUrl,
        "_blank",
        "noopener,noreferrer"
      );

      output = "LinkedIn profile opening requested.";

    } else if (command === "date") {
      output = new Date().toLocaleString();

    } else if (command === "history") {
      output = [...history, trimmedCommand]
        .slice(-100)
        .map(
          (item, index) =>
            String(index + 1) + "  " + item
        )
        .join("\n");

    } else if (command === "cd") {
      output = "Usage: cd <section>\nType 'ls' to list sections.";

    } else if (command.startsWith("cd ")) {
      const section = command
        .slice(3)
        .trim()
        .replace(/\/+$/, "");

      if (section === "cv") {
        output = "Opening professional CV...";

        router.push("/cv");

      } else if (allowedSections.includes(section)) {
        const target = document.getElementById(section);

        if (target) {
          target.scrollIntoView({
            behavior: window.matchMedia(
              "(prefers-reduced-motion: reduce)"
            ).matches
              ? "auto"
              : "smooth",
          });

          output = "Navigating to " + section + "/";

        } else {
          output = "Section currently unavailable.";
        }

      } else {
        output =
          "Directory not found: " +
          section +
          "\nType 'ls' to view available sections.";
      }

    } else if (
      Object.prototype.hasOwnProperty.call(
        responses,
        command
      )
    ) {
      output = responses[command];

    } else {
      output =
        "Command not found: " +
        trimmedCommand +
        "\nType 'help' for available commands.";
    }

    setEntries((previous) =>
      [
        ...previous,
        {
          command: trimmedCommand,
          output,
        },
      ].slice(-100)
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    executeCommand(input);
  }

  function handleKeyDown(
    event: KeyboardEvent<HTMLInputElement>
  ) {
    if (event.key === "ArrowUp") {
      event.preventDefault();

      if (history.length === 0) return;

      const nextIndex =
        historyIndex === -1
          ? history.length - 1
          : Math.max(0, historyIndex - 1);

      setHistoryIndex(nextIndex);
      setInput(history[nextIndex]);
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();

      if (historyIndex === -1) return;

      const nextIndex = historyIndex + 1;

      if (nextIndex >= history.length) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(nextIndex);
        setInput(history[nextIndex]);
      }
    }

    if (event.key === "Tab" && input.trim()) {
      const prefix = input.trim().toLowerCase();

      const matches = prefix.startsWith("cd ")
        ? [...allowedSections, "cv"]
            .map((section) => "cd " + section)
            .filter((item) => item.startsWith(prefix))
        : commands.filter((item) =>
            item.startsWith(prefix)
          );

      if (matches.length === 1) {
        event.preventDefault();
        setInput(matches[0]);
      }
    }

    if (
      event.ctrlKey &&
      event.key.toLowerCase() === "l"
    ) {
      event.preventDefault();
      clearTerminal();
    }
  }

  return (
    <section
      id="terminal"
      className="relative px-6 py-24"
    >
      <div className="mx-auto max-w-5xl">

        {/* Section Heading */}
        <div className="mb-12 text-center">

          <p className="mb-3 text-sm font-semibold tracking-widest text-primary">
            07 / INTERACTIVE EXPERIENCE
          </p>

          <h2 className="mb-4 text-4xl font-extrabold md:text-5xl">
            Interactive{" "}
            <span className="gradient-text">
              Terminal
            </span>
          </h2>

          <p className="mx-auto max-w-2xl leading-relaxed text-muted">
            Explore my portfolio through a command-line
            interface. Type commands to discover my
            experience, skills, projects and professional
            qualifications.
          </p>

        </div>

        {/* Terminal Window */}
        <div className="overflow-hidden rounded-2xl border border-slate-700 bg-[#050912] shadow-2xl">

          {/* Terminal Header */}
          <div className="flex items-center justify-between border-b border-slate-800 bg-[#101827] px-5 py-4">

            <div className="flex gap-2">
              <span className="h-3 w-3 rounded-full bg-red-500" />
              <span className="h-3 w-3 rounded-full bg-yellow-500" />
              <span className="h-3 w-3 rounded-full bg-green-500" />
            </div>

            <div className="flex items-center gap-2 font-mono text-xs text-slate-400 sm:text-sm">
              <TerminalIcon size={16} />
              febia@portfolio: ~
            </div>

            <button
              type="button"
              onClick={clearTerminal}
              aria-label="Clear terminal"
              title="Clear terminal"
              className="rounded-md p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-red-400"
            >
              <Trash2 size={17} />
            </button>

          </div>

          {/* Terminal Output */}
          <div
            ref={outputRef}
            role="log"
            aria-label="Terminal output"
            aria-live="polite"
            className="h-[380px] overflow-y-auto p-5 font-mono text-xs leading-relaxed sm:p-6 sm:text-sm"
          >

            {/* Welcome Message */}
            <div className="mb-6">

              <p className="mb-2 text-lg font-bold tracking-wider text-cyan-400 sm:text-2xl">
                FEBIA THOMAS
              </p>

              <p className="text-slate-300">
                Cybersecurity Portfolio Terminal
              </p>

              <p className="mt-3 text-slate-400">
                Welcome! Type{" "}
                <span className="text-green-400">
                  help
                </span>{" "}
                to see available commands.
              </p>

              <p className="mt-2 text-slate-400">
                Simulated terminal. No system commands
                are executed.
              </p>

            </div>

            {/* Command History */}
            {entries.map((entry, index) => (
              <div
                key={index}
                className="mb-5"
              >
                <div className="mb-2 break-all">

                  <span className="font-semibold text-green-400">
                    febia@portfolio:~$
                  </span>

                  <span className="ml-2 text-slate-100">
                    {entry.command}
                  </span>

                </div>

                <pre className="whitespace-pre-wrap break-words font-mono text-slate-300">
                  {entry.output}
                </pre>

              </div>
            ))}

          </div>

          {/* Command Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-slate-800 px-4 py-4 font-mono text-xs sm:gap-3 sm:px-6 sm:text-sm"
          >

            <span className="shrink-0 font-semibold text-green-400">
              febia@portfolio:~$
            </span>

            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(event) =>
                setInput(event.target.value)
              }
              onKeyDown={handleKeyDown}
              maxLength={200}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              aria-label="Terminal command"
              placeholder="Type a command..."
              className="min-w-0 flex-1 bg-transparent text-slate-100 caret-green-400 outline-none placeholder:text-slate-400"
            />

            <button
              type="submit"
              aria-label="Execute command"
              className="rounded-md bg-green-500/10 p-2 text-green-400 transition-colors hover:bg-green-500/20"
            >
              <ChevronRight size={20} />
            </button>

          </form>

        </div>

        {/* Quick Commands */}
        <div className="mt-6">

          <p className="mb-3 text-sm font-medium text-muted">
            Quick commands:
          </p>

          <div className="flex flex-wrap gap-2">

            {quickCommands.map((command) => (
              <button
                key={command}
                type="button"
                onClick={() => {
                  executeCommand(command);

                  if (command !== "cv") {
                    inputRef.current?.focus({
                      preventScroll: true,
                    });
                  }
                }}
                className="rounded-lg border border-border bg-card px-4 py-2 font-mono text-sm text-primary transition-colors hover:border-primary hover:bg-primary/10"
              >
                {command}
              </button>
            ))}

          </div>
        </div>

        {/* Keyboard Shortcuts */}
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted">

          <span>
            ↑ ↓ — Command history
          </span>

          <span>
            Tab — Autocomplete
          </span>

          <span>
            Ctrl + L — Clear terminal
          </span>

        </div>

      </div>
    </section>
  );
}
