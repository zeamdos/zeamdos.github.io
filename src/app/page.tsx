import React from "react";
import { ContactSection } from "@/components/ContactSection";
import { HeroTypewriter } from "@/components/HeroTypewriter";
import { GameNavbar } from "@/components/GameHudClient";
import { GameCanvasBg } from "@/components/GameCanvasBg";
import { SkillsLoadout } from "@/components/SkillsLoadout";
import {
  EXPERIENCES,
  LEADERSHIP_QUESTS,
  PLAYER_INFO,
  PROJECTS,
  SKILL_GROUPS,
  withBasePath,
} from "@/data/portfolio";

export default function HomePage() {
  return (
    <main id="top" className="min-h-screen w-full">
      {/* Interactive Game HUD Navbar + Live XP Scroll Bar */}
      <GameNavbar />

      {/* =========================================================
          HERO SECTION (NAVY #020E28)
         ========================================================= */}
      <section className="relative overflow-hidden surface-navy py-16 sm:py-24 px-6 sm:px-10 lg:px-12 w-full">
        <GameCanvasBg dotColor="#FFF3DD" count={85} />
        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Game-Vibe Pixel Typing Hero + Player Stats */}
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-flex items-center gap-2.5 border border-[#FFF3DD]/30 rounded-full px-4 py-1.5 font-mono-tech text-xs sm:text-sm text-[#FFF3DD]/90">
              <span className="w-2 h-2 rounded-full bg-[#FFF3DD] animate-pixel-blink" />
              <span>
                ONLINE // {PLAYER_INFO.location.toUpperCase()} SERVER
              </span>
            </div>

            <HeroTypewriter />

            <p className="font-sans-rect text-lg sm:text-xl leading-relaxed text-[#FFF3DD]/85 max-w-2xl">
              {PLAYER_INFO.mission}
            </p>

            {/* Quick Player Stats Strip */}
            <div className="grid grid-cols-3 gap-4 max-w-xl pt-2">
              <div className="card-on-navy px-4 py-3">
                <p className="font-mono-tech text-[11px] uppercase text-[#FFF3DD]/60">
                  Class
                </p>
                <p className="font-mono-tech text-xs sm:text-sm font-bold text-[#FFF3DD] mt-0.5">
                  Full Stack &amp; AI
                </p>
              </div>
              <div className="card-on-navy px-4 py-3">
                <p className="font-mono-tech text-[11px] uppercase text-[#FFF3DD]/60">
                  Shipped
                </p>
                <p className="font-mono-tech text-xs sm:text-sm font-bold text-[#FFF3DD] mt-0.5">
                  {PROJECTS.length} Missions
                </p>
              </div>
              <div className="card-on-navy px-4 py-3">
                <p className="font-mono-tech text-[11px] uppercase text-[#FFF3DD]/60">
                  University
                </p>
                <p className="font-mono-tech text-xs sm:text-sm font-bold text-[#FFF3DD] mt-0.5">
                  AAU CS &apos;28
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="btn-cream px-7 py-3.5 font-mono-tech text-sm font-semibold uppercase tracking-wider"
              >
                View Projects -&gt;
              </a>
              <a
                href={withBasePath("/Nardos_Regassa_Tesfaye_Resume.pdf")}
                download="Nardos_Regassa_Tesfaye_Resume.pdf"
                className="btn-navy-outline px-7 py-3.5 font-mono-tech text-sm font-semibold uppercase tracking-wider"
              >
                Download Resume ↓
              </a>
              <a
                href="#contact"
                className="btn-navy-outline px-7 py-3.5 font-mono-tech text-sm font-semibold uppercase tracking-wider"
              >
                Contact Me
              </a>
            </div>
          </div>

          {/* Right: Clean Portrait */}
          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="w-full max-w-sm">
              <div className="rounded-2xl overflow-hidden border border-[#FFF3DD]/25 bg-[#FFF3DD]/5 p-2">
                <img
                  src={withBasePath("/images/nardos.jpg")}
                  alt="Nardos Regassa Tesfaye"
                  className="w-full aspect-[4/5] object-cover object-center rounded-xl block"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-1 font-mono-tech text-xs text-[#FFF3DD]/70">
                <span>PLAYER: {PLAYER_INFO.shortName.toUpperCase()}</span>
                <span>READY</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          ABOUT & INTERACTIVE SKILLS LOADOUT (CREAM #FFF3DD)
         ========================================================= */}
      <section
        id="about"
        className="surface-cream py-20 sm:py-28 px-6 sm:px-10 lg:px-12 w-full"
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#020E28]/15 pb-6">
            <div>
              <p className="font-mono-tech text-xs sm:text-sm uppercase tracking-widest mb-3 text-[#020E28]/65">
                &gt; character_sheet
              </p>
              <h2 className="font-pixel-title text-2xl sm:text-3xl lg:text-4xl leading-snug text-[#020E28]">
                Player Profile
              </h2>
            </div>
            <p className="font-mono-tech text-xs sm:text-sm uppercase tracking-wider text-[#020E28]/65">
              STATUS: READY TO SHIP
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
            {/* Bio */}
            <div className="lg:col-span-7 card-on-cream p-6 sm:p-8 space-y-5 font-sans-rect text-base sm:text-lg leading-relaxed text-[#020E28]/90">
              {PLAYER_INFO.bio.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            {/* Education & Campus */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="card-on-cream p-6 sm:p-7 space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <span className="font-mono-tech text-xs uppercase tracking-wider text-[#020E28]/60">
                    Training Ground
                  </span>
                  <span className="font-mono-tech text-xs font-semibold px-2.5 py-0.5 rounded border border-[#020E28]/25">
                    {PLAYER_INFO.education.period}
                  </span>
                </div>
                <h3 className="font-sans-rect font-bold text-xl text-[#020E28]">
                  {PLAYER_INFO.education.school}
                </h3>
                <p className="font-sans-rect text-base font-medium text-[#020E28]/85">
                  {PLAYER_INFO.education.degree}
                </p>
                <p className="font-sans-rect text-sm text-[#020E28]/65">
                  {PLAYER_INFO.education.location}
                </p>
              </div>

              <div className="card-on-cream p-6 sm:p-7">
                <span className="block font-mono-tech text-xs uppercase tracking-wider text-[#020E28]/60 mb-4">
                  Side Quests &amp; Leadership
                </span>
                <ul className="space-y-3">
                  {LEADERSHIP_QUESTS.map((quest) => (
                    <li
                      key={quest.title}
                      className="flex items-baseline justify-between gap-4 border-b border-[#020E28]/10 pb-2.5 last:border-b-0 last:pb-0"
                    >
                      <span className="font-sans-rect font-semibold text-sm sm:text-base text-[#020E28]">
                        {quest.title}
                      </span>
                      <span className="font-mono-tech text-xs sm:text-sm text-right text-[#020E28]/70">
                        {quest.role}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Interactive Filterable Skills Loadout */}
          <SkillsLoadout groups={SKILL_GROUPS} />
        </div>
      </section>

      {/* =========================================================
          EXPERIENCE / QUEST LOG (NAVY #020E28)
         ========================================================= */}
      <section
        id="experience"
        className="relative overflow-hidden surface-navy py-20 sm:py-28 px-6 sm:px-10 lg:px-12 w-full"
      >
        <GameCanvasBg dotColor="#FFF3DD" count={65} />
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#FFF3DD]/20 pb-6">
            <div>
              <p className="font-mono-tech text-xs sm:text-sm uppercase tracking-widest mb-3 text-[#FFF3DD]/70">
                &gt; quest_history
              </p>
              <h2 className="font-pixel-title text-2xl sm:text-3xl lg:text-4xl leading-snug text-[#FFF3DD]">
                Quest Log
              </h2>
            </div>
            <p className="font-mono-tech text-xs sm:text-sm uppercase tracking-wider text-[#FFF3DD]/70">
              {EXPERIENCES.length} Roles Logged
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {EXPERIENCES.map((exp) => (
              <div
                key={exp.id}
                className="card-on-navy p-6 sm:p-8 flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <span className="font-mono-tech text-xs sm:text-sm uppercase tracking-wider text-[#FFF3DD]/70">
                      {exp.company}
                    </span>
                    <span className="font-mono-tech text-[11px] font-semibold px-2.5 py-0.5 rounded-full border border-[#FFF3DD]/30 text-[#FFF3DD]">
                      {exp.status === "CURRENT" ? "ACTIVE QUEST" : "COMPLETED"}
                    </span>
                  </div>

                  <h3 className="font-sans-rect font-bold text-xl sm:text-2xl text-[#FFF3DD] leading-snug mb-1.5">
                    {exp.role}
                  </h3>
                  <p className="font-mono-tech text-xs text-[#FFF3DD]/60 mb-5">
                    {exp.period} • {exp.location}
                  </p>

                  <ul className="space-y-3 font-sans-rect text-base leading-relaxed text-[#FFF3DD]/85">
                    {exp.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="font-mono-tech text-xs mt-1.5 text-[#FFF3DD]/60 shrink-0">
                          &gt;
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-[#FFF3DD]/15">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#FFF3DD]/25 rounded-md px-2.5 py-1 font-mono-tech text-xs text-[#FFF3DD]/90"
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

      {/* =========================================================
          FEATURED PROJECTS / SHIPPED MISSIONS (CREAM #FFF3DD)
         ========================================================= */}
      <section
        id="projects"
        className="surface-cream py-20 sm:py-28 px-6 sm:px-10 lg:px-12 w-full"
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#020E28]/15 pb-6">
            <div>
              <p className="font-mono-tech text-xs sm:text-sm uppercase tracking-widest mb-3 text-[#020E28]/65">
                &gt; shipped_missions
              </p>
              <h2 className="font-pixel-title text-2xl sm:text-3xl lg:text-4xl leading-snug text-[#020E28]">
                Missions
              </h2>
            </div>
            <p className="font-mono-tech text-xs sm:text-sm uppercase tracking-wider text-[#020E28]/65">
              Live Builds &amp; Demos
            </p>
          </div>

          <div className="space-y-10">
            {PROJECTS.map((project, index) => (
              <div
                key={project.id}
                className="card-on-cream p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-mono-tech text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#020E28] text-[#FFF3DD]">
                      MISSION 0{index + 1} // {project.badge}
                    </span>
                    <span className="font-mono-tech text-xs text-[#020E28]/65 uppercase">
                      {project.subtitle}
                    </span>
                  </div>

                  <h3 className="font-sans-rect font-bold text-2xl sm:text-3xl text-[#020E28] mb-3">
                    {project.title}
                  </h3>

                  <p className="font-sans-rect text-base sm:text-lg leading-relaxed mb-5 text-[#020E28]/85">
                    {project.description}
                  </p>

                  <ul className="space-y-2 font-sans-rect text-sm sm:text-base leading-relaxed mb-6 text-[#020E28]/80">
                    {project.highlights.map((h, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="font-mono-tech text-xs mt-1.5 text-[#020E28]/60 shrink-0">
                          &gt;
                        </span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[#020E28]/25 rounded-md px-2.5 py-1 font-mono-tech text-xs font-medium text-[#020E28]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-dark inline-flex items-center gap-2 px-5 py-2.5 font-mono-tech text-xs sm:text-sm font-semibold uppercase tracking-wider"
                    >
                      <span>Visit Live</span>
                      <span>-&gt;</span>
                    </a>
                  )}
                </div>

                {/* Showcase-First Preview */}
                {project.imageUrl && (
                  <div className="lg:col-span-7">
                    <div className="rounded-xl overflow-hidden border border-[#020E28]/20">
                      <img
                        src={withBasePath(project.imageUrl)}
                        alt={`${project.title} website preview`}
                        className="w-full h-auto block"
                      />
                    </div>
                  </div>
                )}

                {project.videoUrl && (
                  <div className="lg:col-span-7">
                    <div className="rounded-xl overflow-hidden border border-[#020E28]/20 bg-[#020E28]">
                      <video
                        controls
                        preload="metadata"
                        className="w-full aspect-video block"
                      >
                        <source
                          src={withBasePath(project.videoUrl)}
                          type="video/webm"
                        />
                        Your browser does not support WebM video playback.
                      </video>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          CONTACT / SAVE POINT (NAVY #020E28)
         ========================================================= */}
      <ContactSection />
    </main>
  );
}
