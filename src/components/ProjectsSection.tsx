import Link from "next/link";
import { PROJECTS } from "@/content/projects";

export default function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <>
          <p className="eyebrow">Technical work</p>
          <h2 id="projects-heading" className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-white">Selected Engineering &amp; Automation Projects</h2>
          <p className="mt-4 max-w-3xl text-base text-gray-300 leading-relaxed">Practical marketing systems and workflows, documented with their business context, architecture and evidence limits.</p>
        </>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <article key={project.slug} className="flex flex-col border border-white/15 bg-white/[0.025] p-6 sm:p-7">
              <p className="eyebrow">{project.category}</p>
              <h3 className="mt-4 text-xl font-semibold text-white">{project.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-300">{project.summary}</p>
              <p className="mt-5 text-sm text-gray-400"><span className="font-semibold text-gray-200">Problem:</span> {project.problem}</p>
              <div className="mt-5 flex flex-wrap gap-2" aria-label="Technology stack">
                {project.stack.slice(0, 4).map((item) => <span key={item} className="border border-white/10 px-2 py-1 text-xs text-gray-300">{item}</span>)}
              </div>
              <Link href={`/projects/${project.slug}`} className="mt-7 inline-block self-start text-sm font-semibold text-mint-neon underline underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mint-neon">View project</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
