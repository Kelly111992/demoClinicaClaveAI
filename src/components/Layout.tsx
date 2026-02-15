import { ReactNode, useState } from 'react';
import { Home, MessageSquare, Activity, Calendar, Settings, Bell, Search, User, Menu } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

interface LayoutProps {
    children: ReactNode;
    brandName?: string;
    userRole?: string;
}

export function Layout({ children, brandName = "Centro Médico Integral 2026", userRole = "Dr. Asistente (IA)" }: LayoutProps) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="flex h-screen overflow-hidden font-sans selection:bg-teal-500/30 bg-[#09090b]">
            {/* Mobile Menu Overlay */}
            {isSidebarOpen && (
                <div className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)} />
            )}

            {/* Sidebar */}
            <aside className={cn(
                "fixed inset-y-0 left-0 bg-zinc-900/60 backdrop-blur-xl border-r border-white/5 w-64 z-50 transform transition-transform duration-300 lg:translate-x-0 lg:static flex flex-col justify-between",
                isSidebarOpen ? "translate-x-0" : "-translate-x-full"
            )}>
                <div>
                    <div className="h-16 flex items-center px-6 border-b border-white/5">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-teal-500 flex items-center justify-center shadow-[0_0_15px_rgba(20,184,166,0.3)]">
                                <Activity className="text-white" size={20} />
                            </div>
                            <span className="text-lg font-bold text-white tracking-tight">MediFlow <span className="text-teal-400">AI</span></span>
                        </div>
                    </div>

                    <nav className="p-4 space-y-1">
                        <NavItem icon={<Home size={20} />} label="Centro de Mando" active />
                        <NavItem icon={<MessageSquare size={20} />} label="Triaje Inteligente" />
                        <NavItem icon={<Calendar size={20} />} label="Agenda (Live)" />
                        <NavItem icon={<Activity size={20} />} label="Monitor Fisiológico" badge="Beta" />
                        <NavItem icon={<Settings size={20} />} label="Admin" />
                    </nav>
                </div>

                <div className="p-4 border-t border-white/5">
                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/5">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-teal-400 to-sky-500" />
                        <div className="overflow-hidden">
                            <p className="text-sm font-medium text-zinc-200 truncate">{brandName}</p>
                            <p className="text-xs text-zinc-500 truncate">{userRole}</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col relative overflow-hidden bg-dot-pattern">
                {/* Header */}
                <header className="h-16 flex items-center justify-between px-6 border-b border-white/5 bg-zinc-900/40 backdrop-blur-md z-30">
                    <div className="flex items-center gap-4">
                        <button className="lg:hidden text-zinc-400" onClick={() => setIsSidebarOpen(true)}>
                            <Menu size={24} />
                        </button>
                        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-zinc-800/50 rounded-full border border-white/5 text-sm text-zinc-500 w-80">
                            <Search size={14} />
                            <span>Buscar paciente o síntoma...</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="relative p-2 rounded-full hover:bg-white/5 cursor-pointer transition-colors">
                            <Bell size={20} className="text-zinc-400" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse ring-2 ring-zinc-900" />
                        </div>
                        <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center border border-white/10">
                            <User size={16} className="text-zinc-400" />
                        </div>
                    </div>
                </header>

                {/* Scrollable Area */}
                <div className="flex-1 overflow-y-auto p-4 lg:p-8 relative">
                    {children}
                </div>
            </main>
        </div>
    );
}

function NavItem({ icon, label, active, badge }: { icon: ReactNode, label: string, active?: boolean, badge?: string }) {
    return (
        <button className={cn(
            "w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
            active
                ? "bg-teal-500/10 text-teal-400 border border-teal-500/20"
                : "text-zinc-400 hover:text-white hover:bg-white/5"
        )}>
            <div className="flex items-center gap-3">
                {icon}
                <span>{label}</span>
            </div>
            {badge && (
                <span className="px-1.5 py-0.5 text-[10px] bg-sky-500/20 text-sky-400 rounded border border-sky-500/30 font-semibold">{badge}</span>
            )}
        </button>
    )
}
