import { useState, useRef, useEffect } from "react";
import {
  Send,
  ShieldCheck,
  BookOpen,
  RotateCcw,
  CheckCircle2,
  MessageSquareText,
  Calendar,
  Ban,
  Megaphone,
  Building2,
  Share2,
  Cpu,
  Clock,
  Users,
  AlertTriangle,
  BarChart3,
  User
} from "lucide-react";
import {
  CANDIDATE_QUESTIONS,
  CONTENT_QUESTIONS,
  CITIZEN_QUESTIONS,
  FOLLOWUP_CAMPAIGN_ANSWERS,
  type CampaignQA,
  type CampaignProfile
} from "../data/campaignRules";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string[];
  source?: string;
  actionLabel?: string;
}

const PROFILE_DATA: Record<
  CampaignProfile,
  { questions: CampaignQA[]; defaultIndex: number }
> = {
  "Candidaturas y Equipos": { questions: CANDIDATE_QUESTIONS, defaultIndex: 0 },
  "Contenido y Redes": { questions: CONTENT_QUESTIONS, defaultIndex: 0 },
  Ciudadanía: { questions: CITIZEN_QUESTIONS, defaultIndex: 0 }
};

const ICONS: Record<string, typeof Calendar> = {
  "fechas-etapas": Calendar,
  "prohibido-campana": Ban,
  "propaganda-fisica": Megaphone,
  "servidores-publicos": Building2,
  "contenido-prohibido": AlertTriangle,
  "pauta-digital": Share2,
  "ia-deepfakes": Cpu,
  "veda-redes": Clock,
  "ciudadano-redes": Users,
  "denunciar-campana": ShieldCheck,
  encuestas: BarChart3
};

function buildSeed(profile: CampaignProfile): ChatMessage[] {
  const { questions, defaultIndex } = PROFILE_DATA[profile];
  const qa = questions[defaultIndex];
  return [
    { id: `u-${profile}`, role: "user", content: [qa.question] },
    {
      id: `a-${profile}`,
      role: "assistant",
      content: qa.answer,
      source: qa.source,
      actionLabel: qa.actionLabel
    }
  ];
}

function findBestMatch(query: string, pool: CampaignQA[]): CampaignQA | null {
  const q = query.toLowerCase();
  const all = [
    ...pool,
    ...CANDIDATE_QUESTIONS,
    ...CONTENT_QUESTIONS,
    ...CITIZEN_QUESTIONS
  ];
  if (
    q.includes("contenido") ||
    q.includes("subir") ||
    q.includes("video") ||
    q.includes("menor") ||
    q.includes("religi")
  ) {
    return CONTENT_QUESTIONS[0];
  }
  if (q.includes("pauta") || q.includes("meta") || q.includes("tiktok")) {
    return CONTENT_QUESTIONS[1];
  }
  if (q.includes("ia") || q.includes("deepfake") || q.includes("inteligencia")) {
    return CONTENT_QUESTIONS[2];
  }
  if (q.includes("veda")) {
    return q.includes("red") ? CONTENT_QUESTIONS[3] : CANDIDATE_QUESTIONS[0];
  }
  if (
    q.includes("precamp") ||
    q.includes("intercamp") ||
    q.includes("fecha") ||
    q.includes("etapa")
  ) {
    return CANDIDATE_QUESTIONS[0];
  }
  if (
    q.includes("prohib") ||
    q.includes("multa") ||
    q.includes("dadiva") ||
    q.includes("dádiva") ||
    q.includes("tope")
  ) {
    return CANDIDATE_QUESTIONS[1];
  }
  if (q.includes("lona") || q.includes("playera") || q.includes("propaganda")) {
    return CANDIDATE_QUESTIONS[2];
  }
  if (q.includes("servidor") || q.includes("funcionario") || q.includes("134")) {
    return CANDIDATE_QUESTIONS[3];
  }
  if (q.includes("denunci") || q.includes("fisel") || q.includes("compra")) {
    return CITIZEN_QUESTIONS[1];
  }
  if (q.includes("encuesta")) {
    return CITIZEN_QUESTIONS[2];
  }
  return all.find((i) => i.question.toLowerCase().includes(q)) ?? null;
}

interface CampaignSimulatorProps {
  externalQuery?: { text: string; id: number } | null;
}

export function CampaignSimulator({ externalQuery }: CampaignSimulatorProps) {
  const [profile, setProfile] = useState<CampaignProfile>(
    "Candidaturas y Equipos"
  );
  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    buildSeed("Candidaturas y Equipos")
  );
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [activeId, setActiveId] = useState<string>(CANDIDATE_QUESTIONS[0].id);
  const scrollRef = useRef<HTMLDivElement>(null);

  const questions = PROFILE_DATA[profile].questions;

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  useEffect(() => {
    if (externalQuery?.text) {
      handleAsk(externalQuery.text);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalQuery]);

  const switchProfile = (next: CampaignProfile) => {
    setProfile(next);
    const { questions: qList, defaultIndex } = PROFILE_DATA[next];
    setActiveId(qList[defaultIndex].id);
    setMessages(buildSeed(next));
    setInput("");
    setIsTyping(false);
  };

  const handleAsk = (text: string, preset?: CampaignQA) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", content: [trimmed] }
    ]);
    setInput("");
    setIsTyping(true);
    if (preset) setActiveId(preset.id);

    setTimeout(() => {
      const matched = preset ?? findBestMatch(trimmed, questions);
      const reply: ChatMessage = matched
        ? {
            id: `a-${Date.now()}`,
            role: "assistant",
            content: matched.answer,
            source: matched.source,
            actionLabel: matched.actionLabel
          }
        : {
            id: `a-${Date.now()}`,
            role: "assistant",
            content: [
              "Puedo orientarte sobre etapas (precampaña, intercampaña, campaña y veda), qué contenido digital o propaganda física está permitida, reglas para servidores públicos y denuncias.",
              "Selecciona una pregunta frecuente del panel o escribe tu duda específica."
            ],
            source: "Guía Normativa de Campañas · Ideas Disruptivas"
          };

      setMessages((prev) => [...prev, reply]);
      setIsTyping(false);
    }, 420);
  };

  const handleFollowup = (label: string) => {
    if (isTyping) return;
    const f = FOLLOWUP_CAMPAIGN_ANSWERS[label];
    if (!f) {
      handleAsk(label);
      return;
    }
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", content: [label] }
    ]);
    setIsTyping(true);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: f.content,
          source: f.source
        }
      ]);
      setIsTyping(false);
    }, 360);
  };

  return (
    <section
      id="agente"
      className="border-y border-[#E2E8F0] bg-[#F8FAFC] py-10 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-4 text-center md:flex-row md:items-end md:text-left">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#059669]">
              Agente en Vivo · Ideas Disruptivas
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              Consulta qué se puede y qué no hacer
            </h2>
          </div>
          <button
            type="button"
            onClick={() => switchProfile(profile)}
            className="inline-flex items-center gap-2 self-center rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-semibold text-[#334155] transition-colors hover:border-[#10B981] hover:text-[#059669] md:self-auto"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reiniciar chat
          </button>
        </div>

        <div className="grid items-stretch gap-5 lg:grid-cols-12">
          {/* Left panel */}
          <div className="flex flex-col justify-between gap-3 lg:col-span-4">
            <div className="flex-1 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs">
              <div className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                <MessageSquareText className="h-3.5 w-3.5 text-[#10B981]" />
                <span>Temas · {profile}</span>
              </div>
              <div className="space-y-1.5">
                {questions.map((item) => {
                  const active = activeId === item.id;
                  const Icon = ICONS[item.id] ?? MessageSquareText;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleAsk(item.question, item)}
                      className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-all ${
                        active
                          ? "border-[#10B981] bg-[#0F172A] text-white shadow-sm"
                          : "border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:border-[#10B981]/50 hover:bg-[#ECFDF5]"
                      }`}
                    >
                      <div
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                          active
                            ? "bg-[#10B981] text-white"
                            : "bg-white text-[#059669] shadow-2xs"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span
                          className={`block text-[10px] font-bold uppercase tracking-wider ${
                            active ? "text-[#34D399]" : "text-[#059669]"
                          }`}
                        >
                          {item.category}
                        </span>
                        <span className="mt-0.5 block truncate text-xs font-semibold sm:text-[13px]">
                          {item.shortLabel}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl bg-[#0F172A] px-4 py-3.5 text-white">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 shrink-0 text-[#34D399]" />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#34D399]">
                    Blindaje Normativo
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-[#CBD5E1]">
                    Orientación preventiva basada en LGIPE y criterios de
                    fiscalización. No sustituye asesoría legal formal.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right panel: Chat */}
          <div className="flex h-[500px] flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-md sm:h-[540px] lg:col-span-8 lg:h-[560px]">
            <div className="border-b border-[#1E293B] border-t-4 border-t-[#10B981] bg-[#0F172A] px-4 py-3.5 text-white sm:px-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#10B981] p-1.5">
                    <img
                      src="/logo-ideas.png"
                      alt="Ideas Disruptivas"
                      className="h-full w-full object-contain brightness-0 invert"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-bold leading-tight">
                      Agente Guía de Campañas
                    </p>
                    <p className="flex items-center gap-1.5 text-[11px] text-[#94A3B8]">
                      <span className="h-2 w-2 rounded-full bg-[#34D399]" />
                      En línea · {profile}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-1 rounded-lg bg-[#1E293B] p-1 sm:justify-start">
                  {(Object.keys(PROFILE_DATA) as CampaignProfile[]).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => switchProfile(p)}
                      className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                        profile === p
                          ? "bg-[#10B981] text-white"
                          : "text-[#94A3B8] hover:text-white"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div
              ref={scrollRef}
              className="ideas-scroll flex-1 space-y-4 overflow-y-auto bg-[#F8FAFC] p-5"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2.5 ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {msg.role === "assistant" && (
                    <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0F172A] font-display text-[10px] font-extrabold text-[#34D399]">
                      ID
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3.5 sm:max-w-[78%] ${
                      msg.role === "user"
                        ? "rounded-tr-sm bg-[#0F172A] text-white shadow-xs"
                        : "rounded-tl-sm border border-[#E2E8F0] bg-white text-[#0F172A] shadow-xs"
                    }`}
                  >
                    <div className="space-y-2 text-sm leading-relaxed">
                      {msg.content.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>

                    {msg.actionLabel && (
                      <div className="mt-3">
                        <button
                          type="button"
                          onClick={() => handleFollowup(msg.actionLabel!)}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] px-3 py-1.5 text-xs font-semibold text-[#047857] transition-colors hover:bg-[#10B981] hover:text-white"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {msg.actionLabel}
                        </button>
                      </div>
                    )}

                    {msg.source && (
                      <div className="mt-3 flex items-center gap-1.5 border-t border-[#F1F5F9] pt-2.5 text-[11px] font-medium text-[#64748B]">
                        <BookOpen className="h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                        <span>Fuente: {msg.source}</span>
                      </div>
                    )}
                  </div>

                  {msg.role === "user" && (
                    <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#ECFDF5] text-[#059669]">
                      <User className="h-3.5 w-3.5" />
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-2.5">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0F172A] font-display text-[10px] font-extrabold text-[#34D399]">
                    ID
                  </div>
                  <div className="flex items-center gap-2 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-3 text-xs font-medium text-[#64748B]">
                    <span className="flex gap-1">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#10B981]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#10B981] [animation-delay:0.15s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#10B981] [animation-delay:0.3s]" />
                    </span>
                    <span>Consultando reglas de campaña...</span>
                  </div>
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAsk(input);
              }}
              className="border-t border-[#E2E8F0] bg-white p-3.5"
            >
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Pregunta sobre veda, contenido, pauta, lonas, menores..."
                  className="min-w-0 flex-1 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#10B981] focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#10B981] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#059669] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span className="hidden sm:inline">Consultar</span>
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
