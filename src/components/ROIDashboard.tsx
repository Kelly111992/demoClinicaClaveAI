import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { motion } from 'framer-motion';
import { UserCheck, CheckCircle, TrendingUp } from 'lucide-react';

interface MetricProps {
    label: string;
    value: string;
    trend: string;
    icon: React.ReactNode;
    color: string;
}

const metrics: MetricProps[] = [
    { label: "Ausentismo", value: "2%", trend: "-86%", icon: <UserCheck size={18} />, color: "text-green-500" },
    { label: "Tramites Auto", value: "95%", trend: "+300%", icon: <CheckCircle size={18} />, color: "text-teal-400" },
];

const chartData = [
    { name: 'Manual', ausentismo: 15, tramites: 20 },
    { name: 'MediFlow AI', ausentismo: 2, tramites: 95 },
];

export function ROIDashboard() {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-6 bg-zinc-900/60 border-t-4 border-sky-500 shadow-2xl space-y-6 overflow-hidden relative"
        >
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-sky-400 uppercase tracking-wider flex items-center gap-2">
                    <TrendingUp size={16} />
                    Impacto Operativo
                </h3>
                <span className="text-xs text-zinc-500 font-mono">LIVE METRICS</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
                {metrics.map((metric, i) => (
                    <MetricCard key={i} {...metric} />
                ))}
            </div>

            <div className="h-40 mt-4 relative z-10">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} barSize={20}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                        <XAxis dataKey="name" stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#18181b', border: '1px solid #333', borderRadius: '8px' }}
                            itemStyle={{ color: '#fff' }}
                            cursor={{ fill: 'transparent' }}
                        />
                        <Bar dataKey="ausentismo" fill="#ef4444" radius={[4, 4, 0, 0]} name="Ausentismo %" />
                        <Bar dataKey="tramites" fill="#14b8a6" radius={[4, 4, 0, 0]} name="Automatización %" />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* Background Decor */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-sky-500/10 blur-[80px] rounded-full pointer-events-none" />
        </motion.div>
    );
}

function MetricCard({ label, value, trend, icon, color }: MetricProps) {
    return (
        <div className="bg-white/5 border border-white/5 p-3 rounded-xl hover:bg-white/10 transition-colors group">
            <div className="flex items-center gap-2 mb-1 text-zinc-400 text-xs font-medium">
                {icon}
                <span>{label}</span>
            </div>
            <div className="flex items-end gap-2">
                <span className="text-2xl font-bold text-white group-hover:text-sky-300 transition-colors">{value}</span>
                <span className={`text-xs font-bold ${color} bg-black/40 px-1 py-0.5 rounded`}>{trend}</span>
            </div>
        </div>
    )
}
