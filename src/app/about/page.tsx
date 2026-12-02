import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AboutContent from "@/components/AboutContent";

export const metadata: Metadata = {
  title: "About | Mitchell Bassett",
  description:
    "Builder at core. Learn about the person behind the systems, strategy, and execution.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <AboutContent />
      </main>
      <Footer />
    </>
  );
}
