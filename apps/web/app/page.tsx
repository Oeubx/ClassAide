"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  BookOpen,
  ArrowRight,
  Search,
  Sparkles,
  Shield,
  Bell,
  Volume2,
  Activity,
  Wifi,
  Check,
  MessageSquare,
  Send,
  HelpCircle,
  Clock,
  Sparkle
} from "lucide-react";

// Mock lecture script sentences
const LECTURE_TRANSCRIPT = [
  { id: 1, speaker: "Professor Sarah", text: "Good morning everyone. Today we are exploring Newton's Laws of Motion, focusing on the First Law.", time: "10:02 AM" },
  { id: 2, speaker: "Professor Sarah", text: "The First Law, also known as the Law of Inertia, states that an object at rest stays at rest, and an object in motion stays in motion at a constant velocity unless acted upon by an external net force.", time: "10:04 AM" },
  { id: 3, speaker: "Professor Sarah", text: "In other words, matter resists changes in its motion. An important assignment reminder: your lab reports on friction must be submitted in the local directory by next Friday, July 24th at 5:00 PM.", time: "10:07 AM" },
  { id: 4, speaker: "Professor Sarah", text: "Let's check if there are any immediate questions on inertia before we write down the mathematical equations for the Second Law.", time: "10:10 AM" }
];

// Presets for the RAG Demo
const PRESET_QUERIES = [
  {
    q: "Explain Newton's First Law.",
    a: "Newton's First Law (Law of Inertia) states that an object will remain at rest or continue to move at a constant velocity unless an external force acts on it. Essentially, objects resist changes to their current state of motion.",
    source: "Newton's First Law, also known as the Law of Inertia, states that an object at rest stays at rest...",
    sourceId: 2,
    type: "local"
  },
  {
    q: "What is the lab report deadline?",
    a: "The lab reports on friction must be submitted by next Friday, July 24th at 5:00 PM in your local workspace directory.",
    source: "...your lab reports on friction must be submitted in the local directory by next Friday, July 24th at 5:00 PM.",
    sourceId: 3,
    type: "local"
  },
  {
    q: "How does gravity affect inertia on Mars?",
    a: "Mars has about 38% of Earth's gravity. While inertia itself depends solely on mass (which remains constant everywhere), the gravitational force opposing motion is lower. An object launched on Mars will retain its inertia, but decelerate slower vertically due to gravity, though horizontal inertia behaves identically to Earth (ignoring atmospheric drag).",
    source: "Not found in local lecture notes. Triggered local-first secure Web Search API.",
    sourceId: null,
    type: "web"
  }
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<"student" | "instructor">("student");
  const [demoQuery, setDemoQuery] = useState("");
  const [demoResponse, setDemoResponse] = useState<typeof PRESET_QUERIES[0] | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [liveNoteText, setLiveNoteText] = useState(
    "💡 Friction lab reports due next Friday, July 24 @ 5:00 PM.\n📌 Inertia = resistance of matter to change in motion."
  );

  const handleQuery = (queryText: string) => {
    setIsTyping(true);
    setDemoResponse(null);

    // Find if we have a preset matching
    const matchingPreset = PRESET_QUERIES.find(
      (p) => p.q.toLowerCase().includes(queryText.toLowerCase()) || queryText.toLowerCase().includes(p.q.toLowerCase())
    );

    setTimeout(() => {
      setIsTyping(false);
      if (matchingPreset) {
        setDemoResponse(matchingPreset);
      } else {
        setDemoResponse({
          q: queryText,
          a: `Based on your local transcript, I couldn't find a direct answer. Let's trigger a local web search. Here is a simulated answer: "Inertia is proportional to an object's mass. More mass equals more resistance to acceleration."`,
          source: "No exact match in transcript. Web fallback triggered.",
          sourceId: null,
          type: "web"
        });
      }
    }, 1200);
  };

  return (
    <div className="relative isolate overflow-hidden flex flex-col flex-1">
      {/* Background Mesh Gradient */}
      <div className="absolute inset-x-0 top-0 -z-10 h-[600px] bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.15),transparent_50%)]" />
      <div className="absolute top-[30%] left-[10%] -z-10 h-[300px] w-[300px] rounded-full bg-teal-500/5 blur-[120px]" />
      <div className="absolute top-[50%] right-[10%] -z-10 h-[350px] w-[350px] rounded-full bg-indigo-500/5 blur-[120px]" />

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-24 lg:px-8 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/5 px-4 py-1.5 text-xs sm:text-sm text-indigo-300 font-medium animate-pulse mb-6">
          <Sparkles className="h-4 w-4" />
          <span>Local-first & Privacy-focused Classroom Companion</span>
        </div>
        
        <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-white max-w-4xl leading-[1.1] sm:leading-[1.1]">
          Your Intelligent AI <br />
          <span className="bg-gradient-to-r from-indigo-400 via-indigo-200 to-teal-300 bg-clip-text text-transparent">
            Classroom Companion
          </span>
        </h1>
        
        <p className="mt-6 text-lg sm:text-xl text-gray-400 max-w-2xl leading-relaxed">
          ClassAide enhances virtual lectures in real-time. Students stay focused with live interactive notes and local RAG, while instructors gain privacy-safe engagement metrics.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
          <Link
            href="/downloads"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 to-teal-500 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-indigo-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 gap-2 group"
          >
            <span>Get ClassAide</span>
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href="#interactive-demo"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl border border-gray-800 bg-[#090d16]/80 hover:bg-gray-800/40 px-6 py-3.5 text-base font-semibold text-gray-200 hover:text-white transition-all duration-200"
          >
            Try Online Demo
          </a>
        </div>

        {/* Hero Graphic - Stylized App Mockup */}
        <div className="mt-16 w-full max-w-5xl rounded-2xl border border-gray-800/60 bg-[#0b0f19]/60 p-2 backdrop-blur-sm shadow-2xl shadow-indigo-950/20 glow-indigo">
          <div className="rounded-xl border border-gray-800/40 bg-[#060910] overflow-hidden">
            {/* Window bar */}
            <div className="flex items-center justify-between bg-gray-900/65 px-4 py-3 border-b border-gray-800/40">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-red-500/80" />
                <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
                <div className="h-3 w-3 rounded-full bg-green-500/80" />
                <span className="text-xs text-gray-500 ml-2 font-mono">zoom_lecture_physics_101.mp4</span>
              </div>
              <div className="flex h-5 w-32 items-center justify-center rounded bg-gray-800/40 text-[10px] font-medium text-gray-400">
                🔴 ClassAide Connected
              </div>
            </div>
            
            {/* Mock Zoom content + Injected ClassAide Overlay */}
            <div className="grid grid-cols-1 lg:grid-cols-3 aspect-video">
              {/* Lecture video feed */}
              <div className="lg:col-span-2 bg-[#090b11] p-6 relative flex flex-col justify-between border-r border-gray-800/40">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.03),transparent)]" />
                
                {/* Professor box */}
                <div className="flex-1 flex flex-col items-center justify-center border border-gray-800/20 rounded-xl bg-gray-900/35 p-6 backdrop-blur-sm relative">
                  <div className="h-20 w-20 rounded-full bg-gradient-to-tr from-indigo-500 to-indigo-700 flex items-center justify-center text-white text-3xl font-display font-semibold mb-4 shadow-lg shadow-indigo-500/20">
                    PS
                  </div>
                  <h3 className="text-sm font-semibold text-gray-200">Professor Sarah (Lecturer)</h3>
                  <p className="text-xs text-gray-500 mt-1">Sharing Screen: Laws of Motion</p>
                  
                  {/* Waveform graphic simulating voice */}
                  <div className="flex items-center gap-1 mt-6 h-6">
                    <span className="w-1 bg-indigo-500 rounded animate-bounce h-2" style={{ animationDelay: "0.1s" }} />
                    <span className="w-1 bg-indigo-400 rounded animate-bounce h-5" style={{ animationDelay: "0.3s" }} />
                    <span className="w-1 bg-indigo-500 rounded animate-bounce h-3" style={{ animationDelay: "0.5s" }} />
                    <span className="w-1 bg-teal-400 rounded animate-bounce h-6" style={{ animationDelay: "0.2s" }} />
                    <span className="w-1 bg-teal-500 rounded animate-bounce h-4" style={{ animationDelay: "0.4s" }} />
                  </div>
                </div>

                {/* Local Transcript Wave Overlay */}
                <div className="mt-4 border border-indigo-500/30 rounded-xl bg-[#090d16]/90 p-4 shadow-xl">
                  <div className="flex items-center justify-between text-xs text-indigo-400 font-semibold mb-2">
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-indigo-500 animate-ping" />
                      ClassAide Live Audio Capture
                    </span>
                    <span className="text-[10px] text-gray-500">99.8% Transcription Confidence</span>
                  </div>
                  <p className="text-sm text-gray-300 italic">
                    "...lab reports on friction must be submitted in the local directory by next Friday, July 24th..."
                  </p>
                </div>
              </div>

              {/* Injected Widget Panel (Next.js components) */}
              <div className="bg-[#0b0f19] p-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-gray-800/60">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-indigo-400" />
                      <span className="text-xs font-bold text-gray-200">ClassAide Overlay</span>
                    </div>
                    <span className="rounded bg-indigo-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-400">
                      RAG Active
                    </span>
                  </div>

                  {/* Summary / Notes list */}
                  <div className="mt-4 space-y-3">
                    <div className="rounded-lg bg-gray-900/50 border border-gray-800/40 p-3">
                      <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Interactive Notes</h4>
                      <p className="text-xs text-gray-300 whitespace-pre-line leading-relaxed">
                        💡 lab reports due next Friday, July 24 @ 5:00 PM.
                        📌 Inertia = resistance to state changes.
                      </p>
                    </div>

                    <div className="rounded-lg bg-gray-900/50 border border-gray-800/40 p-3">
                      <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Attention Trigger</h4>
                      <div className="flex items-center gap-2 text-xs text-amber-300 bg-amber-500/5 border border-amber-500/20 rounded p-1.5">
                        <Bell className="h-3.5 w-3.5 flex-shrink-0" />
                        <span>Deadline Mentioned (Lab Report)</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mock quick question entry */}
                <div className="mt-4">
                  <div className="flex items-center gap-2 border border-gray-800 bg-[#060910] rounded-xl px-3 py-2 text-xs">
                    <Search className="h-3.5 w-3.5 text-gray-500" />
                    <input
                      type="text"
                      placeholder="Ask notes about lab report..."
                      className="bg-transparent border-none outline-none text-gray-300 placeholder-gray-600 flex-1"
                      disabled
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dual Audience Showcase */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Dual Audience Design
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-400">
            One powerful core codebase optimized for two different classroom perspectives.
          </p>

          {/* Toggle Tabs */}
          <div className="mt-8 inline-flex rounded-xl bg-gray-950 p-1 border border-gray-800/40">
            <button
              onClick={() => setActiveTab("student")}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                activeTab === "student" ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/10" : "text-gray-400 hover:text-gray-200"
              }`}
            >
              For Students
            </button>
            <button
              onClick={() => setActiveTab("instructor")}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                activeTab === "instructor" ? "bg-teal-500 text-white shadow-md shadow-teal-500/10" : "text-gray-400 hover:text-gray-200"
              }`}
            >
              For Instructors
            </button>
          </div>
        </div>

        {/* Feature Grid based on Active Tab */}
        {activeTab === "student" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Student Feature 1 */}
            <div className="group rounded-2xl border border-gray-800 bg-[#0b0f19]/40 p-8 hover:border-indigo-500/45 transition-all duration-300 shadow-xl glow-indigo">
              <div className="h-12 w-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-6">
                <BookOpen className="h-6 w-6 text-indigo-400" />
              </div>
              <h3 className="font-display text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">
                Interactive Notes Overlay
              </h3>
              <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                Stay updated via a semi-transparent widget directly on top of Zoom or Google Meet. Read real-time transcription and structured summaries, search past context, or manually edit summaries as the lecture flows.
              </p>
            </div>

            {/* Student Feature 2 */}
            <div className="group rounded-2xl border border-gray-800 bg-[#0b0f19]/40 p-8 hover:border-indigo-500/45 transition-all duration-300 shadow-xl glow-indigo">
              <div className="h-12 w-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-6">
                <Sparkles className="h-6 w-6 text-indigo-400" />
              </div>
              <h3 className="font-display text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">
                Smart QA Engine (RAG)
              </h3>
              <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                Missed a sentence? Query the locally stored transcript to find answers immediately. If the question goes beyond local transcript contexts, ClassAide securely triggers a private web search fallback.
              </p>
            </div>

            {/* Student Feature 3 */}
            <div className="group rounded-2xl border border-gray-800 bg-[#0b0f19]/40 p-8 hover:border-indigo-500/45 transition-all duration-300 shadow-xl glow-indigo">
              <div className="h-12 w-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-6">
                <Bell className="h-6 w-6 text-indigo-400" />
              </div>
              <h3 className="font-display text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">
                Smart Attention Alerts
              </h3>
              <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                Configure notifications that suit your setup. ClassAide can notify you via custom sounds, push notifications, screen flashes, or device vibrations if your name is mentioned or attendance checks occur.
              </p>
            </div>

            {/* Student Feature 4 */}
            <div className="group rounded-2xl border border-gray-800 bg-[#0b0f19]/40 p-8 hover:border-indigo-500/45 transition-all duration-300 shadow-xl glow-indigo">
              <div className="h-12 w-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-6">
                <Volume2 className="h-6 w-6 text-indigo-400" />
              </div>
              <h3 className="font-display text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">
                Text-to-Speech (TTS) Recitation
              </h3>
              <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                Participate in class verbally without microphone setups or anxiety. Pre-type responses and have the ClassAide local speaker synthesis recite your remarks directly into the meeting stream.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Instructor Feature 1 */}
            <div className="group rounded-2xl border border-gray-800 bg-[#0b0f19]/40 p-8 hover:border-teal-500/45 transition-all duration-300 shadow-xl glow-teal">
              <div className="h-12 w-12 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center mb-6">
                <Activity className="h-6 w-6 text-teal-400" />
              </div>
              <h3 className="font-display text-xl font-bold text-white group-hover:text-teal-400 transition-colors">
                Participant Activity Tracking
              </h3>
              <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                Understand classroom dynamics via a non-intrusive activity queue. Track microphone toggle frequencies, text chatboxes, hand raise sequences, and basic idle/AFK states.
              </p>
            </div>

            {/* Instructor Feature 2 */}
            <div className="group rounded-2xl border border-gray-800 bg-[#0b0f19]/40 p-8 hover:border-teal-500/45 transition-all duration-300 shadow-xl glow-teal">
              <div className="h-12 w-12 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center mb-6">
                <Wifi className="h-6 w-6 text-teal-400" />
              </div>
              <h3 className="font-display text-xl font-bold text-white group-hover:text-teal-400 transition-colors">
                Connection Latency Monitor
              </h3>
              <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                Differentiate between disengaged students and technical errors. Real-time RTT measurements and lag indicators flag unstable connections and packet loss for specific attendees.
              </p>
            </div>

            {/* Instructor Feature 3 */}
            <div className="group rounded-2xl border border-gray-800 bg-[#0b0f19]/40 p-8 hover:border-teal-500/45 transition-all duration-300 shadow-xl glow-teal">
              <div className="h-12 w-12 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center mb-6">
                <Shield className="h-6 w-6 text-teal-400" />
              </div>
              <h3 className="font-display text-xl font-bold text-white group-hover:text-teal-400 transition-colors">
                Classroom Analytics Dashboard
              </h3>
              <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                Examine aggregate metrics through clean engagement plots and latency grids. Export summaries detailing arrival/departure times, mic activations, and AFK flag durations.
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Live Interactive RAG Demo Section */}
      <section id="interactive-demo" className="border-t border-gray-800/40 bg-[#060910] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Try Local RAG Live
            </h2>
            <p className="mt-4 text-base sm:text-lg text-gray-400">
              Type or select a question below to see how ClassAide extracts answers from the active lecture transcript.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left side: Live Lecture Transcript */}
            <div className="lg:col-span-5 rounded-2xl border border-gray-800 bg-[#0b0f19]/40 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 border-b border-gray-800 pb-4 mb-4">
                  <Clock className="h-4.5 w-4.5 text-gray-500" />
                  <h3 className="text-sm font-semibold text-gray-200">Active Lecture Transcript</h3>
                </div>
                <div className="space-y-4">
                  {LECTURE_TRANSCRIPT.map((line) => {
                    const isHighlighted = demoResponse && demoResponse.sourceId === line.id;
                    return (
                      <div
                        key={line.id}
                        className={`rounded-xl p-3 border transition-all duration-300 ${
                          isHighlighted
                            ? "bg-indigo-500/10 border-indigo-500/45 scale-[1.01] shadow-md shadow-indigo-500/5"
                            : "bg-gray-900/30 border-gray-800/50"
                        }`}
                      >
                        <div className="flex items-center justify-between text-[10px] text-gray-500 mb-1">
                          <span className="font-semibold text-gray-400">{line.speaker}</span>
                          <span>{line.time}</span>
                        </div>
                        <p className={`text-xs sm:text-sm ${isHighlighted ? "text-indigo-200" : "text-gray-300"}`}>
                          {line.text}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-800/60">
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Preset Questions</h4>
                <div className="flex flex-wrap gap-2">
                  {PRESET_QUERIES.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setDemoQuery(q.q);
                        handleQuery(q.q);
                      }}
                      className="rounded-lg border border-gray-800 bg-gray-950/40 hover:bg-gray-800/50 hover:border-gray-700 px-3 py-1.5 text-xs text-gray-300 hover:text-white transition-all"
                    >
                      {q.q}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right side: Mock RAG Interface */}
            <div className="lg:col-span-7 rounded-2xl border border-gray-800 bg-[#090d16]/75 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-gray-800 pb-4 mb-4">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4.5 w-4.5 text-indigo-400" />
                    <h3 className="text-sm font-semibold text-gray-200">ClassAide Assistant</h3>
                  </div>
                  <span className="rounded bg-indigo-500/10 px-2 py-0.5 text-[10px] font-semibold text-indigo-400 uppercase">
                    RAG Engine
                  </span>
                </div>

                <div className="space-y-4 min-h-[220px] flex flex-col justify-center">
                  {!isTyping && !demoResponse && (
                    <div className="text-center py-8">
                      <HelpCircle className="h-10 w-10 text-gray-600 mx-auto mb-3" />
                      <p className="text-sm text-gray-500">
                        Ask a question about Newton's laws or the lab report deadline.
                      </p>
                    </div>
                  )}

                  {isTyping && (
                    <div className="flex flex-col items-center justify-center py-8 gap-3">
                      <div className="h-6 w-6 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" />
                      <p className="text-xs text-gray-500 font-mono">Indexing transcript & running local search...</p>
                    </div>
                  )}

                  {!isTyping && demoResponse && (
                    <div className="space-y-4">
                      {/* Answer box */}
                      <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-4">
                        <div className="flex items-center gap-1 text-xs text-indigo-400 font-semibold mb-2">
                          <Sparkle className="h-3.5 w-3.5" />
                          <span>Generated Answer</span>
                        </div>
                        <p className="text-sm text-gray-200 leading-relaxed">{demoResponse.a}</p>
                      </div>

                      {/* Source attribution box */}
                      <div className="rounded-xl border border-gray-800 bg-gray-900/40 p-4">
                        <div className="flex items-center justify-between text-xs mb-2">
                          <span className="text-gray-400 font-semibold">RAG Source Attribution</span>
                          <span
                            className={`rounded px-1.5 py-0.5 text-[9px] font-semibold uppercase ${
                              demoResponse.type === "local"
                                ? "bg-green-500/10 text-green-400"
                                : "bg-teal-500/10 text-teal-400"
                            }`}
                          >
                            {demoResponse.type === "local" ? "Local Index" : "Web Fallback"}
                          </span>
                        </div>
                        <p className="text-xs text-gray-400 italic">"{demoResponse.source}"</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Chat Input */}
              <div className="mt-6 border-t border-gray-800/60 pt-4">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (demoQuery.trim()) {
                      handleQuery(demoQuery);
                    }
                  }}
                  className="flex items-center gap-3 bg-gray-950/80 border border-gray-800 rounded-xl px-4 py-2.5"
                >
                  <input
                    type="text"
                    value={demoQuery}
                    onChange={(e) => setDemoQuery(e.target.value)}
                    placeholder="Type custom question (e.g., Explain Newton's laws)..."
                    className="bg-transparent border-none outline-none text-sm text-gray-200 placeholder-gray-600 flex-1"
                  />
                  <button
                    type="submit"
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Privacy Trust Banner */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 text-center">
        <div className="rounded-2xl border border-gray-800 bg-gradient-to-tr from-[#0b0f19]/80 to-[#070b13]/80 p-8 sm:p-12 relative overflow-hidden flex flex-col items-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(20,184,166,0.04),transparent)]" />
          <div className="h-12 w-12 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center mb-6">
            <Shield className="h-6 w-6 text-teal-400" />
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
            Academic Integrity & Absolute Privacy
          </h2>
          <p className="mt-4 text-sm sm:text-base text-gray-400 max-w-2xl leading-relaxed">
            ClassAide is not a proxy to skip lectures. It operates entirely local-first. We do not record video feeds, track raw keystrokes, or upload transcripts to central databases. All data remains in your local sandbox.
          </p>
          <div className="mt-8 flex gap-4 text-sm font-semibold text-teal-400">
            <Link href="/about" className="hover:underline flex items-center gap-1.5">
              <span>Read our Privacy Manifesto</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
