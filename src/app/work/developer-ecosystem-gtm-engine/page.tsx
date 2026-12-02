import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CaseStudyLayout from "@/components/CaseStudyLayout";
import { CASE_STUDIES } from "@/content/work";

const study = CASE_STUDIES["developer-ecosystem-gtm-engine"];

export const metadata: Metadata = {
  title: `${study.title} — ${study.company} | Mitchell Bassett`,
  description: study.positioning,
  alternates: { canonical: "/work/developer-ecosystem-gtm-engine" },
};

export default function DeveloperEcosystemGTMEnginePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <CaseStudyLayout study={study} />
      </main>
      <Footer />
    </>
  );
}
