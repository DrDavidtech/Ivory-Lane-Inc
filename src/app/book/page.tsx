"use client";

import React, { useState } from "react";
import Link from "next/link";

const CONFIG = {
  email: "davidibikunle0@gmail.com",
  web3formsKey: "10eec25d-9cc7-4b8c-ac51-9cf72952a5a8",
  calendlyUrl: "https://calendly.com", // Replace with your personal Calendly link when ready
  whatsappNumber: "2348105323135",
};

const CLIENT_PERSONAS = [
  {
    id: "founder",
    label: "Startup Founder / Ops",
    headline: "Automate workflows & deploy custom AI agents in days",
    recommendedTrack: "Custom AI Agents, RAG & LLM Systems",
    prototypeOffer: "Free working mini-agent or n8n/LangGraph workflow prototype",
  },
  {
    id: "quant",
    label: "Trader / Quant Fund",
    headline: "Backtest & automate your strategy with institutional rigor",
    recommendedTrack: "Quantitative Trading Bots & Financial ML",
    prototypeOffer: "Free strategy feasibility audit & sample backtest script",
  },
  {
    id: "research",
    label: "Healthcare / Research Team",
    headline: "Physician-led biostatistics, survival modeling & clinical AI",
    recommendedTrack: "Biomedical Research & Clinical Data Science",
    prototypeOffer: "Free dataset review & statistical analysis plan",
  },
  {
    id: "enterprise",
    label: "Data / Engineering Lead",
    headline: "Scalable ETL pipelines, FastAPI backends & BI dashboards",
    recommendedTrack: "ETL Pipelines, Dashboards & Backend APIs",
    prototypeOffer: "Free data architecture blueprint & pipeline audit",
  },
];

export default function BookPrototypePage() {
  const [selectedPersona, setSelectedPersona] = useState(CLIENT_PERSONAS[0]);
  const [name, setName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [company, setCompany] = useState("");
  const [timeline, setTimeline] = useState("Immediate (This Week)");
  const [budget, setBudget] = useState("Free Mini-Prototype / Audit First");
  const [brief, setBrief] = useState("");
  const [emailStatus, setEmailStatus] = useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");

  const web3formsEndpoint = ["https:/", "web3forms.com", "submit"].join("/");

  const buildSummaryText = () =>
    "Client Profile: " +
    selectedPersona.label +
    "\nName: " +
    name +
    (company ? " (" + company + ")" : "") +
    (clientEmail ? "\nClient Email: " + clientEmail : "") +
    "\nRecommended Track: " +
    selectedPersona.recommendedTrack +
    "\nTimeline: " +
    timeline +
    "\nEngagement Preference: " +
    budget +
    "\nProject Brief: " +
    brief;

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message =
      "Hello Ivory Lane Inc.! I'd like to claim a Free Technical Audit / Mini-Prototype.\n\n" +
      buildSummaryText();

    const url =
      ["https:/", "wa.me", CONFIG.whatsappNumber].join("/") +
      "?text=" +
      encodeURIComponent(message);

    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleEmailSubmit = async () => {
    if (!name || !brief) {
      alert("Please enter your name and a short project brief first.");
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
          access_key: CONFIG.web3formsKey,
          subject:
            "New Ivory Lane Inc. Lead: " +
            name +
            " (" +
            selectedPersona.label +
            ")",
          from_name: name,
          email: clientEmail || CONFIG.email,
          message: buildSummaryText(),
        }),
      });
      const data = await res.json();
      setEmailStatus(data.success ? "sent" : "error");
    } catch {
      setEmailStatus("error");
    }
  };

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
            <a
              href={"mailto:" + CONFIG.email}
              className="hidden text-xs font-semibold text-slate-600 hover:text-indigo-600 sm:inline"
            >
              ✉️ {CONFIG.email}
            </a>
            <a
              href={CONFIG.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              📅 Open Calendly
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-14">
        <span className="inline-block rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-indigo-700">
          Schedule a Call • Send Email • Claim Prototype
        </span>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Book a Consultation or Free Mini-Prototype
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">
          Pick a live calendar slot on Calendly below, or send your tailored
          project brief directly to our email or WhatsApp.
        </p>

        {/* Live Embedded Calendly Consultation Scheduler */}
        <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                Option 1 • Live Calendar Booking
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
                Schedule a 1-on-1 Discovery & Architecture Call
              </h2>
            </div>
            <a
              href={CONFIG.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2.5 text-xs font-bold text-indigo-700 transition hover:bg-indigo-100"
            >
              Open Calendly in Full Tab ↗
            </a>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
            <iframe
              src={CONFIG.calendlyUrl + "?hide_gdpr_banner=1"}
              title="Schedule Consultation with Dr. David Ibikunle"
              className="h-[640px] w-full border-0"
            />
          </div>
        </section>

        {/* Option 2: Tailored Brief via Email or WhatsApp */}
        <section className="mt-14">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Option 2 • Async Technical Brief
          </span>
          <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
            Send a Tailored Project Brief (Email or WhatsApp)
          </h2>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CLIENT_PERSONAS.map((persona) => {
              const active = persona.id === selectedPersona.id;
              return (
                <button
                  key={persona.id}
                  type="button"
                  onClick={() => setSelectedPersona(persona)}
                  className={`rounded-2xl border p-4 text-left transition ${
                    active
                      ? "border-indigo-600 bg-indigo-50/70 shadow-xs"
                      : "border-slate-200 bg-white hover:border-indigo-300"
                  }`}
                >
                  <p className="text-sm font-extrabold text-slate-900">
                    {persona.label}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {persona.headline}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-5 rounded-2xl border border-indigo-200 bg-indigo-50/60 p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-700">
              Included For {selectedPersona.label}:
            </p>
            <p className="mt-1 text-base font-bold text-slate-900">
              {selectedPersona.prototypeOffer}
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Matched Solution Track:{" "}
              <strong>{selectedPersona.recommendedTrack}</strong>
            </p>
          </div>

          <form
            onSubmit={handleWhatsAppSubmit}
            className="mt-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-semibold text-slate-800">
                Your Full Name *
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Sarah Jenkins"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm focus:border-indigo-600 focus:bg-white focus:outline-none"
                />
              </label>

              <label className="block text-sm font-semibold text-slate-800">
                Your Email Address *
                <input
                  type="email"
                  required
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="e.g. sarah@company.com"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm focus:border-indigo-600 focus:bg-white focus:outline-none"
                />
              </label>

              <label className="block text-sm font-semibold text-slate-800">
                Company / Fund / Institution
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Apex Quantitative LLC"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm focus:border-indigo-600 focus:bg-white focus:outline-none"
                />
              </label>

              <label className="block text-sm font-semibold text-slate-800">
                Target Timeline
                <select
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm focus:border-indigo-600 focus:bg-white focus:outline-none"
                >
                  <option value="Immediate (This Week)">
                    Immediate (This Week)
                  </option>
                  <option value="2 – 4 Weeks">2 – 4 Weeks</option>
                  <option value="Flexible / Exploring Architecture">
                    Flexible / Exploring Architecture
                  </option>
                </select>
              </label>

              <label className="block text-sm font-semibold text-slate-800 sm:col-span-2">
                Budget / Engagement Model
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm focus:border-indigo-600 focus:bg-white focus:outline-none"
                >
                  <option value="Free Mini-Prototype / Audit First">
                    Free Mini-Prototype / Audit First
                  </option>
                  <option value="$400 – $1,500 Fixed Milestone">
                    $400 – $1,500 Fixed Milestone
                  </option>
                  <option value="$1,500 – $5,000+ Production System">
                    $1,500 – $5,000+ Production System
                  </option>
                  <option value="Hourly Engineering ($50/hr)">
                    Hourly Engineering ($50/hr)
                  </option>
                </select>
              </label>
            </div>

            <label className="mt-5 block text-sm font-semibold text-slate-800">
              Project Goals, Data Sources, or Strategy Details *
              <textarea
                rows={4}
                required
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder="Describe what you want automated, modeled, or built..."
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm focus:border-indigo-600 focus:bg-white focus:outline-none"
              />
            </label>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleEmailSubmit}
                disabled={emailStatus === "sending"}
                className="w-full rounded-xl bg-indigo-600 py-4 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-60"
              >
                {emailStatus === "sending"
                  ? "Sending Email..."
                  : emailStatus === "sent"
                  ? "✓ Sent to davidibikunle0@gmail.com!"
                  : "✉️ Send Brief via Email"}
              </button>

              <button
                type="submit"
                className="w-full rounded-xl bg-emerald-600 py-4 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700"
              >
                💬 Send Brief via WhatsApp →
              </button>
            </div>

            {emailStatus === "sent" && (
              <p className="mt-3 text-center text-xs font-semibold text-emerald-700">
                Your inquiry has been delivered directly to {CONFIG.email}. Expect
                a response shortly!
              </p>
            )}
            {emailStatus === "error" && (
              <p className="mt-3 text-center text-xs font-semibold text-rose-600">
                Could not send via API—please click{" "}
                <a href={"mailto:" + CONFIG.email} className="underline">
                  {CONFIG.email}
                </a>{" "}
                or use WhatsApp.
              </p>
            )}
          </form>
        </section>
      </main>
    </div>
  );
}
