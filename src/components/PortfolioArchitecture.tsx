"use client";

import React, { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  CalendarClock,
  ChevronDown,
  Cpu,
  FileText,
  LayoutDashboard,
  Phone,
  Radio,
  Server,
  Sparkles,
  Users,
  Waypoints,
} from "lucide-react";

type ArchNode = {
  id: string;
  step: string;
  label: string;
  shortRole: string;
  icon: React.ComponentType<{ className?: string }>;
  plainSummary: string;
  whatHappens: string[];
  techDetails: string;
  layer: "call_path" | "platform";
};

const CALL_PATH_NODES: ArchNode[] = [
  {
    id: "caller",
    step: "01",
    label: "Caller",
    shortRole: "Mobile or landline",
    icon: Phone,
    plainSummary:
      "A real person dials the business landline (or receives an approved, supervised test call) from any standard mobile or landline phone — no app or browser needed.",
    whatHappens: [
      "Standard PSTN / mobile call audio enters the telephone network.",
      "Callers can speak naturally in English, Tamil, Tanglish, Hindi, or Hinglish.",
      "Callers can interrupt the AI mid-sentence just like on a human phone call.",
    ],
    techDetails:
      "End-user audio arrives via carrier PSTN/IMS as G.711 A-law (PCMA) at 8 kHz over UDP RTP. No client-side software is installed on the caller's phone.",
    layer: "call_path",
  },
  {
    id: "bsnl",
    step: "02",
    label: "BSNL / SIP Network",
    shortRole: "Carrier landline trunk",
    icon: Radio,
    plainSummary:
      "The call travels over a real BSNL FTTH VoIP landline. This project was tested directly against an ordinary residential/business fiber phone connection rather than a web-only voice simulator.",
    whatHappens: [
      "Carries call setup signaling (ringing, answer, hangup) and two-way voice audio.",
      "Currently operates on a single landline, handling one live call at a time.",
      "Only one SIP registration is active at a time to avoid conflicting with desktop softphones.",
    ],
    techDetails:
      "SIP signaling (UDP 5060) and RTP media traverse the FTTH voice VLAN DHCP interface. Narrow firewall rules restrict inbound SIP strictly to the carrier proxy. Dynamic Session Border Controller (SBC) media addresses are detected per call.",
    layer: "call_path",
  },
  {
    id: "asterisk",
    step: "03",
    label: "Asterisk / PJSIP",
    shortRole: "Call control engine",
    icon: Waypoints,
    plainSummary:
      "Asterisk acts as the software phone exchange. It registers with the landline, verifies caller permissions and safety limits, answers or places calls, and hands live call audio to the Python bridge.",
    whatHappens: [
      "Checks whether the AI receptionist is armed and enforces single-call concurrency.",
      "Supports incoming AI mode, manual answering mode, and supervised outbound test calls.",
      "Enforces maximum call duration timers and clean hangup teardown.",
    ],
    techDetails:
      "Asterisk 20 runs inside Ubuntu WSL2 using mirrored networking so PJSIP binds directly to the host voice-VLAN IP. Credentials are piped over stdin into volatile tmpfs (/dev/shm, mode 600) — they never persist on WSL disk. Each call receives an MD5-derived UUID required by AudioSocket.",
    layer: "call_path",
  },
  {
    id: "audiosocket",
    step: "04",
    label: "AudioSocket Bridge",
    shortRole: "Real-time audio pipe",
    icon: Server,
    plainSummary:
      "The AudioSocket bridge moves tiny chunks of live voice audio between Asterisk and the Python backend with steady timing, so speech sounds smooth rather than choppy or delayed.",
    whatHappens: [
      "Converts between telephone audio pacing and the AI model's streaming format.",
      "Tracks frame timing, silence, and packet quality without dropping words.",
      "Flushes queued AI audio immediately when the caller starts speaking (barge-in).",
    ],
    techDetails:
      "TCP AudioSocket listener on loopback (8 kHz signed linear PCM) paired with stateful streaming resamplers (8 kHz → 16 kHz inbound, 24 kHz → 8 kHz outbound), 20 ms real-time output frame pacing, local VAD interruption handling, and jitter/underrun counters.",
    layer: "call_path",
  },
  {
    id: "backend",
    step: "05",
    label: "FastAPI Backend",
    shortRole: "Orchestration & safety",
    icon: Cpu,
    plainSummary:
      "The Python backend is the brain of the platform. It coordinates each conversation, enforces safety and consent rules, runs business tools during calls, saves records, and updates the dashboard in real time.",
    whatHappens: [
      "Pre-connects AI sessions before a call is answered to reduce greeting delay.",
      "Looks up returning callers and runs safe business tools (booking, callbacks, opt-outs).",
      "Keeps test/demo data isolated and ensures call outcomes are recorded even if a call drops.",
    ],
    techDetails:
      "FastAPI + asyncio + SQLAlchemy + Alembic with WebSocket live events (/ws/events). Includes ConversationSession state machine, deterministic multilingual opt-out persistence, UTC storage with Asia/Kolkata (IST) scheduling validation, and role-based API authorization across 7 staff roles.",
    layer: "call_path",
  },
  {
    id: "gemini",
    step: "06",
    label: "Gemini Live",
    shortRole: "Speech-to-speech AI",
    icon: Sparkles,
    plainSummary:
      "Google Gemini Live listens to speech directly and speaks back naturally — without separate slow speech-to-text and text-to-speech stages. It also invokes structured backend tools when callers ask to book or follow up.",
    whatHappens: [
      "Handles natural, conversational speech with automatic language detection and switching.",
      "Follows fixed safety rules: no invented company facts, no promised callback times, no fake confirmations.",
      "Triggers tool calls for appointments, callbacks, CRM lookups, knowledge search, and call ending.",
    ],
    techDetails:
      "Google Vertex AI Gemini Live (gemini-3.8-live) via google-genai SDK. Official BCP-47 audio transcription locales en-IN, ta-IN, and hi-IN are configured while Tanglish and Hinglish are handled as application-level modes. Fixed speaking rules are appended to every editable agent persona.",
    layer: "call_path",
  },
];

const PLATFORM_NODES: ArchNode[] = [
  {
    id: "crm",
    step: "A",
    label: "CRM & Contacts",
    shortRole: "Caller lookup & leads",
    icon: Users,
    plainSummary:
      "Identifies returning callers automatically, stores business requirements and lead status, prevents accidental duplicates, and keeps suggested call updates separate until reviewed.",
    whatHappens: [
      "Quick Add, Smart Add extraction, multi-format bulk import with rollback, and duplicate merging.",
      "Preserves opt-out / do-not-call flags conservatively across edits and merges.",
      "Maintains test and demo records separately from genuine business contacts.",
    ],
    techDetails:
      "Strict Indian E.164 normalization, SQLite ORM tables (contacts, leads, enquiries, proposals, activity timelines), pending enrichment queue in operator preferences, and CSV/TSV/XLSX/JSON/VCF parsers.",
    layer: "platform",
  },
  {
    id: "appointments",
    step: "B",
    label: "Appointments & Callbacks",
    shortRole: "IST scheduling & queues",
    icon: CalendarClock,
    plainSummary:
      "Manages consultation slots, business hours, holidays, and follow-up callbacks. Clearly distinguishes requested appointments from confirmed bookings.",
    whatHappens: [
      "Blocks past bookings, duplicate requests, and overlapping time slots.",
      "Understands English, Tamil, Tanglish, Hindi, and Hinglish date/time phrases (and asks when ambiguous).",
      "Tracks pending, overdue, assigned, and completed callbacks.",
    ],
    techDetails:
      "Timestamps stored in UTC; customer-facing interpretation and display default to Asia/Kolkata (IST). Configurable working hours, duration, and holiday rules enforced server-side.",
    layer: "platform",
  },
  {
    id: "transcripts",
    step: "C",
    label: "Transcripts & Summaries",
    shortRole: "Review & quality flags",
    icon: FileText,
    plainSummary:
      "Saves conversation transcripts alongside structured call summaries, end reasons, and optional English translations — preserving the caller's original wording.",
    whatHappens: [
      "Flags unexpected scripts or uncertain fragments without silently rewriting speech.",
      "Labels acoustic echo turns separately so the AI's own voice is not mistaken for the caller.",
      "Recording stays disabled by default and requires explicit consent.",
    ],
    techDetails:
      "Unicode-aware script classification (en, ta, hi, tanglish, hinglish, mixed, other, uncertain, unknown), similarity-based echo labelling, and post-call structured lead extraction with transcript evidence references.",
    layer: "platform",
  },
  {
    id: "analytics",
    step: "D",
    label: "Analytics & Cost Tracking",
    shortRole: "Usage & quality metrics",
    icon: BarChart3,
    plainSummary:
      "Monitors call outcomes, greeting latency, packet quality warnings, and estimated AI running costs — distinguishing complete provider usage from incomplete estimates.",
    whatHappens: [
      "Separates test/simulated calls from real business analytics.",
      "Tracks daily and monthly budget warnings and unknown-price entries.",
      "Never shows missing pricing as zero cost.",
    ],
    techDetails:
      "Captures audio/text/cached/thoughts modality metadata when reported by Vertex AI; explicitly flags audio-duration-only fallbacks as incomplete estimates with price_known tracking.",
    layer: "platform",
  },
  {
    id: "dashboard",
    step: "E",
    label: "Next.js Dashboard",
    shortRole: "Local web console",
    icon: LayoutDashboard,
    plainSummary:
      "A single business-friendly web interface for overview metrics, phone controls, contacts, sales pipeline, agent setup, knowledge base, simulation lab, and diagnostics.",
    whatHappens: [
      "7 permission-aware navigation groups with plain-language labels and page search.",
      "Technical settings stay tucked inside expandable Advanced sections.",
      "Runs locally on 127.0.0.1 in the current setup — not exposed as a public SaaS.",
    ],
    techDetails:
      "Next.js 15 App Router, React 19, TypeScript, and Tailwind CSS communicating with FastAPI over REST (/api/v1) and authenticated WebSockets (/ws/events).",
    layer: "platform",
  },
];

const ALL_NODES = [...CALL_PATH_NODES, ...PLATFORM_NODES];

export function PortfolioArchitecture() {
  const [selectedId, setSelectedId] = useState<string>("audiosocket");
  const [showTech, setShowTech] = useState<boolean>(false);

  const selected = ALL_NODES.find((n) => n.id === selectedId) ?? CALL_PATH_NODES[0];
  const SelectedIcon = selected.icon;

  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="border-t border-slate-200/80 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-700">
            System Architecture
          </p>
          <h2
            id="architecture-heading"
            className="mt-2.5 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
          >
            How a real phone call reaches the AI and dashboard
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Instead of running only in a browser chat box, SILIOAI bridges a real telephone landline
            into a real-time speech-to-speech AI engine and a local business backend. Select any
            component below to see what it does in plain language.
          </p>
        </div>

        {/* Truthful environment banner */}
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-200/90 bg-amber-50/70 px-4 py-3 text-sm text-amber-900">
          <Radio className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong>Current test setup:</strong> The telephone bridge was tested live on a single{" "}
            <span className="font-medium">BSNL FTTH landline</span>. The FastAPI backend, SQLite
            database, and Next.js dashboard run locally on one PC — this is{" "}
            <strong>not</strong> currently hosted as a public cloud service or used by paying
            customers.
          </p>
        </div>

        {/* Diagram container */}
        <div className="mt-10 rounded-2xl border border-slate-200 bg-[#F8F7F4] p-5 sm:p-8">
          <div className="mb-4 flex items-center justify-between gap-4">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
              Live Call Path (Two-way audio &amp; control)
            </span>
            <span className="hidden text-xs text-slate-500 sm:inline">
              Click any step to inspect
            </span>
          </div>

          {/* Primary horizontal flow on desktop, vertical stack on mobile */}
          <div
            role="group"
            aria-label="Primary call flow diagram"
            className="grid grid-cols-1 gap-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr] lg:items-stretch lg:gap-1.5"
          >
            {CALL_PATH_NODES.map((node, idx) => {
              const Icon = node.icon;
              const isSelected = selected.id === node.id;
              return (
                <React.Fragment key={node.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    aria-pressed={isSelected}
                    className={`group flex flex-row items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 lg:flex-col lg:items-start lg:justify-between lg:p-3.5 ${
                      isSelected
                        ? "border-teal-600 bg-teal-50/90 shadow-sm"
                        : "border-slate-200 bg-white hover:border-teal-400/80 hover:bg-teal-50/30"
                    }`}
                  >
                    <div className="flex items-center gap-2 lg:w-full lg:justify-between">
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                          isSelected
                            ? "bg-teal-700 text-white"
                            : "bg-slate-100 text-slate-700 group-hover:bg-teal-100 group-hover:text-teal-800"
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="hidden font-mono text-[11px] font-medium text-slate-400 lg:inline">
                        {node.step}
                      </span>
                    </div>
                    <div className="min-w-0 lg:mt-3">
                      <div className="text-sm font-semibold leading-tight text-slate-900">
                        {node.label}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500">{node.shortRole}</div>
                    </div>
                  </button>

                  {idx < CALL_PATH_NODES.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="flex items-center justify-center py-0.5 lg:py-0"
                    >
                      <ArrowDown className="h-4 w-4 text-teal-600 lg:hidden" />
                      <svg
                        className="hidden h-4 w-5 lg:block"
                        viewBox="0 0 20 16"
                        fill="none"
                      >
                        <path
                          d="M1 8H17"
                          stroke="#CBD5E1"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                        <path
                          d="M1 8H17"
                          stroke="#0F766E"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          className="silio-flow-line"
                        />
                        <path
                          d="M13 4L17.5 8L13 12"
                          stroke="#0F766E"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Connector from FastAPI Backend down to Business Platform layer */}
          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500">
              <ArrowDown className="h-3 w-3 text-teal-700" aria-hidden="true" />
              Backend connects to business platform
            </span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          {/* Platform layer */}
          <div
            role="group"
            aria-label="Connected business platform modules"
            className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5"
          >
            {PLATFORM_NODES.map((node) => {
              const Icon = node.icon;
              const isSelected = selected.id === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  aria-pressed={isSelected}
                  className={`flex items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 lg:flex-col lg:items-start ${
                    isSelected
                      ? "border-teal-600 bg-teal-50/90 shadow-sm"
                      : "border-slate-200 bg-white hover:border-teal-400/80 hover:bg-teal-50/30"
                  }`}
                >
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                      isSelected ? "bg-teal-700 text-white" : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold leading-tight text-slate-900">
                      {node.label}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-500">{node.shortRole}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Inspector Panel */}
          <div
            aria-live="polite"
            className="mt-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-700 text-white">
                  <SelectedIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-semibold text-slate-900">{selected.label}</h3>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600">
                      {selected.layer === "call_path"
                        ? `Step ${selected.step} · Call Path`
                        : `Module ${selected.step} · Business Layer`}
                    </span>
                  </div>
                  <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-600">
                    {selected.plainSummary}
                  </p>
                </div>
              </div>
            </div>

            <ul className="mt-4 grid gap-2.5 sm:grid-cols-3">
              {selected.whatHappens.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 rounded-lg bg-slate-50 px-3 py-2.5 text-xs leading-relaxed text-slate-700"
                >
                  <ArrowRight
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-700"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 border-t border-slate-100 pt-3">
              <button
                type="button"
                onClick={() => setShowTech((v) => !v)}
                aria-expanded={showTech}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-teal-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${showTech ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
                Technical details (SIP / Asterisk / AudioSocket)
              </button>
              {showTech && (
                <div className="mt-2.5 rounded-lg border border-slate-200 bg-slate-900 px-4 py-3 font-mono text-xs leading-relaxed text-slate-200">
                  {selected.techDetails}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
