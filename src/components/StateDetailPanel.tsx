import { motion, AnimatePresence } from 'framer-motion';
import type { Region } from '@/data/mockData';
import { getNDVIColor, getNDVILabel, getPestRiskColor } from '@/data/mockData';
import { stateDescriptions } from '@/data/stateDescriptions';
import { Sprout, MapPin, BarChart3, Bug, Droplets, ThermometerSun, X } from 'lucide-react';

interface StateDetailPanelProps {
    region: Region | null;
    onClose: () => void;
}

const StateDetailPanel = ({ region, onClose }: StateDetailPanelProps) => {
    if (!region) return null;

    const desc = stateDescriptions[region.id];
    const ndviColor = getNDVIColor(region.ndvi);
    const ndviLabel = getNDVILabel(region.ndvi);
    const pestColor = getPestRiskColor(region.pestRisk);

    return (
        <AnimatePresence>
            {region && (
                <motion.div
                    key={region.id}
                    initial={{ opacity: 0, y: 20, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.98 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                    className="rounded-xl border border-border bg-card overflow-hidden"
                >
                    {/* Header */}
                    <div className="relative border-b border-border bg-gradient-to-r from-primary/10 to-accent/5 p-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20">
                                    <MapPin className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <h3 className="text-base font-bold text-foreground">{region.name}</h3>
                                    <p className="font-mono text-xs text-muted-foreground">
                                        {region.crop} • {region.area.toLocaleString()} ha
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={onClose}
                                className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>

                        {/* Quick Stats */}
                        <div className="mt-4 grid grid-cols-4 gap-2">
                            <QuickStat
                                label="NDVI"
                                value={region.ndvi.toFixed(2)}
                                subLabel={ndviLabel}
                                color={ndviColor}
                            />
                            <QuickStat
                                label="Yield"
                                value={`${region.yieldPrediction}`}
                                subLabel="t/ha"
                                color="hsl(200, 80%, 50%)"
                            />
                            <QuickStat
                                label="Pest Risk"
                                value={region.pestRisk.toUpperCase()}
                                subLabel={region.lastScan}
                                color={pestColor}
                            />
                            <QuickStat
                                label="Agri GDP"
                                value={desc?.agriGDP || 'N/A'}
                                subLabel="of state"
                                color="hsl(142, 60%, 45%)"
                            />
                        </div>
                    </div>

                    {/* Description Sections */}
                    <div className="max-h-[360px] overflow-y-auto p-4 space-y-4">
                        {desc && (
                            <>
                                <DescriptionSection
                                    icon={<Sprout className="h-4 w-4 text-primary" />}
                                    title="Agricultural Profile"
                                    content={desc.agricultural}
                                />
                                <DescriptionSection
                                    icon={<BarChart3 className="h-4 w-4 text-accent" />}
                                    title="NDVI Health Analysis"
                                    content={desc.ndviAnalysis}
                                />
                                <DescriptionSection
                                    icon={<MapPin className="h-4 w-4 text-primary" />}
                                    title="Geographic & Economic"
                                    content={desc.geographic}
                                />

                                {/* Additional Info */}
                                <div className="grid grid-cols-2 gap-3">
                                    <InfoCard
                                        icon={<Droplets className="h-3.5 w-3.5 text-accent" />}
                                        label="Climate"
                                        value={desc.climate}
                                    />
                                    <InfoCard
                                        icon={<ThermometerSun className="h-3.5 w-3.5 text-warning" />}
                                        label="Soil Type"
                                        value={desc.soilType}
                                    />
                                </div>

                                {/* Key Districts */}
                                <div>
                                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Key Agricultural Districts</p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {desc.keyDistricts.map((d) => (
                                            <span
                                                key={d}
                                                className="rounded-md border border-border bg-secondary px-2 py-1 font-mono text-[10px] text-secondary-foreground"
                                            >
                                                {d}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

const QuickStat = ({ label, value, subLabel, color }: { label: string; value: string; subLabel: string; color: string }) => (
    <div className="rounded-lg bg-secondary/50 p-2 text-center">
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
        <p className="font-mono text-sm font-bold" style={{ color }}>{value}</p>
        <p className="text-[9px] text-muted-foreground">{subLabel}</p>
    </div>
);

const DescriptionSection = ({ icon, title, content }: { icon: React.ReactNode; title: string; content: string }) => (
    <div className="rounded-lg border border-border/50 bg-secondary/30 p-3">
        <div className="mb-1.5 flex items-center gap-2">
            {icon}
            <h4 className="text-xs font-semibold text-foreground">{title}</h4>
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">{content}</p>
    </div>
);

const InfoCard = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
    <div className="rounded-lg border border-border/50 bg-secondary/30 p-2.5">
        <div className="mb-1 flex items-center gap-1.5">
            {icon}
            <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</span>
        </div>
        <p className="text-[11px] leading-snug text-foreground">{value}</p>
    </div>
);

export default StateDetailPanel;

