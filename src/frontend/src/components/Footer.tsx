import { Check, Server, Swords } from "lucide-react";
import { useState } from "react";

const DISCORD_URL = "https://discord.gg/UKmJRafY2u";
const SERVER_IP = "87.237.53.76";

export default function Footer() {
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
    <footer className="border-t border-border bg-card">
      <div className="container flex flex-col items-center gap-6 py-12 text-center">
        <a
          href="#top"
          className="flex items-center gap-2"
          data-ocid="footer_brand_link"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Swords className="h-4 w-4" />
          </span>
          <span className="font-display text-lg font-bold uppercase tracking-tight">
            Nova <span className="text-primary">PvP</span>
          </span>
        </a>

        <p className="max-w-xl text-sm font-medium text-muted-foreground">
          As regras podem ser atualizadas a qualquer momento. Sempre confira
          esta página antes de entrar no servidor para garantir que está jogando
          de acordo com as regras mais recentes.
        </p>

        <button
          type="button"
          onClick={copyIp}
          data-ocid="footer_server_ip_button"
          aria-label="Copiar IP do servidor"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-6 py-3 font-mono text-sm font-semibold text-foreground transition-all hover:border-primary/40 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
        >
          <Server className="h-4 w-4 text-primary" />
          {SERVER_IP}
          {copied ? <Check className="h-4 w-4 text-emerald-400" /> : null}
        </button>

        <a
          href={DISCORD_URL}
          target="_blank"
          rel="noreferrer"
          data-ocid="footer_discord_link"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-display text-sm font-bold uppercase tracking-wide text-primary-foreground transition-all hover:bg-primary/85 hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
        >
          Entrar no Discord
        </a>

        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Nova PvP. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
