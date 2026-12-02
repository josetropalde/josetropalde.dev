"use client";

import { useState } from "react";
import { ProjectCard, ProjectFeatureCard, type ProjectCardData } from "../cards/ProjectCard";

export type ExplorerItem = { key: string; category: string; card: ProjectCardData };

export function ProjectsExplorer({
  items,
  filters,
  labels,
}: {
  items: ExplorerItem[];
  filters: { value: string; label: string }[];
  labels: { group: string; empty: string; featured: string; role: string; stack: string; cta: string; caseStudy: string };
}) {
  const [active, setActive] = useState("all");
  const shown = active === "all" ? items : items.filter((i) => i.category === active);
  const [featured, ...rest] = active === "all" ? shown : [undefined, ...shown];

  return (
    <>
      <div role="group" aria-label={labels.group} className="flex flex-wrap gap-2">
        {filters.map((f) => {
          const on = f.value === active;
          return (
            <button
              key={f.value}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(f.value)}
              className={`min-h-11 cursor-pointer rounded-pill border-2 border-ink px-[18px] py-2.5 text-small font-semibold leading-tight ${
                on ? "bg-ink text-surface" : "bg-transparent text-ink hover:bg-neutral"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="flex flex-col gap-12">
        {featured && (
          <ProjectFeatureCard
            p={featured.card}
            labels={{ featured: labels.featured, role: labels.role, stack: labels.stack, cta: labels.cta }}
          />
        )}
        {rest.length > 0 && (
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-6">
            {rest.map((i) => i && <ProjectCard key={i.key} p={i.card} cta={labels.caseStudy} thumbHeight="h-[200px]" />)}
          </div>
        )}
        {shown.length === 0 && <p className="text-ink-soft">{labels.empty}</p>}
      </div>
    </>
  );
}
