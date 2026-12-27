import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";
import { siteConfig } from "@/lib/site";
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  verification: {
  google: "Fa6ok3byFyuqBuHtRCB28RUYzGEHFuCIu11LR9PEgDg",
  },
  title: {
    default: "Febia Thomas | Cybersecurity Professional",
    template: "%s | Febia Thomas",
  },

  description:
    "Febia Thomas is a cybersecurity professional specialising in penetration testing, vulnerability assessment, web application security, API security, mobile security and automotive cybersecurity. MSc Cyber Security with Distinction from the University of Birmingham.",

  keywords: [
    "Febia Thomas",
    "Cybersecurity Professional",
    "Penetration Tester",
    "VAPT Tester",
    "Cybersecurity Engineer",
    "Ethical Hacker",
    "Application Security",
    "Web Application Penetration Testing",
    "API Security",
    "Mobile Application Security",
    "Automotive Cybersecurity",
    "Vulnerability Assessment",
    "Threat Intelligence",
    "CEH",
    "CompTIA CySA+",
    "University of Birmingham",
    "Cybersecurity Chennai",
  ],

  authors: [
    {
      name: "Febia Thomas",
    },
  ],

  creator: "Febia Thomas",

  publisher: "Febia Thomas",

  applicationName: "Febia Thomas Portfolio",

  category: "Cybersecurity",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
  type: "website",
  locale: "en_IN",
  url: siteConfig.url,
  siteName: "Febia Thomas Portfolio",
  title: "Febia Thomas | Cybersecurity Professional",
  description:
    "Explore my cybersecurity experience, penetration testing expertise, certifications, projects and security research.",
},

twitter: {
  card: "summary_large_image",
  title: "Febia Thomas | Cybersecurity Professional",
  description:
    "Cybersecurity professional specialising in web, API, mobile and automotive security.",
},

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}