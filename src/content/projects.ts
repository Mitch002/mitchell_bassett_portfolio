export interface PortfolioProject {
  slug: string;
  title: string;
  category: string;
  summary: string;
  problem: string;
  solution: string;
  role: string;
  stack: string[];
  architecture: string[];
  capabilities: string[];
  validation: string;
  scope: string;
  value: string;
}

// Only substantiated, public-safe project summaries belong in this module.
// Keep drafts and client implementation notes outside the public app source.
export const PROJECTS: PortfolioProject[] = [
  {
    slug: "prospect-intelligence-workflow",
    title: "Prospect Intelligence Workflow",
    category: "Marketing engineering",
    summary: "A Python workflow that collects, enriches and scores prospect records, then prepares tailored outreach for review or delivery.",
    problem: "Manual prospect research makes qualification and personalization difficult to repeat consistently.",
    solution: "The workflow uses target criteria to collect prospect information through Apify APIs, enriches and normalizes records, scores fit and prepares outreach messages.",
    role: "Workflow design and implementation",
    stack: ["Python", "Apify APIs", "API integrations", "Lead scoring"],
    architecture: ["Target criteria", "API collection", "Enrichment and normalization", "Fit scoring", "Outreach output"],
    capabilities: ["Prospect collection against defined criteria", "Additional data enrichment", "Fit-based prioritization", "Personalized outreach preparation"],
    validation: "The existing portfolio documents this as an implemented workflow. A sanitized run, sample output or test record is still needed for independent public verification.",
    scope: "This is a workflow case study. It is not presented as a commercial software product or as fully autonomous prospecting.",
    value: "It gives a team a repeatable starting point for prospect qualification and outreach while reducing manual research steps.",
  },
  {
    slug: "conversion-measurement-infrastructure",
    title: "Conversion Measurement Infrastructure",
    category: "Measurement and attribution",
    summary: "Implementation and troubleshooting across advertising events, analytics tags and CRM conversion data.",
    problem: "Incorrect event firing and incomplete attribution can make campaign reporting unreliable and obscure lead quality.",
    solution: "I connect website and funnel events with Meta Pixel, Conversions API, GTM, GA4, RedTrack, UTMs and GoHighLevel, then inspect event behavior and CRM mapping.",
    role: "Marketing strategy and technical implementation",
    stack: ["Meta Pixel", "Meta Conversions API", "GTM", "GA4", "RedTrack", "GoHighLevel"],
    architecture: ["Ad click and identifiers", "Landing page event", "Tag and server-side event", "CRM lead or appointment", "Attribution review"],
    capabilities: ["Event and tag configuration", "UTM and click-identifier handling", "Browser and server-side event review", "CRM conversion mapping", "Attribution troubleshooting"],
    validation: "The professional experience record supports implementation and troubleshooting. No client account screenshots or quantified accuracy improvement are published.",
    scope: "An implementation case study drawn from client marketing work; client configuration and account details remain private.",
    value: "More reliable measurement helps teams interpret campaign performance and investigate discrepancies before changing spend.",
  },
  {
    slug: "ghl-lifecycle-automation",
    title: "GoHighLevel Lifecycle Automation",
    category: "Marketing operations",
    summary: "Lead capture, routing, appointment and follow-up workflows designed around real sales handoffs.",
    problem: "A lead can be lost between form submission, CRM assignment, appointment booking and timely follow-up.",
    solution: "I build GoHighLevel landing pages, forms, pipeline stages and email/SMS workflows that connect lead intake with owner notification and next actions.",
    role: "Growth strategy and CRM implementation",
    stack: ["GoHighLevel", "CRM workflows", "Email", "SMS", "Landing pages"],
    architecture: ["Lead capture", "Segmentation", "Pipeline and routing", "Email/SMS follow-up", "Appointment or sales handoff"],
    capabilities: ["Qualification forms and appointment flows", "Pipeline organization", "Lead routing and notifications", "Nurture and reactivation sequences", "Follow-up tasks with context"],
    validation: "The current experience and confidential clinic case study document these workflow types. Client records and specific performance data are withheld.",
    scope: "This describes implemented marketing operations work, not a standalone SaaS application.",
    value: "A clear lifecycle makes follow-up more consistent and gives marketing and sales a shared view of lead progress.",
  },
];

export function getProject(slug: string) {
  return PROJECTS.find((project) => project.slug === slug);
}
