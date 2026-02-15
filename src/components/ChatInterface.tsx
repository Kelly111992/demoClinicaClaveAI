import { useRef, useState } from 'react';
import { Send, Bot, Paperclip, Mic } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ChatInterfaceProps {
    onComplete: () => void;
}

export function ChatInterface({ onComplete }: ChatInterfaceProps) {
    const [messages, setMessages] = useState<any[]>([]);
    const [inputValue, setInputValue] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const handleSend = () => {
        if (!inputValue.trim()) return;

        // Add User Message
        const userMsg = { id: Date.now(), text: inputValue, sender: 'user', timestamp: new Date().toLocaleTimeString() };
        setMessages(prev => [...prev, userMsg]);
        setInputValue('');

        // Simulate AI Response Process
        setTimeout(() => {
            // After delay, show thoughts and complete
            onComplete();
        }, 1500);
    };

    return (
        <div className="flex flex-col h-[600px] w-full max-w-2xl mx-auto glass-card border-none bg-zinc-900/60 shadow-[0_0_50px_rgba(20,184,166,0.1)] relative overflow-hidden">

            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/5 blur-[100px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-sky-500/5 blur-[100px] rounded-full pointer-events-none" />

            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-white/5 bg-zinc-900/40 backdrop-blur-md z-10">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-teal-500 to-emerald-500 flex items-center justify-center shadow-lg border border-white/10 relative">
                        <Bot className="text-white" size={20} />
                        <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-zinc-900 rounded-full animate-pulse"></div>
                    </div>
                    <div>
                        <h3 className="font-bold text-white text-sm">Dr. MediFlow (IA)</h3>
                        <p className="text-xs text-teal-400 font-medium flex items-center gap-1">
                            <span className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-pulse"></span>
                            En línea - Triaje Activo
                        </p>
                    </div>
                </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth">
                {messages.length === 0 && (
                    <div className="text-center text-zinc-500 mt-20 space-y-2">
                        <Bot size={48} className="mx-auto text-zinc-700 opacity-50" />
                        <p className="text-sm">Describe tus síntomas para comenzar el triaje...</p>
                    </div>
                )}

                <AnimatePresence>
                    {messages.map((msg) => (
                        <motion.div
                            key={msg.id}
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div className={`
                    max-w-[80%] p-3.5 rounded-2xl text-sm shadow-md
                    ${msg.sender === 'user'
                                    ? 'bg-gradient-to-br from-teal-600 to-teal-700 text-white rounded-tr-sm border border-teal-500/20'
                                    : 'bg-zinc-800 text-zinc-200 rounded-tl-sm border border-white/5'}
                 `}>
                                {msg.text}
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-zinc-900/40 border-t border-white/5 backdrop-blur-md z-10">
                <div className="flex items-center gap-2 bg-zinc-800/50 p-2 rounded-xl border border-white/5 focus-within:border-teal-500/50 transition-colors shadow-inner">
                    <button className="p-2 text-zinc-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                        <Paperclip size={18} />
                    </button>
                    <input
                        className="flex-1 bg-transparent border-none outline-none text-sm text-white placeholder-zinc-500 min-h-[24px]"
                        placeholder="Escribe tus síntomas aquí..."
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    />
                    <button className="p-2 text-zinc-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                        <Mic size={18} />
                    </button>
                    <button
                        onClick={handleSend}
                        className="p-2.5 bg-teal-500 hover:bg-teal-400 text-white rounded-lg transition-all shadow-lg hover:shadow-teal-500/20 active:scale-95"
                    >
                        <Send size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
}
