import { Check, Menu, Server, Swords, X } from "lucide-react";
import { useState } from "react";

const NAV_LINKS = [
  { href: "#modo-pvp", label: "Modo PvP" },
  { href: "#airdrop", label: "Airdrop" },
  { href: "#dominacao-solo", label: "Dominação Solo" },
];

const SERVER_IP = "87.237.53.76";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyIp = async () => {
    try {
      await navigator.clipboard.writeText(SERVER_IP);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/90 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <a
          href="#top"
          className="flex items-center gap-2"
          data-ocid="brand_link"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Swords className="h-5 w-5" />
          </span>
          <span className="font-display text-xl font-bold uppercase tracking-tight">
            Nova <span className="text-primary">PvP</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-semibold uppercase tracking-wide text-muted-foreground md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-ocid="nav_link"
              className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={copyIp}
            data-ocid="header_server_ip_button"
            aria-label="Copiar IP do servidor"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-semibold text-foreground transition-all hover:border-primary/40 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
          >
            <Server className="h-4 w-4 text-primary" />
            <span className="font-mono">{SERVER_IP}</span>
            {copied ? <Check className="h-4 w-4 text-emerald-400" /> : null}
          </button>
          <a
            href="https://discord.gg/UKmJRafY2u"
            target="_blank"
            rel="noreferrer"
            data-ocid="header_discord_button"
            className="rounded-lg bg-primary px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-primary-foreground transition-all hover:bg-primary/85 hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
          >
            Entrar no Discord
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          data-ocid="menu_toggle"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav
          className="border-t border-border bg-card md:hidden"
          data-ocid="mobile_menu"
        >
          <div className="container flex flex-col gap-1 py-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                data-ocid="mobile_nav_link"
                className="rounded-lg px-3 py-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={copyIp}
              data-ocid="mobile_server_ip_button"
              aria-label="Copiar IP do servidor"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              <Server className="h-4 w-4 text-primary" />
              <span className="font-mono">{SERVER_IP}</span>
              {copied ? <Check className="h-4 w-4 text-emerald-400" /> : null}
            </button>
            <a
              href="https://discord.gg/UKmJRafY2u"
              target="_blank"
              rel="noreferrer"
              data-ocid="mobile_discord_button"
              className="mt-2 rounded-lg bg-primary px-5 py-3 text-center text-sm font-bold uppercase tracking-wide text-primary-foreground transition-colors hover:bg-primary/85"
            >
              Entrar no Discord
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
