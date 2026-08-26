import { Flag } from "lucide-react";

const DOMINACAO_SOLO_RULES = [
  "Proibido o uso de shotgun.",
  "Proibido ficar a dominar dentro de carro.",
  "Proibido entrar com carros dentro das dominações.",
  "O PvP é permitido nas zonas envolventes à dominação",
  "Proibido ficar a acampar nos acessos para as zonas de dominação (estradas, becos, etc).",
  "Mínimo de 1 pessoa e máximo de 2 pessoas ( Na dominação como nas zonas envolventes ).",
  "Quanto à dominação solo na Esquadra, a zona dentro do quadrado verde apresentado na imagem abaixo faz parte da dominação enquanto a zona do quadrado vermelho não faz parte da dominação, tendo em conta isto é proibido a troca de pvp entre estas duas zonas.",
];

function isAllowed(rule: string) {
  return rule.toLowerCase().includes("permitido");
}

export default function DominacaoSoloRules() {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 md:p-10">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/15 text-accent">
          <Flag className="h-5 w-5" />
        </span>
        <div>
          <h3 className="font-display text-lg font-bold uppercase tracking-tight">
            Regras Permanentes
          </h3>
          <p className="text-sm font-medium text-muted-foreground">
            {DOMINACAO_SOLO_RULES.length} regras em vigor
          </p>
        </div>
      </div>

      <ol className="space-y-3">
        {DOMINACAO_SOLO_RULES.map((rule, index) => {
          const allowed = isAllowed(rule);
          return (
            <li
              key={rule}
              data-ocid={`dominacao_solo_rule_item.${index + 1}`}
              className={`flex items-start gap-4 rounded-xl border p-4 transition-colors ${
                allowed
                  ? "border-emerald-500/30 bg-emerald-500/5 hover:border-emerald-500/50"
                  : "border-border bg-background hover:border-accent/40 hover:bg-secondary"
              }`}
            >
              <span
                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md font-mono text-sm font-bold ${
                  allowed
                    ? "bg-emerald-500/15 text-emerald-400"
                    : "bg-accent/15 text-accent"
                }`}
              >
                {index + 1}
              </span>
              <p className="text-base font-medium leading-relaxed text-foreground">
                {rule}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
