"use client";

import React, { useState } from "react";
import {
  ShieldAlert,
  Eye,
  Key,
  Database,
  Users,
  Compass,
  ArrowRight,
  Sparkles,
  MapPin,
  CheckCircle2,
  GitCommit
} from "lucide-react";

const ROADMAP_STEPS = [
  {
    phase: "Phase 1: Core Systems (Current)",
    title: "Local-First Foundation",
    description: "Speech-to-Text routing, IndexedDB local storage adapters, and basic Manifest V3 injection frameworks for Chrome & Brave.",
    status: "completed"
  },
  {
    phase: "Phase 2: Platform Compilation",
    title: "Tauri & Capacitor Shells",
    description: "Compiling the React bundle inside Rust (Tauri) for Standalone Windows/macOS and mobile WebView wrappers (Capacitor).",
    status: "active"
  },
  {
    phase: "Phase 3: Integrations",
    title: "LMS Integrations",
    description: "Building synchronization filters to automatically push session reports to Canvas, Blackboard, Google Classroom, and Moodle.",
    status: "upcoming"
  },
  {
    phase: "Phase 4: Smart Study Aids",
    title: "AI revision generators",
    description: "Generating local-first flashcards, summaries, revision schedules, and personalized self-quizzes from transcript logs.",
    status: "upcoming"
  },
  {
    phase: "Phase 5: Accessibility",
    title: "Voice Cloning & Translation",
    description: "Multilingual transcription, live translation overlays, and custom voice synthesis overrides for non-verbal student recitation.",
    status: "upcoming"
  }
];

export default function AboutPage() {
  const [selectedRoadmapStep, setSelectedRoadmapStep] = useState<number | null>(null);

  return (
    <div className="relative isolate overflow-hidden flex flex-col flex-1 py-16 sm:py-24">
      {/* Background Mesh */}
      <div className="absolute inset-x-0 top-0 -z-10 h-[500px] bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.1),transparent_50%)]" />
      <div className="absolute top-[40%] right-[5%] -z-10 h-[250px] w-[250px] rounded-full bg-indigo-500/5 blur-[100px]" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Our Philosophy & Mission
          </h1>
          <p className="text-lg text-gray-400 leading-relaxed">
            ClassAide was born out of a desire to create a healthier, more focused virtual learning environment without resorting to invasive surveillance.
          </p>
        </div>

        {/* Our Mission Card */}
        <div className="rounded-2xl border border-gray-800 bg-[#0b0f19]/40 p-8 mb-16 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 h-32 w-32 bg-indigo-500/5 blur-3xl rounded-full" />
          <h2 className="font-display text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <Compass className="h-6 w-6 text-indigo-400" />
            Our Mission
          </h2>
          <p className="text-gray-300 leading-relaxed text-base">
            In synchronous online learning, students face high cognitive load—trying to listen, take notes, and participate simultaneously while battling domestic distractions. Teachers, on the other hand, lecture into silent black grids, completely blind to student focus.
          </p>
          <p className="mt-4 text-gray-300 leading-relaxed text-base">
            ClassAide resolves this friction by introducing an intelligent local assistant that transcribes, summaries, and helps query the lecture on demand. Importantly, it does this while respecting student privacy and promoting academic honesty.
          </p>
        </div>

        {/* Privacy-First Manifesto Grid */}
        <div className="mb-20">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white text-center mb-10">
            Privacy-First Commitment
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-2xl border border-gray-800/80 bg-gray-950/20 p-6 flex gap-4">
              <div className="h-10 w-10 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center flex-shrink-0">
                <Database className="h-5 w-5 text-teal-400" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">Local-First Storage</h3>
                <p className="mt-2 text-sm text-gray-400 leading-relaxed">
                  Your lecture data, transcripts, and event logs are kept on your machine inside IndexedDB or local file sandboxes. We never host remote databases that store your class records.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-800/80 bg-gray-950/20 p-6 flex gap-4">
              <div className="h-10 w-10 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center flex-shrink-0">
                <Eye className="h-5 w-5 text-teal-400" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">No Video Surveillance</h3>
                <p className="mt-2 text-sm text-gray-400 leading-relaxed">
                  We refuse to perform webcam eye-tracking, room scans, or facial detection. Our attention indicator measures simple window focus and idle states locally.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-800/80 bg-gray-950/20 p-6 flex gap-4">
              <div className="h-10 w-10 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center flex-shrink-0">
                <Key className="h-5 w-5 text-teal-400" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">Zero Keystroke Logging</h3>
                <p className="mt-2 text-sm text-gray-400 leading-relaxed">
                  We check if key events occur (e.g. checking if you typed inside a chat window to reset your idle timer) but we never record what letters or sentences you type.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-800/80 bg-gray-950/20 p-6 flex gap-4">
              <div className="h-10 w-10 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center flex-shrink-0">
                <ShieldAlert className="h-5 w-5 text-teal-400" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">Not an Auto-Pilot</h3>
                <p className="mt-2 text-sm text-gray-400 leading-relaxed">
                  ClassAide is an assistant, not an automated proxy to encourage skipping classes. It compiles study aids and flags naming events so you remain an active, engaged learner.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Roadmap Timeline */}
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white text-center mb-2">
            Project Roadmap
          </h2>
          <p className="text-sm text-gray-400 text-center mb-12">
            Hover or click over any roadmap item to expand its timeline details.
          </p>

          <div className="relative border-l border-gray-800 ml-4 md:ml-32 space-y-8">
            {ROADMAP_STEPS.map((step, idx) => {
              const isActive = step.status === "active";
              const isCompleted = step.status === "completed";
              const isExpanded = selectedRoadmapStep === idx;

              return (
                <div
                  key={idx}
                  className="relative pl-6 md:pl-8 group cursor-pointer"
                  onMouseEnter={() => setSelectedRoadmapStep(idx)}
                  onMouseLeave={() => setSelectedRoadmapStep(null)}
                  onClick={() => setSelectedRoadmapStep(isExpanded ? null : idx)}
                >
                  {/* Timeline bullet icon */}
                  <div
                    className={`absolute -left-3 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border transition-all ${
                      isCompleted
                        ? "bg-indigo-600 border-indigo-600 text-white"
                        : isActive
                        ? "bg-teal-500 border-teal-500 text-white animate-pulse"
                        : "bg-gray-900 border-gray-800 text-gray-500"
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : (
                      <GitCommit className="h-3.5 w-3.5" />
                    )}
                  </div>

                  {/* Content Container */}
                  <div
                    className={`rounded-xl border p-5 transition-all duration-300 ${
                      isExpanded
                        ? "bg-[#0b0f19] border-indigo-500/40 shadow-lg"
                        : "bg-[#0b0f19]/30 border-gray-800/60 group-hover:bg-[#0b0f19]/50 group-hover:border-gray-700"
                    }`}
                  >
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider ${
                        isCompleted
                          ? "text-indigo-400"
                          : isActive
                          ? "text-teal-400"
                          : "text-gray-500"
                      }`}
                    >
                      {step.phase}
                    </span>
                    <h3 className="font-display text-lg font-bold text-white mt-1">
                      {step.title}
                    </h3>
                    <p
                      className={`mt-2 text-sm text-gray-400 leading-relaxed overflow-hidden transition-all duration-300 ${
                        isExpanded ? "max-h-40 opacity-100" : "max-h-0 md:max-h-12 opacity-85"
                      }`}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
