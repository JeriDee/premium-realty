import { Banknote } from "lucide-react";
import { formatNaira } from "@/lib/format";
import type { PaymentStage } from "@/data/properties";
import Reveal from "@/components/ui/Reveal";

export default function PaymentPlan({
  plan,
}: {
  plan: PaymentStage[];
}) {
  const total = plan.reduce((sum, stage) => sum + stage.amount, 0);

  return (
    <div className="overflow-hidden rounded-lg border border-line bg-white">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-cream/70 px-6 py-5">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-sm bg-gold/15 text-gold-dark">
            <Banknote className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-display text-lg font-semibold text-ink">
              Payment Plan
            </h3>
            <p className="text-xs text-muted">
              Flexible milestones · subject to final agreement
            </p>
          </div>
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
          Total · {formatNaira(total)}
        </p>
      </div>

      {/* Stages */}
      <div className="divide-y divide-line">
        {plan.map((stage, i) => (
          <Reveal key={stage.stage} delay={Math.min(i * 0.06, 0.3)}>
            <div className="flex flex-col gap-2 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
              <div className="flex items-start gap-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-gold/40 font-display text-sm font-semibold text-gold-dark">
                  {i + 1}
                </span>
                <div>
                  <h4 className="font-display text-base font-semibold text-ink">
                    {stage.stage}
                  </h4>
                  <p className="mt-0.5 text-sm text-muted">{stage.description}</p>
                </div>
              </div>
              <p className="shrink-0 pl-12 font-display text-base font-semibold text-primary sm:pl-0">
                {formatNaira(stage.amount)}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
