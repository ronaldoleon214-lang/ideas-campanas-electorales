import { ArrowRight } from "lucide-react";

interface TimelinePhase {
  num: string;
  name: string;
  rule: string;
  query: string;
}

const PHASES: TimelinePhase[] = [
  {
    num: "01",
    name: "Precampaña",
    rule: "Solo a militancia; prohibido pedir voto general",
    query: "¿Qué se puede hacer en precampaña, intercampaña y campaña?"
  },
  {
    num: "02",
    name: "Intercampaña",
    rule: "Silencio de propuestas y cero proselitismo",
    query: "¿Qué se puede hacer en precampaña, intercampaña y campaña?"
  },
  {
    num: "03",
    name: "Campaña",
    rule: "Voto abierto, mítines, pauta y textiles",
    query: "¿Qué artículos promocionales y lonas sí están permitidos?"
  },
  {
    num: "04",
    name: "Veda (3 días)",
    rule: "Apagar pauta y suspender encuestas/actos",
    query: "¿Qué puedo publicar durante los 3 días de Veda Electoral?"
  }
];

interface CampaignTimelineStripProps {
  onSelectPhase: (query: string) => void;
}

export function CampaignTimelineStrip({
  onSelectPhase
}: CampaignTimelineStripProps) {
  return (
    <section className="border-b border-[#E2E8F0] bg-white py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PHASES.map((phase) => (
            <button
              key={phase.num}
              type="button"
              onClick={() => onSelectPhase(phase.query)}
              className="group flex items-start justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 text-left transition-all hover:border-[#10B981] hover:bg-[#ECFDF5]"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-extrabold text-[#10B981]">
                    {phase.num}
                  </span>
                  <span className="font-display text-sm font-bold text-[#0F172A]">
                    {phase.name}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-snug text-[#64748B]">
                  {phase.rule}
                </p>
              </div>
              <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-[#94A3B8] transition-transform group-hover:translate-x-0.5 group-hover:text-[#10B981]" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
