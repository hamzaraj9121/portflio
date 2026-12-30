import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    "https://portflio-git-master-hamzaraj9121s-projects.vercel.app",
  ),
  title: "Muhammad Hamza | AI Agent Optimization Specialist, Faisalabad",
  description:
    "Muhammad Hamza is an AI agent specialist and full-stack developer in Faisalabad, building AI chatbots, RAG workflows and Next.js web apps.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Muhammad Hamza | AI Agent Optimization Specialist",
    description:
      "AI agents, RAG, automation and full-stack development in Faisalabad.",
    url: "/",
    type: "profile",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
