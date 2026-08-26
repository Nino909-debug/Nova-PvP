import { Check, ShieldX } from "lucide-react";

const PVP_RULES = [
  "É obrigatório ter FairPlay",
  "Proibido o uso de cheats.",
  "Proibido usar a skin default.",
  "Proibido roubar carros nas Safe Zones.",
  "Proibido suicidar-se para dar save a loot.",
  "Proibido matar teammates.",
  "Proibido morrer afogado para dar save a loot.",
  "Proibido fazer RMT ( Vender itens por dinheiro real ou trocar os mesmos do servidor por itens / dinheiro de outro jogo ou servidor ).",
  "Proibido revistar/carregar alguém pela parede.",
  "Proibido jogar nas extremidades das Safe Zones.",
  "Proibido jogar com roupa diferente estando em squad/crew.",
  "Proibido dar revive a inimigos e matar (intuito de farmar kd).",
  "Proibido jogar em telhado ou de um sítio alto para players no chão.",
  "Proibido qualquer ação dentro de arbustos (revistar / reviver / jogar).",
  "Proibido tapar portas/portões com veículos para trancar outros players.",
  "Proibido fazer-se passar por outro jogador dentro do servidor (inclusive staff).",
  "Proibido roubar itens em trocas que os players estejam a fazer dentro da safe zone.",
  "Proibido ficar à espera que jogadores saiam das Safe Zones para fazer farm de kills.",
  "Proibido o abuso de um bug, como por exemplo duplicar armas, matar dentro de paredes etc.",
  "Permitido falar morto.",
  "Permitido roubar em /carregar.",
  "Permitido abusar da first person para matar dentro dos blindados.",
  "Para reportar um jogador, é obrigatório apresentar clips como prova.",
  "Todos os jogadores que estão em squads/crew devem usar a mesma roupa e ped. Sugestão: /copiarpreset id",
  "Qualquer player que abra ticket/entre suporte e falte ao respeito a staff irá ser fechado o ticket/levar disconnect e atribuída a devida punição.",
  'Proibido o abuso dos carros VIP/Blindados para atrapalhar o PvP de outros players (ficar a "atropelar" com o blindado, não deixar um jogador dar revive ou revistar seja dando cover com o carro ao lado ou em cima do corpo, não estar constantemente a sair do carro e entrar para matar um jogador e andar às voltas dos players para os distrair / bait).',
];

function isAllowed(rule: string) {
  return rule.toLowerCase().startsWith("permitido");
}

export default function PvpRules() {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 md:p-10">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/15 text-destructive">
          <ShieldX className="h-5 w-5" />
        </span>
        <div>
          <h3 className="font-display text-lg font-bold uppercase tracking-tight">
            Regras Permanentes
          </h3>
          <p className="text-sm font-medium text-muted-foreground">
            {PVP_RULES.length} regras em vigor
          </p>
        </div>
      </div>

      <ol className="space-y-3">
        {PVP_RULES.map((rule, index) => {
          const allowed = isAllowed(rule);
          return (
            <li
              key={rule}
              data-ocid={`pvp_rule_item.${index + 1}`}
              className={`flex items-start gap-4 rounded-xl border p-4 transition-colors ${
                allowed
                  ? "border-emerald-500/30 bg-emerald-500/5 hover:border-emerald-500/50"
                  : "border-border bg-background hover:border-primary/40 hover:bg-secondary"
              }`}
            >
              <span
                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md font-mono text-sm font-bold ${
                  allowed
                    ? "bg-emerald-500/15 text-emerald-400"
                    : "bg-primary/15 text-primary"
                }`}
              >
                {allowed ? <Check className="h-4 w-4" /> : index + 1}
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
