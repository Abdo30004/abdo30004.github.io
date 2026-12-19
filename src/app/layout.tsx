import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Yahiaoui Abderrahmane | Security & Infrastructure",
  description: "Cyber Security Master's Student, Instructor at Code213 & Algerian Auto-Entrepreneur | Infrastructure, DevOps, and Web Automation Developer",
  openGraph: {
    title: "Yahiaoui Abderrahmane | Security & Infrastructure",
    description: "Cyber Security Master's Student, Instructor at Code213 & Algerian Auto-Entrepreneur | Infrastructure, DevOps, and Web Automation Developer",
    url: "https://abdo30004.github.io/",
    siteName: "Yahiaoui Abderrahmane - Portfolio",
    images: [
      {
        url: "https://abdo30004.github.io/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Cybersecurity & DevOps Engineering Portfolio",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yahiaoui Abderrahmane | Security & Infrastructure",
    description: "Cyber Security Master's Student, Instructor at Code213 & Algerian Auto-Entrepreneur | Infrastructure, DevOps, and Web Automation Developer",
    images: ["https://abdo30004.github.io/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable} antialiased selection:bg-cyan-500/30 selection:text-cyan-50`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
