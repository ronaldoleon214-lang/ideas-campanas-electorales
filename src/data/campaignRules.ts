export interface CampaignQA {
  id: string;
  category: string;
  shortLabel: string;
  question: string;
  answer: string[];
  source: string;
  actionLabel?: string;
}

export type CampaignProfile =
  | "Candidaturas y Equipos"
  | "Contenido y Redes"
  | "Ciudadanía";

export const CANDIDATE_QUESTIONS: CampaignQA[] = [
  {
    id: "fechas-etapas",
    category: "Fechas y Etapas",
    shortLabel: "¿Qué se puede hacer en precampaña, intercampaña y campaña?",
    question:
      "¿Qué está permitido y qué NO en precampaña, intercampaña, campaña y veda?",
    answer: [
      "Cada etapa tiene reglas estrictas sobre a quién puedes dirigirte y qué puedes pedir:",
      "• Precampaña: Solo actos dirigidos a militancia/simpatizantes de tu partido para obtener la candidatura. Prohibido pedir el voto ciudadano general.",
      "• Intercampaña: Periodo de silencio entre precampaña y campaña. Prohibido hacer proselitismo, llamar al voto o presentar propuestas de campaña.",
      "• Campaña: Permitido pedir el voto abiertamente, realizar mítines, debates, pauta digital y entregar propaganda utilitaria textil/reciclable.",
      "• Veda Electoral (3 días previos y Jornada): Prohibido todo acto de campaña, propaganda, encuestas o llamados al voto."
    ],
    source: "Arts. 226–251 de la LGIPE · Reglas de Etapas Electorales",
    actionLabel: "Ver calendario de veda electoral"
  },
  {
    id: "prohibido-campana",
    category: "Prohibiciones Clave",
    shortLabel: "¿Qué cosas están estrictamente prohibidas en campaña?",
    question: "¿Qué prácticas pueden generar multas o pérdida de registro?",
    answer: [
      "Evita estas conductas sancionadas por la autoridad electoral:",
      "1. Actos anticipados de campaña (pedir el voto o promover candidatura antes del inicio oficial).",
      "2. Uso de recursos públicos, vehículos oficiales o condicionamiento de programas sociales.",
      "3. Entrega de dádivas (dinero, despensas, tarjetas o artículos no textiles que impliquen coacción).",
      "4. Rebasar topes de gastos o no reportar pauta/eventos en el Sistema Integral de Fiscalización (SIF).",
      "5. Colocar propaganda en edificios públicos, equipamiento urbano, árboles o monumentos."
    ],
    source: "Arts. 209, 250 y 443 de la LGIPE · Reglamento de Fiscalización",
    actionLabel: "Checklist de fiscalización y topes"
  },
  {
    id: "propaganda-fisica",
    category: "Propaganda y Eventos",
    shortLabel: "¿Qué artículos promocionales y lonas sí están permitidos?",
    question: "¿Qué tipo de propaganda física y utilitaria sí puedo entregar?",
    answer: [
      "• Propaganda impresa (lonas, volantes, espectaculares): Debe ser en material reciclable, biodegradable y sin sustancias tóxicas, identificando el partido o coalición.",
      "• Artículos utilitarios: ÚNICAMENTE elaborados con material textil (playeras, gorras, bolsas de tela). Están prohibidos termos, sombrillas, plumas o plásticos.",
      "• Eventos públicos: Permitidos con aviso y reporte puntual de gastos en fiscalización."
    ],
    source: "Art. 209 de la LGIPE · Lineamientos de Propaganda Electoral"
  },
  {
    id: "servidores-publicos",
    category: "Servidores Públicos",
    shortLabel: "¿Puedo hacer campaña si soy servidor/a público?",
    question: "¿Qué reglas aplican a funcionariado público durante campañas?",
    answer: [
      "El artículo 134 Constitucional obliga a la neutralidad absoluta de recursos públicos:",
      "• Prohibido asistir a eventos proselitistas en días y horas hábiles.",
      "• Prohibido usar personal, oficinas, vehículos o redes institucionales para promover candidaturas.",
      "• Durante campaña se suspende la difusión de propaganda gubernamental (salvo salud, educación y protección civil)."
    ],
    source: "Art. 134 de la Constitución · LGIPE"
  }
];

export const CONTENT_QUESTIONS: CampaignQA[] = [
  {
    id: "contenido-prohibido",
    category: "Contenido Prohibido",
    shortLabel: "¿Qué contenido NO puedo subir a redes sociales?",
    question: "¿Qué tipo de publicaciones o videos están prohibidos en campaña?",
    answer: [
      "Antes de publicar en TikTok, Instagram, Facebook, X o YouTube, verifica que tu contenido NO incluya:",
      "• Símbolos religiosos, iglesias o alusiones de culto.",
      "• Símbolos patrios (Bandera, Escudo o Himno Nacional).",
      "• Menores de edad (niñas, niños o adolescentes) sin consentimiento por escrito de madre/padre/tutor y cumplimiento de lineamientos del INE.",
      "• Calumnia (imputación de hechos o delitos falsos) o Violencia Política contra las Mujeres en Razón de Género.",
      "• Logotipos de programas sociales o de gobierno."
    ],
    source: "Lineamientos de Protección de Niñas, Niños y Adolescentes · LGIPE",
    actionLabel: "Requisitos para mostrar menores"
  },
  {
    id: "pauta-digital",
    category: "Pauta y Redes",
    shortLabel: "¿Cómo funciona la pauta pagada en Meta, Google o TikTok?",
    question: "¿Puedo pagar anuncios en redes sociales y cómo se reportan?",
    answer: [
      "• Sí puedes pautar en plataformas que permiten publicidad política verificada (como Meta y Google, completando la verificación de identidad y descargo de responsabilidad 'Pagado por...').",
      "• Todo gasto en pauta digital debe facturarse y reportarse en el Sistema Integral de Fiscalización (SIF) dentro de los 3 días siguientes.",
      "• Prohibido contratar tiempos en radio o televisión por cuenta propia (es facultad exclusiva del INE)."
    ],
    source: "Reglamento de Fiscalización · Art. 41 Constitucional",
    actionLabel: "Reglas de transparencia en pauta"
  },
  {
    id: "ia-deepfakes",
    category: "IA y Desinformación",
    shortLabel: "¿Se puede usar Inteligencia Artificial en contenido de campaña?",
    question: "¿Qué cuidados debo tener si uso IA para videos o imágenes?",
    answer: [
      "• Puedes usar herramientas de IA para edición, diseño o accesibilidad (subtítulos, doblaje).",
      "• Está sancionado usar deepfakes o audio/video sintético para suplantar identidades, calumniar o difundir información falsa que afecte la equidad.",
      "• Buena práctica recomendada: etiquetar transparentemente cuando una imagen o voz fue generada o alterada con IA."
    ],
    source: "Criterios TEPJF / Lineamientos de Comunicación Política"
  },
  {
    id: "veda-redes",
    category: "Veda en Redes",
    shortLabel: "¿Qué puedo publicar durante los 3 días de Veda Electoral?",
    question: "¿Qué pasa con mis redes sociales personales y de campaña en veda?",
    answer: [
      "• Durante la veda (3 días antes y el día de la elección) debes pausar toda pauta activa y abstenerte de publicar propuestas, logros, encuestas o llamados al voto.",
      "• No es obligatorio borrar publicaciones previas, pero sí está prohibido republicarlas, pautarlas o fijarlas como nuevas."
    ],
    source: "Art. 251 de la LGIPE · Criterios de Veda Digital"
  }
];

export const CITIZEN_QUESTIONS: CampaignQA[] = [
  {
    id: "ciudadano-redes",
    category: "Libertad de Expresión",
    shortLabel: "¿Como ciudadano puedo opinar o apoyar en redes?",
    question: "¿Qué puede hacer cualquier persona en redes durante campañas?",
    answer: [
      "• La ciudadanía tiene plena libertad de expresión para opinar, debatir, compartir memes o manifestar apoyo a una candidatura de forma orgánica y genuina.",
      "• Lo que NO está permitido es recibir pagos ocultos como influencer/creador para simular apoyo ciudadano en veda o fuera de fiscalización, ni usar bots automatizados para calumniar o violentar."
    ],
    source: "Jurisprudencia TEPJF · Libertad de Expresión en Redes"
  },
  {
    id: "denunciar-campana",
    category: "Denuncias",
    shortLabel: "¿Cómo denuncio compra de votos o actos anticipados?",
    question: "¿Dónde reporto propaganda ilegal, coacción o uso de programas sociales?",
    answer: [
      "• Delitos electorales (compra/coacción de voto, retención de credencial, uso de recursos públicos): Denuncia gratuita en FISEL (fisel.fgr.org.mx o 800 833 7233).",
      "• Actos anticipados, propaganda en lugares prohibidos o violencia política de género: Queja o Procedimiento Especial Sancionador ante el INE o el instituto electoral local (OPL)."
    ],
    source: "Ley General en Materia de Delitos Electorales · FISEL / INE"
  },
  {
    id: "encuestas",
    category: "Encuestas y Sondeos",
    shortLabel: "¿Hasta cuándo se pueden publicar encuestas?",
    question: "¿En qué fechas está prohibido difundir encuestas electorales?",
    answer: [
      "• Durante los 3 días previos a la elección y hasta el cierre oficial de casillas el día de la Jornada Electoral está estrictamente prohibido publicar o difundir encuestas o sondeos de opinión sobre preferencias electorales."
    ],
    source: "Art. 251.6 de la LGIPE"
  }
];

export const FOLLOWUP_CAMPAIGN_ANSWERS: Record<
  string,
  { content: string[]; source: string }
> = {
  "Ver calendario de veda electoral": {
    content: [
      "Regla práctica de tiempos clave:",
      "• Fin de campañas: Miércoles previo a la elección a las 23:59 horas.",
      "• Periodo de Veda (Reflexión): Jueves, viernes, sábado y domingo de la Jornada Electoral hasta el cierre de casillas (18:00 h).",
      "• En ese lapso debes apagar pautas digitales, cancelar mítines y evitar publicaciones proselitistas."
    ],
    source: "Art. 251 de la LGIPE"
  },
  "Checklist de fiscalización y topes": {
    content: [
      "Checklist básico de fiscalización para evitar multas:",
      "1. Abrir cuenta bancaria exclusiva para la campaña y recibir aportaciones por transferencia/cheque identificable.",
      "2. Registrar ingresos y egresos en el SIF dentro de los 3 días posteriores a cada operación.",
      "3. Reportar con anticipación la agenda de eventos públicos y conservar contratos/facturas de toda pauta digital."
    ],
    source: "Reglamento de Fiscalización · UTF INE"
  },
  "Requisitos para mostrar menores": {
    content: [
      "Para que aparezca un menor de edad en propaganda o redes de campaña:",
      "• Consentimiento por escrito de ambos padres o tutores.",
      "• Opinión informada del menor (según su edad) explicando dónde saldrá su imagen.",
      "• Si no cuentas con los documentos completos y cargados ante la autoridad, debes difuminar/pixelear su rostro de forma que no sea identificable."
    ],
    source: "Lineamientos para la Protección de NNA en Propaganda Electoral · INE"
  },
  "Reglas de transparencia en pauta": {
    content: [
      "Toda pauta pagada en redes debe incluir:",
      "• Etiqueta visible de financiamiento ('Pagado por...' o biblioteca de anuncios).",
      "• Factura fiscal emitida a nombre del partido/candidatura y aviso de contratación.",
      "• Conciliación exacta entre el gasto reportado en plataforma y el registro en el SIF."
    ],
    source: "Reglamento de Fiscalización · INE"
  }
};

export const TRAFFIC_LIGHT_RULES = [
  {
    status: "permitido",
    label: "Sí Permitido",
    color: "emerald",
    items: [
      "Pedir el voto abiertamente durante el periodo oficial de campaña",
      "Pauta digital verificada y facturada en Meta/Google",
      "Artículos utilitarios 100% textiles y lonas reciclables",
      "Mítines, recorridos y debates reportados en fiscalización"
    ]
  },
  {
    status: "cuidado",
    label: "Requiere Cuidado",
    color: "amber",
    items: [
      "Aparición de menores (solo con permiso escrito o rostro difuminado)",
      "Uso de IA (sin suplantación ni calumnia, idealmente etiquetado)",
      "Precampaña (solo dirigida a militancia, nunca voto general)",
      "Publicaciones de servidores públicos fuera de horario laboral"
    ]
  },
  {
    status: "prohibido",
    label: "Prohibido",
    color: "rose",
    items: [
      "Actos anticipados o llamar al voto durante veda e intercampaña",
      "Usar programas sociales, recursos públicos o símbolos religiosos/patrios",
      "Entregar despensas, dinero, tarjetas o utilitarios no textiles",
      "Violencia política de género, calumnia o contratar radio/TV"
    ]
  }
];
