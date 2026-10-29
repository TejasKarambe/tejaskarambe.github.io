import React, { useState } from "react";
import {
  Mail,
  Copy,
  Check,
  Send,
  Github,
  Linkedin,
  Sparkles,
  Loader2,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
} from "lucide-react";
import { profile } from "../data/profileData";
import { setCookie, getCookie } from "../lib/cookies";
import { playClickSound, playSuccessSound, playBeepSound } from "../lib/sound";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState(() => getCookie("visitorName", ""));
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle"); // "idle" | "sending" | "success" | "error"
  const [errorMessage, setErrorMessage] = useState("");

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    playSuccessSound();
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    playClickSound();

    if (!message.trim() || !senderEmail.trim()) {
      setStatus("error");
      setErrorMessage("Please provide both your email address and a message.");
      return;
    }

    // Save visitor name to cookie
    if (senderName.trim()) {
      setCookie("visitorName", senderName.trim(), 90);
    }

    setStatus("sending");
    setErrorMessage("");

    try {
      // Direct in-page AJAX submission without redirecting or opening new tabs/windows
      const endpoint = `https://formsubmit.co/ajax/${profile.email}`;
      const payload = {
        name: senderName.trim() || "Portfolio Visitor",
        email: senderEmail.trim(),
        subject: subject.trim() || "Full-Stack Role / Project Inquiry",
        message: message.trim(),
        _subject: `[Portfolio Inquiry] ${subject.trim() || "New Message"} from ${senderName.trim() || "Visitor"}`,
        _template: "table",
        _captcha: "false",
      };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok && (data.success === "true" || data.success === true)) {
        setStatus("success");
        playSuccessSound();
        setMessage("");
        setSubject("");
      } else {
        throw new Error(data.message || "Failed to deliver message");
      }
    } catch (err) {
      console.warn("Direct dispatch error:", err);
      // Fallback: If network issue or CORS on external endpoint, notify visitor
      setStatus("error");
      setErrorMessage(
        "Direct dispatch could not connect. You can copy Tejas's email above or copy your message below to send via your preferred client."
      );
      playBeepSound(260, 0.1);
    }
  };

  const handleCopyDraft = () => {
    const draft = `From: ${senderName} (${senderEmail})\nSubject: ${subject}\n\n${message}`;
    navigator.clipboard.writeText(draft);
    setCopied(true);
    playSuccessSound();
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-20 px-4 max-w-4xl mx-auto scroll-mt-20">
      <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-[#0F142D] to-[#070914] p-6 sm:p-10 shadow-2xl backdrop-blur-2xl relative overflow-hidden">
        {/* Glow behind */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 bg-violet-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="text-center max-w-xl mx-auto mb-8 relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs text-cyan-200 mb-3 font-mono">
            <Sparkles className="h-3.5 w-3.5" /> Let's Connect
          </div>
          <h2 className="section-title text-center">
            Ready to Build Something Remarkable?
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-muted">
            Open to full-stack engineering roles, technical consultations, and high-impact ERP collaborations.
            Send a direct message below without leaving this page.
          </p>
        </div>

        {/* Quick Email & Socials Row */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8 relative z-10">
          <div className="flex items-center gap-2 rounded-2xl bg-white/[0.05] border border-white/10 px-4 py-2 text-xs">
            <Mail className="h-4 w-4 text-cyan-glow" />
            <span className="font-mono text-white select-all">{profile.email}</span>
            <button
              onClick={handleCopyEmail}
              className="ml-2 rounded-lg bg-white/10 p-1.5 hover:bg-cyan-glow hover:text-slate-950 transition-colors"
              title="Copy email to clipboard"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            </button>
          </div>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            onClick={() => playClickSound()}
            className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-2 text-xs text-white hover:bg-white/10 transition-colors"
          >
            <Linkedin className="h-4 w-4 text-blue-400" /> LinkedIn Profile
          </a>

          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            onClick={() => playClickSound()}
            className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-2 text-xs text-white hover:bg-white/10 transition-colors"
          >
            <Github className="h-4 w-4 text-slate-200" /> GitHub Repos
          </a>
        </div>

        {/* In-Page Direct Dispatch Form */}
        {status === "success" ? (
          <div className="max-w-lg mx-auto relative z-10 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center space-y-3 animate-fade-in">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h3 className="text-base font-bold text-white">Message Transmitted Directly!</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Your inquiry has been delivered directly to <span className="font-mono text-cyan-300">{profile.email}</span> without opening external email apps or tabs. Tejas will get back to you shortly!
            </p>
            <button
              onClick={() => setStatus("idle")}
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 px-4 py-2 text-xs font-semibold text-white transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSendMessage} className="max-w-lg mx-auto space-y-3 relative z-10 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] text-muted mb-1 font-medium">Your Name</label>
                <input
                  type="text"
                  placeholder="e.g. Sarah Jenkins"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-3.5 py-2.5 text-xs text-white placeholder-muted focus:outline-none focus:border-cyan-glow"
                />
              </div>
              <div>
                <label className="block text-[11px] text-muted mb-1 font-medium">
                  Your Email <span className="text-rose-400">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. s.jenkins@company.com"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-3.5 py-2.5 text-xs text-white placeholder-muted focus:outline-none focus:border-cyan-glow"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] text-muted mb-1 font-medium">Subject / Topic</label>
              <input
                type="text"
                placeholder="e.g. Full-Stack Engineer Opportunity / Consultation"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-3.5 py-2.5 text-xs text-white placeholder-muted focus:outline-none focus:border-cyan-glow"
              />
            </div>

            <div>
              <label className="block text-[11px] text-muted mb-1 font-medium">
                Message <span className="text-rose-400">*</span>
              </label>
              <textarea
                rows={4}
                required
                placeholder="Type your message, opportunity details, or questions..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-xl bg-white/[0.04] border border-white/10 p-3.5 text-xs text-white placeholder-muted focus:outline-none focus:border-cyan-glow resize-none"
              />
            </div>

            {status === "error" && (
              <div className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-rose-300 text-xs">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-400" />
                <div className="flex-1 space-y-1.5">
                  <p>{errorMessage}</p>
                  {message && (
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center gap-1 rounded bg-rose-500/20 px-2 py-1 text-[11px] text-white hover:bg-rose-500/30 transition-colors"
                    >
                      <Copy className="h-3 w-3" /> Copy drafted message to clipboard
                    </button>
                  )}
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-glow to-cyan-glow py-3 font-bold text-slate-950 shadow-xl shadow-cyan-glow/20 transition-all hover:opacity-95 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === "sending" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Transmitting Message Asynchronously...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" /> Send Direct Message to Tejas
                </>
              )}
            </button>

            <p className="text-center text-[11px] text-muted pt-1">
              🔒 Sent directly via in-page secure API. Zero new tabs, popups, or external mail redirects.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
