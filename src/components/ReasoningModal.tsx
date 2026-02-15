import { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, X, Check, Stethoscope, ChevronRight } from 'lucide-react';

interface ReasoningModalProps {
    onClose: () => void;
    isOpen: boolean;
}

const diagnosisSteps = [
    { id: 1, step: "Análisis NLP de Input", detail: "Extracción de entidades: 'Dolor lumbar' (Symptom), 'Fiebre' (Symptom), 'Persistente' (Duration).", status: "completed" },
    { id: 2, step: "Búsqueda en Base de Conocimiento", detail: "Cruce con protocolos de triaje Manchester. Descarte de Cólico Nefrítico agudo.", status: "completed" },
    { id: 3, step: "Cálculo de Prioridad", detail: "Prioridad MEDIA asignada. Fiebre moderada + Dolor estable = Nivel 3.", status: "completed" },
    { id: 4, step: "Asignación de Especialidad", detail: "Derivación sugerida: Medicina General con posible interconsulta a Urología.", status: "active" },
];

export function ReasoningModal({ onClose, isOpen }: ReasoningModalProps) {
    const modalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: any) => {
            if (modalRef.current && !modalRef.current.contains(event.target)) {
                onClose();
            }
        };
        if (isOpen) document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            >
                <motion.div
                    ref={modalRef}
                    initial={{ scale: 0.95, y: 20 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0.95, y: 20 }}
                    className="bg-zinc-900 border border-teal-500/30 w-full max-w-2xl rounded-2xl shadow-[0_0_50px_rgba(20,184,166,0.15)] relative overflow-hidden"
                >
                    {/* Header */}
                    <div className="flex items-center justify-between p-6 border-b border-white/5 bg-zinc-800/50">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-teal-500/10 rounded-lg border border-teal-500/20">
                                <Brain className="text-teal-400" size={24} />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-white tracking-tight">Razonamiento Clínico <span className="text-teal-500 text-sm font-normal ml-2">v2.1</span></h2>
                                <p className="text-xs text-zinc-500 flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                                    Auditado por Protocolos Médicos Vigentes
                                </p>
                            </div>
                        </div>
                        <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full text-zinc-400 hover:text-white transition-colors">
                            <X size={20} />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto custom-scrollbar">

                        {/* Diagnosis Summary */}
                        <div className="p-5 rounded-xl bg-teal-500/5 border border-teal-500/20 flex gap-4 items-start">
                            <Stethoscope className="text-teal-400 shrink-0 mt-1" size={20} />
                            <div>
                                <h4 className="font-bold text-teal-100 text-sm mb-1">Hipótesis de Triaje</h4>
                                <p className="text-sm text-teal-200/80 leading-relaxed">
                                    El paciente presenta un cuadro compatible con infección urinaria alta o inicio de litiasis. La ausencia de signos de alarma inmediatos (hematuria macroscópica masiva, shock, dolor incontrolable) permite un manejo ambulatorio prioritario (24-48h).
                                </p>
                            </div>
                        </div>

                        {/* Step by Step Logic */}
                        <div className="space-y-4">
                            <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-4 ml-1">Lógica de Decisión (Chain of Thought)</h4>

                            <div className="space-y-0 relative border-l border-zinc-800 ml-3">
                                {diagnosisSteps.map((step) => (
                                    <div key={step.id} className="relative pl-8 pb-8 last:pb-0 group">
                                        {/* Timeline Dot */}
                                        <div className={`absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full border-2 border-zinc-900 ${step.status === 'completed' ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.4)]' : 'bg-blue-500 animate-pulse'}`}></div>

                                        <div className="bg-zinc-800/30 p-4 rounded-xl border border-white/5 hover:border-white/10 transition-colors group-hover:bg-zinc-800/50">
                                            <div className="flex justify-between items-start mb-2">
                                                <span className="text-sm font-semibold text-zinc-200">{step.step}</span>
                                                {step.status === 'completed' && <Check size={14} className="text-green-500" />}
                                            </div>
                                            <p className="text-xs text-zinc-400 font-mono tracking-wide leading-relaxed">
                                                {step.detail}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Confidence Meter */}
                        <div className="flex items-center justify-between p-4 bg-zinc-900 rounded-xl border border-zinc-800 mt-4">
                            <div className="text-xs text-zinc-500 font-mono">NIVEL DE CONFIANZA</div>
                            <div className="flex items-center gap-3 w-1/2">
                                <div className="h-1.5 flex-1 bg-zinc-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-gradient-to-r from-teal-500 to-green-500 w-[94%] shadow-[0_0_15px_rgba(20,184,166,0.3)]"></div>
                                </div>
                                <span className="text-teal-400 font-bold text-sm">94%</span>
                            </div>
                        </div>

                    </div>

                    {/* Footer */}
                    <div className="p-4 border-t border-white/5 bg-zinc-900/80 backdrop-blur flex justify-end gap-3">
                        <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-zinc-400 hover:text-white transition-colors">
                            Cerrar
                        </button>
                        <button className="px-6 py-2 bg-teal-500 hover:bg-teal-400 text-black font-bold rounded-lg shadow-lg hover:shadow-teal-500/20 text-sm transition-all flex items-center gap-2 active:scale-95">
                            <span>Validar Diagnóstico</span>
                            <ChevronRight size={16} />
                        </button>
                    </div>

                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
