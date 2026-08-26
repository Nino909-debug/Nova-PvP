import { ChevronDown, Swords } from "lucide-react";

const DISCORD_URL = "https://discord.gg/UKmJRafY2u";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-background">
      <img
        src="/assets/nova-banner.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-60"
      />
      <div className="absolute inset-0 bg-grid" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background"
        aria-hidden="true"
      />
      <div className="container relative flex flex-col items-center py-24 text-center md:py-32">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
          <Swords className="h-4 w-4" />
          Servidor FiveM
        </span>
        <h1 className="font-display text-5xl font-bold uppercase leading-tight tracking-tight text-glow md:text-7xl">
          Nova <span className="text-primary">PvP</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg font-medium text-muted-foreground md:text-xl">
          As regras oficiais do servidor. Conheça os modos de jogo, as regras de
          PvP e os airdrops antes de entrar na batalha.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noreferrer"
            data-ocid="hero_discord_button"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-4 font-display text-base font-bold uppercase tracking-wide text-primary-foreground transition-all hover:bg-primary/85 hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Entrar no Discord
          </a>
          <a
            href="#modo-pvp"
            data-ocid="hero_rules_button"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-8 py-4 font-display text-base font-bold uppercase tracking-wide text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Ver regras
            <ChevronDown className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
