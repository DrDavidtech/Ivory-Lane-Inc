"use client";

import React, { useState } from "react";
import Link from "next/link";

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
  const [company, setCompany] = useState("");
  const [timeline, setTimeline] = useState("Immediate (This Week)");
  const [budget, setBudget] = useState("Free Mini-Prototype / Audit First");
  const [brief, setBrief] = useState("");

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message =
      "Hello Ivory Lane Inc.! I'd like to claim a Free Technical Audit / Mini-Prototype.\n\n" +
      "Client Profile: " +
      selectedPersona.label +
      "\nName: " +
      name +
      (company ? " (" + company + ")" : "") +
      "\nRecommended Track: " +
      selectedPersona.recommendedTrack +
      "\nTimeline: " +
      timeline +
      "\nEngagement Preference: " +
      budget +
      "\nProject Brief: " +
      brief;

    const url =
      ["https:/", "wa.me", "2348105323135"].join("/") +
      "?text=" +
      encodeURIComponent(message);

    window.open(url, "_blank", "noopener,noreferrer");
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
          <span className="text-xs font-semibold text-emerald-700">
            ● Accepting New Projects ($50/hr or Fixed)
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-16">
        <span className="inline-block rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-indigo-700">
          Zero-Risk Onboarding
        </span>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Request Your Free Mini-Prototype
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">
          Select your role below to tailor your project brief—then send it directly to Dr. David Ibikunle on WhatsApp for a fast architectural response.
        </p>

        {/* Step 1: Visitor Persona Selector */}
        <div className="mt-10">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            1. Who are we building for?
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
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
        </div>

        {/* Tailored Offer Banner */}
        <div className="mt-6 rounded-2xl border border-indigo-200 bg-indigo-50/60 p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-700">
            Included For {selectedPersona.label}:
          </p>
          <p className="mt-1 text-base font-bold text-slate-900">
            {selectedPersona.prototypeOffer}
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Matched Solution Track: <strong>{selectedPersona.recommendedTrack}</strong>
          </p>
        </div>

        {/* Step 2: Interactive Brief Form */}
        <form
          onSubmit={handleBookSubmit}
          className="mt-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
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
                <option value="Immediate (This Week)">Immediate (This Week)</option>
                <option value="2 – 4 Weeks">2 – 4 Weeks</option>
                <option value="Flexible / Exploring Architecture">
                  Flexible / Exploring Architecture
                </option>
              </select>
            </label>

            <label className="block text-sm font-semibold text-slate-800">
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

          <button
            type="submit"
            className="mt-6 w-full rounded-xl bg-emerald-600 py-4 text-base font-bold text-white shadow-sm transition hover:bg-emerald-700"
          >
            Send Tailored Brief on WhatsApp →
          </button>
        </form>
      </main>
    </div>
  );
}
