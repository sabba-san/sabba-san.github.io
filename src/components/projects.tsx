import Image from "next/image";

const dlpStack = ["Python", "Flask", "Babylon.js", "AI Vision", "HTML/CSS/JS"];

const moreProjects = [
  {
    name: "llm-circular-uum",
    status: "In progress · Private, demo on request",
    description:
      "Bilingual (BM/English) Q&A over UUM circulars, handbooks and forms. Answers come with page- and clause-level citations and links to the right form.",
    tech: ["Python", "PostgreSQL + pgvector", "Gemini / Groq", "Docker"],
  },
  {
    name: "CoPED PULSE",
    status: "In progress",
    description:
      "Lightweight LMS where instructors build and publish courses, and learners enroll and work through them module by module.",
    tech: ["Laravel", "React", "Inertia.js", "SQLite"],
    href: "https://github.com/sabba-san/CoPED-PULSE",
  },
  {
    name: "Sabbalens",
    status: "Side project",
    description:
      "Photo pipeline that reads EXIF GPS and camera data, reverse-geocodes the location, and schedules posts to a Telegram channel.",
    tech: ["FastAPI", "Pillow", "Leaflet", "Telegram Bot API"],
    href: "https://github.com/sabba-san/sabbalens",
  },
];

function ArrowUpRight({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17L17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

function Shot({ src, alt, sizes, className = "" }: { src: string; alt: string; sizes: string; className?: string }) {
  return (
    <div className={`relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-surface ${className}`}>
      <Image src={src} alt={alt} fill className="object-cover" sizes={sizes} />
    </div>
  );
}

function Tags({ items, label }: { items: string[]; label: string }) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted" aria-label={label}>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-24 md:py-32 scroll-mt-16">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] mb-14 md:mb-20">
          Selected work
        </h2>

        <article className="grid md:grid-cols-12 gap-10 md:gap-14 items-start">
          <div className="md:col-span-7 space-y-4">
            <Shot
              src="/photos/project/view pic.png"
              alt="DLP Advisor 3D visualizer interface"
              sizes="(max-width: 768px) 100vw, 58vw"
            />
            <div className="grid grid-cols-2 gap-4">
              <Shot
                src="/photos/project/borang-tuntutan.png"
                alt="DLP Advisor Borang Tuntutan PDF form"
                sizes="(max-width: 768px) 50vw, 29vw"
              />
              <Shot
                src="/photos/project/house dev related with homeowner.png"
                alt="DLP Advisor homeowner dashboard"
                sizes="(max-width: 768px) 50vw, 29vw"
              />
            </div>
          </div>

          <div className="md:col-span-5 md:pt-2 space-y-6">
            <div>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.035em] leading-[1.02]">
                DLP Advisor
              </h3>
              <p className="mt-3 text-sm text-muted">
                Final-year project · Full-stack developer · Solo project
              </p>
            </div>

            <p className="text-base sm:text-lg text-muted leading-relaxed">
              A centralized LegalTech web ecosystem designed to automate and
              manage property defect claims for homeowners under the Malaysian
              HDA 1966. The platform integrates an AI vision scanner to classify
              damage severity and features an interactive 3D visualizer for
              placing spatial pins on defect locations. It compiles data into a
              legally compliant Tribunal Borang 1 PDF in under 90 seconds.
            </p>

            <Tags items={dlpStack} label="DLP Advisor tech stack" />

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
              <a
                href="https://github.com/sabba-san/pcd-v32"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors duration-300 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded"
              >
                Source on GitHub
                <ArrowUpRight size={10} />
              </a>
            </div>
          </div>
        </article>

        <ul className="mt-24 md:mt-32 border-t border-border">
          {moreProjects.map((p) => {
            const row = (
              <>
                <div className="md:col-span-4">
                  <h3
                    className={`text-2xl font-semibold tracking-[-0.03em] ${
                      p.href
                        ? "transition-colors duration-300 group-hover:text-accent"
                        : ""
                    }`}
                  >
                    {p.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{p.status}</p>
                </div>
                <div className="md:col-span-7 space-y-3">
                  <p className="text-base text-muted leading-relaxed max-w-[60ch]">
                    {p.description}
                  </p>
                  <Tags items={p.tech} label={`${p.name} tech stack`} />
                </div>
              </>
            );

            return (
              <li key={p.name} className="border-b border-border">
                {p.href ? (
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group grid gap-3 md:grid-cols-12 md:gap-10 py-8 md:py-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
                  >
                    {row}
                    <div className="hidden md:flex md:col-span-1 justify-end pt-2 text-muted transition-[color,transform] duration-300 group-hover:text-accent group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                      <ArrowUpRight size={18} />
                    </div>
                    <span className="sr-only">(opens on GitHub)</span>
                  </a>
                ) : (
                  <div className="grid gap-3 md:grid-cols-12 md:gap-10 py-8 md:py-10">
                    {row}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
