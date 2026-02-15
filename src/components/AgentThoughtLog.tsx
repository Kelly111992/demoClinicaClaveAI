import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Search, AlertTriangle, Stethoscope, CheckCircle2 } from 'lucide-react';

interface AgentThoughtLogProps {
    onReasoningComplete: () => void;
}

const thoughts = [
    { id: 1, text: "Analizando síntomas reportados (NLP)...", icon: Brain, color: "text-blue-400" },
    { id: 2, text: "Cross-check con base de datos de patologías...", icon: Search, color: "text-purple-400" },
    { id: 3, text: "Descartando banderas rojas (Urgencias)...", icon: AlertTriangle, color: "text-yellow-400" },
    { id: 4, text: "Calculando especialidad: Urología / Med. General...", icon: Stethoscope, color: "text-teal-400" },
    { id: 5, text: "Asignando prioridad de triaje: MEDIA (Nivel 3)...", icon: CheckCircle2, color: "text-green-400" },
];

export function AgentThoughtLog({ onReasoningComplete }: AgentThoughtLogProps) {
    const [visibleThoughts, setVisibleThoughts] = useState<number[]>([]);

    useEffect(() => {
        let delay = 0;
        thoughts.forEach((thought, index) => {
            setTimeout(() => {
                setVisibleThoughts(prev => [...prev, thought.id]);
                if (index === thoughts.length - 1) {
                    setTimeout(onReasoningComplete, 1000);
                }
            }, delay);
            delay += 1200; // 1.2s entre cada pensamiento para dar realismo
        });
    }, [onReasoningComplete]);

    return (
        <div className="glass-card p-6 bg-zinc-900/80 border-t-4 border-teal-500 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
                <Brain size={120} className="text-teal-500 animate-pulse-slow" />
            </div>

            <h3 className="text-sm font-bold text-teal-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-teal-500 rounded-full animate-ping"></span>
                Neural Triaje Engine v3.0
            </h3>

            <div className="space-y-4 font-mono text-xs relative z-10">
                <AnimatePresence>
                    {thoughts.map((thought) => (
                        visibleThoughts.includes(thought.id) && (
                            <motion.div
                                key={thought.id}
                                initial={{ opacity: 0, x: -20, filter: 'blur(4px)' }}
                                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                                className="flex items-center gap-3 p-2 rounded-lg bg-zinc-800/50 border border-white/5 hover:border-white/10 transition-colors"
                            >
                                <thought.icon size={16} className={`${thought.color} shrink-0`} />
                                <span className="text-zinc-300 truncate w-full">
                                    <span className="text-zinc-600 mr-2">[{new Date().toLocaleTimeString().split(' ')[0]}]</span>
                                    {thought.text}
                                </span>
                                {visibleThoughts[visibleThoughts.length - 1] === thought.id && (
                                    <div className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-pulse ml-auto"></div>
                                )}
                            </motion.div>
                        )
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
}
