import Link from "next/link";

const CREDENTIALS = [
  {
    title: "MB.Ch.B (Bachelor of Medicine, Bachelor of Surgery)",
    institution: "Obafemi Awolowo University (OAU), Ile-Ife",
    detail: "Practicing Medical Officer & Clinical Researcher • CGPA 3.62 / 4.0",
  },
  {
    title: "Applied Data Science & AI Decision-Making",
    institution: "MIT Professional Education",
    detail: "Certified in Machine Learning, Deep Learning, Recommendation Systems & Data Engineering (ID: 773374)",
  },
  {
    title: "Introduction to Epidemiology for Global Health",
    institution: "University of Washington",
    detail: "Population health surveillance, disease distribution analysis, and epidemiological study design",
  },
  {
    title: "Systematic Review & Meta-Analysis Specialization",
    institution: "Johns Hopkins University (Coursera)",
    detail: "Evidence synthesis, biostatistics, and clinical study design",
  },
];

const TRACK_RECORD = [
  { metric: "$90K+", label: "Verified Freelance Delivery" },
  { metric: "136", label: "Completed Client Projects" },
  { metric: "100%", label: "Upwork Job Success Score" },
  { metric: "2,875+", label: "Engineering & Analytics Hours" },
];

export default function LeadershipPage() {
  const baseWhatsAppUrl = ["https:/", "wa.me", "2348105323135"].join("/");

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
            Direct WhatsApp
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-16">
        <span className="inline-block rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-indigo-700">
          Principal Architect & Founder
        </span>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Dr. David Oluwafemi Ibikunle
        </h1>
        <p className="mt-3 text-lg font-semibold text-indigo-600">
          MB.Ch.B (<em>Ife</em>) • MIT Applied Data Science • Top-Rated AI & Quant Engineer
        </p>

        <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
          Ivory Lane Inc. is built on a rare combination: the analytical rigor of a practicing physician and peer-reviewed biomedical researcher paired with 9+ years of hands-on software, machine learning, and quantitative engineering. Whether deploying autonomous LLM agents, high-stakes financial trading models, or survival analysis pipelines, every system is engineered for verifiable accuracy.
        </p>

        {/* Verified Metrics Grid */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {TRACK_RECORD.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-xs"
            >
              <p className="text-2xl font-extrabold text-slate-900">
                {item.metric}
              </p>
              <p className="mt-1 text-xs font-medium text-slate-500">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* Education & Certifications */}
        <section className="mt-14">
          <h2 className="text-2xl font-extrabold text-slate-900">
            Academic & Technical Credentials
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {CREDENTIALS.map((cred) => (
              <div
                key={cred.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  {cred.institution}
                </p>
                <h3 className="mt-2 text-lg font-bold text-slate-900">
                  {cred.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{cred.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Research & Peer Review */}
        <section className="mt-14 rounded-3xl border border-slate-200 bg-white p-8 shadow-xs">
          <h2 className="text-2xl font-extrabold text-slate-900">
            Published Research & Scientific Peer Review
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Published medical author and active peer reviewer for the{" "}
            <strong>Cureus Journal of Medical Science</strong> (2024–2025) and{" "}
            <strong>World Journal of Biology Pharmacy and Health Sciences (WJBPHS)</strong>, with research spanning clinical outcomes, public health epidemiology, and data-driven healthcare interventions.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              href="/book"
              className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Book a Consultation / Prototype →
            </Link>
            <Link
              href="/case-studies"
              className="rounded-xl border border-slate-300 bg-slate-50 px-6 py-3 text-sm font-semibold text-slate-800 transition hover:bg-white"
            >
              View Shipped Systems
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
