"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  Mic,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { FigmaMark } from "@/components/FigmaMark";

const FIGMA_SCREENS_URL =
  "https://www.figma.com/design/5mx30wXR29MOycn0xZocdU/Untitled?node-id=4-5";
const FIGMA_SYSTEM_URL =
  "https://www.figma.com/design/5mx30wXR29MOycn0xZocdU/Untitled?node-id=3-33";

const SECTIONS = [
  { id: "overview", num: "01", label: "Problem Reframe" },
  { id: "user", num: "02", label: "Understanding the Farmer" },
  { id: "insights", num: "03", label: "Why 95% Don't Return" },
  { id: "ideation", num: "04", label: "Ideation & Trade-Offs" },
  { id: "principles", num: "05", label: "Visual-First Principles" },
  { id: "solution", num: "06", label: "Solution & User Flow" },
  { id: "screens", num: "07", label: "UI Screens & Figma" },
  { id: "decisions", num: "08", label: "Key Design Decisions" },
  { id: "impact", num: "09", label: "Impact Math (5% → 50%)" },
  { id: "rollout", num: "10", label: "Rollout & Guardrails" },
];

export function CaseStudyView() {
  const [flowMode, setFlowMode] = useState<"after" | "before">("after");

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0B4F3A] text-white">
                <Stethoscope className="h-4 w-4" />
              </span>
              <span className="text-sm font-semibold tracking-tight text-slate-900">
                Animall Bhai Case Study
              </span>
            </Link>
            <span className="hidden sm:inline-block rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600">
              Senior Product Designer Assignment
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={FIGMA_SCREENS_URL}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition"
            >
              <FigmaMark className="h-3.5 w-3.5" />
              Open Figma
              <ExternalLink className="h-3 w-3" />
            </a>
            <Link
              href="/animall-prototype"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B4F3A] px-3.5 py-1.5 text-xs font-medium text-white shadow-xs hover:bg-[#093e2e] transition"
            >
              <Layers className="h-3.5 w-3.5" />
              Launch Prototype
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:grid lg:grid-cols-12 lg:gap-10">
        {/* Sticky TOC Sidebar */}
        <aside className="hidden lg:block lg:col-span-3">
          <nav className="sticky top-20 space-y-1" aria-label="Case study sections">
            <div className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Contents
            </div>
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="flex items-center gap-2.5 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-white hover:text-slate-900 transition"
              >
                <span className="font-mono text-[11px] text-slate-400">
                  {s.num}
                </span>
                <span>{s.label}</span>
              </a>
            ))}

            <div className="pt-4 mt-4 border-t border-slate-200 px-3 space-y-2">
              <Link
                href="/animall-prototype"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#0B4F3A] px-3 py-2 text-xs font-semibold text-white hover:bg-[#093e2e] transition"
              >
                Interactive Prototype
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={FIGMA_SCREENS_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 transition"
              >
                <FigmaMark className="h-3.5 w-3.5" />
                View in Figma
              </a>
            </div>
          </nav>
        </aside>

        {/* Main Narrative Column */}
        <main className="lg:col-span-9 space-y-14">
          {/* Hero */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="rounded bg-emerald-50 border border-emerald-200 px-2 py-0.5 font-medium text-[#0B4F3A]">
                Product Strategy &amp; Visual-First UX
              </span>
              <span>Target Product: Animall Bhai</span>
              <span>·</span>
              <span>Goal: 5% → 50% Repeat Consultations</span>
            </div>

            <h1 className="mt-4 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Shifting Animall Bhai from an Anonymous Emergency Helpline to a Daily Herd &amp; Milk Partner
            </h1>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 max-w-3xl">
              Farmers in this funnel already paid ₹1, completed Call #1, and subscribed to a quarterly plan—proving willingness-to-pay and initial trust. The 95% drop-off happens because the product breaks down right after Call #1 hangs up, leaving low-literacy farmers without visual guidance, animal memory, or a reason to call between emergencies.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 pt-5 border-t border-slate-100 text-xs">
              <div>
                <div className="text-slate-400">Baseline Repeat Rate</div>
                <div className="mt-0.5 font-semibold text-slate-900 tabular-nums">
                  ~5% (Paid Quarterly)
                </div>
              </div>
              <div>
                <div className="text-slate-400">Target Repeat Rate</div>
                <div className="mt-0.5 font-semibold text-[#0B4F3A] tabular-nums">
                  50% (47%–55% Model)
                </div>
              </div>
              <div>
                <div className="text-slate-400">Core Deliverable</div>
                <div className="mt-0.5 font-medium text-slate-900">
                  5 Visual-First Screens
                </div>
              </div>
              <div>
                <div className="text-slate-400">Figma Design File</div>
                <a
                  href={FIGMA_SCREENS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-0.5 inline-flex items-center gap-1 font-medium text-[#0B4F3A] hover:underline"
                >
                  Inspect Canvas <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

          {/* 01. Problem Reframe */}
          <section id="overview" className="scroll-mt-20 space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-semibold text-[#0B4F3A]">
                01
              </span>
              <h2 className="text-lg font-semibold tracking-tight text-slate-900">
                Problem Understanding &amp; Diagnostic Reframe
              </h2>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4 text-sm leading-relaxed text-slate-600">
              <p>
                <strong className="text-slate-900">The hidden clue in the funnel:</strong> Users pay ₹1 for a 24-hour trial, complete their first consultation, and then <strong className="text-slate-900">convert to a paid quarterly plan</strong>. That single step rules out price resistance and initial skepticism as primary blockers.
              </p>
              <p>
                <strong className="text-slate-900">The real problem:</strong> Once Call #1 ends, the product behaves like an <strong className="text-slate-900">anonymous emergency room</strong> instead of an ongoing herd-care partner. Without a tangible post-call prescription, continuity with the treating vet, or visibility into routine dairy profit leaks, 95% of paying subscribers simply wait until the next severe illness—or fall back on their local paravet.
              </p>
            </div>
          </section>

          {/* 02. Understanding the Farmer */}
          <section id="user" className="scroll-mt-20 space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-semibold text-[#0B4F3A]">
                02
              </span>
              <h2 className="text-lg font-semibold tracking-tight text-slate-900">
                Understanding the Farmer &amp; Ecosystem
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-2.5">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Primary User Reality
                </div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Illiterate &amp; Semi-Literate Rural Dairy Farmers
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  Smallholder farmers (2–6 cows or buffaloes) whose daily household cash flow depends on milk litres, Fat/SNF payout, and timely 21-day breeding cycles. They are not tech-savvy, rarely read dense text, and rely on faces, photos, colors, and WhatsApp voice notes.
                </p>
                <div className="pt-2 border-t border-slate-100 text-xs text-slate-700">
                  <strong className="text-slate-900">Core Constraint:</strong> Any screen requiring reading English drug names or typing symptoms creates anxiety and drives users back to offline habits.
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-2.5">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Offline Benchmark (Who We Compete With)
                </div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Local Paravets &amp; Veterinary Medical Stores
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  Neighborhood paravets already know each animal by name (<em>Ganga</em>, <em>Bhuri</em>) and follow up casually in person. Local chemists dispense medicines when shown a clear slip—and farmers hesitate to bother an online doctor for &ldquo;small&rdquo; feed or fat% questions.
                </p>
                <div className="pt-2 border-t border-slate-100 text-xs text-slate-700">
                  <strong className="text-slate-900">Design Implication:</strong> Animall Bhai must remember the farmer&apos;s cattle, mirror chemist-ready visuals, and feel as personal as a family vet.
                </div>
              </div>
            </div>
          </section>

          {/* 03. Root Cause Insights */}
          <section id="insights" className="scroll-mt-20 space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-semibold text-[#0B4F3A]">
                03
              </span>
              <h2 className="text-lg font-semibold tracking-tight text-slate-900">
                5 Key Insights Behind the ~5% Repeat Rate
              </h2>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="divide-y divide-slate-100 text-xs">
                {[
                  [
                    "01 · Emergency ER Mental Model",
                    "Farmers associate calls solely with acute crises (fever, bloat, stopped eating). Once solved, they see no trigger to call again for 60–90 days—missing routine income drivers like milk yield, Fat%, and heat timing.",
                  ],
                  [
                    "02 · The Post-Call Black Hole",
                    "Call #1 ends with verbal instructions and English medicine names. Farmers struggle to remember dosages or read prescriptions at the medical store, and nobody checks in 48–72 hours later to verify recovery.",
                  ],
                  [
                    "03 · Zero Animal Memory (Starting From Zero)",
                    "Every animal has a unique lactation/pregnancy history. Re-explaining breed, calving count, and previous medicines to a random new expert feels exhausting compared to calling a local paravet.",
                  ],
                  [
                    "04 · Invisible Profit Leaks & Plan Blindness",
                    "Missed 21-day heat cycles, post-fever 20% milk drops, and mineral deficits silently erode farmer income—yet farmers fear wasting a doctor's time on 'small' questions and forget their quarterly plan covers unlimited/regular checks.",
                  ],
                  [
                    "05 · Text-Heavy Friction for Low-Literacy Users",
                    "Traditional mobile menus, text forms, and text-only prescriptions exclude non-reading farmers. Visual recognition (photos, illustrations, Sun/Moon icons) and audio playback are mandatory for habitual self-service.",
                  ],
                ].map(([title, desc]) => (
                  <div
                    key={title}
                    className="p-4 sm:px-6 grid grid-cols-1 sm:grid-cols-12 gap-2"
                  >
                    <div className="sm:col-span-4 font-semibold text-slate-900">
                      {title}
                    </div>
                    <p className="sm:col-span-8 text-slate-600 leading-relaxed">
                      {desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 04. Ideation & Trade-Offs */}
          <section id="ideation" className="scroll-mt-20 space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-semibold text-[#0B4F3A]">
                04
              </span>
              <h2 className="text-lg font-semibold tracking-tight text-slate-900">
                Ideation &amp; Solution Trade-Off Matrix
              </h2>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th className="px-4 py-3">Concept Explored</th>
                    <th className="px-4 py-3">Repeat Impact</th>
                    <th className="px-4 py-3">Low-Literacy Fit</th>
                    <th className="px-4 py-3">Decision &amp; Reasoning</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600">
                  <tr>
                    <td className="px-4 py-3 font-semibold text-slate-900">
                      Generic Push Notification Reminders
                    </td>
                    <td className="px-4 py-3">Low</td>
                    <td className="px-4 py-3">Low</td>
                    <td className="px-4 py-3">
                      <strong>Rejected:</strong> Easily ignored as spam when disconnected from an active treatment or milk outcome.
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-slate-900">
                      Text-Based Symptom Intake Forms
                    </td>
                    <td className="px-4 py-3">Medium</td>
                    <td className="px-4 py-3">Very Low</td>
                    <td className="px-4 py-3">
                      <strong>Rejected:</strong> Typing creates high drop-off for non-reading farmers; replaced with Tap-Photo + Voice Note.
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-slate-900">
                      Gamified Points &amp; Badges
                    </td>
                    <td className="px-4 py-3">Low</td>
                    <td className="px-4 py-3">Low</td>
                    <td className="px-4 py-3">
                      <strong>Rejected:</strong> Abstract points don&apos;t motivate dairy farmers; daily milk litres and Fat% payouts do.
                    </td>
                  </tr>
                  <tr className="bg-emerald-50/40">
                    <td className="px-4 py-3 font-semibold text-[#0B4F3A]">
                      Visual Pashu Parchi + Day-3 Recovery Arc
                    </td>
                    <td className="px-4 py-3 font-semibold text-slate-900">
                      High
                    </td>
                    <td className="px-4 py-3 font-semibold text-slate-900">
                      High
                    </td>
                    <td className="px-4 py-3 text-slate-800">
                      <strong>Selected (Pillar 1):</strong> Turns acute Call #1 into a 2-step care arc with visual dosing and same-doctor follow-up.
                    </td>
                  </tr>
                  <tr className="bg-emerald-50/40">
                    <td className="px-4 py-3 font-semibold text-[#0B4F3A]">
                      15-Sec Herd Card + Yield/Heat Milestones
                    </td>
                    <td className="px-4 py-3 font-semibold text-slate-900">
                      Very High
                    </td>
                    <td className="px-4 py-3 font-semibold text-slate-900">
                      High
                    </td>
                    <td className="px-4 py-3 text-slate-800">
                      <strong>Selected (Pillar 2):</strong> Anchors recurring 21-day heat and Fat% consultations directly to cash flow.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 05. Visual-First Design Principles */}
          <section id="principles" className="scroll-mt-20 space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-semibold text-[#0B4F3A]">
                05
              </span>
              <h2 className="text-lg font-semibold tracking-tight text-slate-900">
                Visual-First &amp; Voice-First Design Principles
              </h2>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
              <p className="text-sm font-medium text-slate-900">
                Core Rule: Every screen must remain understandable even if all text labels are blurred out (&ldquo;Illiteracy Blur Test&rdquo;), while staying crisp and medical-grade.
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
                {[
                  [
                    "1. Visual Recognition over Reading",
                    "Doctor portraits, distinct cow/buffalo illustrations, clinical color rings, and large tabular numbers (12 L, 3d, ₹0) carry primary meaning.",
                  ],
                  [
                    "2. Audio Guidance on Every Card",
                    "Every key card includes a speaker button that plays concise Hindi voice instructions—bridging comprehension without literacy.",
                  ],
                  [
                    "3. Sun/Moon Visual Dosage Matrix",
                    "Tablet, Syrup, and Herbal icons pair with Sunrise and Crescent Moon timing badges; subtle English names sit underneath only for the local chemist.",
                  ],
                  [
                    "4. Zero-Keyboard Pre-Call Capture",
                    "Farmers tap their animal card, tap an illustrated symptom tile, and attach a Voice Note or Camera Photo instead of typing.",
                  ],
                ].map(([title, desc]) => (
                  <div
                    key={title}
                    className="rounded-lg border border-slate-200/80 p-3.5"
                  >
                    <div className="font-semibold text-slate-900">{title}</div>
                    <p className="mt-1 text-slate-600 leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 06. Proposed Solution & User Flow */}
          <section id="solution" className="scroll-mt-20 space-y-5">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-semibold text-[#0B4F3A]">
                  06
                </span>
                <h2 className="text-lg font-semibold tracking-tight text-slate-900">
                  Solution Hypothesis &amp; User Flow
                </h2>
              </div>
              <Link
                href="/animall-prototype"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B4F3A] hover:underline"
              >
                Test all 5 screens live <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-semibold text-slate-900">
                  90-Day Consultation Journey Comparison
                </div>
                <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setFlowMode("after")}
                    className={`rounded-md px-3 py-1 font-medium transition ${
                      flowMode === "after"
                        ? "bg-white text-slate-900 shadow-xs"
                        : "text-slate-600"
                    }`}
                  >
                    Pashu Sehat Care Loop
                  </button>
                  <button
                    type="button"
                    onClick={() => setFlowMode("before")}
                    className={`rounded-md px-3 py-1 font-medium transition ${
                      flowMode === "before"
                        ? "bg-white text-slate-900 shadow-xs"
                        : "text-slate-600"
                    }`}
                  >
                    Current Stateless Flow
                  </button>
                </div>
              </div>

              {flowMode === "before" ? (
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-4 text-xs">
                  {[
                    [
                      "1. Emergency Call #1",
                      "Farmer calls during acute crisis, pays ₹1 trial, then subscribes to quarterly plan.",
                    ],
                    [
                      "2. Post-Call Black Hole",
                      "Verbal English medicine names fade; no visual card, audio note, or follow-up check.",
                    ],
                    [
                      "3. Zero Herd Memory",
                      "No animal profile or routine yield triggers; app feels silent for 60+ days.",
                    ],
                    [
                      "4. ~95% Never Return",
                      "Farmers revert to local paravets and perceive low ROI on the quarterly plan.",
                    ],
                  ].map(([step, text]) => (
                    <div
                      key={step}
                      className="rounded-lg border border-rose-200 bg-rose-50/40 p-3"
                    >
                      <div className="font-semibold text-rose-900">{step}</div>
                      <p className="mt-1 text-slate-600">{text}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-4 text-xs">
                  {[
                    [
                      "1. Day 0: Pashu Parchi",
                      "Vet publishes visual Sun/Moon dosage card + 42s Hindi audio + 15s Cow Card.",
                    ],
                    [
                      "2. Day 3: Recovery Check",
                      "3-state visual check routes unresolved cases to same vet, or recovered to Milk Yield Check.",
                    ],
                    [
                      "3. Day 15–60: Milestones",
                      "Animal card triggers 21-day Heat Watch, Fat% Ration, and Calving prep calls.",
                    ],
                    [
                      "4. Ongoing: 1-Tap Reconnect",
                      "Tap cow + topic + 10s voice/photo → connects to familiar doctor at ₹0.",
                    ],
                  ].map(([step, text]) => (
                    <div
                      key={step}
                      className="rounded-lg border border-emerald-200 bg-emerald-50/40 p-3"
                    >
                      <div className="font-semibold text-emerald-900">
                        {step}
                      </div>
                      <p className="mt-1 text-slate-600">{text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* 07. High-Fidelity Screens & Live Figma File */}
          <section id="screens" className="scroll-mt-20 space-y-5">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-semibold text-[#0B4F3A]">
                  07
                </span>
                <h2 className="text-lg font-semibold tracking-tight text-slate-900">
                  High-Fidelity Screens &amp; Live Figma File
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={FIGMA_SYSTEM_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900"
                >
                  Components (3:33) <ExternalLink className="h-3 w-3" />
                </a>
                <span className="text-slate-300">·</span>
                <a
                  href={FIGMA_SCREENS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B4F3A] hover:underline"
                >
                  Open 5 Screens in Figma <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            {/* Rendered Figma Screenshot Preview */}
            <figure className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
              <Image
                src="/evidence/figma-5-screens.png"
                alt="Animall Bhai 5 High-Fidelity Mobile Screens exported from Figma"
                width={2048}
                height={964}
                className="w-full h-auto border-b border-slate-200 object-cover"
                priority
              />
              <figcaption className="p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-600">
                <span>
                  <strong className="text-slate-900">
                    Figma Auto-Layout Screens (375×812):
                  </strong>{" "}
                  Built with local color/spacing variables, Plus Jakarta Sans type scale, and reusable vector components.
                </span>
                <Link
                  href="/animall-prototype"
                  className="font-semibold text-[#0B4F3A] hover:underline shrink-0"
                >
                  Interact with prototype →
                </Link>
              </figcaption>
            </figure>

            {/* Interactive Figma Canvas Embed */}
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
              <div className="border-b border-slate-200 bg-slate-50 px-4 py-2.5 flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
                  <FigmaMark className="h-3.5 w-3.5 shrink-0" />
                  Interactive Figma Canvas Embed
                </span>
                <a
                  href={FIGMA_SCREENS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#0B4F3A] font-medium hover:underline"
                >
                  Open full screen <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <iframe
                className="w-full h-[540px] border-0 bg-slate-100"
                src="https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fdesign%2F5mx30wXR29MOycn0xZocdU%2FUntitled%3Fnode-id%3D4-5"
                allowFullScreen
                loading="lazy"
                title="Animall Bhai Figma File"
              />
            </div>
          </section>

          {/* 08. Key Design Decisions */}
          <section id="decisions" className="scroll-mt-20 space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-semibold text-[#0B4F3A]">
                08
              </span>
              <h2 className="text-lg font-semibold tracking-tight text-slate-900">
                Key Design Decisions
              </h2>
            </div>

            <div className="space-y-3">
              {[
                {
                  icon: Sparkles,
                  title:
                    "Bridging 'Better Now' on Day 3 into a 2-Minute Milk Yield Restoration Call",
                  rationale:
                    "Most follow-up flows stop when the user says the animal is recovering. By turning recovery into a positive Milk Restoration trigger ('Bring Ganga back to 12 L/day'), even healthy recoveries convert into high-value Call #2 sessions.",
                },
                {
                  icon: ShieldCheck,
                  title:
                    "Pairing visual Sun/Moon dosage badges with subtle chemist-only drug names",
                  rationale:
                    "Illiterate farmers rely on morning/evening sun/moon visual counts and the vet's Hindi audio note at home, while local veterinary shopkeepers can still read the exact molecule name when handed the farmer's phone.",
                },
                {
                  icon: Mic,
                  title:
                    "Replacing symptom forms with Tap-Animal + Tap-Topic + Voice Note / Camera",
                  rationale:
                    "Rural smartphone users are already fluent in WhatsApp voice messages and photos. Eliminating keyboards removes intake drop-off while giving vets richer context before the call even connects.",
                },
                {
                  icon: Layers,
                  title:
                    "Surfacing familiar doctor continuity ('Dr. Rajesh Sharma ↔ Ganga') on Home",
                  rationale:
                    "Seeing the same doctor paired with their buffalo by portrait eliminates the awkwardness of repeating history to a stranger and makes repeat calling feel as natural as calling a neighborhood vet.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-200 bg-white p-5 flex gap-3.5"
                  >
                    <div className="mt-0.5 rounded-lg border border-slate-200 bg-slate-50 p-2 h-fit text-[#0B4F3A]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {item.rationale}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 09. Expected Impact */}
          <section id="impact" className="scroll-mt-20 space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-semibold text-[#0B4F3A]">
                09
              </span>
              <h2 className="text-lg font-semibold tracking-tight text-slate-900">
                Expected Impact: Funnel Bridge from ~5% to 50%
              </h2>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th className="px-4 py-3">Mechanism (Per 100 Subscribers)</th>
                    <th className="px-4 py-3">Addressable Cohort</th>
                    <th className="px-4 py-3">Expected Conversion</th>
                    <th className="px-4 py-3">Incremental Repeaters</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600 tabular-nums">
                  <tr>
                    <td className="px-4 py-3 font-semibold text-slate-900">
                      Baseline (Current)
                    </td>
                    <td className="px-4 py-3">100 quarterly users</td>
                    <td className="px-4 py-3">~5%</td>
                    <td className="px-4 py-3 font-semibold">5 farmers</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-slate-900">
                      1. Pashu Parchi + Day-3 &amp; Milk Recovery Loop
                    </td>
                    <td className="px-4 py-3">~45 acute Call #1 cases</td>
                    <td className="px-4 py-3">35% – 40%</td>
                    <td className="px-4 py-3 font-semibold text-[#0B4F3A]">
                      +16 to +18 farmers
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-slate-900">
                      2. Herd Card + 21/60-Day Yield &amp; Heat Milestones
                    </td>
                    <td className="px-4 py-3">~78 active dairy owners</td>
                    <td className="px-4 py-3">25% – 30%</td>
                    <td className="px-4 py-3 font-semibold text-[#0B4F3A]">
                      +19 to +23 farmers
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-slate-900">
                      3. Doctor Continuity + Illustrated Non-Illness Discovery
                    </td>
                    <td className="px-4 py-3">Remaining passive cohort</td>
                    <td className="px-4 py-3">10% – 12%</td>
                    <td className="px-4 py-3 font-semibold text-[#0B4F3A]">
                      +8 to +10 farmers
                    </td>
                  </tr>
                  <tr className="bg-emerald-50/60">
                    <td className="px-4 py-3 font-semibold text-slate-900">
                      Projected 90-Day Repeat Rate (Net of Overlap)
                    </td>
                    <td className="px-4 py-3 font-medium">100 quarterly users</td>
                    <td className="px-4 py-3 font-bold text-[#0B4F3A]">
                      ~47% – 55%
                    </td>
                    <td className="px-4 py-3 font-bold text-[#0B4F3A]">
                      ~50 farmers (Goal Met)
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 10. Rollout & Guardrails */}
          <section id="rollout" className="scroll-mt-20 space-y-4 pb-12">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-semibold text-[#0B4F3A]">
                10
              </span>
              <h2 className="text-lg font-semibold tracking-tight text-slate-900">
                Operational Guardrails &amp; Phased Rollout
              </h2>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4 text-xs leading-relaxed text-slate-600">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
                  <div className="font-semibold text-slate-900">
                    Vet Handle-Time Guardrail
                  </div>
                  <p className="mt-1">
                    Pre-attached Pashu Parchi + 10s voice notes cut repeat call duration (~40% shorter), letting vet capacity absorb 10× repeat volume.
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
                  <div className="font-semibold text-slate-900">
                    Quality &amp; Meaningfulness
                  </div>
                  <p className="mt-1">
                    Count repeat calls only when ≥ 24 hours apart and ≥ 60s duration; maintain post-call CSAT ≥ 4.3/5.
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
                  <div className="font-semibold text-slate-900">
                    Phased Experimentation
                  </div>
                  <p className="mt-1">
                    Phase 1: Pashu Parchi + Day-3 loop (25% A/B) → Phase 2: Herd Card + Continuity → Phase 3: Automated 21/60d milestones + WhatsApp mirror.
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <span className="text-slate-500 flex items-center gap-1.5">
                  <AlertCircle className="h-3.5 w-3.5" />
                  Ready to test the visual-first screens interactively?
                </span>
                <Link
                  href="/animall-prototype"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0B4F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#093e2e] transition"
                >
                  Open Working Prototype (/animall-prototype)
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
