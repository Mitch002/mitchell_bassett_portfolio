import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectsSection from "@/components/ProjectsSection";

export const metadata: Metadata = {
  title: "Engineering & Automation Projects | Mitchell Bassett",
  description: "Selected marketing engineering, CRM automation, prospect intelligence and conversion measurement projects by Mitchell Bassett.",
  alternates: { canonical: "/projects" },
  openGraph: { title: "Engineering & Automation Projects | Mitchell Bassett", description: "Selected marketing engineering, CRM automation, prospect intelligence and conversion measurement projects.", url: "/projects", type: "website" },
};

export default function ProjectsPage() {
  return <><Navbar /><main id="main-content" className="pt-24"><ProjectsSection /></main><Footer /></>;
}
