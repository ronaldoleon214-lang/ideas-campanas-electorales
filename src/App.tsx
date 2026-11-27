import { useState } from "react";
import { Search, ArrowRight, CheckCircle2, Calendar, ShieldAlert } from "lucide-react";
import { CampaignTimelineStrip } from "./components/CampaignTimelineStrip";
import { CampaignSimulator } from "./components/CampaignSimulator";
import { TrafficLightSection } from "./components/TrafficLightSection";

const QUICK_PROMPTS = [
  "¿Qué contenido NO puedo subir?",
  "¿Qué se permite en precampaña?",
  "Reglas de veda electoral"
];

export function App() {
  const [heroQuery, setHeroQuery] = useState("");
  const [dispatchedQuery, setDispatchedQuery] = useState<{
    text: string;
    id: number;
  } | null>(null);

  const launchQuery = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setDispatchedQuery({ text: trimmed, id: Date.now() });
    setHeroQuery("");
    document.getElementById("agente")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      {/* Compact Ideas Disruptivas Header */}
      <header className="sticky top-0 z-50 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#inicio" className="flex items-center gap-3">
            <div className="flex h-10 items-center gap-2.5 rounded-xl bg-[#0F172A] px-3.5 text-white shadow-xs">
              <img
                src="/logo-ideas.png"
                alt="Ideas Disruptivas"
                className="h-6 w-6 object-contain brightness-0 invert"
              />
              <img
                src="/logo-ideas-wordmark.png"
                alt="Ideas Disruptivas - innovación para la vida"
                className="h-6 w-auto object-contain brightness-0 invert"
              />
            </div>
            <div className="hidden sm:block">
              <p className="font-display text-sm font-bold leading-tight text-[#0F172A]">
                Guía Inteligente de Campañas
              </p>
              <p className="text-[11px] text-[#64748B]">
                Asistente Electoral Preventivo
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium text-[#475569] md:flex">
            <a href="#agente" className="hover:text-[#059669]">
              Agente en Vivo
            </a>
            <a href="#semaforo" className="hover:text-[#059669]">
              Semáforo Legal
            </a>
          </nav>

          <a
            href="#agente"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#10B981] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#059669]"
          >
            <span>Consultar Ahora</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      <main>
        {/* Visual 2-Column Hero with Full-Bleed Backdrop + Featured Photo Card */}
        <section
          id="inicio"
          className="relative overflow-hidden bg-[#0F172A] py-10 text-white sm:py-14"
        >
          <img
            src="/images/urnas-campanas.jpg"
            alt="Campañas electorales y participación ciudadana en México"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-30"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0F172A]/95 via-[#0F172A]/85 to-[#0F172A]/60" />
          <div className="pointer-events-none absolute right-0 bottom-0 left-0 h-1 bg-gradient-to-r from-[#10B981] via-[#2DD4BF] to-[#10B981]" />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              {/* Left: Headline + Search */}
              <div className="text-center lg:col-span-6 lg:text-left">
                <span className="inline-flex items-center rounded-full border border-[#10B981]/40 bg-[#10B981]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#34D399]">
                  Ideas Disruptivas · Guía de Campañas
                </span>

                <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.2rem] lg:leading-[1.07]">
                  Qué sí y qué no hacer en{" "}
                  <span className="text-[#34D399]">Campañas Políticas</span>
                </h1>

                <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base lg:mx-0">
                  Resuelve al instante dudas de candidaturas, equipos y
                  ciudadanía sobre fechas, veda electoral, pauta en redes y
                  contenido permitido o prohibido.
                </p>

                {/* Instant Search Bar */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    launchQuery(heroQuery);
                  }}
                  className="mx-auto mt-6 flex max-w-xl items-center overflow-hidden rounded-2xl border border-white/20 bg-white p-1.5 shadow-2xl shadow-black/40 lg:mx-0"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-2.5 px-3">
                    <Search className="h-4 w-4 shrink-0 text-[#10B981]" />
                    <input
                      type="text"
                      value={heroQuery}
                      onChange={(e) => setHeroQuery(e.target.value)}
                      placeholder="Ej. ¿Puedo subir videos con menores? ¿Cuándo es la veda?"
                      className="min-w-0 w-full bg-transparent py-2 text-xs text-[#0F172A] placeholder:text-[#64748B] focus:outline-none sm:text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#10B981] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#059669] sm:px-5 sm:text-sm"
                  >
                    <span>Preguntar</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>

                {/* Quick prompt chips */}
                <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
                  {QUICK_PROMPTS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => launchQuery(p)}
                      className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-[#F1F5F9] backdrop-blur-sm transition-colors hover:border-[#34D399] hover:bg-[#10B981] hover:text-white"
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {/* Right: Visual Featured Photo Card */}
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#1E293B] shadow-2xl shadow-black/50">
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <img
                      src="/images/hero-campanas.jpg"
                      alt="Equipo consultando reglas de campaña en plataforma digital"
                      className="h-full w-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/20 to-transparent" />

                    <div className="absolute right-4 bottom-4 left-4 rounded-2xl border border-white/15 bg-[#0F172A]/90 p-4 backdrop-blur-md">
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded bg-[#10B981] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                          Verificación Previa
                        </span>
                        <span className="text-[11px] font-medium text-[#94A3B8]">
                          LGIPE · Fiscalización · Redes
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm font-bold text-white">
                        “¿Puedo pautar este video en Meta o grabar en un evento público?”
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 divide-x divide-white/10 bg-[#0F172A] py-3.5 text-center text-xs">
                    <div className="px-2">
                      <div className="flex items-center justify-center gap-1 font-bold text-[#34D399]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Permitido</span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-[#94A3B8]">
                        Qué sí hacer
                      </p>
                    </div>
                    <div className="px-2">
                      <div className="flex items-center justify-center gap-1 font-bold text-white">
                        <Calendar className="h-3.5 w-3.5 text-[#34D399]" />
                        <span>Fechas</span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-[#94A3B8]">
                        Etapas y veda
                      </p>
                    </div>
                    <div className="px-2">
                      <div className="flex items-center justify-center gap-1 font-bold text-white">
                        <ShieldAlert className="h-3.5 w-3.5 text-[#34D399]" />
                        <span>Contenido</span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-[#94A3B8]">
                        Redes y pauta
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <CampaignTimelineStrip onSelectPhase={launchQuery} />
        <CampaignSimulator externalQuery={dispatchedQuery} />
        <TrafficLightSection />
      </main>

      {/* Compact Ideas Disruptivas Footer */}
      <footer className="border-t border-[#1E293B] bg-[#0F172A] py-8 text-center text-xs text-[#94A3B8] sm:text-left">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-3">
            <img
              src="/logo-ideas.png"
              alt="Ideas Disruptivas"
              className="h-6 w-6 object-contain brightness-0 invert"
            />
            <span className="font-semibold text-white">
              Ideas Disruptivas
            </span>
            <span className="hidden text-[#475569] sm:inline">·</span>
            <span>
              Agente de Orientación para Campañas Políticas.
            </span>
          </div>
          <p className="text-[#64748B]">
            Herramienta informativa preventiva. No sustituye asesoría jurídica
            electoral formal.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
