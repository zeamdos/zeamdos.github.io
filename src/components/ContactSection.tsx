"use client";

import React, { useState } from "react";
import { CONTACT_LINKS } from "@/data/portfolio";
import { GameCanvasBg } from "./GameCanvasBg";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "sending" | "sent" | "error" | "no_key"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!accessKey) {
      setStatus("no_key");
      return;
    }

    setStatus("sending");
    setErrorMsg("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Portfolio Message from ${name}`,
          from_name: name,
          email,
          message,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setStatus("sent");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
        setErrorMsg(
          data.message || "Transmission failed. Please try email directly."
        );
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try sending an email directly.");
    }
  }

  function handleReset() {
    setName("");
    setEmail("");
    setMessage("");
    setStatus("idle");
    setErrorMsg("");
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden surface-navy py-20 sm:py-28 px-6 sm:px-10 lg:px-12 w-full"
    >
      <GameCanvasBg dotColor="#FFF3DD" count={60} />
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#FFF3DD]/20 pb-6">
          <div>
            <p className="font-mono-tech text-xs sm:text-sm uppercase tracking-widest mb-3 text-[#FFF3DD]/70">
              &gt; save_point // open_comms
            </p>
            <h2 className="font-pixel-title text-2xl sm:text-3xl lg:text-4xl leading-snug text-[#FFF3DD]">
              Save Point
            </h2>
          </div>
          <p className="font-mono-tech text-xs sm:text-sm uppercase tracking-wider text-[#FFF3DD]/70">
            Addis Ababa, Ethiopia
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Clean Web3Forms Form */}
          <div className="lg:col-span-7 card-on-navy p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <h3 className="font-sans-rect font-bold text-xl sm:text-2xl text-[#FFF3DD] mb-1">
                  Send a Message
                </h3>
                <p className="font-sans-rect text-base text-[#FFF3DD]/75">
                  Want to collaborate, hire, or build something together? Drop a
                  note below.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono-tech text-xs uppercase tracking-wider text-[#FFF3DD]/80 mb-2"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full border border-[#FFF3DD]/25 rounded-lg bg-[#020E28] text-[#FFF3DD] placeholder-[#FFF3DD]/40 px-4 py-3 font-sans-rect text-base focus:outline-none focus:border-[#FFF3DD] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono-tech text-xs uppercase tracking-wider text-[#FFF3DD]/80 mb-2"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full border border-[#FFF3DD]/25 rounded-lg bg-[#020E28] text-[#FFF3DD] placeholder-[#FFF3DD]/40 px-4 py-3 font-sans-rect text-base focus:outline-none focus:border-[#FFF3DD] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono-tech text-xs uppercase tracking-wider text-[#FFF3DD]/80 mb-2"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project, role, or idea..."
                  className="w-full border border-[#FFF3DD]/25 rounded-lg bg-[#020E28] text-[#FFF3DD] placeholder-[#FFF3DD]/40 px-4 py-3 font-sans-rect text-base focus:outline-none focus:border-[#FFF3DD] transition-colors resize-y"
                />
              </div>

              {status === "sent" && (
                <div className="border border-[#FFF3DD]/40 rounded-lg bg-[#FFF3DD]/10 text-[#FFF3DD] p-4 font-mono-tech text-sm">
                  [ OK ] Message transmitted! Nardos will reply soon.
                </div>
              )}

              {status === "error" && (
                <div className="border border-[#FFF3DD]/40 rounded-lg bg-[#FFF3DD]/10 text-[#FFF3DD] p-4 font-mono-tech text-sm">
                  [ ERR ] {errorMsg}
                </div>
              )}

              {status === "no_key" && (
                <div className="border border-[#FFF3DD]/40 rounded-lg bg-[#FFF3DD]/10 text-[#FFF3DD] p-4 font-mono-tech text-xs sm:text-sm leading-relaxed">
                  [ SETUP ] Add your Web3Forms key to{" "}
                  <code>NEXT_PUBLIC_WEB3FORMS_KEY</code> in{" "}
                  <code>.env.local</code>, or{" "}
                  <a
                    href={`mailto:${CONTACT_LINKS.email}?subject=${encodeURIComponent(
                      `Portfolio Message from ${name}`
                    )}&body=${encodeURIComponent(message)}`}
                    className="underline font-bold"
                  >
                    click here to open your email client
                  </a>
                  .
                </div>
              )}

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-cream px-7 py-3 font-mono-tech text-sm font-semibold uppercase tracking-wider cursor-pointer disabled:opacity-60"
                >
                  {status === "sending" ? "Sending..." : "Send Message ->"}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="btn-navy-outline px-5 py-3 font-mono-tech text-sm font-semibold uppercase tracking-wider cursor-pointer"
                >
                  Clear
                </button>
              </div>
            </form>
          </div>

          {/* Right: Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="card-on-navy p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="font-sans-rect font-bold text-xl sm:text-2xl text-[#FFF3DD] mb-1">
                  Direct Channels
                </h3>
                <p className="font-sans-rect text-base text-[#FFF3DD]/75">
                  Reach out directly on any of these platforms.
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={CONTACT_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-navy-outline w-full px-5 py-3.5 flex items-center justify-between font-mono-tech text-sm"
                >
                  <span>LinkedIn // Nardos Regassa</span>
                  <span>-&gt;</span>
                </a>

                <a
                  href={`mailto:${CONTACT_LINKS.email}`}
                  className="btn-navy-outline w-full px-5 py-3.5 flex items-center justify-between font-mono-tech text-sm"
                >
                  <span className="truncate">
                    Email // {CONTACT_LINKS.email}
                  </span>
                  <span>-&gt;</span>
                </a>

                <a
                  href={CONTACT_LINKS.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-navy-outline w-full px-5 py-3.5 flex items-center justify-between font-mono-tech text-sm"
                >
                  <span>Instagram // {CONTACT_LINKS.instagram.handle}</span>
                  <span>-&gt;</span>
                </a>

                <a
                  href={CONTACT_LINKS.telegram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-navy-outline w-full px-5 py-3.5 flex items-center justify-between font-mono-tech text-sm"
                >
                  <span>Telegram // {CONTACT_LINKS.telegram.handle}</span>
                  <span>-&gt;</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Footer */}
        <footer className="mt-20 pt-8 border-t border-[#FFF3DD]/15 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-tech text-xs sm:text-sm text-[#FFF3DD]/65">
          <span>© 2026 Nardos Regassa Tesfaye</span>
          <span>Full Stack &amp; AI Engineer • Addis Ababa</span>
        </footer>
      </div>
    </section>
  );
}
