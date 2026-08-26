import { Shield } from "lucide-react";
import AirdropRules from "./AirdropRules";
import DominacaoSoloRules from "./DominacaoSoloRules";
import PvpRules from "./PvpRules";

interface RulesSectionProps {
  id: string;
  title: string;
  description: string;
}

function renderContent(id: string) {
  switch (id) {
    case "modo-pvp":
      return <PvpRules />;
    case "airdrop":
      return <AirdropRules />;
    case "dominacao-solo":
      return <DominacaoSoloRules />;
    default:
      return null;
  }
}

export default function RulesSection({
  id,
  title,
  description,
}: RulesSectionProps) {
  return (
    <section
      id={id}
      data-ocid="rules_section"
      className="scroll-mt-20 border-t border-border bg-background py-16 md:py-24"
    >
      <div className="container">
        <div className="mb-10 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/15 text-primary">
            <Shield className="h-6 w-6" />
          </span>
          <div>
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
              {title}
            </h2>
            <p className="mt-1 text-sm font-medium text-muted-foreground">
              {description}
            </p>
          </div>
        </div>
        {renderContent(id)}
      </div>
    </section>
  );
}
