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
  validation?: string;
  scope: string;
  value: string;
}

export const PROJECTS: PortfolioProject[] = [
  {
    slug: "ai-marketing-intelligence-mcp-framework",
    title: "AI Marketing Intelligence & MCP Framework",
    category: "Marketing engineering",
    summary: "A custom MCP-based system connecting structured marketing knowledge and business context with specialized marketing tools.",
    problem: "Marketing analysis is harder to repeat when business context and working methods are scattered across separate resources.",
    solution: "I built an MCP-based integration layer using Supabase-backed marketing knowledge, business context retrieval and purpose-built tools for marketing tasks.",
    role: "System design and implementation",
    stack: ["MCP", "Supabase", "Knowledge retrieval", "AI tools"],
    architecture: ["Business context", "Structured marketing knowledge", "Supabase storage and retrieval", "MCP tool layer", "Marketing workflow output"],
    capabilities: ["Campaign analysis", "Offer development", "Creative strategy", "Landing page planning", "Context-aware knowledge retrieval"],
    scope: "The portfolio describes the system architecture and implemented workflows at a high level. Private code, knowledge assets and business context are excluded.",
    value: "It makes specialized marketing knowledge and business context available within repeatable AI-assisted workflows.",
  },
  {
    slug: "ai-marketing-playbook-skills-engine",
    title: "AI Marketing Playbook & Skills Engine",
    category: "AI workflow design",
    summary: "A modular marketing operating system organizing knowledge, reference documents, methodologies and reusable AI skills into executable workflows.",
    problem: "Teams repeatedly rebuild prompts and processes when marketing methods and supporting references are not organized for reuse.",
    solution: "I organized marketing methods, reference material and task-specific AI skills into structured workflows that AI assistants can load and execute.",
    role: "Workflow and knowledge architecture",
    stack: ["AI skills", "Structured documents", "Knowledge organization", "AI workflows"],
    architecture: ["Marketing task", "Relevant skill selection", "Methodology and reference loading", "Structured workflow execution", "Reusable output"],
    capabilities: ["Modular marketing skills", "Task-specific context loading", "Reusable playbooks", "Structured research and planning workflows"],
    scope: "This case study covers my own implementation and authorized knowledge assets. Private reference documents and internal methods are not published.",
    value: "Reusable skills and references make marketing research and planning workflows more consistent.",
  },
  {
    slug: "ai-search-visibility-aeo-audit-engine",
    title: "AI Search Visibility & AEO Audit Engine",
    category: "Search intelligence",
    summary: "A Python and Node.js system for analyzing collected AI answers, measuring business visibility and producing technical audit reports.",
    problem: "Traditional search reports do not show how a business and its competitors appear in collected AI-generated answers.",
    solution: "The system processes collected answers, extracts business mentions and citations, calculates competitive visibility rankings, performs technical website audits and generates HTML and PDF reports.",
    role: "Application and analysis workflow development",
    stack: ["Python", "Node.js", "Data extraction", "HTML and PDF reporting"],
    architecture: ["Collected AI answers", "Mention and citation extraction", "Code-based visibility ranking", "Technical website audit", "HTML and PDF reports"],
    capabilities: ["Business and competitor mention extraction", "Citation extraction", "Competitive visibility ranking", "Technical website checks", "Structured report generation"],
    validation: "The local integration passed 18 automated tests using synthetic data. These tests validate system behavior; they are not client performance results.",
    scope: "The system analyzes collected answers. It is not represented as autonomously querying every AI platform or as having verified client outcomes.",
    value: "It provides a repeatable way to examine AI-answer visibility alongside technical website signals.",
  },
  {
    slug: "prospect-intelligence-workflow",
    title: "Automated Prospect Intelligence & Lead Enrichment Engine",
    category: "Marketing engineering",
    summary: "A Python workflow that collects, enriches and scores prospect records, then prepares tailored outreach.",
    problem: "Manual prospect research makes qualification and personalization difficult to repeat consistently.",
    solution: "The workflow uses target criteria to collect prospect information through Apify APIs, enriches and normalizes records, scores fit and prepares outreach messages.",
    role: "Workflow design and implementation",
    stack: ["Python", "Apify APIs", "API integrations", "Lead scoring"],
    architecture: ["Target criteria", "API collection", "Enrichment and normalization", "Fit scoring", "Outreach output"],
    capabilities: ["Prospect collection against defined criteria", "Lead enrichment", "Fit-based prioritization", "Personalized outreach preparation", "Routing to a team or outreach workflow"],
    scope: "This is a prospect intelligence workflow, not a standalone commercial product. Outreach is not described as fully autonomous.",
    value: "It creates a repeatable process for prospect qualification and outreach preparation.",
  },
  {
    slug: "conversion-measurement-infrastructure",
    title: "Marketing Measurement & Conversion Tracking Infrastructure",
    category: "Measurement and attribution",
    summary: "Implementation and troubleshooting across advertising events, analytics tags and CRM conversion data.",
    problem: "Incorrect event firing, duplicate conversions and incomplete attribution can make campaign reporting unreliable.",
    solution: "I connect and troubleshoot website and funnel events across GTM, GA4, Meta Pixel, Conversions API, GoHighLevel, RedTrack and Hyros, including attribution parameters and event deduplication.",
    role: "Marketing strategy and technical implementation",
    stack: ["GTM", "GA4", "Meta Pixel", "Meta Conversions API", "GoHighLevel", "RedTrack", "Hyros"],
    architecture: ["Ad click and attribution parameters", "Landing page event", "Browser and server events", "CRM lead or appointment", "Attribution and deduplication review"],
    capabilities: ["Event and tag configuration", "UTM and click-identifier handling", "Browser and server event troubleshooting", "Conversion deduplication", "CRM event mapping"],
    scope: "An implementation case study drawn from marketing work. Client accounts, configurations and performance data remain private.",
    value: "More reliable measurement supports better interpretation of campaign and funnel performance.",
  },
  {
    slug: "ghl-lifecycle-automation",
    title: "GoHighLevel Marketing Automation & Revenue Operations",
    category: "Marketing operations",
    summary: "CRM workflows connecting lead capture, follow-up, appointments and marketing-to-sales handoffs.",
    problem: "Leads can be lost between form submission, qualification, assignment, appointment booking and follow-up.",
    solution: "I design and implement GoHighLevel workflows for lead capture, conditional routing, automated email and SMS, appointments, notifications, pipeline management and lead magnet delivery.",
    role: "Growth strategy and CRM implementation",
    stack: ["GoHighLevel", "CRM workflows", "Email and SMS", "Landing pages"],
    architecture: ["Lead capture or lead magnet", "Qualification and conditional routing", "Pipeline and internal notification", "Email/SMS follow-up", "Appointment or sales handoff"],
    capabilities: ["Lead capture and qualification", "Conditional routing", "Automated email and SMS follow-up", "Appointment workflows", "Internal notifications", "Pipeline management", "Lead magnet delivery"],
    scope: "This describes hands-on marketing operations implementations. Client records and specific configurations remain private.",
    value: "Connected lifecycle workflows support timely follow-up and clearer handoffs between marketing and sales.",
  },
];

export function getProject(slug: string) {
  return PROJECTS.find((project) => project.slug === slug);
}
