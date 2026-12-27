import Link from "next/link";

const CASE_STUDIES = [
  {
    id: "quant-trading-mvp",
    industry: "Quantitative Finance & Trading",
    clientOutcome: "$6,350 Fixed Delivery • 5.0★ Verified Rating",
    title: "ML Stock Trading App MVP & Automated Backtesting Engine",
    problem:
      "A quantitative trading group needed to convert discretionary entry/exit rules and technical indicators into a repeatable, data-driven signal platform without look-ahead bias.",
    architecture: [
      "Ingested historical and real-time OHLCV market feeds via Polygon, Alpaca, and Twelve Data APIs.",
      "Engineered multi-timeframe features and trained gradient-boosted & neural classifiers (XGBoost, PyTorch) with walk-forward validation.",
      "Built an automated backtesting & paper-trading execution dashboard with risk/drawdown controls.",
    ],
    stack: ["Python", "PyTorch", "XGBoost", "Pandas", "Polygon API", "Alpaca", "FastAPI"],
  },
  {
    id: "fintech-rag-pipeline",
    industry: "Enterprise RAG & Financial Due Diligence",
    clientOutcome: "50–70% Reduction in Manual Research Time",
    title: "Citation-Backed LLM Research & Filing Analysis Pipeline",
    problem:
      "Analysts were spending hours manually reviewing unstructured financial PDFs, earnings transcripts, and market filings with high risk of missed citations.",
    architecture: [
      "Built an automated ingestion and semantic chunking pipeline indexing thousands of multi-page PDFs into a production vector database.",
      "Orchestrated multi-step LangGraph & Claude/OpenAI retrieval workflows enforcing strict source-page citations and structured JSON outputs.",
      "Added trace/log evaluation checks to prevent hallucinations on financial metrics.",
    ],
    stack: ["Claude API", "OpenAI", "LangGraph", "MCP", "Vector DB", "FastAPI", "Python"],
  },
  {
    id: "autonomous-content-agent",
    industry: "Autonomous Operations & Media",
    clientOutcome: "End-to-End Zero-Touch Research & Publishing",
    title: "Autonomous Multi-Channel Content & Social Media Agent",
    problem:
      "A growth team needed consistent, research-backed content creation and scheduling without daily manual copywriting and formatting bottlenecks.",
    architecture: [
      "Designed an autonomous agentic pipeline integrating Claude for topic research, brand-aligned drafting, and media generation APIs.",
      "Built a lightweight human-in-the-loop approval step and automated multi-platform scheduling via n8n and REST APIs.",
    ],
    stack: ["Claude", "n8n", "Python", "REST APIs", "Docker", "Structured Outputs"],
  },
  {
    id: "clinical-survival-biostats",
    industry: "Healthcare & Clinical Outcomes Research",
    clientOutcome: "Publication-Grade Statistical & Survival Modeling",
    title: "Oncology & Clinical Survival Efficacy Modeling Pipeline",
    problem:
      "Clinical investigators required rigorous time-to-event statistical modeling and covariate adjustment across multi-cohort patient datasets.",
    architecture: [
      "Cleaned and validated longitudinal patient records, handling censoring and missingness transparently.",
      "Executed Kaplan-Meier survival curves, log-rank tests, and Cox proportional hazards regression in SAS, R, and Python.",
    ],
    stack: ["SAS", "R", "Python", "Survival Analysis", "Biostatistics", "Epidemiology"],
  },
];

export default function CaseStudiesPage() {
  const baseWhatsAppUrl = ["https:/", "wa.me", "2348105323135"].join("/");

  const getWhatsAppUrl = (projectTitle: string) =>
    baseWhatsAppUrl +
    "?text=" +
    encodeURIComponent(
      "Hello Ivory Lane Inc.! I read your case study on '" +
        projectTitle +
        "' and would like to build something similar."
    );

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-slate-900">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="text-sm font-bold text-slate-700 transition hover:text-indigo-600"
          >
            ← Back to Ivory Lane Inc.
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/solutions"
              className="hidden text-sm font-medium text-slate-600 hover:text-indigo-600 sm:inline"
            >
              Solutions
            </Link>
            <Link
              href="/book"
              className="rounded-full bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Book Free Prototype
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-16">
        <span className="inline-block rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-indigo-700">
          Verified Production Builds • $90K+ Delivered
        </span>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Selected Engineering Case Studies
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">
          Real systems architected, tested, and shipped across quantitative finance, enterprise LLM automation, and clinical data science.
        </p>

        <div className="mt-12 space-y-8">
          {CASE_STUDIES.map((study) => (
            <article
              key={study.id}
              className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-md bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
                  {study.industry}
                </span>
                <span className="rounded-md bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                  {study.clientOutcome}
                </span>
              </div>

              <h2 className="mt-4 text-2xl font-extrabold text-slate-900">
                {study.title}
              </h2>

              <div className="mt-5 grid gap-6 md:grid-cols-3">
                <div className="rounded-2xl bg-slate-50 p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    The Challenge
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {study.problem}
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 p-5 md:col-span-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Architecture & Execution
                  </p>
                  <ul className="mt-2 space-y-2 text-sm text-slate-700">
                    {study.architecture.map((step) => (
                      <li key={step} className="flex items-start gap-2">
                        <span className="mt-0.5 font-bold text-indigo-600">✓</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
                <div className="flex flex-wrap gap-2">
                  {study.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={getWhatsAppUrl(study.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-600"
                >
                  Build a Similar System →
                </a>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
