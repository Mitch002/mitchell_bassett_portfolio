import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CaseStudyLayout from "@/components/CaseStudyLayout";
import { CASE_STUDIES } from "@/content/work";

const study = CASE_STUDIES["full-funnel-revenue-automation-system"];

export const metadata: Metadata = {
  title: `${study.title} — ${study.company} | Mitchell Bassett`,
  description: study.positioning,
  alternates: { canonical: "/work/full-funnel-revenue-automation-system" },
};

export default function FullFunnelRevenueAutomationPage() {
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
