"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

const PROFILE = {
  brandName: "Ivory Lane Inc.",
  founderName: "Dr. David Oluwafemi Ibikunle",
  tagline: "Production AI Agents, Trading Systems & Data Science that Ship.",
  subheadline:
    "Ivory Lane Inc. builds autonomous LLM/RAG agents, algorithmic trading engines, ETL pipelines, and clinical analytics in days—backed by $90K+ earned and 136 completed projects with 100% Job Success.",
  whatsappNumber: "2348105323135",
  whatsappDefaultMessage:
    "Hello Ivory Lane Inc.! I visited your website and would like to discuss an AI / Data Science / Trading automation project.",
  location: "Lagos / Oyo State, Nigeria (Serving Clients Globally)",
  email: "davidibikunle0@gmail.com",
  web3formsKey: "10eec25d-9cc7-4b8c-ac51-9cf72952a5a8",
  hourlyRate: "$50/hr",
  availability: "Open for Consulting, Fixed Projects & Contract-to-Hire",
};

const DIRECTIONAL_HOOKS = [
  {
    id: "north-east",
    directionLabel: "↗ Top-Right",
    badge: "RISK-FREE START",
    title: "Free AI Workflow Audit or Mini-Prototype",
    description:
      "See how we architect and ship working code for your exact use case before making any commitment.",
    positionClass: "top-8 right-6 lg:right-8",
    anchorRatio: { x: 0.82, y: 0.22 },
  },
  {
    id: "south-east",
    directionLabel: "↘ Bottom-Right",
    badge: "PROVEN TRACK RECORD",
    title: "$90K+ Earned • 136 Jobs • 100% JSS",
    description:
      "Top-Rated AI & Data Engineering delivery with 2,875+ billed hours across finance, SaaS, and healthcare.",
    positionClass: "bottom-8 right-6 lg:right-8",
    anchorRatio: { x: 0.82, y: 0.78 },
  },
  {
    id: "south-west",
    directionLabel: "↙ Bottom-Left",
    badge: "QUANT & ALGO TRADING",
    title: "ML Trading Bots & Backtesting Engines",
    description:
      "Automated signal generation and live market pipelines built on Polygon, Alpaca, Twelve Data & PyTorch.",
    positionClass: "bottom-8 left-6 lg:left-8",
    anchorRatio: { x: 0.18, y: 0.78 },
  },
  {
    id: "north-west",
    directionLabel: "↖ Top-Left",
    badge: "MD + MIT DATA SCIENCE",
    title: "Physician-Scientist Meets AI Architect",
    description:
      "MB.Ch.B clinician & published Cureus researcher combining medical rigor with scalable FastAPI/LLM systems.",
    positionClass: "top-8 left-6 lg:left-8",
    anchorRatio: { x: 0.18, y: 0.22 },
  },
];

const CURSOR_TRAIL_HOOKS = [
  "⚡ LangGraph & MCP Agents",
  "📈 Algo Trading & Backtesting",
  "🧬 Clinical & Survival Analytics",
  "🔄 Automated ETL & FastAPI",
];

const SERVICES = [
  {
    title: "Custom AI Agents, RAG & LLM Systems",
    description:
      "Autonomous research, customer support, and operations agents built with Claude, OpenAI, LangGraph, MCP servers, n8n, and production vector databases.",
    price: "From $500 / $50/hr",
    tag: "Most Requested",
    deliverables: "LangGraph • MCP • Vector DBs • n8n",
  },
  {
    title: "Quantitative Trading Bots & Financial ML",
    description:
      "End-to-end algorithmic trading models, automated backtesting engines, time-series forecasting, and real-time market pipelines (Polygon, Alpaca, Twelve Data).",
    price: "From $1,500",
    tag: "High ROI",
    deliverables: "PyTorch • XGBoost • Alpaca / Polygon APIs",
  },
  {
    title: "ETL Pipelines, Dashboards & Backend APIs",
    description:
      "Fault-tolerant Python data ingestion, SQL/Snowflake/BigQuery warehousing, multi-user FastAPI backends with JWT auth, and executive Power BI / Streamlit dashboards.",
    price: "From $400",
    tag: "Scalable Infra",
    deliverables: "FastAPI • Docker • GCP / AWS • Power BI",
  },
  {
    title: "Biomedical Research & Clinical Data Science",
    description:
      "Systematic reviews, meta-analyses, survival analysis (SAS/R/Python), epidemiological modeling, and healthcare automation led by a published physician-researcher.",
    price: "From $400 (7-Day Delivery)",
    tag: "Physician-Led",
    deliverables: "Survival Analysis • Meta-Analysis • Healthcare AI",
  },
];

const CASE_STUDIES = [
  {
    category: "Quantitative Finance",
    title: "ML Stock Trading MVP & Automated Backtesting Engine",
    impact: "$6,350 Fixed Delivery • 5.0★ Client Rating",
    summary:
      "Converted proprietary trading rules into a full-stack ML signal engine with real-time market API ingestion, automated backtesting, and live execution workflows.",
  },
  {
    category: "Enterprise RAG & FinTech",
    title: "Financial Research & Due Diligence LLM Pipeline",
    impact: "50–70% Reduction in Manual Research Time",
    summary:
      "Built a citation-backed RAG pipeline ingesting unstructured financial PDFs, filings, and live feeds to extract structured due diligence reports automatically.",
  },
  {
    category: "Autonomous Operations",
    title: "End-to-End Autonomous Content & Social Media Agent",
    impact: "Zero-Touch Research, Generation & Scheduling",
    summary:
      "Orchestrated Claude, media generation APIs, and human-in-the-loop approval workflows to research, draft, and publish multi-channel content autonomously.",
  },
];

const TESTIMONIALS = [
  {
    name: "Quantitative Trading Client",
    role: "Upwork Verified Review ($6,350 Project)",
    quote:
      "David helped us convert our strategy and criteria into a stock trading app MVP. He pursued this through machine learning and other approaches. He was responsive, friendly, and flexible.",
  },
  {
    name: "Financial Modeling Client",
    role: "Upwork Verified Review (5.0★)",
    quote:
      "Project successfully completed. Clear communicator, deeply detail-oriented, and accountable for outcomes from start to finish.",
  },
];

const TECH_STACK = [
  {
    group: "AI Agents & LLMs",
    items:
      "Claude, OpenAI, Gemini, LangGraph, LangChain, MCP, Vector DBs, Structured Outputs",
  },
  {
    group: "Quant, ML & Data Science",
    items:
      "Python, PyTorch, TensorFlow, Scikit-Learn, XGBoost, R, SAS, Time-Series, Polygon/Alpaca APIs",
  },
  {
    group: "Automation, ETL & Cloud",
    items:
      "FastAPI, n8n, Playwright, Docker, PostgreSQL, Snowflake, BigQuery, GCP, AWS, Power BI, Streamlit",
  },
];

type FloatingTrail = {
  id: number;
  x: number;
  y: number;
  text: string;
  offsetX: number;
  offsetY: number;
};

export default function HomePage() {
  const [name, setName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [service, setService] = useState(SERVICES[0].title);
  const [budget, setBudget] = useState("$1,000 – $5,000");
  const [details, setDetails] = useState("");
  const [emailStatus, setEmailStatus] = useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");

  const [cursor, setCursor] = useState({ x: -1000, y: -1000 });
  const [viewport, setViewport] = useState({ w: 1280, h: 800 });
  const [trailHooks, setTrailHooks] = useState<FloatingTrail[]>([]);

  const lastSpawnTime = useRef(0);
  const lastSpawnPos = useRef({ x: 0, y: 0 });
  const trailIndex = useRef(0);

  const web3formsEndpoint = ["https:/", "web3forms.com", "submit"].join("/");

  useEffect(() => {
    const updateSize = () =>
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    updateSize();
    window.addEventListener("resize", updateSize);

    const handleMouseMove = (e: MouseEvent) => {
      setCursor({ x: e.clientX, y: e.clientY });

      const now = Date.now();
      const distance = Math.hypot(
        e.clientX - lastSpawnPos.current.x,
        e.clientY - lastSpawnPos.current.y
      );

      if (distance > 210 && now - lastSpawnTime.current > 520) {
        lastSpawnTime.current = now;
        lastSpawnPos.current = { x: e.clientX, y: e.clientY };

        const text =
          CURSOR_TRAIL_HOOKS[trailIndex.current % CURSOR_TRAIL_HOOKS.length];
        trailIndex.current += 1;

        const id = now + Math.random();
        const offsetX = e.clientX > window.innerWidth - 220 ? -195 : 20;
        const offsetY = e.clientY > window.innerHeight - 70 ? -44 : 20;

        setTrailHooks((prev) => [
          ...prev.slice(-2),
          {
            id,
            x: e.clientX,
            y: e.clientY,
            text,
            offsetX,
            offsetY,
          },
        ]);

        setTimeout(() => {
          setTrailHooks((prev) => prev.filter((t) => t.id !== id));
        }, 1300);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", updateSize);
    };
  }, []);

  const getWhatsAppUrl = (text: string) =>
    ["https:/", "wa.me", PROFILE.whatsappNumber].join("/") +
    "?text=" +
    encodeURIComponent(text);

  const buildBriefText = () =>
    "Name / Company: " +
    (name || "Prospective Client") +
    (clientEmail ? "\nClient Email: " + clientEmail : "") +
    "\nSolution Track: " +
    service +
    "\nEstimated Budget: " +
    budget +
    "\nProject Brief: " +
    (details ||
      "I'd like to schedule a quick technical audit / prototype discussion.");

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = "Hi " + PROFILE.brandName + "!\n\n" + buildBriefText();
    window.open(getWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  const handleEmailSubmit = async () => {
    if (!name || !details) {
      alert("Please enter your name and project details before sending.");
      return;
    }

    setEmailStatus("sending");
    try {
      const res = await fetch(web3formsEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: PROFILE.web3formsKey,
          subject: "Ivory Lane Inc. Homepage Inquiry — " + name,
          from_name: name,
          email: clientEmail || PROFILE.email,
          message: buildBriefText(),
        }),
      });
      const data = await res.json();
      setEmailStatus(data.success ? "sent" : "error");
    } catch {
      setEmailStatus("error");
    }
  };

  const getProximity = (anchorRatio: { x: number; y: number }) => {
    if (cursor.x < 0) return 0.16;
    const targetX = viewport.w * anchorRatio.x;
    const targetY = viewport.h * anchorRatio.y;
    const dist = Math.hypot(cursor.x - targetX, cursor.y - targetY);
    const maxRadius = Math.min(viewport.w, viewport.h) * 0.62;
    return Math.max(0, Math.min(1, 1 - dist / maxRadius));
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#FAFAFA] text-slate-900 selection:bg-indigo-100 selection:text-indigo-900">
      <style jsx global>{`
        @keyframes trailFloat {
          0% {
            opacity: 0;
            transform: translateY(8px) scale(0.94);
          }
          20% {
            opacity: 1;
            transform: translateY(0px) scale(1);
          }
          80% {
            opacity: 0.9;
            transform: translateY(-6px) scale(1);
          }
          100% {
            opacity: 0;
            transform: translateY(-14px) scale(0.96);
          }
        }
        .animate-trail-float {
          animation: trailFloat 1.3s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>

      {/* Subtle Light-Slate & Soft Indigo Ambient Glows */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-[500px] w-[500px] rounded-full bg-indigo-200/35 blur-3xl" />
        <div className="absolute -right-32 top-1/3 h-[480px] w-[480px] rounded-full bg-sky-200/30 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full bg-slate-200/55 blur-3xl" />
      </div>

      {/* Subtle Cursor Spotlight + Cohesive Frosted Trail */}
      <div className="pointer-events-none fixed inset-0 z-50 hidden md:block">
        <div
          className="h-72 w-72 rounded-full transition-transform duration-75 ease-out"
          style={{
            transform: `translate3d(${cursor.x - 144}px, ${cursor.y - 144}px, 0)`,
            background:
              "radial-gradient(circle, rgba(79,70,229,0.09) 0%, rgba(14,165,233,0.05) 45%, rgba(255,255,255,0) 70%)",
          }}
        />
        {trailHooks.map((item) => (
          <div
            key={item.id}
            style={{
              left: `${item.x + item.offsetX}px`,
              top: `${item.y + item.offsetY}px`,
            }}
            className="animate-trail-float fixed rounded-full border border-slate-300/80 bg-white/85 px-3.5 py-1 text-xs font-semibold text-slate-800 shadow-sm backdrop-blur-md"
          >
            {item.text}
          </div>
        ))}
      </div>

      {/* Clean Glass Navigation with Custom Isometric "IL" Logo & Sub-Page Routes */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="group flex items-center gap-3">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-slate-900 via-indigo-950 to-indigo-600 text-white shadow-sm ring-1 ring-slate-900/10 transition group-hover:scale-105">
              <svg
                xmlns="http://w3.org"
                viewBox="0 0 32 32"
                fill="none"
                className="h-6 w-6"
              >
                <path
                  d="M16 3L27 9.5V22.5L16 29L5 22.5V9.5L16 3Z"
                  stroke="#E0E7FF"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M16 3V16M16 16L27 9.5M16 16L16 29M11 12.5V20.5H20"
                  stroke="#A5B4FC"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="22.5" cy="12" r="2.2" fill="#34D399" />
              </svg>
            </div>

            <div className="flex flex-col">
              <span className="text-base font-extrabold leading-none tracking-tight text-slate-900 sm:text-lg">
                Ivory Lane <span className="text-indigo-600">Inc.</span>
              </span>
              <span className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                AI • Quant • Data Engineering
              </span>
            </div>
          </Link>

          <nav className="hidden gap-7 text-sm font-medium text-slate-600 md:flex">
            <Link href="/solutions" className="transition hover:text-indigo-600">
              Solutions
            </Link>
            <Link
              href="/case-studies"
              className="transition hover:text-indigo-600"
            >
              Case Studies
            </Link>
            <Link
              href="/leadership"
              className="transition hover:text-indigo-600"
            >
              Leadership
            </Link>
            <Link href="/book" className="transition hover:text-indigo-600">
              Book & Calendly
            </Link>
          </nav>

          <a
            href={getWhatsAppUrl(PROFILE.whatsappDefaultMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
          >
            WhatsApp Us
          </a>
        </div>
      </header>

      {/* Interactive Directional Hero Stage (Cards pinned inside this top section) */}
      <section className="relative mx-auto flex min-h-[86vh] max-w-7xl flex-col items-center justify-center px-6 py-16">
        <div className="pointer-events-none hidden xl:block">
          {DIRECTIONAL_HOOKS.map((box) => {
            const p = getProximity(box.anchorRatio);
            const opacity = 0.36 + p * 0.64;
            const scale = 0.94 + p * 0.09;
            const translateY = (1 - p) * 12;

            return (
              <div
                key={box.id}
                style={{
                  opacity,
                  transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
                  boxShadow:
                    p > 0.45
                      ? "0 20px 40px -15px rgba(79, 70, 229, 0.18)"
                      : "0 4px 20px -8px rgba(15, 23, 42, 0.06)",
                }}
                className={`absolute ${box.positionClass} z-30 w-72 rounded-2xl border p-5 backdrop-blur-xl transition-all duration-200 ease-out ${
                  p > 0.45
                    ? "border-indigo-400/75 bg-white/95"
                    : "border-slate-200/90 bg-slate-100/75"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block rounded-md bg-indigo-50 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-indigo-700">
                    {box.badge}
                  </span>
                  <span className="text-[11px] font-medium text-slate-400">
                    {box.directionLabel}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-bold leading-snug text-slate-900">
                  {box.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {box.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Centerpiece Hero Content */}
        <div className="relative z-20 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold tracking-wide text-slate-700 shadow-xs">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>
              Led by Dr. David Ibikunle • MB.Ch.B (<em>Ife</em>) • MIT Data
              Science
            </span>
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
            {PROFILE.tagline}
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {PROFILE.subheadline}
          </p>

          <div className="mx-auto mt-7 grid max-w-lg grid-cols-3 divide-x divide-slate-200 rounded-2xl border border-slate-200/90 bg-white/85 py-3.5 shadow-xs backdrop-blur-md">
            <div>
              <p className="text-lg font-extrabold text-slate-900 sm:text-xl">
                $90K+
              </p>
              <p className="text-[11px] font-medium text-slate-500">
                Client Delivery
              </p>
            </div>
            <div>
              <p className="text-lg font-extrabold text-indigo-600 sm:text-xl">
                100%
              </p>
              <p className="text-[11px] font-medium text-slate-500">
                Job Success
              </p>
            </div>
            <div>
              <p className="text-lg font-extrabold text-slate-900 sm:text-xl">
                136+
              </p>
              <p className="text-[11px] font-medium text-slate-500">
                Systems Shipped
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/book"
              className="rounded-xl bg-indigo-600 px-7 py-4 text-base font-semibold text-white shadow-md shadow-indigo-600/20 transition hover:-translate-y-0.5 hover:bg-indigo-700"
            >
              Book Call or Free Prototype →
            </Link>
            <Link
              href="/solutions"
              className="rounded-xl border border-slate-300 bg-slate-100/80 px-7 py-4 text-base font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:bg-white"
            >
              Explore Full Solutions
            </Link>
          </div>

          {/* Mobile Quick-Access Sub-Page Pills */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 md:hidden">
            <Link
              href="/solutions"
              className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700"
            >
              Solutions
            </Link>
            <Link
              href="/case-studies"
              className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700"
            >
              Case Studies
            </Link>
            <Link
              href="/leadership"
              className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700"
            >
              Leadership
            </Link>
            <Link
              href="/book"
              className="rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1.5 text-xs font-semibold text-indigo-700"
            >
              Book & Calendly
            </Link>
          </div>

          <p className="mt-6 hidden text-xs font-medium text-slate-400 xl:block">
            Move your cursor toward any corner (↖ ↗ ↙ ↘) to preview key
            engineering guarantees
          </p>
        </div>

        {/* Mobile / Tablet Rectangular Hook Cards Grid */}
        <div className="mt-12 grid w-full gap-4 sm:grid-cols-2 xl:hidden">
          {DIRECTIONAL_HOOKS.map((box) => (
            <div
              key={box.id}
              className="rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-xs backdrop-blur-md"
            >
              <span className="inline-block rounded-md bg-indigo-50 px-2.5 py-0.5 text-[10px] font-bold text-indigo-700">
                {box.badge}
              </span>
              <h3 className="mt-2.5 text-base font-bold text-slate-900">
                {box.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {box.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Engineering & Data Science Services */}
      <section
        id="services"
        className="relative z-20 border-y border-slate-200/80 bg-slate-100/85 py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                Engineering & Analytics Practice
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                What Ivory Lane Inc. Builds
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Production-ready architectures designed for reliability—never
                fragile demos. Available at {PROFILE.hourlyRate} or fixed
                project milestones.
              </p>
            </div>
            <Link
              href="/solutions"
              className="text-sm font-bold text-indigo-600 hover:text-indigo-700"
            >
              Open Detailed Solutions Page →
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {SERVICES.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-7 shadow-xs transition duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg hover:shadow-slate-200/60"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                      {item.tag}
                    </span>
                    <span className="font-mono text-xs font-medium text-slate-400">
                      {item.deliverables}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                  <p className="text-lg font-extrabold text-slate-900">
                    {item.price}
                  </p>
                  <a
                    href={getWhatsAppUrl(
                      "Hi " +
                        PROFILE.brandName +
                        ', I\'m interested in "' +
                        item.title +
                        '". Could we discuss scope and a quick prototype?'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-600"
                  >
                    Discuss on WhatsApp →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shipped Case Studies & Tech Stack */}
      <section id="work" className="relative z-20 mx-auto max-w-6xl px-6 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Selected Production Work
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Systems Built & Deployed
            </h2>
          </div>
          <Link
            href="/case-studies"
            className="text-sm font-bold text-indigo-600 hover:text-indigo-700"
          >
            Explore All Case Studies →
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {CASE_STUDIES.map((cs) => (
            <div
              key={cs.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-1 hover:border-indigo-200"
            >
              <span className="text-xs font-bold text-indigo-600">
                {cs.category}
              </span>
              <h3 className="mt-2 text-lg font-bold text-slate-900">
                {cs.title}
              </h3>
              <p className="mt-2 inline-block rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                {cs.impact}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {cs.summary}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-4 rounded-2xl border border-slate-200 bg-slate-100/80 p-6 md:grid-cols-3">
          {TECH_STACK.map((stack) => (
            <div key={stack.group}>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-900">
                {stack.group}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {stack.items}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership, Credentials & Client Reviews */}
      <section
        id="credentials"
        className="relative z-20 border-t border-slate-200/80 bg-slate-100/60 py-20"
      >
        <div className="mx-auto grid max-w-6xl items-start gap-12 px-6 md:grid-cols-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Principal Leadership
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Rare Dual Expertise: Medicine + Production AI
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Led by {PROFILE.founderName}, {PROFILE.brandName} combines clinical
              precision as a practicing Medical Officer with enterprise AI/ML
              engineering—delivering verifiable results across healthcare,
              finance, and automation.
            </p>
            <ul className="mt-6 space-y-3 text-sm font-medium text-slate-700">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
                  ✓
                </span>
                <span>
                  <strong>
                    MB.Ch.B (<em>Ife</em>)
                  </strong>{" "}
                  — Obafemi Awolowo University (CGPA 3.62/4.0) & Medical Officer
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
                  ✓
                </span>
                <span>
                  <strong>MIT Professional Education</strong> — Applied Data
                  Science & AI Decision-Making
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
                  ✓
                </span>
                <span>
                  <strong>Published Medical Author & Peer Reviewer</strong> —
                  Cureus Journal of Medical Science (2024–2025) & Johns Hopkins
                  Meta-Analysis certified
                </span>
              </li>
            </ul>

            <div className="mt-7">
              <Link
                href="/leadership"
                className="inline-block rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-900 shadow-xs transition hover:border-indigo-400 hover:text-indigo-600"
              >
                View Full Leadership & Publications Profile →
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            {TESTIMONIALS.map((review) => (
              <div
                key={review.name}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <p className="text-sm italic leading-relaxed text-slate-700">
                  “{review.quote}”
                </p>
                <p className="mt-4 text-sm font-bold text-slate-900">
                  {review.name}{" "}
                  <span className="font-normal text-slate-500">
                    • {review.role}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Soft Slate-Dark Anchor Contact & Prototype Form (Email + WhatsApp + Calendly) */}
      <section
        id="contact"
        className="relative z-20 bg-slate-800 py-20 text-slate-100"
      >
        <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2">
          <div>
            <span className="inline-block rounded-full bg-slate-700 px-3.5 py-1 text-xs font-semibold text-indigo-300">
              ZERO-RISK TECHNICAL AUDIT
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Test our work with a free mini-prototype.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Send your brief directly to our email inbox or WhatsApp—or open
              our live Calendly scheduler to book a 1-on-1 architecture call.
            </p>
            <div className="mt-8 space-y-2.5 text-sm text-slate-300">
              <p>📍 {PROFILE.location}</p>
              <p>💼 {PROFILE.availability}</p>
              <p>
                ✉️{" "}
                <a
                  href={"mailto:" + PROFILE.email}
                  className="underline hover:text-white"
                >
                  {PROFILE.email}
                </a>
              </p>
              <p>📱 +234 810 532 3135</p>
            </div>
            <div className="mt-7">
              <Link
                href="/book"
                className="inline-block rounded-xl border border-slate-600 bg-slate-700/70 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
              >
                📅 Schedule Live Call on Calendly →
              </Link>
            </div>
          </div>

          <form
            onSubmit={handleWhatsAppSubmit}
            className="rounded-2xl border border-slate-200 bg-white p-7 text-slate-900 shadow-xl"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-semibold text-slate-800">
                Your Name / Company *
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Rivera"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm focus:border-indigo-600 focus:bg-white focus:outline-none"
                />
              </label>

              <label className="block text-sm font-semibold text-slate-800">
                Your Email *
                <input
                  type="email"
                  required
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="e.g. alex@company.com"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm focus:border-indigo-600 focus:bg-white focus:outline-none"
                />
              </label>
            </div>

            <label className="mt-4 block text-sm font-semibold text-slate-800">
              Solution Track
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm focus:border-indigo-600 focus:bg-white focus:outline-none"
              >
                {SERVICES.map((s) => (
                  <option key={s.title} value={s.title}>
                    {s.title} ({s.price})
                  </option>
                ))}
              </select>
            </label>

            <label className="mt-4 block text-sm font-semibold text-slate-800">
              Estimated Budget / Engagement Model
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm focus:border-indigo-600 focus:bg-white focus:outline-none"
              >
                <option value="Free Mini-Prototype / Audit">
                  Free Mini-Prototype / Audit First
                </option>
                <option value="$400 – $1,000 Fixed Project">
                  $400 – $1,000 Fixed Project
                </option>
                <option value="$1,000 – $5,000+ Production System">
                  $1,000 – $5,000+ Production System
                </option>
                <option value="Hourly Advisory / Build ($50/hr)">
                  Hourly Advisory / Build ($50/hr)
                </option>
              </select>
            </label>

            <label className="mt-4 block text-sm font-semibold text-slate-800">
              What are we building? *
              <textarea
                rows={3}
                required
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Briefly describe your workflow, dataset, trading strategy, or target timeline..."
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm focus:border-indigo-600 focus:bg-white focus:outline-none"
              />
            </label>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleEmailSubmit}
                disabled={emailStatus === "sending"}
                className="w-full rounded-xl bg-indigo-600 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-60"
              >
                {emailStatus === "sending"
                  ? "Sending..."
                  : emailStatus === "sent"
                  ? "✓ Sent to Gmail!"
                  : "✉️ Send via Email"}
              </button>

              <button
                type="submit"
                className="w-full rounded-xl bg-emerald-600 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700"
              >
                💬 Send via WhatsApp →
              </button>
            </div>

            {emailStatus === "sent" && (
              <p className="mt-3 text-center text-xs font-semibold text-emerald-700">
                Delivered straight to {PROFILE.email}. We will reply shortly!
              </p>
            )}
            {emailStatus === "error" && (
              <p className="mt-3 text-center text-xs font-semibold text-rose-600">
                Could not send via API—please email{" "}
                <a href={"mailto:" + PROFILE.email} className="underline">
                  {PROFILE.email}
                </a>{" "}
                directly or use WhatsApp.
              </p>
            )}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-20 border-t border-slate-200 bg-white py-8 text-center text-sm text-slate-500">
        © 2026 {PROFILE.brandName} • Principal Engineer: {PROFILE.founderName}.
        All rights reserved.
      </footer>
    </div>
  );
}
