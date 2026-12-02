import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { PROJECTS, getProject } from "@/content/projects";

export function generateStaticParams() {
  return PROJECTS.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = getProject(params.slug);
  if (!project) return {};
  return {
    title: `${project.title} | Mitchell Bassett`,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: `${project.title} | Mitchell Bassett`, description: project.summary, url: `/projects/${project.slug}`, type: "article" },
  };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug);
  if (!project) notFound();

  return <>
    <Navbar />
    <main id="main-content" className="pt-32 pb-24">
      <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="text-sm text-gray-400">
          <Link href="/" className="hover:text-white">Home</Link><span aria-hidden="true"> / </span>
          <Link href="/projects" className="hover:text-white">Projects</Link><span aria-hidden="true"> / </span>
          <span aria-current="page" className="text-gray-200">{project.title}</span>
        </nav>
        <header className="mt-12 border-b border-white/15 pb-12">
          <p className="eyebrow">{project.category}</p>
          <h1 className="mt-3 max-w-4xl text-4xl sm:text-5xl font-semibold tracking-tight text-white">{project.title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-300">{project.summary}</p>
          <p className="mt-5 text-sm text-gray-400"><span className="text-gray-200 font-semibold">My role:</span> {project.role}</p>
          <div className="mt-5 flex flex-wrap gap-2" aria-label="Technology stack">{project.stack.map((item) => <span key={item} className="border border-white/15 px-2.5 py-1 text-xs text-gray-300">{item}</span>)}</div>
        </header>
        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <div className="space-y-12">
            <section aria-labelledby="challenge"><h2 id="challenge" className="text-2xl font-semibold text-white">Business challenge</h2><p className="mt-4 text-gray-300 leading-relaxed">{project.problem}</p></section>
            <section aria-labelledby="solution"><h2 id="solution" className="text-2xl font-semibold text-white">Technical solution</h2><p className="mt-4 text-gray-300 leading-relaxed">{project.solution}</p></section>
            <section aria-labelledby="architecture"><h2 id="architecture" className="text-2xl font-semibold text-white">System architecture</h2><p className="mt-3 text-sm text-gray-400">A simplified diagram of the documented workflow.</p><ol className="mt-6 grid gap-3 sm:grid-cols-2">{project.architecture.map((step, index) => <li key={step} className="border-l-2 border-mint-neon/70 bg-white/[0.03] p-4 text-sm text-gray-200"><span className="block mb-2 font-mono text-xs text-mint-neon">Step {index + 1}</span>{step}</li>)}</ol></section>
            <section aria-labelledby="capabilities"><h2 id="capabilities" className="text-2xl font-semibold text-white">Key capabilities</h2><ul className="mt-5 space-y-3">{project.capabilities.map((item) => <li key={item} className="border-b border-white/10 pb-3 text-gray-300">{item}</li>)}</ul></section>
            <section aria-labelledby="value"><h2 id="value" className="text-2xl font-semibold text-white">Business value</h2><p className="mt-4 text-gray-300 leading-relaxed">{project.value}</p></section>
          </div>
          <aside className="space-y-8 lg:border-l lg:border-white/10 lg:pl-8">
            {project.validation && <section><h2 className="eyebrow">Validation</h2><p className="mt-4 text-sm text-gray-300 leading-relaxed">{project.validation}</p></section>}
            <section><h2 className="eyebrow">Scope</h2><p className="mt-4 text-sm text-gray-300 leading-relaxed">{project.scope}</p></section>
            <Link href="/#contact" className="inline-block text-sm font-semibold text-mint-neon underline underline-offset-4 hover:text-white">Discuss this work</Link>
          </aside>
        </div>
      </article>
    </main>
    <Footer />
  </>;
}
