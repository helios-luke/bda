import { useState, useCallback, useMemo } from 'react';
import Header from '@/components/Header';
import StatsCard from '@/components/StatsCard';
import NDVIChart from '@/components/NDVIChart';
import RegionList from '@/components/RegionList';
import StateDetailPanel from '@/components/StateDetailPanel';
import { regions } from '@/data/mockData';
import type { Region } from '@/data/mockData';
import { Sprout, TrendingUp, Bug, Globe } from 'lucide-react';

const Index = () => {
  const [selectedRegion, setSelectedRegion] = useState<Region | null>(regions[0] || null);

  const handleRegionSelect = useCallback((region: Region) => {
    setSelectedRegion(region);
  }, []);

  const handleClearSelection = useCallback(() => {
    setSelectedRegion(null);
  }, []);

  // Use selected region data or fallback to aggregates
  const sr = selectedRegion;
  const totalArea = sr ? sr.area : regions.reduce((sum, r) => sum + r.area, 0);
  const displayNDVI = sr ? sr.ndvi : regions.reduce((sum, r) => sum + r.ndvi, 0) / regions.length;
  const displayYield = sr ? sr.yieldPrediction : regions.reduce((sum, r) => sum + r.yieldPrediction, 0) / regions.length;
  const pestDisplay = sr ? sr.pestRisk : `${regions.filter(r => r.pestRisk === 'high').length} of ${regions.length}`;

  return (
    <div className="flex min-h-screen flex-col bg-background bg-grid-pattern">
      <Header />
      <main className="flex-1 p-4 lg:p-6 max-w-[1600px] mx-auto w-full">
        {/* Stats Row */}
        <div className="mb-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatsCard
            title={sr ? `${sr.name} NDVI` : 'Average NDVI'}
            value={displayNDVI.toFixed(2)}
            subtitle={sr ? `Crop: ${sr.crop}` : 'Vegetation health index'}
            icon={Sprout}
            trend={{ value: 5.2, positive: displayNDVI >= 0.5 }}
            glowClass="glow-primary"
          />
          <StatsCard
            title="Yield Forecast"
            value={`${displayYield.toFixed(1)} t/ha`}
            subtitle={sr ? `${sr.name} predicted yield` : 'Predicted average yield'}
            icon={TrendingUp}
            trend={{ value: 3.1, positive: true }}
            glowClass="glow-accent"
          />
          <StatsCard
            title="Pest Risk"
            value={sr ? sr.pestRisk.toUpperCase() : String(pestDisplay)}
            subtitle={sr ? `Last scan: ${sr.lastScan}` : 'Regions at high risk'}
            icon={Bug}
            trend={{ value: 12, positive: sr ? sr.pestRisk === 'low' : false }}
            glowClass="glow-warning"
          />
          <StatsCard
            title="Coverage"
            value={sr ? `${totalArea.toLocaleString()}` : `${(totalArea / 1000).toFixed(1)}k`}
            subtitle={sr ? `Hectares in ${sr.name}` : 'Hectares monitored'}
            icon={Globe}
            trend={{ value: 8.5, positive: true }}
          />
        </div>

        {/* Main Content */}
        <div className="grid gap-5 lg:grid-cols-12 h-[calc(100vh-280px)] min-h-[600px]">
          {/* Left panel - State List */}
          <div className="lg:col-span-3 h-full overflow-hidden">
            <RegionList selectedRegion={selectedRegion} onRegionSelect={handleRegionSelect} />
          </div>

          {/* Right panel - Details & Charts */}
          <div className="lg:col-span-9 space-y-5 overflow-y-auto pr-1">
            <div className="rounded-xl border border-border bg-card p-4 shadow-lg">
              <h3 className="mb-4 text-sm font-semibold flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-accent" />
                Vegetation Dynamics
              </h3>
              <div className="h-[300px]">
                <NDVIChart selectedRegion={selectedRegion} />
              </div>
            </div>

            {selectedRegion && (
              <StateDetailPanel region={selectedRegion} onClose={handleClearSelection} />
            )}

            {!selectedRegion && (
              <div className="flex h-40 items-center justify-center rounded-xl border border-dashed border-border bg-secondary/10">
                <p className="text-sm text-muted-foreground">Select a state from the list to view detailed analytics</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;

