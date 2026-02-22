import { motion, AnimatePresence } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

interface StatsCardProps {
    title: string;
    value: string;
    subtitle: string;
    icon: LucideIcon;
    trend?: { value: number; positive: boolean };
    glowClass?: string;
}

const StatsCard = ({ title, value, subtitle, icon: Icon, trend, glowClass }: StatsCardProps) => (
    <div className={`rounded-xl border border-border bg-card p-4 shadow-sm transition-all duration-300 ${glowClass || ''}`}>
        <div className="flex items-center justify-between">
            <Icon className="h-5 w-5 text-muted-foreground" />
            {trend && (
                <span className={`text-xs font-medium ${trend.positive ? 'text-green-500' : 'text-red-500'}`}>
                    {trend.positive ? '+' : '-'}{trend.value}%
                </span>
            )}
        </div>
        <div className="relative mt-2 h-8 overflow-hidden">
            <AnimatePresence mode="popLayout">
                <motion.div
                    key={value}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="text-2xl font-bold truncate"
                >
                    {value}
                </motion.div>
            </AnimatePresence>
        </div>
        <div className="text-xs font-medium text-foreground">{title}</div>
        <div className="text-[10px] text-muted-foreground">{subtitle}</div>
    </div>
);

export default StatsCard;

