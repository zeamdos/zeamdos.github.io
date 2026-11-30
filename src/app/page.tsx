import React from "react";
import { RetroWindow } from "@/components/RetroWindow";
import { MarqueeBanner } from "@/components/MarqueeBanner";
import { ContactSection } from "@/components/ContactSection";
import { Taskbar } from "@/components/Taskbar";
import { HeroTypewriter } from "@/components/HeroTypewriter";
import {
  PixelCursor,
  PixelHeart,
  PixelStar,
} from "@/components/PixelArt";
import {
  EXPERIENCES,
  LEADERSHIP_QUESTS,
  PLAYER_INFO,
  PROJECTS,
  SKILL_GROUPS,
} from "@/data/portfolio";

export default function HomePage() {
  return (
    <main id="top" className="min-h-screen w-full">
      {/* =========================================================
          HERO / FULL-WIDTH GAME INTRO (NAVY #020E28 + CREAM #FFF3DD)
         ========================================================= */}
      <section className="surface-navy pixel-stars-navy min-h-[86vh] flex flex-col justify-between px-6 sm:px-10 lg:px-16 pt-6 pb-14 w-full">
        {/* Top Nav Header */}
        <header className="w-full flex flex-wrap items-center justify-between gap-4 border-b-[3px] border-[#FFF3DD] pb-4">
          <div className="font-pixel-ui text-sm sm:text-base font-bold tracking-wider uppercase flex items-center gap-2.5">
            <PixelStar className="w-5 h-5" />
            <span>{PLAYER_INFO.shortName}</span>
          </div>

          <div className="flex items-center gap-3">
            <PixelHeart className="w-5 h-5" />
            <span className="font-pixel-ui text-sm sm:text-base font-bold tracking-wider uppercase">
              {PLAYER_INFO.role}
            </span>
          </div>
        </header>

        {/* Full-Width Split Hero: Typing Terminal + Player Portrait */}
        <div className="w-full my-auto py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <RetroWindow
              title="Hello !! — Terminal.exe"
              variant="navy"
              headerRight={
                <span className="border-2 border-[#020E28] bg-[#020E28] text-[#FFF3DD] px-2.5 py-0.5 font-pixel-ui text-xs font-bold">
                  ONLINE
                </span>
              }
            >
              <div className="space-y-6 py-2 sm:py-4">
                <div className="inline-flex items-center gap-2 border-2 border-[#FFF3DD] bg-[#FFF3DD] text-[#020E28] px-3.5 py-1.5 font-pixel-ui text-xs sm:text-sm font-bold uppercase tracking-wider">
                  <span>&gt;</span>
                  <span>
                    {PLAYER_INFO.role} • {PLAYER_INFO.location}
                  </span>
                </div>

                <HeroTypewriter />

                <p className="font-sans-clean text-lg sm:text-xl leading-relaxed text-[#FFF3DD]/90 max-w-4xl">
                  {PLAYER_INFO.mission}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-3">
                  <a
                    href="#about"
                    className="pixel-btn-navy px-8 py-3.5 font-pixel-title text-xs sm:text-sm uppercase inline-flex items-center gap-2"
                  >
                    <span>ABOUT ME</span>
                    <span>-&gt;</span>
                  </a>
                  <a
                    href="#projects"
                    className="pixel-btn-navy px-7 py-3.5 font-pixel-title text-xs sm:text-sm uppercase"
                  >
                    PROJECTS
                  </a>
                  <a
                    href="#contact"
                    className="pixel-btn-navy px-7 py-3.5 font-pixel-title text-xs sm:text-sm uppercase"
                  >
                    CONTACT
                  </a>
                </div>
              </div>
            </RetroWindow>
          </div>

          <div className="lg:col-span-4">
            <RetroWindow title="Nardos.jpg" variant="navy">
              <div className="space-y-4">
                <div className="border-[3px] border-[#FFF3DD] overflow-hidden bg-[#020E28]">
                  <img
                    src="/images/nardos.jpg"
                    alt="Nardos Regassa Tesfaye"
                    className="w-full max-h-[380px] object-cover object-top block"
                  />
                </div>
                <div className="flex items-center justify-between font-pixel-ui text-xs sm:text-sm border-t-2 border-dashed border-[#FFF3DD]/40 pt-3">
                  <span>{PLAYER_INFO.shortName}</span>
                  <span>{PLAYER_INFO.location}</span>
                </div>
              </div>
            </RetroWindow>
          </div>
        </div>

        {/* Bottom Hero Prompt */}
        <div className="w-full flex items-center justify-between font-pixel-ui text-xs sm:text-sm font-bold uppercase tracking-wider pt-4">
          <span>{PLAYER_INFO.location}</span>
          <span className="flex items-center gap-2">
            <PixelCursor className="w-4 h-4" />
            <span>SCROLL DOWN</span>
          </span>
        </div>
      </section>

      <MarqueeBanner
        variant="cream"
        items={["ABOUT ME", "EDUCATION", "TECH STACK", "FULL STACK ENGINEER"]}
      />

      {/* =========================================================
          ABOUT & SKILLS (CREAM #FFF3DD)
         ========================================================= */}
      <section
        id="about"
        className="surface-cream pixel-dots-cream py-16 sm:py-24 px-6 sm:px-10 lg:px-16 w-full"
      >
        <div className="w-full">
          <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b-[3px] border-[#020E28] pb-5">
            <div>
              <h2 className="font-pixel-title text-2xl sm:text-4xl leading-tight">
                About Me
              </h2>
            </div>
            <p className="font-pixel-ui text-sm sm:text-base font-bold uppercase tracking-wider">
              {PLAYER_INFO.status}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
            <div className="lg:col-span-7">
              <RetroWindow title="Hello !! — Notepad.exe" variant="cream">
                <div className="space-y-5 font-sans-clean text-base sm:text-lg leading-relaxed">
                  <div className="border-b-2 border-dashed border-[#020E28]/40 pb-4 font-pixel-ui text-sm sm:text-base space-y-1.5">
                    <p>
                      <strong>NAME:</strong> {PLAYER_INFO.name}
                    </p>
                    <p>
                      <strong>ROLE:</strong> {PLAYER_INFO.role}
                    </p>
                    <p>
                      <strong>LOCATION:</strong> {PLAYER_INFO.location}
                    </p>
                  </div>
                  {PLAYER_INFO.bio.map((paragraph, i) => (
                    <p key={i} className="text-[#020E28]/95">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </RetroWindow>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-8">
              <RetroWindow title="Education" variant="cream">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-pixel-ui text-base sm:text-lg font-bold leading-snug">
                      {PLAYER_INFO.education.school}
                    </h3>
                    <span className="border-2 border-[#020E28] bg-[#020E28] text-[#FFF3DD] px-2.5 py-1 font-pixel-ui text-xs font-bold shrink-0">
                      {PLAYER_INFO.education.period}
                    </span>
                  </div>
                  <p className="font-sans-clean text-base sm:text-lg font-semibold">
                    {PLAYER_INFO.education.degree}
                  </p>
                  <p className="font-sans-clean text-base text-[#020E28]/80">
                    {PLAYER_INFO.education.location}
                  </p>
                </div>
              </RetroWindow>

              <RetroWindow title="Campus & Community" variant="cream">
                <ul className="space-y-3">
                  {LEADERSHIP_QUESTS.map((quest) => (
                    <li
                      key={quest.title}
                      className="flex items-start justify-between gap-4 border-b-2 border-dashed border-[#020E28]/25 pb-2.5 last:border-b-0 last:pb-0"
                    >
                      <span className="font-pixel-ui text-sm font-bold">
                        &gt; {quest.title}
                      </span>
                      <span className="font-sans-clean text-sm sm:text-base text-right font-medium text-[#020E28]/85">
                        {quest.role}
                      </span>
                    </li>
                  ))}
                </ul>
              </RetroWindow>
            </div>
          </div>

          {/* Tech Stack */}
          <RetroWindow title="Skills & Tech Stack" variant="cream">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.category}
                  className="border-[3px] border-[#020E28] bg-[#FFF3DD] p-5 flex flex-col"
                >
                  <h3 className="font-pixel-ui text-sm font-bold uppercase tracking-wider bg-[#020E28] text-[#FFF3DD] -mx-5 -mt-5 px-4 py-2.5 mb-4">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="border-2 border-[#020E28] bg-[#FFF3DD] px-2.5 py-1 font-sans-clean text-sm sm:text-base font-semibold"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </RetroWindow>
        </div>
      </section>

      <MarqueeBanner
        variant="navy"
        items={["EXPERIENCE", "INTERNSHIPS", "WORK HISTORY"]}
      />

      {/* =========================================================
          EXPERIENCE (NAVY #020E28)
         ========================================================= */}
      <section
        id="experience"
        className="surface-navy pixel-stars-navy py-16 sm:py-24 px-6 sm:px-10 lg:px-16 w-full"
      >
        <div className="w-full">
          <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b-[3px] border-[#FFF3DD] pb-5">
            <div>
              <h2 className="font-pixel-title text-2xl sm:text-4xl leading-tight">
                Experience
              </h2>
            </div>
            <p className="font-pixel-ui text-sm sm:text-base font-bold uppercase tracking-wider">
              {EXPERIENCES.length} ROLES
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {EXPERIENCES.map((exp) => (
              <RetroWindow
                key={exp.id}
                title={exp.company}
                variant="navy"
                headerRight={
                  <span className="border-2 border-[#020E28] bg-[#020E28] text-[#FFF3DD] px-2.5 py-0.5 font-pixel-ui text-xs font-bold">
                    {exp.status}
                  </span>
                }
              >
                <div className="flex flex-col h-full justify-between gap-5">
                  <div>
                    <h3 className="font-pixel-ui text-base sm:text-lg font-bold leading-snug mb-1.5">
                      {exp.role}
                    </h3>
                    <p className="font-pixel-ui text-xs sm:text-sm uppercase tracking-wider mb-4 opacity-85">
                      {exp.period} • {exp.location}
                    </p>

                    <ul className="space-y-3 font-sans-clean text-base sm:text-lg leading-relaxed">
                      {exp.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="font-pixel-ui text-sm mt-1 shrink-0">
                            &gt;
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-4 border-t-2 border-dashed border-[#FFF3DD]/40">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border-2 border-[#FFF3DD] px-2.5 py-1 font-pixel-ui text-xs sm:text-sm font-bold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </RetroWindow>
            ))}
          </div>
        </div>
      </section>

      <MarqueeBanner
        variant="cream"
        items={["PROJECTS", "LIVE BUILDS", "DEMO VIDEO"]}
      />

      {/* =========================================================
          PROJECTS (CREAM #FFF3DD)
         ========================================================= */}
      <section
        id="projects"
        className="surface-cream pixel-dots-cream py-16 sm:py-24 px-6 sm:px-10 lg:px-16 w-full"
      >
        <div className="w-full">
          <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b-[3px] border-[#020E28] pb-5">
            <div>
              <h2 className="font-pixel-title text-2xl sm:text-4xl leading-tight">
                Featured Projects
              </h2>
            </div>
            <p className="font-pixel-ui text-sm sm:text-base font-bold uppercase tracking-wider">
              SHIPPED &amp; IN ACTION
            </p>
          </div>

          <div className="space-y-10">
            {PROJECTS.map((project) => (
              <RetroWindow
                key={project.id}
                title={project.title}
                variant="cream"
                headerRight={
                  <span className="border-2 border-[#FFF3DD] bg-[#FFF3DD] text-[#020E28] px-2.5 py-0.5 font-pixel-ui text-xs font-bold">
                    {project.badge}
                  </span>
                }
              >
                <div
                  className={`grid grid-cols-1 ${
                    project.videoUrl || project.imageUrl ? "lg:grid-cols-12" : ""
                  } gap-8 items-start`}
                >
                  <div
                    className={
                      project.videoUrl || project.imageUrl ? "lg:col-span-5" : ""
                    }
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                      <div>
                        <h3 className="font-pixel-title text-lg sm:text-xl leading-snug">
                          {project.title}
                        </h3>
                        <p className="font-pixel-ui text-xs sm:text-sm font-bold uppercase tracking-wider mt-1.5 opacity-85">
                          {project.subtitle}
                        </p>
                      </div>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pixel-btn-cream px-5 py-2.5 font-pixel-ui text-xs sm:text-sm font-bold uppercase shrink-0"
                        >
                          VISIT LIVE -&gt;
                        </a>
                      )}
                    </div>

                    <p className="font-sans-clean text-base sm:text-lg leading-relaxed mb-5">
                      {project.description}
                    </p>

                    <ul className="space-y-2.5 font-sans-clean text-base leading-relaxed mb-6">
                      {project.highlights.map((h, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="font-pixel-ui text-xs mt-1.5 shrink-0">
                            ★
                          </span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 pt-4 border-t-2 border-dashed border-[#020E28]/35">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="border-2 border-[#020E28] bg-[#020E28] text-[#FFF3DD] px-3 py-1 font-pixel-ui text-xs sm:text-sm font-bold"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Cropped Live Preview Screenshot */}
                  {project.imageUrl && (
                    <div className="lg:col-span-7">
                      <div className="border-[3px] border-[#020E28] bg-[#020E28] text-[#FFF3DD] p-2.5">
                        <div className="flex items-center justify-between px-2 py-1.5 border-b-2 border-[#FFF3DD] mb-2.5 font-pixel-ui text-xs sm:text-sm font-bold">
                          <span>PREVIEW // {project.title}</span>
                          <span>IMG</span>
                        </div>
                        <img
                          src={project.imageUrl}
                          alt={`${project.title} website preview`}
                          className="w-full h-auto border-2 border-[#FFF3DD] block"
                        />
                      </div>
                    </div>
                  )}

                  {/* Embedded Demo Video Player for Nexus Enterprise */}
                  {project.videoUrl && (
                    <div className="lg:col-span-7">
                      <div className="border-[3px] border-[#020E28] bg-[#020E28] text-[#FFF3DD] p-2.5">
                        <div className="flex items-center justify-between px-2 py-1.5 border-b-2 border-[#FFF3DD] mb-2.5 font-pixel-ui text-xs sm:text-sm font-bold">
                          <span>NOW PLAYING // nexus-enterprise-demo.webm</span>
                          <span>VIDEO</span>
                        </div>
                        <video
                          controls
                          preload="metadata"
                          className="w-full aspect-video bg-[#020E28] border-2 border-[#FFF3DD]"
                        >
                          <source src={project.videoUrl} type="video/webm" />
                          Your browser does not support WebM video playback.
                        </video>
                      </div>
                    </div>
                  )}
                </div>
              </RetroWindow>
            ))}
          </div>
        </div>
      </section>

      <MarqueeBanner
        variant="navy"
        items={["CONTACT ME", "LINKEDIN", "TELEGRAM", "INSTAGRAM"]}
      />

      {/* =========================================================
          CONTACT (NAVY #020E28)
         ========================================================= */}
      <ContactSection />

      {/* =========================================================
          RETRO OS TASKBAR
         ========================================================= */}
      <Taskbar />
    </main>
  );
}
