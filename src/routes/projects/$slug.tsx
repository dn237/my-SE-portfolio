import type { ReactNode } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ProjectPreview } from "@/components/ProjectPreview";
import { getCaseStudy, getProject } from "@/lib/projects";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project, caseStudy: getCaseStudy(params.slug) };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.project.title} — Diana Nichvolodova` },
          { name: "description", content: loaderData.project.tagline },
          { property: "og:title", content: `${loaderData.project.title} — Diana Nichvolodova` },
          { property: "og:description", content: loaderData.project.tagline },
          { property: "og:type", content: "article" },
          { name: "twitter:card", content: "summary" },
        ]
      : [{ title: "Project — Diana Nichvolodova" }, { name: "robots", content: "noindex" }],
  }),
  component: ProjectPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-6 py-32 text-center">
      <h1 className="font-display text-5xl">Project not found</h1>
      <Link to="/" className="mt-6 inline-block text-primary underline">Back home</Link>
    </div>
  ),
  errorComponent: () => (
    <div className="mx-auto max-w-2xl px-6 py-32 text-center">
      <h1 className="font-display text-4xl">This page didn't load</h1>
      <Link to="/" className="mt-6 inline-block text-primary underline">Back home</Link>
    </div>
  ),
});

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-border py-8 md:grid-cols-[200px_minmax(0,1fr)]">
      <h2 className="technical-label font-medium text-primary">{title}</h2>
      <div className="text-base leading-relaxed">{children}</div>
    </section>
  );
}

function ProjectPage() {
  const { project: p, caseStudy: cs } = Route.useLoaderData();
  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-5xl px-6 pb-24">
        <Link to="/" hash="work" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft aria-hidden="true" className="size-4" /> All work
        </Link>
        <p className="mt-10 text-sm uppercase tracking-[0.2em] text-primary">{p.category} · {p.year}</p>
        <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight md:text-6xl">{p.title}</h1>
        {p.status === "in-progress" && (
          <span className="mt-5 inline-flex rounded-full border border-primary/40 px-4 py-1.5 technical-label text-primary">
            In progress
          </span>
        )}
        <p className="mt-6 max-w-2xl text-xl text-muted-foreground">{p.tagline}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {p.live && (
            <a href={p.live.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90">
              {p.live.label} <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          )}
          <a href={p.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium hover:bg-secondary">
            View code <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>
        <ProjectPreview project={p} />
        <div className="mt-16">
          <Section title="My role"><p>{p.role}</p></Section>
          {p.phase && <Section title="Where it stands"><p>{p.phase}</p></Section>}
          <Section title="Stack">
            <ul className="flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <li key={s} className="rounded-full bg-secondary px-3 py-1 text-sm">{s}</li>
              ))}
            </ul>
          </Section>
          {cs ? (
            <>
              <Section title="Summary"><p className="font-medium">{cs.summary}</p></Section>
              <Section title="The problem"><p>{cs.problem}</p></Section>
              <Section title="Technical decisions">
                <ol className="space-y-6">
                  {cs.decisions.map((d, i) => (
                    <li key={d.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                      <span className="text-sm font-semibold text-primary">0{i + 1}</span>
                      <div>
                        <p className="font-semibold">{d.title}</p>
                        <p className="mt-1 text-muted-foreground">{d.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Section>
              <Section title={p.status === "in-progress" ? "Expected outcomes" : "Outcomes"}>
                <ul className="list-disc space-y-2 pl-5">
                  {cs.outcomes.map((o) => <li key={o}>{o}</li>)}
                </ul>
              </Section>
            </>
          ) : (
            <Section title="The problem"><p>{p.problem}</p></Section>
          )}
          <Section title="Key features">
            <ul className="list-disc space-y-2 pl-5">
              {p.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
          </Section>
          {p.targets && (
            <Section title="Quality targets">
              <ul className="list-disc space-y-2 pl-5">
                {p.targets.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </Section>
          )}
          <Section title="Next"><p className="text-muted-foreground">{p.next}</p></Section>
        </div>
      </div>
    </div>
  );
}
