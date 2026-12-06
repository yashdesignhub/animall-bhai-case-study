import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Layers,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { FigmaMark } from "@/components/FigmaMark";

const FIGMA_SCREENS_URL =
  "https://www.figma.com/design/5mx30wXR29MOycn0xZocdU/Untitled?node-id=4-5";
const FIGMA_SYSTEM_URL =
  "https://www.figma.com/design/5mx30wXR29MOycn0xZocdU/Untitled?node-id=3-33";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0B4F3A] text-white">
              <Stethoscope className="h-4 w-4" />
            </span>
            <span className="text-sm font-semibold tracking-tight">
              Animall Bhai · Product Design &amp; Retention Assignment
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <a
              href={FIGMA_SCREENS_URL}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-[#0B4F3A] hover:text-[#0B4F3A] transition"
            >
              <FigmaMark className="h-3.5 w-3.5" />
              Figma File
              <ExternalLink className="h-3 w-3" />
            </a>
            <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600">
              5% → 50% Repeat Rate
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto flex-1 w-full max-w-5xl px-6 py-12 sm:py-16 space-y-10">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-[#0B4F3A]">
            Product Thinking, Visual-First UX &amp; Interactive Prototype
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Make Animall Bhai a regular part of a farmer&apos;s cattle-care journey and drive repeat consultations from 5% to 50%.
          </h1>
          <p className="text-base leading-relaxed text-slate-600">
            An end-to-end product investigation, visual-first mobile UX system for low-literacy dairy farmers, interactive 5-screen prototype, and live Figma component library built around the{" "}
            <strong className="font-semibold text-slate-900">Pashu Sehat &amp; Dudh Care Loop</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Link
            href="/animall-prototype"
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-[#0B4F3A] hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#0B4F3A]">
                  <Layers className="h-5 w-5" />
                </span>
                <span className="font-mono text-xs text-slate-400">
                  /animall-prototype
                </span>
              </div>
              <h2 className="mt-5 text-lg font-semibold text-slate-900 group-hover:text-[#0B4F3A] transition">
                Interactive Visual-First Mobile Prototype
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Test all 5 high-fidelity mobile screens: Visual Care Home, Chemist-Ready Pashu Parchi, Day-3 Recovery Check-In, Herd Card &amp; Milestones, and Voice/Photo Pre-Call.
              </p>
              <ul className="mt-4 space-y-1.5 text-xs text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  Zero-keyboard, audio-assisted UX built for illiterate farmers
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  Built-in &ldquo;Illiteracy Blur Test&rdquo; to validate non-text cues
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  Walkthrough &amp; All-5-Screens gallery with design rationale
                </li>
              </ul>
            </div>

            <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0B4F3A]">
              Open Working Prototype
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>

          <Link
            href="/animall-case-study"
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-slate-900 hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-800">
                  <BookOpen className="h-5 w-5" />
                </span>
                <span className="font-mono text-xs text-slate-400">
                  /animall-case-study
                </span>
              </div>
              <h2 className="mt-5 text-lg font-semibold text-slate-900">
                Product Case Study &amp; Impact Model
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Read the 10-part design narrative: root-cause diagnosis of 95% drop-off, ideation trade-offs, before-and-after user flows, screen specs, and 5% → 50% funnel math.
              </p>
              <ul className="mt-4 space-y-1.5 text-xs text-slate-600">
                <li className="flex items-center gap-2">
                  <ShieldCheck className="h-3.5 w-3.5 text-slate-700" />
                  Diagnostic reframe of post-subscription drop-off
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="h-3.5 w-3.5 text-slate-700" />
                  Before-and-after user flow &amp; 90-day lifecycle journey
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="h-3.5 w-3.5 text-slate-700" />
                  Embedded Figma canvas + bottom-up metrics &amp; guardrails
                </li>
              </ul>
            </div>

            <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-900">
              Read Case Study
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>
        </div>

        {/* Figma Source Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B4F3A]">
              <FigmaMark className="h-3.5 w-3.5" />
              Live Figma Source File
            </div>
            <h3 className="text-base font-semibold text-slate-900">
              Inspect Tokens, Components &amp; All 5 High-Fidelity Screens in Figma
            </h3>
            <p className="text-xs text-slate-600">
              Includes the <code className="font-mono">Animall Bhai Tokens</code> variable collection, reusable component library, and auto-layout mobile frames.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={FIGMA_SYSTEM_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 transition"
            >
              Components (3:33)
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={FIGMA_SCREENS_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B4F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#093e2e] transition"
            >
              Open 5 Screens in Figma
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
