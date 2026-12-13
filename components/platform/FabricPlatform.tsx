import { capabilities, medallion, platformIntro, platformRails, platformStages, type PlatformStage } from "@/content";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

// The Fabric reference architecture, left to right from lg up and top to bottom below, with the
// medallion layers inside the lakehouse, quality and governance rails underneath, then what I own at
// each layer with proof from delivered work. Server-rendered; the only motion is CSS.

// Layer colours live in globals.css (.tone-bronze etc.) so each theme gets a readable shade.
const tones = { bronze: "tone-bronze", silver: "tone-silver", gold: "tone-gold" } as const;

function Arrow() {
  return (
    <div aria-hidden className="flex shrink-0 items-center justify-center py-1 lg:px-0.5 lg:py-0">
      <svg viewBox="0 0 28 12" className="hidden h-3 w-6 lg:block">
        <line x1="0" y1="6" x2="22" y2="6" stroke="var(--accent)" strokeWidth="1.5" className="flow-line" />
        <path d="M21 2l5 4-5 4" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
      </svg>
      <svg viewBox="0 0 12 24" className="h-6 w-3 lg:hidden">
        <line x1="6" y1="0" x2="6" y2="18" stroke="var(--accent)" strokeWidth="1.5" className="flow-line" />
        <path d="M2 17l4 5 4-5" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

function Stage({ s, i }: { s: PlatformStage; i: number }) {
  const lake = s.id === "lakehouse";
  const last = i === platformStages.length - 1;
  return (
    <div
      className={`arch-stage relative flex min-w-0 flex-col rounded-lg border px-3.5 py-3 ${
        lake ? "border-accent/50 bg-[color-mix(in_oklab,var(--panel-2)_92%,var(--accent))]" : last ? "border-accent bg-accent-soft" : "border-line-strong bg-panel-2"
      } lg:flex-1`}
      style={{ animationDelay: `${i * 0.5}s` }}
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
        {String(i + 1).padStart(2, "0")}
        {lake ? <span className="ml-2 text-accent-ink">microsoft fabric</span> : null}
      </p>
      <p className="mt-1 text-[15px] font-medium leading-tight text-fg">{s.label}</p>
      <p className="mt-0.5 text-[12.5px] leading-snug text-muted">{s.detail}</p>
      {lake ? (
        <ol className="mt-3 flex flex-col gap-1.5" aria-label="Medallion layers">
          {medallion.map((m) => (
            <li key={m.layer} className={`flex items-baseline justify-between gap-2 rounded-md border px-2.5 py-1.5 ${tones[m.tone]}`}>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em]">{m.layer}</span>
              <span className="text-right text-[11.5px] leading-tight text-muted">{m.detail}</span>
            </li>
          ))}
        </ol>
      ) : (
        <ul className="mt-auto flex flex-wrap gap-1 pt-3" aria-label={`${s.label} tools`}>
          {s.tech.map((t) => (
            <li key={t} className="rounded border border-line px-1.5 py-0.5 font-mono text-[10.5px] text-muted">
              {t}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function FabricPlatform() {
  return (
    <section id="platform" aria-labelledby="platform-title" className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-20">
      <SectionLabel index="01" label="Fabric data engineering" title="Source to boardroom, engineered on Microsoft Fabric." id="platform-title" />
      <p className="-mt-4 mb-8 max-w-2xl text-base leading-relaxed text-muted md:-mt-6 md:text-lg">{platformIntro}</p>

      <Reveal className="panel p-4 md:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
          <span>reference_architecture.fabric</span>
          <span className="flex items-center gap-1.5 text-pos">
            <span className="pulse-dot size-1.5 rounded-full bg-pos" aria-hidden />
            data flowing
          </span>
        </div>

        <ol className="flex flex-col items-stretch lg:flex-row" aria-label="Data flow through the platform">
          {platformStages.map((s, i) => (
            <li key={s.id} className={`flex flex-col items-stretch lg:flex-row ${s.id === "lakehouse" ? "lg:flex-[1.55]" : "lg:flex-1"} lg:min-w-0`}>
              {i > 0 ? <Arrow /> : null}
              <Stage s={s} i={i} />
            </li>
          ))}
        </ol>

        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {platformRails.map((r) => (
            <div
              key={r.label}
              className={`flex items-center gap-3 rounded-lg border border-dashed px-3.5 py-2.5 ${
                r.tone === "pos" ? "border-pos/50 bg-pos/5" : "border-line-strong"
              }`}
            >
              <Icon name={r.tone === "pos" ? "check" : "lock"} className={`size-4 shrink-0 ${r.tone === "pos" ? "text-pos" : "text-muted"}`} />
              <p className="text-[13px] leading-snug text-muted">
                <span className="mr-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-fg">{r.label}</span>
                {r.detail}
              </p>
            </div>
          ))}
        </div>
      </Reveal>

      <h3 className="mt-12 font-mono text-[11px] uppercase tracking-[0.16em] text-faint">What I own at each layer · and where I&apos;ve done it</h3>
      <ul className="mt-4 grid gap-4 md:grid-cols-2">
        {capabilities.map((c) => (
          <Reveal as="li" key={c.title} className="panel flex flex-col p-5 md:p-6">
            <div className="flex items-start gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-line-strong text-accent-ink">
                <Icon name={c.icon} className="size-5" />
              </span>
              <div>
                <h4 className="font-display text-xl font-medium tracking-tight text-fg">{c.title}</h4>
                <p className="mt-1 text-[15px] leading-relaxed text-muted">{c.text}</p>
              </div>
            </div>
            <ul className="mt-5 divide-y divide-line border-t border-line">
              {c.proof.map((p) => (
                <li key={p.what} className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <span className="flex gap-2 text-[13.5px] leading-snug text-fg">
                    <span aria-hidden className="text-pos">
                      ✓
                    </span>
                    {p.what}
                  </span>
                  <span className="shrink-0 pl-5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-accent-ink sm:pl-0 sm:text-right">{p.where}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
