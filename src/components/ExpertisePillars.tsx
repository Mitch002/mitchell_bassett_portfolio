const pillars = [
  {
    title: "Growth marketing",
    description: "Customer research, offers, paid acquisition and conversion paths that bring qualified demand into the business.",
    capabilities: ["Meta and Google Ads strategy", "Lead generation", "Creative testing", "Landing page optimization"],
  },
  {
    title: "Marketing operations",
    description: "The CRM, lifecycle and measurement infrastructure that turns campaign activity into useful sales context.",
    capabilities: ["GoHighLevel", "Lead routing", "Email and SMS workflows", "Attribution and reporting"],
  },
  {
    title: "Marketing engineering",
    description: "Practical integrations and automation that remove repetitive work and make marketing systems easier to operate.",
    capabilities: ["Python and n8n", "APIs and webhooks", "Data transformation", "AI-assisted workflows"],
  },
];

export default function ExpertisePillars() {
  return (
    <section id="expertise" aria-labelledby="expertise-heading" className="py-20 sm:py-28 border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="eyebrow">Where I work</p>
        <h2 id="expertise-heading" className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-white max-w-3xl">Strategy, operations and engineering work best together.</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {pillars.map((pillar) => (
            <article key={pillar.title} className="border-t-2 border-mint-neon/70 pt-6">
              <h3 className="text-xl font-semibold text-white">{pillar.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-gray-300">{pillar.description}</p>
              <ul className="mt-6 space-y-2 text-sm text-gray-400">
                {pillar.capabilities.map((capability) => <li key={capability}>{capability}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
