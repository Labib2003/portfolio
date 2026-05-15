"use client";

import { Album, BookOpen, Palette, Play } from "lucide-react";
import Reveal from "@/src/components/Reveal";

const music = [
  { initial: "B", name: "The Beatles", desc: "Melodic Complexity / Structural Innovation", color: "text-primary border-primary/20 bg-primary/10 group-hover/item:bg-primary/20" },
  { initial: "D", name: "Bob Dylan", desc: "Lyrical Density / Cultural Commentary", color: "text-secondary border-secondary/20 bg-secondary/10 group-hover/item:bg-secondary/20" },
  { initial: "IM", name: "Iron Maiden", desc: "Operatic Scale / Rhythmic Precision", color: "text-error border-error/20 bg-error/10 group-hover/item:bg-error/20" },
];

const films = [
  { title: "Tarantino Collection", desc: "Non-linear Storytelling" },
  { title: "Tom Cruise Series", desc: "Precision & Performance" },
  { title: "The Godfather", desc: "Heritage & Hierarchy" },
];

const literature = [
  {
    title: "Brave New World & 1984",
    quote: "The duality of societal control: through pleasure or through pain.",
    tags: ["DYSTOPIAN", "PHILOSOPHY"],
    color: "bg-tertiary/30 group-hover/lit:bg-tertiary",
  },
  {
    title: "Dan Brown Anthology",
    quote: "Symbology as a bridge between the historical and the structural.",
    tags: ["MYSTERY", "SYMBOLISM"],
    color: "bg-primary/30 group-hover/lit:bg-primary",
  },
];

const passions = [
  "Analog photography of brutalist architecture across Eastern Europe.",
  "Restoring vintage 1970s tube amplifiers for vinyl playback.",
  "Curating a private library of first-edition dystopian fiction.",
];

export default function Hobbies() {
  return (
    <div className="max-w-7xl mx-auto px-gutter py-xl">
      <Reveal>
        <section className="pb-xl border-b border-outline-variant mb-xl">
          <div className="flex flex-col gap-xs">
            <div className="flex items-center gap-sm font-label-md text-label-md text-tertiary uppercase">
              <span>PATH: /ROOT/ASSETS/EXPLORE</span>
              <span className="w-2 h-4 bg-tertiary animate-[blink_1s_step-end_infinite]" />
            </div>
            <h1 className="font-headline-lg text-headline-lg text-on-surface uppercase mt-sm tracking-tight">
              Creative Archive
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl line-clamp-2">
              Beyond the code and the terminal lies a space of raw creative output. My exploration
              is defined by the pursuit of classic storytelling—the intersection of literature,
              cinematic tension, and the sonic depth of vintage rock.
            </p>
          </div>
        </section>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-lg auto-rows-min">
        <Reveal delay={0.05} className="md:col-span-8 h-full">
          <section className="h-full p-lg bg-surface-container border border-outline-variant rounded-xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <h1 className="font-headline-lg text-headline-lg text-primary mb-md">THE ART OF HUMAN ANALOG</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed mb-lg max-w-2xl">
              Beyond the code and the terminal lies a space of raw creative output. My exploration
              is defined by the pursuit of classic storytelling—the intersection of literature,
              cinematic tension, and the sonic depth of vintage rock.
            </p>
            <div className="flex gap-md">
              <span className="px-md py-xs bg-secondary/10 border border-secondary/20 text-secondary font-code-sm text-code-sm rounded-full">CREATIVE_CORE</span>
              <span className="px-md py-xs bg-tertiary/10 border border-tertiary/20 text-tertiary font-code-sm text-code-sm rounded-full">ANALOG_ETHOS</span>
            </div>
          </section>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-4 h-full">
          <section className="h-full p-lg bg-surface-container-high border border-outline-variant rounded-xl flex flex-col gap-md">
            <div className="flex items-center gap-sm">
              <Album className="w-5 h-5 text-secondary" />
              <h2 className="font-headline-md text-headline-md text-on-surface">SONIC_INPUT</h2>
            </div>
            <div className="space-y-sm">
              {music.map((m) => (
                <div
                  key={m.name}
                  className="p-sm bg-surface-container-low border border-outline-variant rounded flex items-center gap-md hover:bg-surface-container-highest transition-colors cursor-pointer group/item"
                >
                  <div className={`w-10 h-10 rounded flex items-center justify-center font-bold transition-colors ${m.color}`}>
                    {m.initial}
                  </div>
                  <div>
                    <p className="font-bold text-on-surface">{m.name}</p>
                    <p className="text-[11px] text-on-surface-variant">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal delay={0.15} className="md:col-span-12 h-full">
          <section className="h-full p-lg bg-surface-container-low border border-outline-variant rounded-xl">
            <div className="flex justify-between items-end mb-lg">
              <div>
                <h2 className="font-headline-md text-headline-md text-secondary">CINEMATIC_REELS</h2>
                <p className="font-code-sm text-code-sm text-on-surface-variant mt-xs">Visual Narrative &amp; Directional Style</p>
              </div>
              <span className="font-code-sm text-code-sm text-outline hover:text-primary transition-colors cursor-pointer">VIEW_ALL_COLLECTION</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
              {films.map((f) => (
                <div key={f.title} className="group cursor-pointer">
                  <div className="aspect-[2/3] bg-surface-container-highest rounded-lg mb-sm overflow-hidden relative border border-outline-variant group-hover:border-primary/30 transition-all flex items-center justify-center">
                    <Play className="w-12 h-12 text-primary/30 group-hover:text-primary/60 transition-colors" />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
                  </div>
                  <p className="font-bold text-on-surface group-hover:text-primary transition-colors">{f.title}</p>
                  <p className="text-[12px] text-on-surface-variant">{f.desc}</p>
                </div>
              ))}
              <div className="group cursor-pointer">
                <div className="aspect-[2/3] bg-surface-container-highest rounded-lg mb-sm overflow-hidden border border-primary/20 group-hover:border-primary/50 transition-all">
                  <div className="w-full h-full flex flex-col items-center justify-center p-lg text-center bg-primary/5 group-hover:bg-primary/10 transition-colors">
                    <Play className="w-12 h-12 text-primary mb-md group-hover:scale-110 transition-transform" />
                    <p className="font-code-sm text-code-sm text-on-surface">REWATCHING: <br />A FEW GOOD MEN</p>
                  </div>
                </div>
                <p className="font-bold text-on-surface">Active Screening</p>
                <p className="text-[12px] text-on-surface-variant">Dialogue Mastery</p>
              </div>
            </div>
          </section>
        </Reveal>

        <Reveal delay={0.2} className="md:col-span-7 h-full">
          <section className="h-full p-lg bg-surface-container border border-outline-variant rounded-xl">
            <div className="flex items-center gap-sm mb-lg">
              <BookOpen className="w-5 h-5 text-tertiary" />
              <h2 className="font-headline-md text-headline-md text-on-surface">MANUSCRIPT_CACHE</h2>
            </div>
            <div className="flex flex-col gap-md">
              {literature.map((lit) => (
                <div
                  key={lit.title}
                  className="flex gap-lg p-md bg-surface-container-low rounded-lg border border-outline-variant hover:border-tertiary/50 transition-all group/lit"
                >
                  <div className={`flex-shrink-0 w-1 rounded-full transition-colors ${lit.color}`} />
                  <div>
                    <h3 className="font-bold text-on-surface">{lit.title}</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant mt-xs italic">
                      &ldquo;{lit.quote}&rdquo;
                    </p>
                    <div className="flex gap-sm mt-sm">
                      {lit.tags.map((t) => (
                        <span
                          key={t}
                          className="text-[10px] px-sm py-[2px] bg-outline-variant/30 text-on-surface-variant rounded"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal delay={0.25} className="md:col-span-5 h-full">
          <section className="h-full p-lg bg-surface-container-highest border border-outline-variant rounded-xl overflow-hidden relative">
            <div className="absolute -right-10 -bottom-10 opacity-5 pointer-events-none">
              <Palette className="w-48 h-48 text-on-surface" />
            </div>
            <div className="relative z-10 h-full flex flex-col">
              <h2 className="font-headline-md text-headline-md text-primary mb-md">PASSION_ARTIFACTS</h2>
              <ul className="space-y-md font-body-md text-body-md text-on-surface flex-grow">
                {passions.map((p, i) => (
                  <li key={i} className="flex items-start gap-sm group/artifact">
                    <span className="text-secondary font-bold transition-transform group-hover/artifact:translate-x-1">
                      {String(i + 1).padStart(2, "0")}.
                    </span>
                    <span className="text-on-surface-variant group-hover:text-on-surface transition-colors">{p}</span>
                  </li>
                ))}
              </ul>
              <button className="mt-xl w-full py-md bg-primary text-on-primary font-bold text-body-lg rounded-lg hover:bg-primary/90 active:scale-[0.98] transition-all duration-150 cursor-pointer">
                LOAD_GALLERY_MODULE
              </button>
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
