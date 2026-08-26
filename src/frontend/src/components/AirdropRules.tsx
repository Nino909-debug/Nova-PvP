import { PackageOpen } from "lucide-react";

const AIRDROP_RULES = [
  "Todos os membros têm de estar com o mesmo preset.",
  "Proibido abusar de bugs do mapa para ter vantagens dos outros players.",
  "Apenas podem participar no AIRDROP Squads com o mínimo de 1 player e máximo de 4 players.",
];

export default function AirdropRules() {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 md:p-10">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/15 text-accent">
          <PackageOpen className="h-5 w-5" />
        </span>
        <div>
          <h3 className="font-display text-lg font-bold uppercase tracking-tight">
            Regras Permanentes
          </h3>
          <p className="text-sm font-medium text-muted-foreground">
            {AIRDROP_RULES.length} regras em vigor
          </p>
        </div>
      </div>

      <ol className="space-y-3">
        {AIRDROP_RULES.map((rule, index) => (
          <li
            key={rule}
            data-ocid={`airdrop_rule_item.${index + 1}`}
            className="flex items-start gap-4 rounded-xl border border-border bg-background p-4 transition-colors hover:border-accent/40 hover:bg-secondary"
          >
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-accent/15 font-mono text-sm font-bold text-accent">
              {index + 1}
            </span>
            <p className="text-base font-medium leading-relaxed text-foreground">
              {rule}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
