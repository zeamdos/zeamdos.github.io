"use client";

import React, { useState } from "react";
import { RetroWindow } from "./RetroWindow";
import { PixelHeart } from "./PixelArt";
import { CONTACT_LINKS } from "@/data/portfolio";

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
      className="surface-navy pixel-stars-navy py-16 sm:py-24 px-6 sm:px-10 lg:px-16 pb-28 w-full"
    >
      <div className="w-full">
        {/* Section Header */}
        <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b-[3px] border-[#FFF3DD] pb-5">
          <div>
            <h2 className="font-pixel-title text-2xl sm:text-4xl leading-tight text-[#FFF3DD]">
              Contact Me
            </h2>
          </div>
          <p className="font-pixel-ui text-sm sm:text-base font-bold uppercase tracking-wider">
            WEB3FORMS + DIRECT CHANNELS
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Web3Forms Retro Dialog */}
          <div className="lg:col-span-7">
            <RetroWindow title="Message.exe — Web3Forms" variant="cream">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="flex items-center gap-3 border-b-2 border-dashed border-[#020E28]/35 pb-4 mb-2">
                  <PixelHeart className="w-5 h-5 shrink-0" />
                  <p className="font-sans-clean text-base sm:text-lg font-medium">
                    Want to collaborate, hire, or say hi? Drop a message below!
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-pixel-ui text-sm font-bold uppercase mb-2"
                  >
                    Player Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full border-[3px] border-[#020E28] bg-[#FFF3DD] text-[#020E28] placeholder-[#020E28]/55 px-4 py-3 font-sans-clean text-base sm:text-lg focus:outline-none focus:bg-[#020E28] focus:text-[#FFF3DD] focus:placeholder-[#FFF3DD]/60 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-pixel-ui text-sm font-bold uppercase mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full border-[3px] border-[#020E28] bg-[#FFF3DD] text-[#020E28] placeholder-[#020E28]/55 px-4 py-3 font-sans-clean text-base sm:text-lg focus:outline-none focus:bg-[#020E28] focus:text-[#FFF3DD] focus:placeholder-[#FFF3DD]/60 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-pixel-ui text-sm font-bold uppercase mb-2"
                  >
                    Quest / Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your project, role, or idea..."
                    className="w-full border-[3px] border-[#020E28] bg-[#FFF3DD] text-[#020E28] placeholder-[#020E28]/55 px-4 py-3 font-sans-clean text-base sm:text-lg focus:outline-none focus:bg-[#020E28] focus:text-[#FFF3DD] focus:placeholder-[#FFF3DD]/60 transition-colors resize-y"
                  />
                </div>

                {status === "sent" && (
                  <div className="border-[3px] border-[#020E28] bg-[#020E28] text-[#FFF3DD] p-4 font-pixel-ui text-sm sm:text-base font-bold">
                    [ OK ] MESSAGE TRANSMITTED! NARDOS WILL REPLY SOON.
                  </div>
                )}

                {status === "error" && (
                  <div className="border-[3px] border-[#020E28] bg-[#020E28] text-[#FFF3DD] p-4 font-pixel-ui text-sm sm:text-base">
                    [ ERR ] {errorMsg}
                  </div>
                )}

                {status === "no_key" && (
                  <div className="border-[3px] border-[#020E28] bg-[#020E28] text-[#FFF3DD] p-4 font-pixel-ui text-sm leading-relaxed">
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

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="pixel-btn-cream px-7 py-3 font-pixel-title text-xs sm:text-sm uppercase cursor-pointer disabled:opacity-60"
                  >
                    {status === "sending" ? "SENDING..." : "[ SEND MESSAGE ]"}
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="pixel-btn-cream px-5 py-3 font-pixel-title text-xs sm:text-sm uppercase cursor-pointer"
                  >
                    [ CLEAR ]
                  </button>
                </div>
              </form>
            </RetroWindow>
          </div>

          {/* Right: Direct Links Window */}
          <div className="lg:col-span-5 space-y-8">
            <RetroWindow title="Direct_Links.txt" variant="navy">
              <p className="font-sans-clean text-base sm:text-lg mb-6 leading-relaxed">
                Prefer a direct channel? Reach me anytime via LinkedIn, email,
                Instagram, or Telegram.
              </p>

              <div className="space-y-4">
                <a
                  href={CONTACT_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pixel-btn-navy w-full px-5 py-3.5 flex items-center justify-between font-pixel-ui text-sm sm:text-base font-bold"
                >
                  <span>LINKEDIN // NARDOS REGASSA</span>
                  <span>-&gt;</span>
                </a>

                <a
                  href={`mailto:${CONTACT_LINKS.email}`}
                  className="pixel-btn-navy w-full px-5 py-3.5 flex items-center justify-between font-pixel-ui text-sm sm:text-base font-bold"
                >
                  <span className="truncate">
                    EMAIL // {CONTACT_LINKS.email}
                  </span>
                  <span>-&gt;</span>
                </a>

                <a
                  href={CONTACT_LINKS.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pixel-btn-navy w-full px-5 py-3.5 flex items-center justify-between font-pixel-ui text-sm sm:text-base font-bold"
                >
                  <span>INSTAGRAM // {CONTACT_LINKS.instagram.handle}</span>
                  <span>-&gt;</span>
                </a>

                <a
                  href={CONTACT_LINKS.telegram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pixel-btn-navy w-full px-5 py-3.5 flex items-center justify-between font-pixel-ui text-sm sm:text-base font-bold"
                >
                  <span>TELEGRAM // {CONTACT_LINKS.telegram.handle}</span>
                  <span>-&gt;</span>
                </a>
              </div>
            </RetroWindow>

            <RetroWindow title="System_Status.log" variant="navy">
              <div className="font-pixel-ui text-sm sm:text-base space-y-2.5 leading-relaxed">
                <p>&gt; BASE: ADDIS ABABA, ETHIOPIA</p>
                <p>&gt; DEGREE: CS @ ADDIS ABABA UNIVERSITY</p>
                <p>&gt; ROLE: FULL STACK ENGINEER</p>
                <p>&gt; STATUS: OPEN TO OPPORTUNITIES</p>
              </div>
            </RetroWindow>
          </div>
        </div>
      </div>
    </section>
  );
}
