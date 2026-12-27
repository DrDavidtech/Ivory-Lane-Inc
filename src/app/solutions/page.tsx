import Link from "next/link";

const SOLUTION_TRACKS = [
  {
    id: "ai-agents",
    badge: "AUTONOMOUS SYSTEMS",
    title: "Custom AI Agents, RAG & LLM Systems",
    rate: "From $500 • $50/hr",
    timeline: "3 – 10 Days Delivery",
    overview:
      "We design production-grade AI agents that connect directly to your internal documents, APIs, CRM, and messaging channels (WhatsApp, Slack, Telegram) without hallucinating.",
    bullets: [
      "Multi-step agent orchestration with LangGraph, LangChain & Model Context Protocol (MCP)",
      "Citation-backed RAG pipelines over PDFs, SQL databases, and enterprise knowledge bases",
      "Reliable n8n + FastAPI automation workflows with structured outputs and trace logging",
    ],
    stack: "Claude • OpenAI • LangGraph • MCP • Pinecone/pgvector • n8n • FastAPI",
  },
  {
    id: "quant-trading",
    badge: "QUANTITATIVE FINANCE",
    title: "Algorithmic Trading Bots & Financial ML",
    rate: "From $1,500",
    timeline: "1 – 3 Weeks Delivery",
    overview:
      "Turn discretionary trading rules or quantitative hypotheses into automated, backtested execution systems with strict risk controls and real-time market feeds.",
    bullets: [
      "Walk-forward backtesting engines and multi-timeframe feature engineering",
      "Time-series forecasting and ML signal classifiers (XGBoost, LightGBM, PyTorch)",
      "Live broker & market data integrations via Alpaca, Polygon, and Twelve Data APIs",
    ],
    stack: "Python • PyTorch • XGBoost • Pandas • Alpaca • Polygon • Twelve Data",
  },
  {
    id: "data-etl",
    badge: "DATA & CLOUD INFRASTRUCTURE",
    title: "ETL Pipelines, Dashboards & Backend APIs",
    rate: "From $400",
    timeline: "3 – 7 Days Delivery",
    overview:
      "Eliminate manual spreadsheet reporting with automated cloud ingestion pipelines, clean data warehouses, and executive-ready interactive dashboards.",
    bullets: [
      "Automated web scraping & API ingestion (Playwright, Python) into PostgreSQL, Snowflake, or BigQuery",
      "High-concurrency FastAPI backends with JWT authentication and Docker deployment",
      "Interactive Power BI and Streamlit dashboards for real-time KPI monitoring",
    ],
    stack: "FastAPI • Docker • PostgreSQL • Snowflake • GCP / AWS • Power BI • Streamlit",
  },
  {
    id: "clinical-ai",
    badge: "PHYSICIAN-LED ANALYTICS",
    title: "Biomedical Research & Clinical Data Science",
    rate: "From $400",
    timeline: "5 – 7 Days Delivery",
    overview:
      "Led by Dr. David Oluwafemi Ibikunle (MB.Ch.B, Ife), combining clinical domain rigor with statistical modeling and healthcare workflow automation.",
    bullets: [
      "Systematic reviews, meta-analyses, and survival analysis (Kaplan-Meier, Cox regression) in SAS, R & Python",
      "Epidemiological modeling and clinical trial dataset cleaning",
      "HIPAA-conscious healthcare triage assistants and medical literature synthesis agents",
    ],
    stack: "SAS • R • Python • Survival Analysis • Meta-Analysis • Clinical NLP",
  },
];

export default function SolutionsPage() {
  const baseWhatsAppUrl = ["https:/", "wa.me", "2348105323135"].join("/");

  const getWhatsAppUrl = (title: string) =>
    baseWhatsAppUrl +
    "?text=" +
    encodeURIComponent(
      "Hello Ivory Lane Inc.! I reviewed your Solutions page and would like to discuss: " +
        title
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
          <a
            href={baseWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            WhatsApp Us
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-16">
        <span className="inline-block rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-indigo-700">
          Deep-Dive Capabilities
        </span>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Engineering & Data Science Solutions
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">
          Every engagement starts with a clear technical architecture—and qualified projects can request a free mini-prototype before committing.
        </p>

        <div className="mt-12 space-y-8">
          {SOLUTION_TRACKS.map((track) => (
            <div
              key={track.id}
              className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-md bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
                  {track.badge}
                </span>
                <div className="flex items-center gap-3 text-xs font-semibold text-slate-500">
                  <span>⏱ {track.timeline}</span>
                  <span>•</span>
                  <span className="text-slate-900">{track.rate}</span>
                </div>
              </div>

              <h2 className="mt-4 text-2xl font-extrabold text-slate-900">
                {track.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {track.overview}
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                {track.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span className="mt-0.5 font-bold text-indigo-600">✓</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
                <p className="font-mono text-xs text-slate-500">{track.stack}</p>
                <a
                  href={getWhatsAppUrl(track.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
                >
                  Request Scope & Prototype →
                </a>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
