import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import MotionProvider from "./components/MotionProvider";
import { certifications, site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${site.portfolioURL}/#website`,
      url: site.portfolioURL,
      name: site.name,
      inLanguage: "en",
    },
    {
      "@type": "ProfilePage",
      "@id": `${site.portfolioURL}/#profile`,
      url: site.portfolioURL,
      name: `${site.name} | ${site.role}`,
      isPartOf: { "@id": `${site.portfolioURL}/#website` },
      mainEntity: { "@id": `${site.portfolioURL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${site.portfolioURL}/#person`,
      name: site.name,
      jobTitle: site.jobTitle,
      description: site.description,
      url: site.portfolioURL,
      image: `${site.portfolioURL}/hero.jpg`,
      email: site.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bangalore",
        addressCountry: "IN",
      },
      sameAs: [site.github, site.linkedin],
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Manipal University Jaipur",
      },
      hasCredential: certifications.map((c) => ({
        "@type": "EducationalOccupationalCredential",
        name: c.name,
        recognizedBy: { "@type": "Organization", name: c.issuer },
      })),
      knowsAbout: [
        "Java",
        "Spring Boot",
        "Microservices",
        "REST APIs",
        "Apache Kafka",
        "Redis",
        "AWS",
        "Docker",
        "Kubernetes",
        "System Design",
        "LLM API integration",
      ],
    },
  ],
};

export default function HomePage() {
  return (
    <MotionProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </MotionProvider>
  );
}
