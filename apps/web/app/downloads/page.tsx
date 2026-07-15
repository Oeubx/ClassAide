"use client";

import React, { useState, useEffect } from "react";
import {
  Monitor,
  Smartphone,
  Chrome,
  Download,
  Info,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  HelpCircle,
  Cpu,
  Laptop
} from "lucide-react";

type Platform = "windows" | "macos" | "extension" | "android" | "ios";

const INSTALL_GUIDES = [
  {
    id: "extension",
    title: "Manual Chrome/Brave Extension Setup (Developer Mode)",
    steps: [
      "Download the ClassAide Extension .zip package using the direct download button above.",
      "Unpack/extract the downloaded ZIP archive into a dedicated folder on your local drive.",
      "Open your browser and navigate to 'chrome://extensions/' (for Chrome) or 'brave://extensions/' (for Brave).",
      "Enable the 'Developer mode' toggle switch in the upper right corner of the extension management panel.",
      "Click the 'Load unpacked' button in the upper left corner.",
      "Select the folder where you extracted the ClassAide files. The extension will inject automatically into meeting tabs."
    ]
  },
  {
    id: "windows",
    title: "Windows Companion App Installation Guide",
    steps: [
      "Download the ClassAide Windows Installer (.msi) or the standalone executables (.exe).",
      "Double-click the .msi package to initialize the setup wizard.",
      "Follow the on-screen steps. Grant system permission if requested by Windows Defender (SmartScreen).",
      "Launch ClassAide from your Start Menu or system tray. Use 'Win + Shift + C' to toggle the active notes overlay during any lecture."
    ]
  },
  {
    id: "macos",
    title: "macOS Standalone DMG Installation Guide",
    steps: [
      "Download the matching .dmg file for your processor type (Apple Silicon M1/M2/M3/M4 vs. Intel Core).",
      "Double-click the downloaded DMG file to mount it in Finder.",
      "Drag and drop the ClassAide app icon into your Applications folder.",
      "On first launch, you may need to open System Settings > Privacy & Security to approve screen recording and accessibility inputs. ClassAide uses these inputs locally to render overlays over meeting windows."
    ]
  },
  {
    id: "android",
    title: "Android Sideloading (APK Installation)",
    steps: [
      "Download the direct Android package installer (.apk) using the APK link above.",
      "Transfer the file to your mobile device or open the link directly on your Android phone/tablet.",
      "Tap the downloaded APK file. Your device will request 'Install from unknown sources' permission. Approve the browser or file manager.",
      "Complete the installation. Once open, grant overlay permission so ClassAide can display real-time transcript notes over Zoom/Meet calls."
    ]
  }
];

export default function DownloadsPage() {
  const [detectedOS, setDetectedOS] = useState<Platform | "unknown">("unknown");
  const [osLabel, setOsLabel] = useState("");
  const [activeGuide, setActiveGuide] = useState<string | null>(null);

  useEffect(() => {
    const userAgent = window.navigator.userAgent.toLowerCase();
    const platform = window.navigator.platform.toLowerCase();

    if (userAgent.indexOf("win") !== -1) {
      setDetectedOS("windows");
      setOsLabel("Windows 10/11 Companion");
    } else if (userAgent.indexOf("mac") !== -1 && userAgent.indexOf("iphone") === -1 && userAgent.indexOf("ipad") === -1) {
      setDetectedOS("macos");
      setOsLabel("macOS standalones");
    } else if (userAgent.indexOf("android") !== -1) {
      setDetectedOS("android");
      setOsLabel("Android Application");
    } else if (userAgent.indexOf("iphone") !== -1 || userAgent.indexOf("ipad") !== -1) {
      setDetectedOS("ios");
      setOsLabel("iOS Application");
    } else {
      setDetectedOS("extension");
      setOsLabel("Chrome / Brave Web Extension");
    }
  }, []);

  const toggleGuide = (id: string) => {
    setActiveGuide(activeGuide === id ? null : id);
  };

  return (
    <div className="relative isolate overflow-hidden flex flex-col flex-1 py-16 sm:py-24">
      {/* Background Mesh */}
      <div className="absolute inset-x-0 top-0 -z-10 h-[500px] bg-[radial-gradient(ellipse_at_top,rgba(20,184,166,0.1),transparent_50%)]" />
      <div className="absolute top-[35%] left-[5%] -z-10 h-[300px] w-[300px] rounded-full bg-teal-500/5 blur-[120px]" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Download ClassAide Clients
          </h1>
          <p className="text-lg text-gray-400">
            Get the ClassAide client built for your environment. Run locally, securely, and privately.
          </p>

          {/* OS Detector Banner */}
          {detectedOS !== "unknown" && (
            <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-teal-500/35 bg-teal-500/5 p-4 text-left max-w-xl mx-auto">
              <Laptop className="h-6 w-6 text-teal-400 flex-shrink-0" />
              <div>
                <span className="text-xs text-teal-400 font-bold uppercase tracking-wider">Detected Operating System</span>
                <p className="text-sm font-semibold text-gray-200 mt-0.5">
                  We recommend installing the <span className="text-white font-bold">{osLabel}</span> client for your device.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Download Matrix Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 items-stretch">
          {/* Card 1: Web Extension */}
          <div className={`rounded-2xl border p-6 flex flex-col justify-between transition-all duration-300 relative overflow-hidden ${
            detectedOS === "extension" ? "bg-[#0b0f19] border-teal-500/40 glow-teal scale-[1.01]" : "bg-[#0b0f19]/40 border-gray-800"
          }`}>
            {detectedOS === "extension" && (
              <div className="absolute top-3 right-3 bg-teal-500/10 text-teal-400 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">Recommended</div>
            )}
            <div>
              <div className="h-10 w-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-6">
                <Chrome className="h-5 w-5 text-indigo-400" />
              </div>
              <h3 className="font-display text-xl font-bold text-white mb-2">Web Extension</h3>
              <p className="text-xs text-gray-400 leading-relaxed mb-6">
                Injects meeting overlays directly into web browsers. The ideal option for students joining sessions via Google Meet or Zoom Web clients.
              </p>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs text-gray-400 border-b border-gray-800 pb-2">
                  <span>Browser Compatibility</span>
                  <span className="text-gray-300">Chrome, Brave, Edge</span>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-400 border-b border-gray-800 pb-2">
                  <span>Manifest Model</span>
                  <span className="text-gray-300">Manifest V3</span>
                </div>
              </div>
            </div>
            <div className="mt-8">
              <button
                onClick={() => toggleGuide("extension")}
                className="w-full inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 to-teal-500 px-4 py-2.5 text-sm font-semibold text-white shadow-md hover:scale-[1.01] active:scale-[0.99] transition-all gap-1.5"
              >
                <Download className="h-4 w-4" />
                <span>Download Extension .zip</span>
              </button>
              <p className="text-[10px] text-gray-500 text-center mt-2">
                Chrome Web Store link coming soon.
              </p>
            </div>
          </div>

          {/* Card 2: Desktop Standalone */}
          <div className={`rounded-2xl border p-6 flex flex-col justify-between transition-all duration-300 relative overflow-hidden ${
            detectedOS === "windows" || detectedOS === "macos" ? "bg-[#0b0f19] border-teal-500/40 glow-teal scale-[1.01]" : "bg-[#0b0f19]/40 border-gray-800"
          }`}>
            {(detectedOS === "windows" || detectedOS === "macos") && (
              <div className="absolute top-3 right-3 bg-teal-500/10 text-teal-400 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">Recommended</div>
            )}
            <div>
              <div className="h-10 w-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-6">
                <Monitor className="h-5 w-5 text-indigo-400" />
              </div>
              <h3 className="font-display text-xl font-bold text-white mb-2">Desktop Applications</h3>
              <p className="text-xs text-gray-400 leading-relaxed mb-6">
                Runs as a standalone system-level companion app. Essential for instructors and students joining via desktop native zoom/teams apps.
              </p>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs text-gray-400 border-b border-gray-800 pb-2">
                  <span>Windows Installer</span>
                  <span className="text-gray-300 font-mono">.msi / .exe</span>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-400 border-b border-gray-800 pb-2">
                  <span>macOS Installer</span>
                  <span className="text-gray-300 font-mono">.dmg (Universal)</span>
                </div>
              </div>
            </div>
            <div className="mt-8 space-y-3">
              <button
                onClick={() => toggleGuide("windows")}
                className="w-full inline-flex items-center justify-center rounded-xl border border-gray-800 bg-[#090d16] hover:bg-gray-800/40 px-4 py-2.5 text-sm font-semibold text-gray-200 hover:text-white transition-all gap-1.5"
              >
                <Download className="h-4 w-4" />
                <span>Get Windows Setup</span>
              </button>
              <button
                onClick={() => toggleGuide("macos")}
                className="w-full inline-flex items-center justify-center rounded-xl border border-gray-800 bg-[#090d16] hover:bg-gray-800/40 px-4 py-2.5 text-sm font-semibold text-gray-200 hover:text-white transition-all gap-1.5"
              >
                <Cpu className="h-4 w-4" />
                <span>Get macOS Universal</span>
              </button>
            </div>
          </div>

          {/* Card 3: Mobile Apps */}
          <div className={`rounded-2xl border p-6 flex flex-col justify-between transition-all duration-300 relative overflow-hidden ${
            detectedOS === "android" || detectedOS === "ios" ? "bg-[#0b0f19] border-teal-500/40 glow-teal scale-[1.01]" : "bg-[#0b0f19]/40 border-gray-800"
          }`}>
            {(detectedOS === "android" || detectedOS === "ios") && (
              <div className="absolute top-3 right-3 bg-teal-500/10 text-teal-400 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">Recommended</div>
            )}
            <div>
              <div className="h-10 w-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-6">
                <Smartphone className="h-5 w-5 text-indigo-400" />
              </div>
              <h3 className="font-display text-xl font-bold text-white mb-2">Mobile Applications</h3>
              <p className="text-xs text-gray-400 leading-relaxed mb-6">
                Optimized layouts for phones and tablets. Incorporates native haptic flags and overlay floating widgets on top of mobile meetings.
              </p>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs text-gray-400 border-b border-gray-800 pb-2">
                  <span>Android Package</span>
                  <span className="text-gray-300 font-mono">.apk / Play Store</span>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-400 border-b border-gray-800 pb-2">
                  <span>iOS Package</span>
                  <span className="text-gray-300">App Store Link</span>
                </div>
              </div>
            </div>
            <div className="mt-8 space-y-3">
              <button
                onClick={() => toggleGuide("android")}
                className="w-full inline-flex items-center justify-center rounded-xl border border-gray-800 bg-[#090d16] hover:bg-gray-800/40 px-4 py-2.5 text-sm font-semibold text-gray-200 hover:text-white transition-all gap-1.5"
              >
                <Download className="h-4 w-4" />
                <span>Android APK Download</span>
              </button>
              <div className="rounded-xl border border-gray-800/60 bg-gray-950/20 px-3 py-2 text-[10px] text-gray-500 flex items-center gap-1.5">
                <AlertCircle className="h-3.5 w-3.5 text-gray-600 flex-shrink-0" />
                <span>iOS App Store link requires active developer certificate indexing.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Step-by-Step Installation Guides Section */}
        <div className="border-t border-gray-800/40 pt-16">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white text-center mb-4">
            Installation & Setup Guides
          </h2>
          <p className="text-sm text-gray-400 text-center mb-12">
            Click on any guide below to expand and view the step-by-step instructions.
          </p>

          <div className="space-y-4 max-w-4xl mx-auto">
            {INSTALL_GUIDES.map((guide) => {
              const isOpen = activeGuide === guide.id;
              return (
                <div
                  key={guide.id}
                  className="rounded-2xl border border-gray-800 bg-[#0b0f19]/25 overflow-hidden transition-all"
                >
                  <button
                    onClick={() => toggleGuide(guide.id)}
                    className="w-full flex items-center justify-between p-5 text-left font-semibold text-white hover:bg-gray-900/10 transition-colors"
                  >
                    <span>{guide.title}</span>
                    {isOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                  </button>
                  {isOpen && (
                    <div className="p-5 border-t border-gray-800/60 bg-gray-950/20">
                      <ol className="list-decimal pl-5 space-y-3.5">
                        {guide.steps.map((step, idx) => (
                          <li key={idx} className="text-sm text-gray-300 leading-relaxed pl-1">
                            {step}
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
