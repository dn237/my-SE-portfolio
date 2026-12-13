import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { projects, skills, smallerWork } from "@/lib/projects";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Diana Nichvolodova — Software Engineer" },
      { property: "og:title", content: "Diana Nichvolodova — Software Engineer" },
      { property: "og:description", content: "Full-stack software engineer: Python and Django backends, web front ends and Android apps." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "description",
        content:
          "Full-stack software engineer: Python and Django backends, web front ends and Android apps.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-6xl px-6">
        <section className="portfolio-intro py-10 md:py-14">
          <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.18em] text-primary">
            <span aria-hidden="true" className="h-px w-8 bg-primary" />
            Full-stack software engineer
          </p>
          <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <h1 className="max-w-3xl font-display text-[2.5rem] font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-[3.6rem]">
            Full-stack engineer building reliable products, <span className="text-primary">end to end.</span>
          </h1>
          <div>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
            I design and deliver complete software: databases and APIs, web front ends, and native
            Android apps. I take engineering seriously, and I'm always learning the next tool the job
            needs. Open to internship and graduate opportunities.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#work"
              className="rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              See my work
            </a>
            <a
              href="mailto:nichvolodovadiana@gmail.com"
              className="rounded-md border border-border px-5 py-3 text-sm font-medium hover:bg-secondary"
            >
              Get in touch
            </a>
          </div>
          </div>
          </div>
        </section>

        <section id="work" tabIndex={-1} className="py-10 md:py-12">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">Selected work</h2>
            <p className="technical-label text-muted-foreground">Projects / {String(projects.length).padStart(2, "0")}</p>
          </div>
          <ul className="mt-7 grid gap-5 md:grid-cols-2">
            {projects.map((p, i) => (
              <li key={p.slug} className={i === 0 ? "md:col-span-2" : ""}>
                <Link to="/projects/$slug" params={{ slug: p.slug }} className="project-card group block h-full overflow-hidden rounded-lg hover:border-primary">
                  <div className={`grid h-full ${i === 0 ? "md:grid-cols-[1.25fr_1fr]" : ""}`}>
                    <div className="flex min-w-0 flex-col p-6 md:p-8">
                      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                        <span className="technical-label text-primary">{String(i + 1).padStart(2, "0")} / {p.year}</span>
                        {p.status === "in-progress" && <span className="technical-label rounded-sm border border-primary/30 bg-accent px-2.5 py-1 text-primary">In progress</span>}
                      </div>
                      <p className="technical-label mb-3 text-muted-foreground">{p.category}</p>
                      <h3 className="font-display text-2xl font-semibold leading-tight tracking-tight group-hover:text-primary md:text-3xl">{p.title}</h3>
                      <p className="mt-4 text-base leading-relaxed text-muted-foreground">{p.tagline}</p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {p.stack.map((item) => <span key={item} className="rounded-sm bg-secondary px-2.5 py-1 text-xs text-secondary-foreground">{item}</span>)}
                      </div>
                      <div className="mt-auto pt-7"><span className="inline-flex items-center gap-3 text-sm font-semibold text-primary">View case study <ArrowUpRight aria-hidden="true" className="size-4" /></span></div>
                    </div>
                    {i === 0 && <div className="flex flex-col justify-center gap-5 border-t border-border bg-secondary/40 p-6 md:border-t-0 md:border-l md:p-8">
                      <p className="technical-label text-primary">Development focus</p>
                      <ul className="space-y-4">{p.features.map((feature, n) => <li key={feature} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-sm leading-relaxed"><span className="technical-label pt-0.5 text-primary">{String(n + 1).padStart(2, "0")}</span><span>{feature}</span></li>)}</ul>
                      <p className="text-xs text-muted-foreground">{p.phase}</p>
                    </div>}
                    {!!p.preview.media?.length && <div className="border-t border-border bg-secondary/40 p-5">
                      <p className="technical-label mb-4 text-muted-foreground">Actual project screenshots</p>
                      <div className="grid grid-cols-3 items-start gap-3">{p.preview.media.filter((item) => item.kind === "image").map((item) => item.kind === "image" && <img key={item.src} src={item.src} alt={item.alt} width={item.width ?? 1600} height={item.height ?? 900} loading="lazy" className="h-auto w-full rounded-md border border-border" />)}</div>
                    </div>}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-12">
            <h3 className="technical-label text-muted-foreground">Smaller work</h3>
            <ul className="mt-4 grid gap-4 md:grid-cols-2">
              {smallerWork.map((w) => (
                <li key={w.title}>
                  <a href={w.href} target="_blank" rel="noreferrer" className="block h-full rounded-md border border-border bg-card p-5 hover:border-primary">
                    <p className="font-medium">{w.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{w.note}</p>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="about" tabIndex={-1} className="grid gap-10 border-t border-border py-12 md:grid-cols-2 md:gap-16 md:py-16">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">About</h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              I'm a software engineering student working across the full stack: Python and Django
              backends, relational databases, REST APIs, web front ends and Kotlin Android apps. I
              have shipped a production bot, delivered a site for a real client and worked in a team
              on a Django platform. I value clean architecture and maintainable code, and I treat
              every project as a chance to learn something new.
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-8">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group} className="border-t border-border pt-4">
                <dt className="technical-label text-primary">{group}</dt>
                <dd className="mt-3 space-y-1">
                  {items.map((s) => (
                    <p key={s}>{s}</p>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="contact" tabIndex={-1} className="mb-8 rounded-lg border border-border bg-secondary/60 px-6 py-10 md:px-10 md:py-14">
          <h2 className="max-w-2xl font-display text-3xl font-semibold tracking-tight md:text-5xl">Let's build something together.</h2>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-lg">
            <a className="underline decoration-primary underline-offset-4" href="mailto:nichvolodovadiana@gmail.com">Email</a>
            <a className="underline decoration-primary underline-offset-4" href="https://www.linkedin.com/in/diana-nichvolodova" target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="underline decoration-primary underline-offset-4" href="https://github.com/dn237" target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </section>
      </div>
    </div>
  );
}
