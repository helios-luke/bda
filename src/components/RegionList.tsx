import { useState, useMemo } from 'react';
import { Search, MapPin, Gauge, ChevronRight } from 'lucide-react';
import { regions } from '@/data/mockData';
import type { Region } from '@/data/mockData';
import { getNDVIColor } from '@/data/mockData';
import { cn } from '../lib/utils';

interface RegionListProps {
    selectedRegion: Region | null;
    onRegionSelect: (region: Region) => void;
    selectedYear: number;
}


const RegionList = ({ selectedRegion, onRegionSelect, selectedYear }: RegionListProps) => {
    const [searchQuery, setSearchQuery] = useState('');

    const filteredRegions = useMemo(() => {
        return regions
            .filter((r) => r.name.toLowerCase().includes(searchQuery.toLowerCase()))
            .sort((a, b) => a.name.localeCompare(b.name));
    }, [searchQuery]);

    return (
        <div className="flex flex-col h-full rounded-xl border border-border bg-card shadow-lg">
            <div className="p-4 border-b border-border">
                <h3 className="mb-3 text-sm font-semibold flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    Select State ({selectedYear})
                </h3>
                <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search states..."
                        className="w-full rounded-lg bg-secondary/50 py-2 pl-9 pr-4 text-sm outline-none ring-primary transition-all focus:ring-1"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-1">
                {filteredRegions.length > 0 ? (
                    filteredRegions.map((region) => {
                        const yearly = region.yearlyData.find(d => d.year === selectedYear) || region.yearlyData[region.yearlyData.length - 1];
                        return (
                            <button
                                key={region.id}
                                onClick={() => onRegionSelect(region)}
                                className={cn(
                                    "group w-full flex items-center justify-between rounded-lg p-3 text-left transition-all hover:bg-secondary",
                                    selectedRegion?.id === region.id ? "bg-secondary ring-1 ring-primary/30" : "bg-transparent"
                                )}
                            >
                                <div className="flex items-center gap-3">
                                    <div
                                        className="h-2 w-2 rounded-full shadow-sm"
                                        style={{ backgroundColor: getNDVIColor(yearly.ndvi) }}
                                    />
                                    <div>
                                        <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                                            {region.name}
                                        </p>
                                        <p className="text-[10px] text-muted-foreground font-mono">
                                            {region.crop} • {region.area.toLocaleString()} ha
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="text-right">
                                        <p className="text-xs font-bold leading-none">{yearly.ndvi.toFixed(2)}</p>
                                        <p className="text-[9px] text-muted-foreground uppercase tracking-tight">NDVI</p>
                                    </div>
                                    <ChevronRight className={cn(
                                        "h-4 w-4 text-muted-foreground transition-transform",
                                        selectedRegion?.id === region.id ? "rotate-90 text-primary" : "group-hover:translate-x-0.5"
                                    )} />
                                </div>
                            </button>
                        );
                    })
                ) : (
                    <div className="p-8 text-center">
                        <p className="text-sm text-muted-foreground italic">No states found</p>
                    </div>
                )}
            </div>

            <div className="p-3 border-t border-border bg-secondary/20">
                <div className="flex items-center justify-between text-[10px] text-muted-foreground uppercase tracking-wider">
                    <span>Total States: {regions.length}</span>
                    <span>Avg {selectedYear}: {(regions.reduce((s, r) => {
                        const y = r.yearlyData.find(d => d.year === selectedYear) || r.yearlyData[r.yearlyData.length - 1];
                        return s + y.ndvi;
                    }, 0) / regions.length).toFixed(2)}</span>
                </div>
            </div>
        </div>
    );
};

export default RegionList;

