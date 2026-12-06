"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Camera,
  Check,
  ChevronLeft,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Home,
  Mic,
  Moon,
  Phone,
  Play,
  Plus,
  Share2,
  ShieldCheck,
  Sun,
  Calendar,
  Volume2,
} from "lucide-react";
import { FigmaMark } from "@/components/FigmaMark";

const FIGMA_SCREENS_URL =
  "https://www.figma.com/design/5mx30wXR29MOycn0xZocdU/Untitled?node-id=4-5";

type ScreenMeta = {
  id: string;
  label: string;
  short: string;
  metric: string;
  title: string;
  problem: string;
  bullets: string[];
};

const SCREENS: ScreenMeta[] = [
  {
    id: "home",
    label: "1. Visual Care Hub Home",
    short: "Doctor-to-Cow continuity card + herd status avatars + 4 visual topic tiles",
    metric: "Zero-Text Navigation",
    title: "1-Tap Continuity: Face + Animal Photo + Giant Call CTA",
    problem:
      "A quarterly subscriber should immediately recognize their treating doctor, their animals, and non-emergency yield actions without parsing dense text menus.",
    bullets: [
      "Speaker buttons on every card play short Hindi audio guidance aloud.",
      "Herd cards use bespoke buffalo/cow avatars and amber check indicators.",
      "4 illustrated dairy tiles normalize calling for Milk/Fat, Heat/AI, Fever, and Feed.",
    ],
  },
  {
    id: "parchi",
    label: "2. Visual Pashu Parchi",
    short: "42s Hindi voice summary + Sun/Moon visual dosage grid (chemist-ready)",
    metric: "Solves Literacy Gap",
    title: "Visual Dosage Matrix + Voice Guidance (No Reading Needed)",
    problem:
      "Verbal English medicine names vanish after Call #1. Farmers need unmistakable visual dosing tied to Sunrise/Sunset and Hindi audio, while medical stores still see clean drug names.",
    bullets: [
      "Dark botanical audio card plays the vet's 42s Hindi instruction.",
      "Crisp Tablet, Syrup, and Herbal Bowl graphics map doses to Sun (morning) and Moon (evening).",
      "Anchored Day-3 Check button embeds Call #2 directly into treatment completion.",
    ],
  },
  {
    id: "followup",
    label: "3. Day-3 Recovery Check-In",
    short: "3 clinical color-coded status cards + 1-tap same-doctor follow-up",
    metric: "+15–18% Repeat Rate",
    title: "Closing the Acute Loop & Bridging to Milk Restoration",
    problem:
      "Replacing verbose questionnaires with 3 high-contrast clinical status cards (Better / Same / Worse) drives rapid responses across the app and WhatsApp.",
    bullets: [
      "Color-coded status blocks + speaker triggers remain clear even under the Blur Test.",
      "Even 'Better Now' bridges into a 2-min Post-Fever Milk Restoration consult.",
      "Single bottom CTA connects directly to the same doctor at ₹0.",
    ],
  },
  {
    id: "profile",
    label: "4. Herd Card & Milestones",
    short: "Tabular dairy vitals (12 L) + upcoming Milk/Heat/Fat timeline",
    metric: "+20–25% Repeat Rate",
    title: "Biological & Income Timeline per Animal",
    problem:
      "Farmers track litres and calving cycles, not paragraphs. Presenting clean metric tiles and an icon-driven milestone stepper makes proactive calling intuitive.",
    bullets: [
      "Zero-form 15-second capture creates a permanent record for Ganga & Bhuri.",
      "Highlights immediate milk-income opportunities (Today: Milk Recovery).",
      "Inline phone triggers turn every milestone directly into a free consultation.",
    ],
  },
  {
    id: "precall",
    label: "5. Voice & Photo Pre-Call",
    short: "Tap animal + symptom tile + Voice Note or Camera (zero typing)",
    metric: "-40% Vet Handle Time",
    title: "Zero-Keyboard Pre-Call Context Capture",
    problem:
      "Typing is a dealbreaker for low-literacy users. Mirroring WhatsApp's voice-note and camera workflow eliminates intake friction while cutting repeat-call vet duration.",
    bullets: [
      "Two visual taps select the animal and symptom category.",
      "Tactile Voice Note and Camera tiles let farmers explain or show udder/fodder issues.",
      "Visual handoff banner confirms prior Pashu Parchi is attached for ₹0.",
    ],
  },
];

function DoctorPortrait({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <defs>
        <linearGradient id="bgDocProto" x1="0" y1="0" x2="64" y2="64">
          <stop offset="0%" stopColor="#D1FAE5" />
          <stop offset="100%" stopColor="#A7F3D0" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="32" fill="url(#bgDocProto)" />
      <path d="M12 64c1-14 10-20 20-20s19 6 20 20" fill="#FFFFFF" />
      <path
        d="M23 45c2 8 16 8 18 0"
        stroke="#0B4F3A"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="32" cy="26" r="11" fill="#F1B88B" />
      <path d="M21 23c1-9 21-9 22 0v-2c0-7-22-7-22 0v2Z" fill="#1F2937" />
      <rect
        x="23"
        y="23"
        width="7"
        height="5"
        rx="2"
        stroke="#1F2937"
        strokeWidth="1.6"
      />
      <rect
        x="34"
        y="23"
        width="7"
        height="5"
        rx="2"
        stroke="#1F2937"
        strokeWidth="1.6"
      />
      <line
        x1="30"
        y1="25.5"
        x2="34"
        y2="25.5"
        stroke="#1F2937"
        strokeWidth="1.6"
      />
    </svg>
  );
}

function BuffaloBadge({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="32" fill="#E5E7EB" />
      <path
        d="M16 22C9 17 11 9 19 14M48 22c7-5 5-13-3-8"
        stroke="#1F2937"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M18 21c0-6 28-6 28 0l-3 22c-1 5-21 5-22 0l-3-22Z"
        fill="#374151"
      />
      <ellipse cx="32" cy="40" rx="9" ry="6.5" fill="#9CA3AF" />
      <circle cx="25" cy="27" r="2" fill="#F9FAFB" />
      <circle cx="39" cy="27" r="2" fill="#F9FAFB" />
    </svg>
  );
}

function CowBadge({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="32" fill="#FEF3C7" />
      <path
        d="M19 18 14 11M45 18l5-7"
        stroke="#B45309"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M18 21c0-6 28-6 28 0l-3 22c-1 5-21 5-22 0l-3-22Z"
        fill="#FFFFFF"
        stroke="#D97706"
        strokeWidth="1.5"
      />
      <path d="M32 16c6 0 13 3 13 9-4 3-9 2-13-2v-7Z" fill="#B45309" />
      <ellipse cx="32" cy="40" rx="9" ry="6.5" fill="#FDE68A" />
      <circle cx="25" cy="27" r="2" fill="#1F2937" />
      <circle cx="39" cy="27" r="2" fill="#1F2937" />
    </svg>
  );
}

function TopicArt({ kind }: { kind: "milk" | "heat" | "fever" | "feed" }) {
  if (kind === "milk") {
    return (
      <svg className="w-8 h-8" viewBox="0 0 36 36" fill="none">
        <path
          d="M11 12h14l2 17H9l2-17Z"
          fill="#ECFDF5"
          stroke="#0B4F3A"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M13 12V9a5 5 0 0 1 10 0v3" stroke="#0B4F3A" strokeWidth="2" />
        <path
          d="M18 24v-7m-3 3 3-3 3 3"
          stroke="#15803D"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (kind === "heat") {
    return (
      <svg className="w-8 h-8" viewBox="0 0 36 36" fill="none">
        <circle
          cx="18"
          cy="18"
          r="12"
          fill="#FEF2F2"
          stroke="#DC2626"
          strokeWidth="1.8"
          strokeDasharray="4 3"
        />
        <path
          d="M18 24s-6-3.8-6-7.8a3.4 3.4 0 0 1 6-2.1 3.4 3.4 0 0 1 6 2.1C24 20.2 18 24 18 24Z"
          fill="#DC2626"
        />
      </svg>
    );
  }
  if (kind === "fever") {
    return (
      <svg className="w-8 h-8" viewBox="0 0 36 36" fill="none">
        <rect
          x="14"
          y="6"
          width="8"
          height="17"
          rx="4"
          fill="#FFFBEB"
          stroke="#D97706"
          strokeWidth="2"
        />
        <circle cx="18" cy="25" r="5" fill="#DC2626" />
        <line
          x1="18"
          y1="13"
          x2="18"
          y2="23"
          stroke="#DC2626"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg className="w-8 h-8" viewBox="0 0 36 36" fill="none">
      <path
        d="M10 26c0-9 7-16 16-16 0 9-7 16-16 16Z"
        fill="#DCFCE7"
        stroke="#15803D"
        strokeWidth="2"
      />
      <path
        d="M10 26c4-4 8-8 14-14"
        stroke="#15803D"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MedArt({ kind }: { kind: "tablet" | "bottle" | "bowl" }) {
  if (kind === "tablet") {
    return (
      <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none">
        <rect
          x="5"
          y="10"
          width="22"
          height="12"
          rx="6"
          fill="#EFF6FF"
          stroke="#1D4ED8"
          strokeWidth="2"
        />
        <line x1="16" y1="10" x2="16" y2="22" stroke="#1D4ED8" strokeWidth="1.8" />
      </svg>
    );
  }
  if (kind === "bottle") {
    return (
      <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none">
        <rect x="12" y="4" width="8" height="4" rx="1" fill="#0B4F3A" />
        <path
          d="M10 10h12v16a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2V10Z"
          fill="#ECFDF5"
          stroke="#0B4F3A"
          strokeWidth="2"
        />
        <rect x="13" y="15" width="6" height="6" rx="1" fill="#34D399" />
      </svg>
    );
  }
  return (
    <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none">
      <path
        d="M5 15h22a11 11 0 0 1-22 0Z"
        fill="#FFFBEB"
        stroke="#B45309"
        strokeWidth="2"
      />
      <path
        d="M12 10c0-2 2-2 2-4m5 4c0-2 2-2 2-4"
        stroke="#D97706"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PrototypeWorkspace() {
  const [currentScreen, setCurrentScreen] = useState(0);
  const [viewMode, setViewMode] = useState<"interactive" | "gallery">(
    "interactive"
  );
  const [illiteracyBlur, setIlliteracyBlur] = useState(false);
  const [voiceText, setVoiceText] = useState("");
  const [recoveryChoice, setRecoveryChoice] = useState<
    "better" | "same" | "worse"
  >("better");
  const [selectedAnimal, setSelectedAnimal] = useState<"ganga" | "bhuri">(
    "ganga"
  );
  const [selectedTopic, setSelectedTopic] = useState<
    "milk" | "heat" | "sick" | "feed"
  >("milk");
  const [recordingMic, setRecordingMic] = useState(false);

  const blurClass = illiteracyBlur
    ? "blur-[2.5px] select-none opacity-55 transition"
    : "transition";

  const triggerSpeak = (text: string) => {
    setVoiceText(text);
  };

  const goTo = (idx: number) => {
    setCurrentScreen(idx);
    setViewMode("interactive");
    setVoiceText("");
  };

  const renderPhone = (idx: number) => {
    const navItems = [
      { idx: 0, label: "Home", Icon: Home },
      { idx: 3, label: "Herd", Icon: ShieldCheck },
      { idx: 1, label: "Parchi", Icon: FileText },
      { idx: 4, label: "Call", Icon: Phone },
    ];
    const activeNavIdx = idx === 2 ? 4 : idx;

    const statusBar = (
      <div className="bg-[#0B4F3A] text-white/90 px-5 pt-2.5 pb-1 flex items-center justify-between text-[11px] font-semibold">
        <span>9:41</span>
        <div className="w-16 h-3.5 bg-black/30 rounded-full" />
        <div className="flex items-center gap-1.5">
          <span>4G</span>
          <span className="inline-block w-4 h-2.5 border border-white/80 rounded-[3px] p-[1px]">
            <span className="block w-2.5 h-full bg-white rounded-[1px]" />
          </span>
        </div>
      </div>
    );

    const bottomNav = (
      <>
        <div className="bg-white border-t border-[#E5E7EB] px-3 py-2 grid grid-cols-4 gap-1">
          {navItems.map((it) => {
            const active = it.idx === activeNavIdx;
            const Icon = it.Icon;
            return (
              <button
                key={it.label}
                type="button"
                onClick={() => goTo(it.idx)}
                className={`flex flex-col items-center gap-0.5 py-1 rounded-xl transition ${
                  active
                    ? "text-[#0B4F3A] bg-[#ECFDF5]"
                    : "text-[#6B7280] hover:bg-slate-50"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className={`text-[11px] font-semibold ${blurClass}`}>
                  {it.label}
                </span>
              </button>
            );
          })}
        </div>
        <div className="bg-white pb-2 flex justify-center">
          <div className="w-24 h-1 rounded-full bg-[#D1D5DB]" />
        </div>
      </>
    );

    const voiceBanner =
      voiceText && currentScreen === idx ? (
        <div className="mx-4 mt-2.5 px-3 py-2 rounded-xl bg-[#111827] text-white text-xs flex items-center justify-between gap-2 shadow-md">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[#15803D] flex items-center justify-center shrink-0">
              <Volume2 className="w-3.5 h-3.5" />
            </span>
            <span className="leading-snug font-medium">&ldquo;{voiceText}&rdquo;</span>
          </div>
          <button
            type="button"
            onClick={() => setVoiceText("")}
            className="text-slate-400 hover:text-white text-[11px]"
          >
            ✕
          </button>
        </div>
      ) : null;

    // SCREEN 1: VISUAL CARE HOME
    if (idx === 0) {
      return (
        <div className="w-[356px] max-w-full rounded-[38px] border-[8px] border-slate-900 bg-[#F6F5F0] text-slate-900 shadow-xl overflow-hidden flex flex-col tabular-nums">
          {statusBar}
          <div className="bg-[#0B4F3A] text-white px-4 pt-2 pb-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center font-bold text-sm">
                AB
              </div>
              <div>
                <div className={`text-sm font-bold leading-tight ${blurClass}`}>
                  Animall Bhai
                </div>
                <div className="text-xs text-emerald-200 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" />
                  <span className={blurClass}>Plan • 82d</span>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                triggerSpeak(
                  "Aapka plan chalu hai. Dr. Sharma se Ganga ke baare mein free baat karein."
                )
              }
              className="w-8 h-8 rounded-full bg-white/15 border border-white/25 flex items-center justify-center"
              title="Listen in Hindi"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
          {voiceBanner}
          <div className="p-4 space-y-3.5 flex-1">
            <div className="bg-white border border-slate-200 rounded-2xl p-3.5 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="relative">
                    <DoctorPortrait size={46} />
                    <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-600 border-2 border-white" />
                  </div>
                  <span className="text-slate-400 font-bold text-xs">↔</span>
                  <BuffaloBadge size={44} />
                </div>
                <span className="px-2 py-0.5 rounded-md bg-[#ECFDF5] border border-[#A7F3D0] text-[#0B4F3A] text-xs font-bold">
                  ₹0
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className={`text-sm font-bold text-slate-900 ${blurClass}`}>
                    Dr. Rajesh Sharma
                  </div>
                  <div className={`text-xs text-slate-500 ${blurClass}`}>
                    Ganga • Day 3 check due
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    triggerSpeak("Dr. Sharma se dubara free baat karein.")
                  }
                  className="w-8 h-8 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#0B4F3A] flex items-center justify-center"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => goTo(2)}
                className="w-full py-2.5 rounded-xl bg-[#15803D] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-xs hover:bg-[#166534] transition"
              >
                <Phone className="w-4 h-4" />
                <span className={blurClass}>Call Doctor Now</span>
              </button>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span
                  className={`text-xs font-bold uppercase tracking-wider text-slate-500 ${blurClass}`}
                >
                  My Herd (2)
                </span>
                <button
                  type="button"
                  onClick={() =>
                    triggerSpeak("Ganga par peela nishan hai, aaj check karein.")
                  }
                  className="w-7 h-7 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#0B4F3A] flex items-center justify-center"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => goTo(3)}
                  className="bg-white border-2 border-[#E07A16] rounded-2xl p-2.5 flex flex-col items-center gap-1 relative"
                >
                  <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-[#E07A16]" />
                  <BuffaloBadge size={42} />
                  <span className={`text-xs font-bold ${blurClass}`}>Ganga</span>
                </button>
                <button
                  type="button"
                  onClick={() => goTo(3)}
                  className="bg-white border border-slate-200 rounded-2xl p-2.5 flex flex-col items-center gap-1"
                >
                  <CowBadge size={42} />
                  <span className={`text-xs font-bold ${blurClass}`}>Bhuri</span>
                </button>
                <button
                  type="button"
                  onClick={() => goTo(4)}
                  className="bg-white border border-dashed border-slate-300 rounded-2xl p-2.5 flex flex-col items-center justify-center gap-1 text-slate-500"
                >
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
                    <Plus className="w-5 h-5" />
                  </div>
                  <span className={`text-xs font-semibold ${blurClass}`}>
                    Add
                  </span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {[
                { label: "Milk & Fat", kind: "milk" as const },
                { label: "Heat / AI", kind: "heat" as const },
                { label: "Fever / Care", kind: "fever" as const },
                { label: "Feed Mix", kind: "feed" as const },
              ].map((t) => (
                <button
                  key={t.label}
                  type="button"
                  onClick={() => goTo(4)}
                  className="bg-white border border-slate-200 rounded-2xl p-3 flex items-center gap-2.5 text-left hover:border-[#0B4F3A] transition"
                >
                  <TopicArt kind={t.kind} />
                  <span className={`text-xs font-bold text-slate-900 ${blurClass}`}>
                    {t.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
          {bottomNav}
        </div>
      );
    }

    // SCREEN 2: VISUAL PASHU PARCHI
    if (idx === 1) {
      return (
        <div className="w-[356px] max-w-full rounded-[38px] border-[8px] border-slate-900 bg-[#F6F5F0] text-slate-900 shadow-xl overflow-hidden flex flex-col tabular-nums">
          {statusBar}
          <div className="bg-[#0B4F3A] text-white px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goTo(0)}
                className="p-1 rounded-lg bg-white/10"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <BuffaloBadge size={32} />
              <div>
                <div className={`text-sm font-bold leading-tight ${blurClass}`}>
                  Ganga • Parchi
                </div>
                <div className={`text-xs text-emerald-200 ${blurClass}`}>
                  Dr. Sharma • Day 0
                </div>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-md bg-white/15 text-xs font-semibold">
              3 Rx
            </span>
          </div>
          {voiceBanner}
          <div className="p-4 space-y-3 flex-1">
            <button
              type="button"
              onClick={() =>
                triggerSpeak(
                  "Teen din subah-shaam ek goli dein aur garm paani pilayein. Parso check karein."
                )
              }
              className="w-full bg-[#0B4F3A] text-white rounded-2xl p-3 flex items-center gap-3 shadow-xs"
            >
              <div className="w-10 h-10 rounded-full bg-white text-[#0B4F3A] flex items-center justify-center shrink-0">
                <Play className="w-4 h-4 fill-current" />
              </div>
              <div className="flex-1 text-left space-y-1">
                <div className="flex items-end gap-1 h-4">
                  {[40, 85, 60, 95, 70, 90, 45, 80, 65, 90, 50, 75, 55, 85].map(
                    (h, i) => (
                      <span
                        key={i}
                        className="w-1 rounded-full bg-emerald-300"
                        style={{ height: `${h}%` }}
                      />
                    )
                  )}
                </div>
                <div className={`text-xs text-emerald-100 font-medium ${blurClass}`}>
                  Doctor Audio Summary • 0:42
                </div>
              </div>
            </button>

            <div className="space-y-2">
              {[
                {
                  kind: "tablet" as const,
                  box: "bg-[#EFF6FF] border-[#BFDBFE]",
                  card: "bg-white border-slate-200",
                  sun: "1",
                  moon: "1",
                  days: "3d",
                  chemist: "Chemist: Bolus Paravet",
                  speech: "Goli: subah ek, shaam ek, teen din.",
                },
                {
                  kind: "bottle" as const,
                  box: "bg-[#ECFDF5] border-[#A7F3D0]",
                  card: "bg-white border-slate-200",
                  sun: "50ml",
                  moon: "—",
                  days: "5d",
                  chemist: "Chemist: Liver Tonic",
                  speech: "Shishi: subah pachaas ml chara ke saath.",
                },
                {
                  kind: "bowl" as const,
                  box: "bg-white border-[#FDE68A]",
                  card: "bg-[#FFFBEB] border-[#FDE68A]",
                  sun: "—",
                  moon: "Warm",
                  days: "3d",
                  chemist: "Home: Ajwain + Jaggery",
                  speech: "Shaam ko garm paani mein ajwain aur gud dein.",
                },
              ].map((m) => (
                <div
                  key={m.chemist}
                  className={`border rounded-2xl p-3 flex items-center justify-between gap-2 ${m.card}`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${m.box}`}
                    >
                      <MedArt kind={m.kind} />
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FFFBEB] border border-[#FDE68A] text-[#92400E] text-xs font-bold">
                          <Sun className="w-3.5 h-3.5" /> {m.sun}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#EEF2FF] border border-[#C7D2FE] text-[#3730A3] text-xs font-bold">
                          <Moon className="w-3.5 h-3.5" /> {m.moon}
                        </span>
                        <span className="px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-xs font-bold">
                          {m.days}
                        </span>
                      </div>
                      <div className={`text-[11px] text-slate-500 ${blurClass}`}>
                        {m.chemist}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => triggerSpeak(m.speech)}
                    className="w-8 h-8 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#0B4F3A] flex items-center justify-center shrink-0"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() =>
                  triggerSpeak("Parchi WhatsApp par bhej di gayi hai.")
                }
                className="py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 font-semibold text-xs flex items-center justify-center gap-1.5"
              >
                <Share2 className="w-4 h-4" />
                <span className={blurClass}>Share Card</span>
              </button>
              <button
                type="button"
                onClick={() => goTo(2)}
                className="py-2.5 rounded-xl bg-[#E07A16] text-white font-semibold text-xs flex items-center justify-center gap-1.5"
              >
                <Calendar className="w-4 h-4" />
                <span className={blurClass}>Day 3 Check →</span>
              </button>
            </div>
          </div>
          {bottomNav}
        </div>
      );
    }

    // SCREEN 3: DAY-3 RECOVERY CHECK-IN
    if (idx === 2) {
      const states = {
        better: {
          badge: "Recovered",
          sub: "Restore 12 L Milk Yield",
          color: "bg-[#ECFDF5] text-[#0B4F3A] border-[#A7F3D0]",
        },
        same: {
          badge: "Needs Review",
          sub: "Adjust Dosage with Vet",
          color: "bg-[#FFFBEB] text-[#92400E] border-[#FDE68A]",
        },
        worse: {
          badge: "Priority Care",
          sub: "Urgent Same-Doctor Call",
          color: "bg-[#FEF2F2] text-[#991B1B] border-[#FECACA]",
        },
      }[recoveryChoice];

      return (
        <div className="w-[356px] max-w-full rounded-[38px] border-[8px] border-slate-900 bg-[#F6F5F0] text-slate-900 shadow-xl overflow-hidden flex flex-col tabular-nums">
          {statusBar}
          <div className="bg-[#0B4F3A] text-white px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goTo(1)}
                className="p-1 rounded-lg bg-white/10"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className={`text-sm font-bold ${blurClass}`}>
                Day 3 Check-In
              </span>
            </div>
            <button
              type="button"
              onClick={() =>
                triggerSpeak("Dr. Sharma pooch rahe hain: Ganga ab kaisi hai?")
              }
              className="w-8 h-8 rounded-full bg-white/15 border border-white/25 flex items-center justify-center"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
          {voiceBanner}
          <div className="p-4 space-y-3.5 flex-1">
            <div className="bg-white border border-slate-200 rounded-2xl p-3.5 flex items-center gap-3">
              <div className="flex -space-x-2 shrink-0">
                <DoctorPortrait size={44} />
                <BuffaloBadge size={44} />
              </div>
              <div>
                <div className={`text-sm font-bold text-slate-900 ${blurClass}`}>
                  How is Ganga today?
                </div>
                <div className={`text-xs text-slate-500 ${blurClass}`}>
                  Tap one status below
                </div>
              </div>
            </div>

            <div className="space-y-2">
              {[
                {
                  id: "better" as const,
                  title: "Better Now",
                  sub: "Fever down, eating fodder",
                  badgeBg: "bg-[#15803D]",
                  activeCls: "border-[#15803D] bg-[#ECFDF5]",
                  dotCls: "bg-[#15803D]",
                  speech:
                    "Badhai! Ab dudh 12 litre par laane ke liye baat karein.",
                  symbol: <Check className="w-5 h-5" />,
                },
                {
                  id: "same" as const,
                  title: "Same / Weak",
                  sub: "Milk yield still low",
                  badgeBg: "bg-[#E07A16]",
                  activeCls: "border-[#E07A16] bg-[#FFFBEB]",
                  dotCls: "bg-[#E07A16]",
                  speech:
                    "Chinta na karein, dawai badalne ke liye free call karein.",
                  symbol: <span className="font-bold text-base">~</span>,
                },
                {
                  id: "worse" as const,
                  title: "Worse / Urgent",
                  sub: "Priority doctor review",
                  badgeBg: "bg-[#DC2626]",
                  activeCls: "border-[#DC2626] bg-[#FEF2F2]",
                  dotCls: "bg-[#DC2626]",
                  speech:
                    "Priority call: Dr. Sharma ko purani parchi dikh rahi hai.",
                  symbol: <span className="font-bold text-base">!</span>,
                },
              ].map((opt) => {
                const active = recoveryChoice === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setRecoveryChoice(opt.id);
                      triggerSpeak(opt.speech);
                    }}
                    className={`w-full p-3 rounded-2xl border-2 flex items-center justify-between transition ${
                      active ? opt.activeCls : "border-slate-200 bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-10 h-10 rounded-xl text-white flex items-center justify-center ${opt.badgeBg}`}
                      >
                        {opt.symbol}
                      </span>
                      <div className="text-left">
                        <div
                          className={`text-sm font-bold text-slate-900 ${blurClass}`}
                        >
                          {opt.title}
                        </div>
                        <div className={`text-xs text-slate-500 ${blurClass}`}>
                          {opt.sub}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`w-3.5 h-3.5 rounded-full ${
                        active ? opt.dotCls : "border-2 border-slate-300"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="bg-slate-900 text-white rounded-2xl p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <span
                  className={`px-2 py-0.5 rounded-md border text-xs font-bold ${states.color}`}
                >
                  {states.badge}
                </span>
                <span className={`text-xs text-slate-300 ${blurClass}`}>
                  {states.sub}
                </span>
              </div>
              <button
                type="button"
                onClick={() => goTo(4)}
                className="w-full py-2.5 rounded-xl bg-[#16A34A] text-white font-semibold text-sm flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span className={blurClass}>Free Call • Dr. Sharma (₹0)</span>
              </button>
            </div>
          </div>
          {bottomNav}
        </div>
      );
    }

    // SCREEN 4: HERD PROFILE & MILESTONES
    if (idx === 3) {
      return (
        <div className="w-[356px] max-w-full rounded-[38px] border-[8px] border-slate-900 bg-[#F6F5F0] text-slate-900 shadow-xl overflow-hidden flex flex-col tabular-nums">
          {statusBar}
          <div className="bg-[#0B4F3A] text-white px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goTo(0)}
                className="p-1 rounded-lg bg-white/10"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className={`text-sm font-bold ${blurClass}`}>
                Ganga • Profile
              </span>
            </div>
            <button
              type="button"
              onClick={() =>
                triggerSpeak(
                  "Ganga roz 12 litre dudh deti hai. Aaj dudh wapsi check zaroori hai."
                )
              }
              className="w-8 h-8 rounded-full bg-white/15 border border-white/25 flex items-center justify-center"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
          {voiceBanner}
          <div className="p-4 space-y-3.5 flex-1">
            <div className="bg-white border border-slate-200 rounded-2xl p-3.5 flex items-center gap-3.5">
              <BuffaloBadge size={54} />
              <div className="grid grid-cols-3 gap-2 flex-1 text-center">
                <div className="bg-[#ECFDF5] rounded-xl py-2 px-1">
                  <div className="text-sm font-bold text-[#0B4F3A]">12 L</div>
                  <div className={`text-[11px] text-[#065F46] ${blurClass}`}>
                    Daily
                  </div>
                </div>
                <div className="bg-slate-100 rounded-xl py-2 px-1">
                  <div className="text-sm font-bold text-slate-900">2nd</div>
                  <div className={`text-[11px] text-slate-600 ${blurClass}`}>
                    Lactation
                  </div>
                </div>
                <div className="bg-[#FFFBEB] rounded-xl py-2 px-1">
                  <div className="text-sm font-bold text-[#92400E]">3d</div>
                  <div className={`text-[11px] text-[#92400E] ${blurClass}`}>
                    Last Call
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div
                className={`text-xs font-bold uppercase tracking-wider text-slate-500 ${blurClass}`}
              >
                Care Milestones
              </div>
              <div className="bg-[#FFFBEB] border-2 border-[#E07A16] rounded-2xl p-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <TopicArt kind="milk" />
                  <div>
                    <div
                      className={`text-xs font-bold text-slate-900 ${blurClass}`}
                    >
                      Today • Milk Recovery
                    </div>
                    <div className={`text-[11px] text-[#92400E] ${blurClass}`}>
                      Restore 12 L/day yield
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => goTo(4)}
                  className="w-9 h-9 rounded-xl bg-[#15803D] text-white flex items-center justify-center shrink-0"
                >
                  <Phone className="w-4 h-4" />
                </button>
              </div>

              {[
                {
                  kind: "heat" as const,
                  title: "In 12d • Heat Window",
                  sub: "21-day breeding check",
                  speech: "12 din baad garmi ka samay aayega.",
                },
                {
                  kind: "feed" as const,
                  title: "In 25d • Fat% Ration",
                  sub: "Mineral mix check",
                  speech: "25 din baad fat badhane ke liye chara check karein.",
                },
              ].map((ms) => (
                <div
                  key={ms.title}
                  className="bg-white border border-slate-200 rounded-2xl p-3 flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2.5">
                    <TopicArt kind={ms.kind} />
                    <div>
                      <div
                        className={`text-xs font-bold text-slate-900 ${blurClass}`}
                      >
                        {ms.title}
                      </div>
                      <div className={`text-[11px] text-slate-500 ${blurClass}`}>
                        {ms.sub}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => triggerSpeak(ms.speech)}
                    className="w-8 h-8 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#0B4F3A] flex items-center justify-center shrink-0"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => goTo(1)}
              className="w-full py-2.5 rounded-xl bg-white border border-slate-300 text-xs font-semibold text-slate-900 flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4" />
              <span className={blurClass}>View Past Parchi</span>
            </button>
          </div>
          {bottomNav}
        </div>
      );
    }

    // SCREEN 5: VOICE & PHOTO PRE-CALL
    return (
      <div className="w-[356px] max-w-full rounded-[38px] border-[8px] border-slate-900 bg-[#F6F5F0] text-slate-900 shadow-xl overflow-hidden flex flex-col tabular-nums">
        {statusBar}
        <div className="bg-[#0B4F3A] text-white px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goTo(0)}
              className="p-1 rounded-lg bg-white/10"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className={`text-sm font-bold ${blurClass}`}>
              Quick Pre-Call
            </span>
          </div>
          <button
            type="button"
            onClick={() =>
              triggerSpeak(
                "Pashu chunein, phir bolkar ya photo bhejkar call karein."
              )
            }
            className="w-8 h-8 rounded-full bg-white/15 border border-white/25 flex items-center justify-center"
          >
            <Volume2 className="w-4 h-4" />
          </button>
        </div>
        {voiceBanner}
        <div className="p-4 space-y-3 flex-1">
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setSelectedAnimal("ganga")}
              className={`rounded-2xl p-2.5 flex items-center gap-2.5 border-2 ${
                selectedAnimal === "ganga"
                  ? "border-[#15803D] bg-[#ECFDF5]"
                  : "border-slate-200 bg-white"
              }`}
            >
              <BuffaloBadge size={38} />
              <div className="text-left">
                <div className={`text-xs font-bold ${blurClass}`}>Ganga</div>
                <div className="text-[11px] text-slate-500">12 L</div>
              </div>
            </button>
            <button
              type="button"
              onClick={() => setSelectedAnimal("bhuri")}
              className={`rounded-2xl p-2.5 flex items-center gap-2.5 border-2 ${
                selectedAnimal === "bhuri"
                  ? "border-[#15803D] bg-[#ECFDF5]"
                  : "border-slate-200 bg-white"
              }`}
            >
              <CowBadge size={38} />
              <div className="text-left">
                <div className={`text-xs font-bold ${blurClass}`}>Bhuri</div>
                <div className="text-[11px] text-slate-500">7 Mo</div>
              </div>
            </button>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {[
              { id: "milk" as const, label: "Milk" },
              { id: "heat" as const, label: "Heat" },
              { id: "sick" as const, label: "Fever" },
              { id: "feed" as const, label: "Feed" },
            ].map((tp) => (
              <button
                key={tp.id}
                type="button"
                onClick={() => setSelectedTopic(tp.id)}
                className={`rounded-2xl py-2.5 px-1 flex flex-col items-center gap-1 border-2 ${
                  selectedTopic === tp.id
                    ? "border-[#15803D] bg-[#ECFDF5]"
                    : "border-slate-200 bg-white"
                }`}
              >
                <TopicArt
                  kind={tp.id === "sick" ? "fever" : tp.id}
                />
                <span className={`text-[11px] font-bold ${blurClass}`}>
                  {tp.label}
                </span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                const next = !recordingMic;
                setRecordingMic(next);
                triggerSpeak(
                  next
                    ? "Recording voice note..."
                    : "Voice note attached to Dr. Sharma!"
                );
              }}
              className={`rounded-2xl p-3 flex flex-col items-center gap-1.5 border ${
                recordingMic
                  ? "border-rose-500 bg-rose-50"
                  : "border-slate-200 bg-white"
              }`}
            >
              <span
                className={`w-11 h-11 rounded-full flex items-center justify-center ${
                  recordingMic
                    ? "bg-rose-600 text-white"
                    : "bg-[#ECFDF5] text-[#0B4F3A]"
                }`}
              >
                <Mic className="w-5 h-5" />
              </span>
              <span className={`text-xs font-bold ${blurClass}`}>
                {recordingMic ? "Listening..." : "Voice Note"}
              </span>
            </button>
            <button
              type="button"
              onClick={() =>
                triggerSpeak("Photo lene ke liye camera khula hai.")
              }
              className="rounded-2xl p-3 flex flex-col items-center gap-1.5 border border-slate-200 bg-white"
            >
              <span className="w-11 h-11 rounded-full bg-[#FFFBEB] text-[#B45309] flex items-center justify-center">
                <Camera className="w-5 h-5" />
              </span>
              <span className={`text-xs font-bold ${blurClass}`}>
                Add Photo
              </span>
            </button>
          </div>

          <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl px-3 py-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {selectedAnimal === "ganga" ? (
                <BuffaloBadge size={26} />
              ) : (
                <CowBadge size={26} />
              )}
              <span className="text-xs font-bold text-[#0B4F3A]">→</span>
              <DoctorPortrait size={26} />
              <span
                className={`text-xs font-semibold text-[#065F46] ${blurClass}`}
              >
                History attached
              </span>
            </div>
            <span className="text-xs font-bold text-[#0B4F3A]">₹0</span>
          </div>

          <button
            type="button"
            onClick={() => goTo(1)}
            className="w-full py-3 rounded-2xl bg-[#15803D] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-xs"
          >
            <Phone className="w-4 h-4" />
            <span className={blurClass}>Connect Free Call</span>
          </button>
        </div>
        {bottomNav}
      </div>
    );
  };

  const activeMeta = SCREENS[currentScreen];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      {/* Dark Slate Top Prototype Bar (matching InboxValid pattern) */}
      <div className="bg-[#0F172A] text-white border-b border-slate-800">
        <div className="mx-auto max-w-6xl px-4 py-2.5 sm:px-6 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5">
            <span className="rounded bg-[#0B4F3A] px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-100 border border-emerald-700">
              UX PROTOTYPE
            </span>
            <span className="font-medium text-slate-200">
              Animall Bhai · Visual-First Cattle Care Loop
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={FIGMA_SCREENS_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition"
            >
              <FigmaMark className="w-3.5 h-3.5" />
              Open Figma
              <ExternalLink className="w-3 h-3" />
            </a>
            <Link
              href="/animall-case-study"
              className="inline-flex items-center gap-1 font-semibold text-emerald-300 hover:text-emerald-200 transition"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Read Case Study →
            </Link>
          </div>
        </div>
      </div>

      {/* Sub-Header Controls */}
      <header className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-3.5 sm:px-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Overview
            </Link>
            <span className="text-slate-300">|</span>
            <h1 className="text-sm font-semibold text-slate-900">
              5 High-Fidelity Visual-First Mobile Screens
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setIlliteracyBlur(!illiteracyBlur)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                illiteracyBlur
                  ? "border-amber-400 bg-amber-50 text-amber-900"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {illiteracyBlur ? (
                <EyeOff className="w-3.5 h-3.5" />
              ) : (
                <Eye className="w-3.5 h-3.5" />
              )}
              Illiteracy Blur Test: {illiteracyBlur ? "ON" : "OFF"}
            </button>

            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setViewMode("interactive")}
                className={`rounded-md px-3 py-1 font-medium transition ${
                  viewMode === "interactive"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600"
                }`}
              >
                Walkthrough
              </button>
              <button
                type="button"
                onClick={() => setViewMode("gallery")}
                className={`rounded-md px-3 py-1 font-medium transition ${
                  viewMode === "gallery"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600"
                }`}
              >
                All 5 Screens
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 flex-1">
        {viewMode === "interactive" ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Sidebar */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-2">
                <div className="flex items-center justify-between pb-1">
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Screen Flow
                  </h2>
                  <span className="font-mono text-xs text-slate-400">
                    {currentScreen + 1} / {SCREENS.length}
                  </span>
                </div>
                {SCREENS.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goTo(idx)}
                    className={`w-full text-left rounded-xl border p-3 transition ${
                      idx === currentScreen
                        ? "border-[#0B4F3A] bg-emerald-50/50"
                        : "border-slate-200 bg-white hover:bg-slate-50"
                    }`}
                  >
                    <div className="text-xs font-semibold text-slate-900">
                      {s.label}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {s.short}
                    </div>
                  </button>
                ))}
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0B4F3A]">
                    UX &amp; Metric Rationale
                  </span>
                  <span className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                    {activeMeta.metric}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-slate-900">
                  {activeMeta.title}
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  {activeMeta.problem}
                </p>
                <ul className="space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600 list-disc pl-4">
                  {activeMeta.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Mobile Simulator */}
            <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs flex flex-col items-center">
              {renderPhone(currentScreen)}
              <div className="mt-6 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    goTo(
                      (currentScreen - 1 + SCREENS.length) % SCREENS.length
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 transition"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => goTo((currentScreen + 1) % SCREENS.length)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B4F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#093e2e] transition"
                >
                  Next Screen
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 justify-items-center">
            {SCREENS.map((s, idx) => (
              <div
                key={s.id}
                className="w-full rounded-2xl border border-slate-200 bg-white p-4 shadow-xs flex flex-col items-center space-y-3"
              >
                <div className="w-full flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-900">
                    {s.label}
                  </span>
                  <span className="text-[11px] font-medium text-[#0B4F3A]">
                    {s.metric}
                  </span>
                </div>
                {renderPhone(idx)}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
