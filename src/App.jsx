import {
  ArrowUpRight,
  Github,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";

const PROJECTS = [
  {
    name: "SARC Data Portal Ragbot",
    year: "2026",
    blurb:
      "Natural-language interface over an alumni database. Ask a question in English, get back structured results. NL → SQL via Gemini, FastAPI backend, React frontend, MySQL on Aiven, deployed on GCP Cloud Run.",
    tags: ["Python", "FastAPI", "Gemini", "React", "GCP"],
    href: "https://github.com/arnavg22/SARC-Data-Portal-Ragbot",
  },
  // TODO: replace these placeholders with your real side projects.
  {
    name: "agent-scratchpad",
    year: "2026",
    blurb:
      "Lightweight harness for prototyping LLM agents — pluggable tools, replayable runs, no framework lock-in. Built to understand what production agent loops actually need.",
    tags: ["Python", "LLMs", "Agents"],
    href: "#",
  },
  {
    name: "tiny-rag",
    year: "2025",
    blurb:
      "A minimal RAG pipeline I built to learn the moving parts. Embeds, retrieves, and answers — all in under 200 lines, no dependencies you didn't already need.",
    tags: ["RAG", "Embeddings"],
    href: "#",
  },
];

const STACK = [
  {
    title: "Backend",
    items: ["Python", "FastAPI", "SQLAlchemy", "MySQL", "Redis"],
  },
  {
    title: "Frontend",
    items: ["React", "Vite", "Tailwind", "TypeScript"],
  },
  {
    title: "AI / Data",
    items: ["Gemini", "spaCy", "pandas", "RAG", "Agents"],
  },
  {
    title: "Cloud",
    items: ["GCP Cloud Run", "Secret Manager", "Docker", "Cloud Build"],
  },
];

function Section({ id, title, children }) {
  return (
    <section id={id} className="relative mt-24 sm:mt-32">
      <div className="mb-8 flex items-baseline gap-4">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-500">
          {title}
        </span>
        <div className="h-px flex-1 bg-neutral-800" />
      </div>
      {children}
    </section>
  );
}

function Pill({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-neutral-800 bg-neutral-900/60 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-neutral-400">
      {children}
    </span>
  );
}

function ProjectCard({ project }) {
  const external = project.href && project.href !== "#";
  const Tag = external ? "a" : "div";
  return (
    <Tag
      href={external ? project.href : undefined}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={`group block rounded-2xl border border-neutral-800 bg-neutral-950/40 p-6 transition ${
        external
          ? "hover:border-accent/40 hover:bg-neutral-900/40"
          : "opacity-90"
      }`}
    >
      <div className="mb-3 flex items-start justify-between gap-4">
        <h3 className="text-lg font-medium text-neutral-100">
          {project.name}
          {external && (
            <ArrowUpRight className="ml-1.5 inline h-4 w-4 -translate-y-0.5 text-neutral-500 transition group-hover:translate-x-0.5 group-hover:-translate-y-1 group-hover:text-accent" />
          )}
        </h3>
        <span className="shrink-0 font-mono text-xs text-neutral-500">
          {project.year}
        </span>
      </div>
      <p className="mb-4 text-sm leading-relaxed text-neutral-400">
        {project.blurb}
      </p>
      <div className="flex flex-wrap gap-2">
        {project.tags.map((t) => (
          <Pill key={t}>{t}</Pill>
        ))}
      </div>
    </Tag>
  );
}

export default function App() {
  return (
    <div className="relative grain min-h-screen overflow-hidden">
      {/* Decorative blurred accent — anchors the top-left without being heavy */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-3xl"
      />

      <main className="relative z-10 mx-auto max-w-2xl px-6 py-16 sm:py-24">
        {/* Header */}
        <header className="flex items-center justify-between">
          <span className="font-mono text-sm text-neutral-400">
            <span className="text-accent">ps</span>/portfolio
          </span>
          <nav className="hidden gap-6 font-mono text-xs uppercase tracking-wider text-neutral-500 sm:flex">
            <a href="#work" className="hover:text-neutral-200">
              Work
            </a>
            <a href="#stack" className="hover:text-neutral-200">
              Stack
            </a>
            <a href="#contact" className="hover:text-neutral-200">
              Contact
            </a>
          </nav>
        </header>

        {/* Hero */}
        <section className="mt-20 sm:mt-28">
          <div className="mb-5 flex items-center gap-2 font-mono text-xs text-neutral-500">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            Available for interesting problems
          </div>
          <h1 className="text-balance text-4xl font-medium leading-[1.1] tracking-tight text-neutral-100 sm:text-5xl">
            Priyansh Singh
          </h1>
          <p className="mt-5 max-w-xl text-balance text-lg leading-relaxed text-neutral-400">
            Engineer building at the intersection of AI and data.
            Currently shipping production LLM systems at{" "}
            <span className="text-neutral-200">Agaamin Technologies</span>.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-medium text-neutral-950 transition hover:bg-accent/90"
            >
              See the work
            </a>
            <a
              href="mailto:priyanshs042005@gmail.com"
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-800 px-4 py-2 text-sm text-neutral-200 transition hover:border-neutral-700 hover:bg-neutral-900"
            >
              <Mail className="h-3.5 w-3.5" />
              Get in touch
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4 text-xs text-neutral-500">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              India
            </span>
            <span className="text-neutral-700">·</span>
            <a
              href="https://github.com/Priyanshs-ingh"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-neutral-300"
            >
              <Github className="h-3.5 w-3.5" />
              Priyanshs-ingh
            </a>
          </div>
        </section>

        {/* About */}
        <Section id="about" title="About">
          <div className="space-y-4 text-neutral-300">
            <p>
              I build software that turns messy data into clear answers —
              APIs, agents, and the unglamorous glue that holds them together.
              Lately, that means putting LLMs into production where they
              actually have to work.
            </p>
            <p className="text-neutral-400">
              I prefer simple solutions over clever ones, and shipping over
              speculating.
            </p>
          </div>
        </Section>

        {/* Work */}
        <Section id="work" title="Selected work">
          <div className="grid gap-4">
            {PROJECTS.map((p) => (
              <ProjectCard key={p.name} project={p} />
            ))}
          </div>
        </Section>

        {/* Stack */}
        <Section id="stack" title="Stack">
          <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {STACK.map((group) => (
              <div key={group.title}>
                <h4 className="mb-3 font-mono text-xs uppercase tracking-wider text-neutral-500">
                  {group.title}
                </h4>
                <ul className="space-y-1.5 text-sm text-neutral-300">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-accent/70" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        {/* Contact */}
        <Section id="contact" title="Contact">
          <div className="rounded-2xl border border-neutral-800 bg-neutral-950/40 p-8">
            <p className="mb-6 text-neutral-300">
              Open to interesting problems, AI/ML collaborations, and full-time
              opportunities.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:priyanshs042005@gmail.com"
                className="inline-flex items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900 px-4 py-2.5 text-sm text-neutral-100 transition hover:border-accent/40 hover:bg-neutral-800"
              >
                <Mail className="h-4 w-4 text-accent" />
                priyanshs042005@gmail.com
              </a>
              <a
                href="https://github.com/Priyanshs-ingh"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900 px-4 py-2.5 text-sm text-neutral-100 transition hover:border-accent/40 hover:bg-neutral-800"
              >
                <Github className="h-4 w-4 text-accent" />
                github.com/Priyanshs-ingh
              </a>
            </div>
          </div>
        </Section>

        {/* Footer */}
        <footer className="mt-24 flex items-center justify-between border-t border-neutral-900 pt-8 font-mono text-xs text-neutral-600">
          <span>
            © {new Date().getFullYear()} Priyansh Singh
          </span>
          <span>Built with React, Vite, Tailwind.</span>
        </footer>
      </main>
    </div>
  );
}
