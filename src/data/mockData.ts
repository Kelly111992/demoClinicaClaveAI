export interface Message {
    id: string;
    sender: 'ai' | 'user';
    text: string;
    timestamp: string;
}

export interface AgentThought {
    id: number;
    text: string;
    icon: 'Brain' | 'Search' | 'AlertTriangle' | 'Stethoscope' | 'CheckCircle2';
    color: string;
}

export const initialThoughts: AgentThought[] = [
    { id: 1, text: "Analizando síntomas reportados (NLP)...", icon: "Brain", color: "text-blue-400" },
    { id: 2, text: "Cross-check con base de datos de patologías...", icon: "Search", color: "text-purple-400" },
    { id: 3, text: "Descartando banderas rojas (Urgencias)...", icon: "AlertTriangle", color: "text-yellow-400" },
    { id: 4, text: "Calculando especialidad: Urología / Medicina General...", icon: "Stethoscope", color: "text-teal-400" },
    { id: 5, text: "Asignando prioridad de triaje: MEDIA (Nivel 3)...", icon: "CheckCircle2", color: "text-green-400" },
];

export const roiData = [
    { name: 'Sin IA', ausentismo: 15, tramites: 20 },
    { name: 'Con IA', ausentismo: 2, tramites: 95 },
];

export const reasoningDetails = {
    priority: "Media (Nivel 3)",
    diagnosis_hypothesis: "Posible infección del tracto urinario o litiasis renal.",
    critical_flags: "Ninguna (No hay disnea, dolor torácico o pérdida de conciencia).",
    next_steps: "Agendar cita presencial en 24-48 horas. Recomendar hidratación.",
    confidence: "94%"
};
