import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import hero from "@/assets/hero-pavilion.jpg";
import courtyard from "@/assets/courtyard.jpg";
import cliff from "@/assets/cliff-villa.jpg";
import pool from "@/assets/pool-pavilion.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Halden & Vey — Architecture for quiet lives" },
      {
        name: "description",
        content:
          "Architecture studio designing calm, light-filled homes, pavilions and public spaces across the Mediterranean and beyond.",
      },
    ],
  }),
  component: Index,
});

const NAV = ["Studio", "Projects", "Process", "Journal", "Contact"];

const PROJECTS = [
  { img: cliff, name: "Casa Arenal", place: "Menorca, Spain", year: "2025", kind: "Residence" },
  { img: pool, name: "Lumen Reading Hall", place: "Aarhus, Denmark", year: "2024", kind: "Public library" },
  { img: courtyard, name: "The Maple Court", place: "Kyoto, Japan", year: "2023", kind: "Private courtyard" },
];

const STEPS = [
  { n: "01", t: "Listen", d: "We walk the site at dawn and dusk, and learn how you want to live before drawing a line." },
  { n: "02", t: "Compose", d: "Massing, light studies and material samples, refined in your hands, not just on screen." },
  { n: "03", t: "Build", d: "One team from permit to handover, with our architects on site every week." },
];

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }): ReactNode {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(([e]) => {
      if (e !== undefined && e.isIntersecting) {
        setShown(true);
        io.disconnect();
      }
    }, { threshold: 0.15 });
    if (el !== null) {
      io.observe(el);
    }
    return () => {
      io.disconnect();
    };
  }, []);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-1000 ease-out ${shown ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
    >
      {children}
    </div>
  );
}

function Hero(): ReactNode {
  const [p, setP] = useState({ x: 0, y: 0 });
  const [scroll, setScroll] = useState(0);
  useEffect(() => {
    const onScroll = (): void => {
      setScroll(window.scrollY);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return (
    <section
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setP({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
      }}
      className="relative h-[100svh] min-h-[640px] overflow-hidden bg-[oklch(0.36_0.2_264)] text-bone"
    >
      <img
        src={hero}
        alt="White concrete pavilion with red maples under a cobalt sky"
        width={1920}
        height={1088}
        className="absolute inset-x-0 bottom-0 h-[92%] w-full object-cover object-bottom transition-transform duration-700 ease-out"
        style={{ transform: `translate3d(${p.x * -24}px, ${p.y * -14 + scroll * 0.25}px, 0) scale(1.06)` }}
      />
      <div className="absolute inset-0 bg-linear-to-b from-cobalt-deep/50 via-transparent to-transparent" />

      <header className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-6 pt-6">
        <a href="#" className="flex items-center gap-2 text-sm font-medium tracking-tight">
          <span className="h-2.5 w-2.5 rounded-full bg-crimson" /> Halden &amp; Vey
        </a>
        <nav className="hidden gap-8 text-sm text-bone/80 md:flex">
          {NAV.map((n) => (
            <a key={n} href={`#${n.toLowerCase()}`} className="transition-colors hover:text-bone">{n}</a>
          ))}
        </nav>
        <a href="#contact" className="rounded-full bg-bone px-4 py-2 text-sm font-medium text-cobalt-deep transition-transform hover:scale-105">
          Begin a project
        </a>
      </header>

      <div
        className="relative z-10 mx-auto mt-[5vh] max-w-5xl px-6 text-center transition-transform duration-700 ease-out"
        style={{ transform: `translate3d(${p.x * 14}px, ${p.y * 10 - scroll * 0.15}px, 0)`, opacity: Math.max(0, 1 - scroll / 500) }}
      >
        <div className="animate-rise mx-auto inline-flex items-center gap-2 rounded-full border border-bone/25 bg-bone/10 px-1.5 py-1 pr-4 text-xs backdrop-blur-md">
          <span className="rounded-full bg-crimson px-2 py-0.5 font-medium">New</span>
          Casa Arenal wins the 2026 Mies Coastal Prize
        </div>
        <h1 className="animate-rise mt-6 font-display text-[clamp(3rem,8vw,7.5rem)] leading-[0.9] tracking-[-0.03em] [animation-delay:120ms]">
          Spaces that let
          <br />
          your life <em className="text-bone/80">breathe</em>
        </h1>
        <p className="animate-rise mx-auto mt-6 max-w-md text-balance text-sm text-bone/75 [animation-delay:260ms] md:text-base">
          An independent studio designing homes, pavilions and public rooms shaped by light, stillness and the land they sit on.
        </p>
        <div className="animate-rise mt-8 flex justify-center gap-3 [animation-delay:380ms]">
          <a href="#projects" className="rounded-full border border-bone/30 bg-cobalt-deep/40 px-5 py-2.5 text-sm backdrop-blur-md transition-colors hover:bg-bone/20">
            View projects
          </a>
          <a href="#contact" className="group inline-flex items-center gap-1.5 rounded-full bg-bone px-5 py-2.5 text-sm font-medium text-cobalt-deep">
            Talk to us <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-6 z-10 mx-auto hidden max-w-7xl justify-between px-6 text-xs font-medium text-cobalt-deep/70 md:flex">
        <span>Est. 2009 · Copenhagen / Lisbon</span>
        <span>Scroll to explore ↓</span>
        <span>47 built works · 12 countries</span>
      </div>
    </section>
  );
}

function Index(): ReactNode {
  return (
    <main className="bg-background font-sans text-foreground">
      <Hero />

      <section id="studio" className="mx-auto grid max-w-7xl gap-12 px-6 py-28 md:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.2em] text-crimson">The studio</p>
        </Reveal>
        <Reveal delay={100}>
          <p className="font-display text-4xl leading-[1.1] tracking-tight md:text-6xl">
            We build fewer things, more carefully. Every project begins with a question:
            <span className="text-primary italic"> what should this place feel like at 7am?</span>
          </p>
          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-border pt-8">
            {[["47", "Built works"], ["16", "Architects"], ["9", "Design awards"]].map(([a, b]) => (
              <div key={b}>
                <div className="font-display text-5xl text-primary">{a}</div>
                <div className="mt-1 text-sm text-muted-foreground">{b}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section id="projects" className="mx-auto max-w-7xl px-6 pb-28">
        <div className="mb-10 flex items-end justify-between">
          <h2 className="font-display text-5xl tracking-tight md:text-7xl">Selected work</h2>
          <a href="#" className="hidden text-sm underline-offset-4 hover:underline sm:block">All 47 projects</a>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map((pr, i) => (
            <Reveal key={pr.name} delay={i * 120}>
              <a href="#" className={`group block ${i === 0 ? "md:col-span-2" : ""}`}>
                <div className={`overflow-hidden rounded-2xl ${i === 0 ? "aspect-[16/8]" : "aspect-[4/3]"}`}>
                  <img src={pr.img} alt={pr.name} loading="lazy" width={1280} height={960} className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105" />
                </div>
                <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
                  <div className="min-w-0">
                    <h3 className="font-display text-3xl">{pr.name}</h3>
                    <p className="text-sm text-muted-foreground">{pr.kind} · {pr.place} · {pr.year}</p>
                  </div>
                  <ArrowUpRight className="h-6 w-6 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="overflow-hidden border-y border-border py-6">
        <div className="animate-marquee flex w-max gap-12 font-display text-5xl italic text-primary/80">
          {Array.from({ length: 2 }).flatMap((_, k) =>
            ["Light", "Stillness", "Concrete", "Shadow", "Garden", "Horizon", "Craft"].map((w) => (
              <span key={`${k}${w}`} className="flex items-center gap-12">{w}<span className="h-2 w-2 rounded-full bg-crimson" /></span>
            )),
          )}
        </div>
      </div>

      <section id="process" className="mx-auto max-w-7xl px-6 py-28">
        <p className="text-xs uppercase tracking-[0.2em] text-crimson">Process</p>
        <h2 className="mt-4 max-w-3xl font-display text-5xl tracking-tight md:text-7xl">Three movements, one team.</h2>
        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 120}>
              <div className="h-full bg-background p-8 transition-colors hover:bg-card">
                <span className="text-sm text-muted-foreground">{s.n}</span>
                <h3 className="mt-16 font-display text-4xl">{s.t}</h3>
                <p className="mt-3 text-muted-foreground">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="journal" className="bg-cobalt-deep py-28 text-bone">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Reveal>
            <p className="font-display text-4xl leading-tight md:text-6xl">
              “They didn't design a house. They designed the way morning light moves through our week.”
            </p>
            <p className="mt-8 text-sm text-bone/70">Inés &amp; Tomás Ferrer — Casa Arenal, Menorca</p>
          </Reveal>
        </div>
      </section>

      <section id="contact" className="relative overflow-hidden">
        <img src={hero} alt="" loading="lazy" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-cobalt-deep/60" />
        <div className="relative mx-auto max-w-7xl px-6 py-36 text-center text-bone">
          <h2 className="font-display text-6xl tracking-tight md:text-8xl">Let's draw your <em>first line</em>.</h2>
          <p className="mx-auto mt-5 max-w-md text-bone/80">We take on six new commissions a year. Tell us about your site and what you hope to feel there.</p>
          <a href="mailto:studio@haldenvey.com" className="mt-8 inline-flex items-center gap-2 rounded-full bg-bone px-6 py-3 font-medium text-cobalt-deep transition-transform hover:scale-105">
            studio@haldenvey.com <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      <footer className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-6 py-10 text-sm text-muted-foreground sm:flex-row">
        <span className="flex items-center gap-2 text-foreground"><span className="h-2.5 w-2.5 rounded-full bg-crimson" /> Halden &amp; Vey</span>
        <span>Nyhavn 18, Copenhagen · Rua das Flores 42, Lisbon</span>
        <span>© 2026 Halden &amp; Vey Architects</span>
      </footer>
    </main>
  );
}
