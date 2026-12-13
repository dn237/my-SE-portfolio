import { ArrowUpRight, ImageIcon } from "lucide-react";
import type { Project } from "@/lib/projects";

export function ProjectPreview({ project }: { project: Project }) {
  const media = project.preview.media ?? [];
  return (
    <section aria-labelledby="project-preview-heading" className="mt-12 overflow-hidden rounded-2xl border border-border">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border px-6 py-5">
        <h2 id="project-preview-heading" className="text-sm font-semibold">Project preview</h2>
        {project.live && (
          <a href={project.live.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline">
            Open live demo <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        )}
      </div>
      {media.length > 0 ? (
        <div className="grid items-start gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3">
          {media.map((item, index) => (
            <figure key={item.src} className="min-w-0">
              {item.kind === "image" ? (
                <a href={item.src} target="_blank" rel="noreferrer" className="block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
                  <img src={item.src} alt={item.alt} width={item.width ?? 1600} height={item.height ?? 900} loading={index === 0 ? "eager" : "lazy"} fetchPriority={index === 0 ? "high" : "auto"} className="h-auto w-full rounded-lg bg-secondary object-contain" />
                  <figcaption className="mt-3 text-sm text-muted-foreground">{item.alt} · Open full-size screenshot</figcaption>
                </a>
              ) : (
                <video src={item.src} poster={item.poster} controls playsInline preload="none" aria-label={`${project.title} demo recording`} className="aspect-video w-full rounded-lg bg-secondary object-contain" />
              )}
            </figure>
          ))}
        </div>
      ) : (
        <div className="flex min-h-64 flex-col items-center justify-center bg-secondary/40 px-6 py-12 text-center sm:aspect-[16/7]">
          <ImageIcon aria-hidden="true" className="mb-5 size-8 text-muted-foreground" />
          <p className="text-lg font-semibold">{project.preview.title}</p>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">{project.preview.description}</p>
          <span className="mt-6 rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">{project.status === "in-progress" ? "Development previews not yet added" : "Screenshots or demo recording not yet added"}</span>
        </div>
      )}
    </section>
  );
}