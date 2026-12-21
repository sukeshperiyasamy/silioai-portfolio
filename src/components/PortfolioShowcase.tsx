"use client";

import React, { useEffect, useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowDown,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  Database,
  Globe2,
  Headphones,
  Layers,
  Lock,
  Menu,
  MessageSquareText,
  Mic,
  PhoneCall,
  PhoneOff,
  Server,
  ShieldCheck,
  Sparkles,
  Users,
  Wrench,
  X,
} from "lucide-react";
import { PortfolioArchitecture } from "@/components/PortfolioArchitecture";

type AudienceKey = "callers" | "staff" | "admins";
type LangKey = "en" | "ta" | "tanglish" | "hi" | "hinglish";

const NAV_LINKS = [
  { href: "#architecture", label: "Architecture" },
  { href: "#features", label: "Features" },
  { href: "#languages", label: "Languages" },
  { href: "#screenshots", label: "Screenshots" },
  { href: "#challenges", label: "Engineering" },
  { href: "#results", label: "Results" },
  { href: "#resume-summary", label: "Resume" },
];

const AUDIENCE_FEATURES: Record<
  AudienceKey,
  {
    title: string;
    subtitle: string;
    items: { icon: React.ComponentType<{ className?: string }>; title: string; body: string }[];
  }
> = {
  callers: {
    title: "Built to feel like a helpful phone conversation",
    subtitle:
      "Callers dial a normal telephone number and speak naturally — without navigating rigid press-1 phone menus.",
    items: [
      {
        icon: PhoneCall,
        title: "Inbound AI Receptionist & Supervised Outbound",
        body: "Answers incoming landline calls automatically when armed, and supports explicitly approved, consent-checked outbound test calls.",
      },
      {
        icon: Globe2,
        title: "Five Conversation Language Modes",
        body: "Supports English, Tamil, Tanglish, Hindi, and Hinglish, with automatic detection and mid-call language switching.",
      },
      {
        icon: Mic,
        title: "Natural Interruptions & Smooth Pacing",
        body: "Real-time frame pacing keeps speech clear, while barge-in detection lets callers interrupt immediately without talking over stale audio.",
      },
      {
        icon: Lock,
        title: "Privacy-First Recording Default",
        body: "Call recording is disabled by default and designed to require explicit caller consent. Opt-out requests are recorded before confirmation.",
      },
    ],
  },
  staff: {
    title: "Structured records ready as soon as the call ends",
    subtitle:
      "No scribbling phone numbers on paper. Every conversation feeds directly into contacts, follow-ups, and the sales pipeline.",
    items: [
      {
        icon: Users,
        title: "Caller ID & Unified Contact Profiles",
        body: "Normalizes phone numbers, recognizes returning callers, and supports Quick Add, Smart Add extraction, duplicate merging, and bulk import/rollback.",
      },
      {
        icon: Clock,
        title: "Appointments & Callbacks (IST)",
        body: "Stores timestamps in UTC and shows business times in Asia/Kolkata (IST), preventing past, duplicate, or overlapping bookings and tracking pending callbacks.",
      },
      {
        icon: MessageSquareText,
        title: "Call History, Transcripts & Summaries",
        body: "Preserves original multilingual transcripts alongside optional English translations, call summaries, end reasons, and evidence-linked lead notes.",
      },
      {
        icon: Layers,
        title: "Sales Pipeline & Follow-Up Workflows",
        body: "Organizes enquiries across pipeline stages with notes, tasks, quotation drafts, and clear separation between requested and confirmed consultations.",
      },
    ],
  },
  admins: {
    title: "Controlled operations without hiding what matters",
    subtitle:
      "Business-facing controls stay plain and readable; deeper telephony and diagnostic controls live in expandable technical panels.",
    items: [
      {
        icon: Sparkles,
        title: "Agent Configuration & Versioning",
        body: "Edit greetings, language policies, objectives, and approved knowledge documents using draft, publish, comparison, and rollback workflows.",
      },
      {
        icon: Activity,
        title: "Call-Quality & Health Monitoring",
        body: "Tracks RTP packet loss, jitter, buffer underruns, greeting latency, Gemini connectivity, and independent SIP registration states.",
      },
      {
        icon: Database,
        title: "Test & Demo Data Isolation",
        body: "Synthetic test contacts, practice-lab simulations, and demo workspaces are kept strictly separate from real business CRM data and usage totals.",
      },
      {
        icon: ShieldCheck,
        title: "Usage Estimates & Safety Controls",
        body: "Tracks estimated AI running costs, daily/monthly budget warnings, 7-role staff permissions, outbound allowlists, and an emergency stop control.",
      },
    ],
  },
};

const LANGUAGE_SAMPLES: Record<
  LangKey,
  {
    name: string;
    tag: string;
    verification: string;
    verificationTone: "live" | "auto";
    callerLine: string;
    assistantLine: string;
    note: string;
  }
> = {
  en: {
    name: "English",
    tag: "en-IN",
    verification: "Tested on live BSNL calls",
    verificationTone: "live",
    callerLine: "Hi, I need a website and billing workflow for my shop.",
    assistantLine:
      "Welcome! I can note your requirements and help check an available consultation slot in IST. What kind of business do you run?",
    note: "Configured with official Indian English transcription locale (en-IN).",
  },
  ta: {
    name: "Tamil",
    tag: "ta-IN",
    verification: "Tested on live BSNL calls",
    verificationTone: "live",
    callerLine: "வணக்கம், எங்க பிசினஸுக்கு ஒரு ஆப் பண்ணணும்.",
    assistantLine:
      "வணக்கம்! உங்கள் தேவையை நான் குறித்துக் கொள்கிறேன். நாளை மாலை ஆலோசனைக்கு நேரம் பார்க்கட்டுமா?",
    note: "Configured with official Tamil transcription locale (ta-IN) and Unicode script checks.",
  },
  tanglish: {
    name: "Tanglish",
    tag: "App-level mode",
    verification: "Tested on live BSNL calls",
    verificationTone: "live",
    callerLine: "Naan mobile app pathi pesanum, tomorrow evening call panna mudiyuma?",
    assistantLine:
      "Sure, naan unga requirement note pannikuren. Tomorrow evening IST slot check panni solren — exact time enna suitable-aa irukkum?",
    note: "Application-level code-switching mode (Tamil spoken in Latin script mixed with English).",
  },
  hi: {
    name: "Hindi",
    tag: "hi-IN",
    verification: "Automated & bounded AI eval",
    verificationTone: "auto",
    callerLine: "नमस्ते, मुझे अपने बिज़नेस के लिए कस्टम सॉफ्टवेयर की जानकारी चाहिए।",
    assistantLine:
      "नमस्ते! मैं आपकी ज़रूरतें नोट कर सकता हूँ और IST में उपलब्ध कंसल्टेशन समय देख सकता हूँ।",
    note: "Configured with official Hindi locale (hi-IN); Devanagari accepted when Hindi/auto is enabled.",
  },
  hinglish: {
    name: "Hinglish",
    tag: "App-level mode",
    verification: "Automated & bounded AI eval",
    verificationTone: "auto",
    callerLine: "Kal shaam 7 baje meeting fix kar sakte hain kya?",
    assistantLine:
      "Ji, main kal shaam 7:00 PM IST ki availability check kar leta hoon. Confirm karne se pehle aapka naam aur requirement bata dein.",
    note: "Application-level mode supporting Romanized Hindi time expressions with ambiguity checks.",
  },
};

const SCREENSHOTS = [
  {
    src: "/portfolio/dashboard-overview.png",
    alt: "SILIOAI redesigned Business Overview showing setup guide, primary actions, and today's call cards",
    title: "Business Overview & Setup Guide",
    caption:
      "Plain-language dashboard with 7 permission-aware navigation groups, verified 8-step setup checklist, and collapsed advanced controls. Landline digits masked; synthetic test database.",
  },
  {
    src: "/portfolio/dashboard-contacts.png",
    alt: "SILIOAI redesigned Contacts module with Quick Add, Smart Add, Import wizard, and organization filters",
    title: "Contacts, Smart Add & Multi-Format Import",
    caption:
      "Streamlined contact management with Quick Add, Smart Add review, CSV/TSV/XLSX/JSON/VCF bulk import with rollback, and preset filters. Fictional sample records only.",
  },
  {
    src: "/portfolio/dashboard-voice-console.png",
    alt: "SILIOAI Browser Voice Testing Console showing multilingual test conversation transcript",
    title: "Browser Voice Testing Console",
    caption:
      "Isolated browser workspace for testing agent prompts, language switching, and barge-in without placing a real telephone call. Offline mock session shown.",
  },
  {
    src: "/portfolio/dashboard-pipeline.png",
    alt: "SILIOAI Sales Pipeline board with fixed left sidebar and multi-stage cards",
    title: "Sales Pipeline",
    caption:
      "Multi-stage Kanban view tracking enquiries from new call through qualification and consultation. Fixed sidebar layout tested across desktop and mobile viewports.",
  },
];

const CHALLENGES = [
  {
    title: "SIP & Voice-VLAN Networking",
    summary:
      "Carrier VoIP landlines live on a separate private voice network, not the regular internet. Getting Asterisk to register reliably and receive two-way audio required careful routing and strict firewall boundaries.",
    solution:
      "Ran Asterisk inside Ubuntu WSL2 with mirrored networking so it binds to the exact voice-VLAN IP the carrier expects, added dynamic SBC media-endpoint detection, restricted inbound SIP UDP 5060 solely to the carrier proxy, and kept SIP credentials strictly in volatile memory (/dev/shm).",
    tech: "Mirrored WSL2 networking · PJSIP bound to 10.135.x.x DHCP interface · dynamic SBC detection · MicroSIP single-binding conflict guard · /dev/shm mode 600 config generation.",
  },
  {
    title: "Immediate Call Disconnects",
    summary:
      "Early incoming calls dropped immediately after answering, and certain teardown sequences hung without finalizing call records.",
    solution:
      "Identified two distinct bugs: AudioSocket strictly requires a valid UUID (not raw caller ID strings), and closing a bridge while holding the runtime lock caused a deadlock. Fixed with MD5-derived UUIDs in the dialplan and lock-safe teardown backed by regression tests.",
    tech: "MD5 UUID generation in Asterisk dialplan · runtime_manager.py / app_state.py deadlock fix · test_bridge_close_deadlock.py regression suite.",
  },
  {
    title: "Choppy Audio & Pacing",
    summary:
      "Streaming AI audio faster or slower than real time made the voice sound choppy over a live telephone line.",
    solution:
      "Added real-time 20 ms frame pacing on outbound playback alongside stateful streaming resamplers between telephone PCM (8 kHz) and Gemini Live's input (16 kHz) / output (24 kHz) rates.",
    tech: "Stateful StreamingResampler (8k ↔ 16k/24k) · wall-clock 20 ms frame scheduler · audio buffer underrun & jitter telemetry.",
  },
  {
    title: "Slow First Greeting",
    summary:
      "Opening the AI session only after a call was answered introduced a 3–4 second awkward silence before the caller heard hello.",
    solution:
      "Pre-connected Gemini Live sessions while the receptionist is armed (incoming) and before dialling (outbound), discarding the session cleanly if an outbound call goes unanswered.",
    tech: "Prewarmed incoming & outbound session pools in app_state.py · measured live greeting latency under 1.5 s (0.75 s on one measured call; 0.64–0.92 s logged across specific runs).",
  },
  {
    title: "Interruption Handling (Barge-In) & Honest Hangup",
    summary:
      "Callers naturally speak over greetings or talk mid-sentence, and early prompts occasionally triggered premature disconnect claims or hangup before goodbye.",
    solution:
      "Combined local VAD interruption queue flushing with greeting noise protection, idempotent hangup commands, separation between saving a call outcome and ending the call, and fixed speaking rules so the AI never claims a live call is disconnected.",
    tech: "Local VAD barge-in flush · separated save_call_outcome vs end_conversation · immediate multilingual opt-out persistence (EN/TA/Tanglish/HI/Hinglish).",
  },
  {
    title: "Transcript & Language Quality",
    summary:
      "Code-switched Indian speech sometimes produced unexpected scripts, and the AI's own acoustic echo leaked into caller transcripts.",
    solution:
      "Added similarity-based echo turn labelling, Unicode-aware context-dependent script detection (accepting Devanagari when Hindi is active while flagging genuinely unexpected scripts), and preserved original transcripts verbatim with optional separate corrections and translations.",
    tech: "transcript_quality.py classifying en, ta, hi, tanglish, hinglish, mixed, other, uncertain, unknown · evidence-linked extraction · never excludes valid Hindi turns.",
  },
];

const TECH_GROUPS = [
  {
    group: "Backend & Data Access",
    status: "Current",
    items: ["Python 3.12", "FastAPI", "asyncio", "SQLAlchemy", "Alembic"],
  },
  {
    group: "Frontend Dashboard",
    status: "Current",
    items: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS"],
  },
  {
    group: "Telephony & Real-Time Audio",
    status: "Current (Local)",
    items: ["Asterisk 20", "PJSIP", "SIP / RTP (G.711 A-law)", "AudioSocket"],
  },
  {
    group: "AI Voice & Language",
    status: "Cloud API",
    items: ["Google Vertex AI", "Gemini Live", "google-genai SDK"],
  },
  {
    group: "Database",
    status: "Current / Planned",
    items: ["SQLite (current local setup)", "PostgreSQL (planned cloud option)"],
  },
  {
    group: "Hosting & Packaging",
    status: "Planned Work",
    items: ["Docker (planned)", "Cloud hosting (planned, not yet built)"],
  },
];

const LIMITATIONS = [
  {
    title: "Local prototype, not a commercial SaaS",
    body: "The backend, database, and dashboard run locally on one PC for engineering development and supervised demos. There are no paying customers, public cloud SLAs, or multi-tenant isolation yet.",
  },
  {
    title: "One concurrent call on the current line",
    body: "The tested BSNL FTTH landline supports a single active voice channel at a time. Simultaneous multi-caller capacity would require SIP trunking or additional lines in a future deployment.",
  },
  {
    title: "No live call transfer to human staff",
    body: "On this single-line setup, the AI cannot cold- or warm-transfer an active PSTN call to another extension. Instead, it logs a structured callback request for staff follow-up.",
  },
  {
    title: "Cloud deployment & compliance remain future work",
    body: "Docker packaging, PostgreSQL migration, public HTTPS hosting, and formal carrier/TRAI/DND/recording-consent compliance review are still required before any unattended commercial rollout.",
  },
];

const RESUME_SUMMARY =
  "Built SILIOAI, a locally tested multilingual AI telephone receptionist and CRM platform that connects a real BSNL FTTH SIP landline through Asterisk/PJSIP and an AudioSocket media bridge to FastAPI, Google Vertex AI Gemini Live, and a Next.js operations dashboard.";

const RESUME_BULLETS = [
  "Engineered a real-time telephony pipeline bridging a BSNL SIP/RTP landline via Asterisk 20 (PJSIP in WSL2 mirrored networking) and a custom 20 ms-paced AudioSocket bridge to Google Gemini Live, supporting English, Tamil, Tanglish, Hindi, and Hinglish conversations with barge-in.",
  "Cut first AI greeting latency from ~3–4 s to under 1.5 s (0.75 s on a measured call) by pre-connecting Gemini Live sessions prior to call answer, while resolving AudioSocket UUID disconnects, bridge-teardown deadlocks, and choppy outbound pacing.",
  "Built a FastAPI + SQLAlchemy/Alembic backend and Next.js/TypeScript dashboard covering caller ID, unified CRM contacts (Quick Add, Smart Add, multi-format bulk import/rollback), IST-aware appointments/callbacks, transcripts, echo labelling, budget warnings, and 7-role RBAC.",
  "Implemented safety-first controls and automated verification — consent-gated recording (off by default), immediate multilingual opt-out persistence, outbound allowlists, and test/demo data isolation — backed by 201 passing backend tests, 1 Playwright E2E test, lint, TypeScript, and production build checks.",
];

export function PortfolioShowcase() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [audience, setAudience] = useState<AudienceKey>("callers");
  const [lang, setLang] = useState<LangKey>("tanglish");
  const [openChallenge, setOpenChallenge] = useState<number>(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx]);

  const activeAudience = AUDIENCE_FEATURES[audience];
  const activeLang = LANGUAGE_SAMPLES[lang];

  async function handleCopyResume() {
    const text = `${RESUME_SUMMARY}\n\n${RESUME_BULLETS.map((b) => `• ${b}`).join("\n")}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-slate-900">
      {/* Skip link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-teal-700 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#F8F7F4]/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                <path
                  d="M4 12H6.5L8.5 7L12 17L15 9.5L17 12H20"
                  stroke="#5EEAD4"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="text-sm font-bold tracking-tight">SILIOAI</span>
            <span className="hidden rounded-full border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600 sm:inline">
              Project Showcase
            </span>
          </a>

          <nav aria-label="Portfolio sections" className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-600 transition-colors hover:text-teal-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#resume-summary"
              className="hidden rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:border-teal-600 hover:text-teal-800 sm:inline-flex"
            >
              For Recruiters
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 md:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile portfolio sections"
            className="border-t border-slate-200 bg-white px-5 py-3 md:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-teal-800"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main id="main-content">
        {/* 1. Hero */}
        <section id="top" className="py-16 sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">
                <span className="h-2 w-2 rounded-full bg-teal-600" aria-hidden="true" />
                Engineering Showcase · Locally Tested Prototype
              </div>

              <h1 className="mt-5 text-4xl font-semibold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl">
                A multilingual AI receptionist, built for real telephone calls
              </h1>

              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
                SILIOAI connects an ordinary BSNL landline through Asterisk and a Python backend to
                Google Gemini Live. It answers callers in English, Tamil, Tanglish, Hindi, and
                Hinglish — identifying returning contacts, handling appointments and callbacks, and
                logging transcripts and summaries in a web dashboard.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#architecture"
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
                >
                  Explore the architecture
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>

                <span
                  aria-label="Repository link available on request"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-700"
                >
                  <Lock className="h-4 w-4 text-slate-500" aria-hidden="true" />
                  Repository link available on request
                </span>
              </div>

              <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-slate-200/90 pt-6 sm:grid-cols-3">
                <div>
                  <dt className="text-xs font-medium uppercase tracking-[0.08em] text-slate-500">
                    Measured Greeting
                  </dt>
                  <dd className="mt-1 text-xl font-semibold tabular-nums text-slate-900">
                    &lt; 1.5 s
                  </dd>
                  <dd className="text-xs text-slate-500">0.75 s on one measured call</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-[0.08em] text-slate-500">
                    Language Modes
                  </dt>
                  <dd className="mt-1 text-xl font-semibold text-slate-900">5 modes</dd>
                  <dd className="text-xs text-slate-500">EN, TA, Tanglish, HI, Hinglish</dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="text-xs font-medium uppercase tracking-[0.08em] text-slate-500">
                    Automated Suite
                  </dt>
                  <dd className="mt-1 text-xl font-semibold tabular-nums text-slate-900">
                    201 + 1
                  </dd>
                  <dd className="text-xs text-slate-500">backend + browser E2E checks</dd>
                </div>
              </dl>
            </div>

            {/* Clean architectural signal card (original UI schematic, no fake quotes/logos) */}
            <aside
              aria-label="At-a-glance call stack summary"
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-slate-500">
                    Verified Test Signal Path
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900">
                    Single-Line BSNL FTTH Prototype
                  </p>
                </div>
                <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800 ring-1 ring-inset ring-amber-200">
                  Local Setup
                </span>
              </div>

              <ol className="mt-5 space-y-3">
                {[
                  { step: "Caller", meta: "PSTN / Mobile · no app required", tone: "bg-slate-900" },
                  { step: "BSNL / SIP Network", meta: "FTTH VoIP landline · UDP SIP/RTP", tone: "bg-slate-700" },
                  { step: "Asterisk 20 / PJSIP", meta: "WSL2 mirrored networking", tone: "bg-teal-700" },
                  { step: "AudioSocket Bridge", meta: "8 kHz ⇄ 16 kHz / 24 kHz · 20 ms pacing", tone: "bg-teal-700" },
                  { step: "FastAPI Backend", meta: "Tools, CRM, safety & UTC/IST rules", tone: "bg-slate-800" },
                  { step: "Google Gemini Live", meta: "Direct speech-to-speech · Vertex AI", tone: "bg-slate-900" },
                ].map((row, idx) => (
                  <li key={row.step} className="flex items-start gap-3">
                    <div className="flex flex-col items-center">
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-semibold text-white ${row.tone}`}
                      >
                        {idx + 1}
                      </span>
                      {idx < 5 && <span className="mt-1 h-4 w-px bg-slate-200" aria-hidden="true" />}
                    </div>
                    <div className="-mt-0.5 min-w-0">
                      <div className="text-sm font-semibold text-slate-900">{row.step}</div>
                      <div className="text-xs text-slate-500">{row.meta}</div>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                <span>Recording disabled by default</span>
                <span className="font-mono text-slate-700">1 call max / line</span>
              </div>
            </aside>
          </div>
        </section>

        {/* 2. Problem & Solution */}
        <section
          aria-labelledby="problem-solution-heading"
          className="border-t border-slate-200/80 bg-[#F3F1EC] py-16 lg:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 id="problem-solution-heading" className="sr-only">
              Problem and solution overview
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              <article className="rounded-2xl border border-slate-200 bg-white p-7">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                  The Problem
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
                  Small businesses still run on phone calls — most AI demos don’t
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Customers frequently prefer calling in Tamil, Tanglish, Hindi, Hinglish, or
                  English rather than filling web forms. When staff are busy, calls go unanswered,
                  follow-ups get lost between notebooks and chat apps, and most AI assistants only
                  work inside browser widgets instead of connecting to an actual telephone line.
                </p>
              </article>

              <article className="rounded-2xl border border-teal-200 bg-white p-7">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-teal-700">
                  The Solution
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
                  One pipeline from a real landline to structured business records
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  SILIOAI bridges standard PSTN/SIP calls directly into Gemini Live with
                  low-latency audio streaming, strict safety rules, and live backend tools. After
                  every call, staff get the contact record, requirements, appointment request or
                  callback, original transcript, summary, and usage estimate inside one web
                  dashboard.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* 3. Interactive Architecture Diagram */}
        <PortfolioArchitecture />

        {/* 4. Feature Sections (Callers, Business Staff, Administrators) */}
        <section
          id="features"
          aria-labelledby="features-heading"
          className="border-t border-slate-200/80 bg-[#F8F7F4] py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-700">
                  Platform Capabilities
                </p>
                <h2
                  id="features-heading"
                  className="mt-2.5 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
                >
                  Designed for callers, staff, and operators
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Feature audiences"
                className="inline-flex w-fit rounded-xl border border-slate-200 bg-white p-1"
              >
                {(
                  [
                    ["callers", "For Callers"],
                    ["staff", "For Business Staff"],
                    ["admins", "For Administrators"],
                  ] as [AudienceKey, string][]
                ).map(([key, label]) => {
                  const active = audience === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setAudience(key)}
                      className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 sm:text-sm ${
                        active ? "bg-slate-900 text-white" : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <h3 className="text-xl font-semibold text-slate-900">{activeAudience.title}</h3>
              <p className="mt-1.5 max-w-2xl text-sm text-slate-600">{activeAudience.subtitle}</p>

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                {activeAudience.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-xl border border-slate-200/80 bg-[#F8F7F4] p-5"
                    >
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white text-teal-700 ring-1 ring-slate-200">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h4 className="mt-3.5 text-base font-semibold text-slate-900">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.body}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 5. Language Support */}
        <section
          id="languages"
          aria-labelledby="languages-heading"
          className="border-t border-slate-200/80 bg-white py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-700">
                Multilingual Conversations
              </p>
              <h2
                id="languages-heading"
                className="mt-2.5 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
              >
                English, Tamil, Tanglish, Hindi, and Hinglish
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Callers can stay in one language or switch naturally mid-conversation.{" "}
                <span className="font-medium text-slate-800">
                  Illustrative text examples below — no fabricated audio samples are presented.
                </span>
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Supported languages">
              {(Object.keys(LANGUAGE_SAMPLES) as LangKey[]).map((key) => {
                const sample = LANGUAGE_SAMPLES[key];
                const active = lang === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setLang(key)}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                      active
                        ? "border-teal-700 bg-teal-700 text-white"
                        : "border-slate-200 bg-[#F8F7F4] text-slate-700 hover:border-teal-400"
                    }`}
                  >
                    <span>{sample.name}</span>
                    <span
                      className={`font-mono text-[11px] ${
                        active ? "text-teal-100" : "text-slate-500"
                      }`}
                    >
                      {sample.tag}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 rounded-2xl border border-slate-200 bg-[#F8F7F4] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    {activeLang.name}{" "}
                    <span className="font-mono text-xs font-normal text-slate-500">
                      ({activeLang.tag})
                    </span>
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Illustrative conversation snippet (text only)
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                    activeLang.verificationTone === "live"
                      ? "bg-teal-50 text-teal-800 ring-1 ring-inset ring-teal-200"
                      : "bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-200"
                  }`}
                >
                  {activeLang.verificationTone === "live" ? (
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {activeLang.verification}
                </span>
              </div>

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500">
                    Illustrative Caller
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-slate-900">
                    “{activeLang.callerLine}”
                  </p>
                </div>
                <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-teal-800">
                    Illustrative AI Receptionist
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-slate-900">
                    “{activeLang.assistantLine}”
                  </p>
                </div>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-slate-600">{activeLang.note}</p>
            </div>
          </div>
        </section>

        {/* 6. Real Dashboard Screenshots (synthetic data) */}
        <section
          id="screenshots"
          aria-labelledby="screenshots-heading"
          className="border-t border-slate-200/80 bg-[#F3F1EC] py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-700">
                Interface Walkthrough
              </p>
              <h2
                id="screenshots-heading"
                className="mt-2.5 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
              >
                Actual dashboard screenshots
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Captured directly from the SILIOAI Next.js dashboard running against an isolated
                synthetic test database. No real customer records or phone numbers are displayed.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {SCREENSHOTS.map((shot, idx) => (
                <figure
                  key={shot.src}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className="group block w-full overflow-hidden border-b border-slate-200 bg-slate-100 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-600"
                    aria-label={`Enlarge screenshot: ${shot.title}`}
                  >
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 motion-safe:group-hover:scale-[1.015]"
                    />
                  </button>
                  <figcaption className="p-5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-slate-900">{shot.title}</h3>
                      <button
                        type="button"
                        onClick={() => setLightboxIdx(idx)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-900"
                      >
                        View
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{shot.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Engineering Challenges */}
        <section
          id="challenges"
          aria-labelledby="challenges-heading"
          className="border-t border-slate-200/80 bg-white py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-700">
                Engineering Challenges
              </p>
              <h2
                id="challenges-heading"
                className="mt-2.5 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
              >
                Real-world problems solved during live testing
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Connecting an LLM to a carrier telephone line surfaces failure modes that never
                appear in browser-only voice demos. Here are the key defects encountered and how
                each was addressed.
              </p>
            </div>

            <div className="mt-10 space-y-3">
              {CHALLENGES.map((item, idx) => {
                const open = openChallenge === idx;
                return (
                  <article
                    key={item.title}
                    className={`rounded-2xl border transition-colors ${
                      open ? "border-teal-300 bg-[#F8F7F4]" : "border-slate-200 bg-white"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenChallenge(open ? -1 : idx)}
                      aria-expanded={open}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-900 font-mono text-xs font-semibold text-white">
                          0{idx + 1}
                        </span>
                        <h3 className="text-base font-semibold text-slate-900 sm:text-lg">
                          {item.title}
                        </h3>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-slate-500 transition-transform ${
                          open ? "rotate-180 text-teal-700" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {open && (
                      <div className="border-t border-slate-200/80 px-6 pb-6 pt-4">
                        <div className="grid gap-5 md:grid-cols-2">
                          <div>
                            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500">
                              Problem
                            </p>
                            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                              {item.summary}
                            </p>
                          </div>
                          <div>
                            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-teal-700">
                              How it was addressed
                            </p>
                            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                              {item.solution}
                            </p>
                          </div>
                        </div>
                        <div className="mt-4 flex items-start gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 font-mono text-xs text-slate-600">
                          <Wrench
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400"
                            aria-hidden="true"
                          />
                          <span>{item.tech}</span>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 8. Technology Stack */}
        <section
          id="stack"
          aria-labelledby="stack-heading"
          className="border-t border-slate-200/80 bg-[#F8F7F4] py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-700">
                Technology Stack
              </p>
              <h2
                id="stack-heading"
                className="mt-2.5 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
              >
                Current tools vs. planned deployment work
              </h2>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {TECH_GROUPS.map((group) => (
                <div
                  key={group.group}
                  className="rounded-2xl border border-slate-200 bg-white p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-slate-900">{group.group}</h3>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                        group.status === "Planned Work"
                          ? "bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-200"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {group.status}
                    </span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-200 bg-[#F8F7F4] px-2.5 py-1 font-mono text-xs font-medium text-slate-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Tested Results */}
        <section
          id="results"
          aria-labelledby="results-heading"
          className="border-t border-slate-200/80 bg-white py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-700">
                Tested Results
              </p>
              <h2
                id="results-heading"
                className="mt-2.5 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
              >
                Measurements from real test calls and automated checks
              </h2>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <article className="rounded-2xl border border-slate-200 bg-[#F8F7F4] p-6">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500">
                  Greeting Latency
                </p>
                <p className="mt-2 text-3xl font-semibold tabular-nums text-slate-900">&lt; 1.5 s</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Measured on tested calls using a pre-connected Gemini session. One measured call
                  recorded <strong>0.75 s</strong> (other logged runs ranged 0.64–0.92 s).
                </p>
              </article>

              <article className="rounded-2xl border border-slate-200 bg-[#F8F7F4] p-6">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500">
                  Packet Loss
                </p>
                <p className="mt-2 text-3xl font-semibold tabular-nums text-slate-900">0%</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  0% RTP packet loss observed in some tested runs. Actual audio quality varies by
                  call, network conditions, and carrier routing.
                </p>
              </article>

              <article className="rounded-2xl border border-slate-200 bg-[#F8F7F4] p-6">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500">
                  Live Call Checks
                </p>
                <p className="mt-2 text-3xl font-semibold text-slate-900">Verified</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Multilingual conversation (English, Tamil, Tanglish) and caller interruptions
                  (barge-in) verified on live BSNL landline test calls.
                </p>
              </article>

              <article className="rounded-2xl border border-slate-200 bg-[#F8F7F4] p-6">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500">
                  Automated Suite
                </p>
                <p className="mt-2 text-3xl font-semibold tabular-nums text-slate-900">201 + 1</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Latest local suite: <strong>201 backend tests</strong> (up from 197 prior to the
                  Contacts redesign) and <strong>1 browser E2E test</strong> passing, plus lint,
                  TypeScript, and build checks.
                </p>
              </article>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-700">
              <Server className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
              <p className="leading-relaxed">
                <strong>Context &amp; qualification:</strong> Every figure above comes from the
                author’s local development and supervised test environment. These are engineering
                measurements — not independent certification, benchmark guarantees, or commercial
                service-level agreements (SLAs).
              </p>
            </div>
          </div>
        </section>

        {/* 10. Current Limitations & Project Status */}
        <section
          id="limitations"
          aria-labelledby="limitations-heading"
          className="border-t border-slate-200/80 bg-[#F3F1EC] py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-800">
                Current Status &amp; Honest Limitations
              </p>
              <h2
                id="limitations-heading"
                className="mt-2.5 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
              >
                What works today — and what is not built yet
              </h2>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {LIMITATIONS.map((item) => (
                <article
                  key={item.title}
                  className="flex items-start gap-3.5 rounded-2xl border border-amber-200/80 bg-white p-6"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-200">
                    {item.title.includes("transfer") ? (
                      <PhoneOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 11. Resume-Friendly Summary */}
        <section
          id="resume-summary"
          aria-labelledby="resume-heading"
          className="border-t border-slate-200/80 bg-white py-20 lg:py-24"
        >
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-700">
                  For Recruiters &amp; Resume Use
                </p>
                <h2
                  id="resume-heading"
                  className="mt-2.5 text-3xl font-semibold tracking-tight text-slate-900"
                >
                  Resume-ready project summary
                </h2>
              </div>

              <button
                type="button"
                onClick={handleCopyResume}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-[#F8F7F4] px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-teal-600 hover:text-teal-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy summary &amp; bullets
                  </>
                )}
              </button>
            </div>

            <div className="mt-7 rounded-2xl border border-slate-200 bg-slate-900 p-6 text-slate-100 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-700/80 pb-4">
                <h3 className="text-lg font-semibold text-white">
                  SILIOAI — Multilingual AI Telephone Receptionist &amp; CRM
                </h3>
                <span className="font-mono text-xs text-teal-300">
                  Python · FastAPI · Asterisk · Next.js · Gemini Live
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">{RESUME_SUMMARY}</p>

              <ul className="mt-5 space-y-3">
                {RESUME_BULLETS.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3 text-sm leading-relaxed">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400"
                      aria-hidden="true"
                    />
                    <span className="text-slate-200">{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      {/* 12. Footer */}
      <footer className="border-t border-slate-200 bg-[#F8F7F4] py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <p className="font-semibold text-slate-900">
              SILIOAI Voice Agent · Built by Sukesh Periyasamy
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              Engineering project showcase · Locally tested prototype, not a commercial SaaS.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <span className="inline-flex items-center gap-1.5 text-slate-600">
              <Lock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              Repository link available on request
            </span>
            <a
              href="#top"
              className="font-semibold text-teal-800 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
            >
              Back to top
            </a>
          </div>
        </div>
      </footer>

      {/* Screenshot Lightbox */}
      {lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={SCREENSHOTS[lightboxIdx].title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="max-h-[92vh] w-full max-w-5xl overflow-auto rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  {SCREENSHOTS[lightboxIdx].title}
                </h3>
                <p className="text-xs text-slate-500">Synthetic test environment screenshot</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close screenshot preview"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              src={SCREENSHOTS[lightboxIdx].src}
              alt={SCREENSHOTS[lightboxIdx].alt}
              className="w-full"
            />
            <p className="border-t border-slate-200 px-5 py-3 text-xs leading-relaxed text-slate-600">
              {SCREENSHOTS[lightboxIdx].caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
