import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  RotateCcw,
} from "lucide-react";
import { profile } from "../data/profileData";
import { usePageMeta } from "../hooks/usePageMeta";
import { PageTransition, Reveal } from "../components/motion/MotionPrimitives";

export function ContactPage() {
  usePageMeta({
    title: "Contact",
    description:
      "Get in touch with Tejas Karambe regarding Frontend Developer / React.js opportunities in Pune or remote.",
    path: "/contact",
  });

  const [copiedField, setCopiedField] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle"); // "idle" | "sending" | "success" | "error"
  const [errorMessage, setErrorMessage] = useState("");

  const handleCopy = async (value, fieldKey) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(fieldKey);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleCopyDraft = async () => {
    const draft = `From: ${name || "Portfolio Visitor"} (${email})\nSubject: ${
      subject || "Frontend Opportunity"
    }\n\n${message}`;
    await handleCopy(draft, "draft");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      setErrorMessage("Please fill in your name, email address, and message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setStatus("sending");
    setErrorMessage("");

    try {
      const endpoint = `https://formsubmit.co/ajax/${profile.email}`;
      const payload = {
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim() || "Frontend Developer Opportunity Inquiry",
        message: message.trim(),
        _subject: `[Portfolio Inquiry] ${
          subject.trim() || "New Message"
        } from ${name.trim()}`,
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
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      } else {
        throw new Error(data.message || "Unable to send message.");
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        `Could not submit the form right now. Please email ${profile.email} directly or copy your drafted message below.`
      );
    }
  };

  return (
    <PageTransition>
      <div className="container-editorial py-12 sm:py-16 space-y-12">
        {/* Header */}
        <header className="border-b border-line pb-10 space-y-3 max-w-2xl">
          <div className="eyebrow">Contact</div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ink">
            Get in Touch
          </h1>
          <p className="text-base text-secondary leading-relaxed">
            I am open to Frontend Developer and React.js roles at established technology companies and product teams. Reach out using the form below or through my direct contact channels.
          </p>
        </header>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal>
              <div className="editorial-card p-6 space-y-5">
                <div className="eyebrow">Direct Details</div>

                {/* Email */}
                <div className="flex items-start justify-between gap-3 pb-4 border-b border-line">
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 text-xs text-muted">
                      <Mail className="h-3.5 w-3.5" /> Email
                    </div>
                    <a
                      href={`mailto:${profile.email}`}
                      className="block font-mono text-sm text-ink hover:text-accent transition-colors break-all"
                    >
                      {profile.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(profile.email, "email")}
                    aria-label="Copy email address"
                    className="shrink-0 rounded-lg border border-line bg-subtle p-2 text-secondary hover:text-ink transition-colors"
                  >
                    {copiedField === "email" ? (
                      <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="flex items-start justify-between gap-3 pb-4 border-b border-line">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs text-muted">
                      <Phone className="h-3.5 w-3.5" /> Phone
                    </div>
                    <a
                      href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                      className="block font-mono text-sm text-ink hover:text-accent transition-colors"
                    >
                      {profile.phone}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(profile.phone, "phone")}
                    aria-label="Copy phone number"
                    className="shrink-0 rounded-lg border border-line bg-subtle p-2 text-secondary hover:text-ink transition-colors"
                  >
                    {copiedField === "phone" ? (
                      <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="space-y-1 pb-4 border-b border-line">
                  <div className="flex items-center gap-2 text-xs text-muted">
                    <MapPin className="h-3.5 w-3.5" /> Location
                  </div>
                  <div className="text-sm font-medium text-ink">
                    {profile.location}
                  </div>
                </div>

                {/* Profiles */}
                <div className="space-y-2.5">
                  <div className="eyebrow">Profiles</div>
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-secondary py-2 px-3.5 text-xs"
                    >
                      LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-secondary py-2 px-3.5 text-xs"
                    >
                      GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Working Contact Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.06}>
              <div className="editorial-card p-6 sm:p-8">
                {status === "success" ? (
                  <div className="py-8 text-center space-y-4">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-emerald-600/30 bg-emerald-600/10 text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <h2 className="font-display text-xl font-semibold text-ink">
                      Message Sent
                    </h2>
                    <p className="text-sm text-secondary max-w-md mx-auto leading-relaxed">
                      Your message has been delivered to{" "}
                      <span className="font-mono text-ink">{profile.email}</span>.
                      Thank you for reaching out — I will respond shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus("idle")}
                      className="btn-secondary"
                    >
                      <RotateCcw className="h-4 w-4" /> Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium text-secondary"
                        >
                          Name <span className="text-red-600 dark:text-red-400">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="w-full rounded-lg border border-line-strong bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium text-secondary"
                        >
                          Email <span className="text-red-600 dark:text-red-400">*</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="w-full rounded-lg border border-line-strong bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-medium text-secondary"
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="Frontend Developer role or inquiry"
                        className="w-full rounded-lg border border-line-strong bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium text-secondary"
                      >
                        Message <span className="text-red-600 dark:text-red-400">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share role details, team context, or questions..."
                        className="w-full rounded-lg border border-line-strong bg-canvas p-3.5 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 resize-y"
                      />
                    </div>

                    {status === "error" && (
                      <div
                        role="alert"
                        className="rounded-lg border border-red-500/30 bg-red-500/10 p-3.5 text-xs sm:text-sm text-red-700 dark:text-red-300 flex items-start gap-2.5"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                        <div className="space-y-2 flex-1">
                          <p>{errorMessage}</p>
                          {message.trim() && (
                            <button
                              type="button"
                              onClick={handleCopyDraft}
                              className="inline-flex items-center gap-1.5 rounded border border-red-500/30 bg-surface px-2.5 py-1 text-xs font-medium text-ink hover:bg-subtle transition-colors"
                            >
                              {copiedField === "draft" ? (
                                <>
                                  <Check className="h-3.5 w-3.5" /> Draft copied
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3.5 w-3.5" /> Copy message draft
                                </>
                              )}
                            </button>
                          )}
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="btn-primary w-full py-3"
                    >
                      {status === "sending" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" /> Sending Message...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" /> Send Message
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
