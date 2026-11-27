import { CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import { TRAFFIC_LIGHT_RULES } from "../data/campaignRules";

const STYLE_MAP = {
  emerald: {
    border: "border-[#A7F3D0]",
    badge: "bg-[#ECFDF5] text-[#047857]",
    icon: CheckCircle2,
    iconColor: "text-[#10B981]",
    image: "/images/campana-voto.jpg"
  },
  amber: {
    border: "border-[#FDE68A]",
    badge: "bg-[#FFFBEB] text-[#B45309]",
    icon: AlertTriangle,
    iconColor: "text-[#F59E0B]",
    image: "/images/campana-inclusion.jpg"
  },
  rose: {
    border: "border-[#FECDD3]",
    badge: "bg-[#FFF1F2] text-[#BE123C]",
    icon: XCircle,
    iconColor: "text-[#F43F5E]",
    image: "/images/urnas-campanas.jpg"
  }
} as const;

export function TrafficLightSection() {
  return (
    <section id="semaforo" className="bg-white py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-col justify-between gap-4 text-center md:flex-row md:items-end md:text-left">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#059669]">
              Referencia Rápida
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              Semáforo de Campañas Políticas
            </h2>
          </div>
          <p className="mx-auto max-w-md text-sm text-[#64748B] md:mx-0">
            Resumen visual de lo permitido, lo que requiere autorización y lo
            estrictamente sancionado.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {TRAFFIC_LIGHT_RULES.map((group) => {
            const cfg = STYLE_MAP[group.color as keyof typeof STYLE_MAP];
            const Icon = cfg.icon;
            return (
              <div
                key={group.status}
                className={`overflow-hidden rounded-2xl border ${cfg.border} bg-white shadow-xs`}
              >
                {/* Visual image header */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0F172A]">
                  <img
                    src={cfg.image}
                    alt={group.label}
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-[#0F172A]/20 to-transparent" />
                  <span
                    className={`absolute bottom-3 left-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold shadow-sm ${cfg.badge}`}
                  >
                    <Icon className={`h-4 w-4 ${cfg.iconColor}`} />
                    {group.label}
                  </span>
                </div>

                <ul className="space-y-3 p-4 sm:p-6">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Icon
                        className={`mt-0.5 h-4 w-4 shrink-0 ${cfg.iconColor}`}
                      />
                      <span className="text-sm leading-relaxed text-[#334155]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
