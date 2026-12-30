"use client";
import AboutSection from "@/components/about";
import ContactSection from "@/components/contectSection";
import Footer from "@/components/footer";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import KindWords from "@/components/KindWords";
import ScrollCoordinator from "@/components/ScrollCoordinator";
import SelectedProjects from "@/components/SelectedPage";
import Skills from "@/components/Skills";
import Story from "@/components/Story";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Muhammad Hamza",
    jobTitle: "AI Agent Optimization Specialist",
    url: "https://portflio-git-master-hamzaraj9121s-projects.vercel.app/",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Faisalabad",
      addressCountry: "PK",
    },
    knowsAbout: ["AI Agents", "RAG", "n8n", "LangChain", "Next.js", "Node.js"],
    sameAs: [
      "https://github.com/hamzaraj9121",
      "https://www.linkedin.com/in/muhammad-hamzi/",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <main>
        <ScrollCoordinator />
        <Header />
        <HeroSection />
        <Skills />
        <AboutSection />
        <SelectedProjects />
        <Story />
        <KindWords />
        <ContactSection />
        <Footer />
      </main>
    </>
  );
}
