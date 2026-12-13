import type { Metadata, Viewport } from "next";
import { Newsreader, Caveat, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const serif = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif" });
const hand = Caveat({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-hand" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Vedant Sahu · Software Engineer",
  description:
    "Vedant Sahu, CS student at IIIT Nagpur and Smart India Hackathon 2025 national winner. Backend, distributed systems and full-stack work. Open to SDE roles.",
  authors: [{ name: "Vedant Sahu" }],
  openGraph: {
    title: "Vedant Sahu · Software Engineer",
    description: "Backend, distributed systems and full-stack work. Open to SDE roles.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f0e1" },
    { media: "(prefers-color-scheme: dark)", color: "#1c2320" },
  ],
};

// Runs before paint so the saved theme applies with no flash.
const themeScript = `(function(){try{document.documentElement.setAttribute('data-js','');var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='light'}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${serif.variable} ${hand.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
