import { useState } from 'react';
import { Layout } from './components/Layout';
import { ChatInterface } from './components/ChatInterface';
import { AgentThoughtLog } from './components/AgentThoughtLog';
import { ROIDashboard } from './components/ROIDashboard';
import { ReasoningModal } from './components/ReasoningModal';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, CalendarCheck, Stethoscope } from 'lucide-react';

function App() {
  const [chatComplete, setChatComplete] = useState(false);
  const [showReasoning, setShowReasoning] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const handleReasoningComplete = () => {
    setShowResult(true);
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto space-y-8 pb-20">

        {/* Header Hero */}
        <div className="text-center space-y-4 pt-4 lg:pt-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-sm font-medium mb-2 backdrop-blur-md"
          >
            <Stethoscope size={16} className="animate-pulse" />
            <span>Sistema de Triaje Inteligente v2.0</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-in text-white drop-shadow-[0_0_15px_rgba(20,184,166,0.5)]"
          >
            MediFlow <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-sky-500">AI</span>
          </motion.h1>
          <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
            Reduciendo tiempos de espera en urgencias y optimizando la agenda médica con <span className="text-teal-400 font-bold">Inteligencia Artificial Predictiva</span>.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 min-h-[600px] relative">

          {/* Left Column: Chat */}
          <div className="lg:col-span-2 relative z-10">
            <ChatInterface onComplete={() => setChatComplete(true)} />
          </div>

          {/* Right Column: Dynamic Panel (Thoughts -> Results) */}
          <div className="lg:col-span-1 space-y-6 relative z-10 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {!chatComplete ? (
                <motion.div
                  key="waiting"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="hidden lg:flex flex-col items-center justify-center h-full text-zinc-600 space-y-4 border-2 border-dashed border-zinc-800 rounded-3xl bg-zinc-900/40 p-12"
                >
                  <Brain size={64} className="opacity-20 animate-pulse" />
                  <p className="text-sm font-medium">Esperando síntomas del paciente...</p>
                </motion.div>
              ) : (
                <motion.div
                  key="analysis"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 100 }}
                  className="space-y-6"
                >
                  <AgentThoughtLog onReasoningComplete={handleReasoningComplete} />

                  {showResult && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="glass-card p-6 border-t-4 border-green-500 bg-gradient-to-b from-zinc-900 to-green-900/10"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="text-green-400 font-bold uppercase tracking-wider text-xs">Resultado de Triaje</h4>
                          <div className="text-2xl font-bold text-white mt-1">Prioridad MEDIA</div>
                        </div>
                        <div className="bg-green-500/20 p-2 rounded-lg border border-green-500/30 shadow-[0_0_15px_rgba(34,197,94,0.2)]">
                          <span className="text-green-400 font-bold text-xl">N3</span>
                        </div>
                      </div>

                      <div className="space-y-3 mb-6">
                        <div className="flex justify-between text-sm border-b border-white/5 pb-2">
                          <span className="text-zinc-500">Especialidad</span>
                          <span className="text-zinc-200 font-medium">Medicina General</span>
                        </div>
                        <div className="flex justify-between text-sm border-b border-white/5 pb-2">
                          <span className="text-zinc-500">Tiempo Espera Est.</span>
                          <span className="text-zinc-200 font-medium">~ 45 min</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-3">
                        <button
                          onClick={() => setShowReasoning(true)}
                          className="w-full py-2.5 rounded-xl border border-white/10 text-zinc-400 hover:text-white hover:bg-white/5 transition-all text-sm font-medium flex items-center justify-center gap-2 group active:scale-95"
                        >
                          <Brain size={16} className="text-purple-400 group-hover:scale-110 transition-transform" />
                          Ver Razonamiento IA
                        </button>
                        <button className="w-full py-3 bg-teal-500 hover:bg-teal-400 text-black font-bold rounded-xl shadow-[0_0_20px_rgba(20,184,166,0.4)] transition-all flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95">
                          <CalendarCheck size={18} />
                          Agendar Cita Ahora
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {showResult && <ROIDashboard />}

                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>

      <ReasoningModal isOpen={showReasoning} onClose={() => setShowReasoning(false)} />

    </Layout>
  );
}

export default App;
