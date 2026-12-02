"use client";

import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { DATA } from "@/data/resume";
import { useState } from "react";

const BLUR_FADE_DELAY = 0.04;

type FilterType = "all" | "web" | "ai-ml";

export default function ProjectsSection() {
  const [filter, setFilter] = useState<FilterType>("all");

  const filteredProjects = DATA.projects.filter((project) => {
    if (filter === "all") return true;
    if (filter === "web") return project.category === "web" || project.category === "both";
    if (filter === "ai-ml") return project.category === "ai-ml" || project.category === "both";
    return true;
  });

  return (
    <div className="flex min-h-0 flex-col gap-y-8">
      <div className="flex flex-col gap-y-4 items-center justify-center">
        <div className="flex items-center w-full">
          <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
          <div className="border bg-primary z-10 rounded-xl px-4 py-1">
            <span className="text-background text-sm font-medium">Projects</span>
          </div>
          <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
        </div>
        <div className="flex flex-col gap-y-3 items-center justify-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Featured Projects</h2>
          <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance text-center max-w-[650px]">
            Focused on machine learning engineering, NLP, systems, and full-stack web applications.
          </p>
        </div>
        {/* Project Filter Controls */}
        <div className="flex items-center gap-2 p-1 border rounded-xl bg-muted/50 mt-2" role="tablist" aria-label="Project filter">
          <button
            type="button"
            role="tab"
            aria-selected={filter === "all"}
            onClick={() => setFilter("all")}
            className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              filter === "all"
                ? "bg-background text-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            All ({DATA.projects.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === "web"}
            onClick={() => setFilter("web")}
            className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              filter === "web"
                ? "bg-background text-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Web ({DATA.projects.filter((p) => p.category === "web" || p.category === "both").length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === "ai-ml"}
            onClick={() => setFilter("ai-ml")}
            className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              filter === "ai-ml"
                ? "bg-background text-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            AI / ML ({DATA.projects.filter((p) => p.category === "ai-ml" || p.category === "both").length})
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-[800px] mx-auto auto-rows-fr">
        {filteredProjects.map((project, id) => (
          <BlurFade
            key={project.title}
            delay={BLUR_FADE_DELAY * 2 + id * 0.05}
            className="h-full"
          >
            <ProjectCard
              href={project.links && project.links.length > 0 ? project.href : undefined}
              key={project.title}
              title={project.title}
              description={project.description}
              dates={project.dates}
              tags={project.technologies}
              image={project.image}
              video={project.video}
              links={project.links}
            />
          </BlurFade>
        ))}
      </div>
    </div>
  );
}
