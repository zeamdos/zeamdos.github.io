"use client";

import React, { useState } from "react";
import type { SkillGroup } from "@/data/portfolio";

export function SkillsLoadout({ groups }: { groups: SkillGroup[] }) {
  const [active, setActive] = useState<string>("ALL");

  const visibleGroups =
    active === "ALL"
      ? groups
      : groups.filter((g) => g.category === active);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <span className="font-mono-tech text-xs sm:text-sm uppercase tracking-wider text-[#020E28]/65">
          &gt; tech_stack
        </span>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActive("ALL")}
            className={`px-3 py-1.5 rounded-md font-mono-tech text-xs font-semibold uppercase transition-colors cursor-pointer border ${
              active === "ALL"
                ? "bg-[#020E28] text-[#FFF3DD] border-[#020E28]"
                : "text-[#020E28]/75 border-[#020E28]/25 hover:border-[#020E28]"
            }`}
          >
            All ({groups.reduce((sum, g) => sum + g.items.length, 0)})
          </button>
          {groups.map((g) => (
            <button
              key={g.category}
              type="button"
              onClick={() => setActive(g.category)}
              className={`px-3 py-1.5 rounded-md font-mono-tech text-xs font-semibold uppercase transition-colors cursor-pointer border ${
                active === g.category
                  ? "bg-[#020E28] text-[#FFF3DD] border-[#020E28]"
                  : "text-[#020E28]/75 border-[#020E28]/25 hover:border-[#020E28]"
              }`}
            >
              {g.category}
            </button>
          ))}
        </div>
      </div>

      <div
        className={`grid grid-cols-1 ${
          active === "ALL" ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-1"
        } gap-6`}
      >
        {visibleGroups.map((group) => (
          <div key={group.category} className="card-on-cream p-6">
            <h3 className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#020E28]/65 mb-4">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="border border-[#020E28]/25 rounded-md px-2.5 py-1 font-sans-rect text-sm font-medium text-[#020E28]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
