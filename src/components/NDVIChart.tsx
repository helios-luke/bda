import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    Area,
    ComposedChart,
    ReferenceLine
} from 'recharts';
import { Region } from '@/data/mockData';

interface NDVIChartProps {
    selectedRegion: Region | null;
    selectedYear: number;
}

const NDVIChart = ({ selectedRegion, selectedYear }: NDVIChartProps) => {
    if (!selectedRegion) {
        return (
            <div className="flex h-full items-center justify-center text-muted-foreground italic text-sm">
                Select a state to view historical trends
            </div>
        );
    }

    const data = selectedRegion.yearlyData;

    return (
        <div className="w-full h-full">
            <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                        <linearGradient id="colorNdvi" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                    <XAxis
                        dataKey="year"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                        dy={10}
                    />
                    <YAxis
                        yAxisId="left"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                        domain={[0, 1]}
                    />
                    <YAxis
                        yAxisId="right"
                        orientation="right"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                        hide
                    />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: 'hsl(var(--card))',
                            borderColor: 'hsl(var(--border))',
                            borderRadius: '8px',
                            fontSize: '12px'
                        }}
                    />
                    <Legend
                        verticalAlign="top"
                        align="right"
                        height={36}
                        iconType="circle"
                        wrapperStyle={{ fontSize: '12px' }}
                    />
                    <Area
                        yAxisId="left"
                        type="monotone"
                        dataKey="ndvi"
                        stroke="#22c55e"
                        strokeWidth={2}
                        fillOpacity={1}
                        fill="url(#colorNdvi)"
                        name="NDVI"
                    />
                    <ReferenceLine
                        x={selectedYear}
                        stroke="hsl(var(--primary))"
                        strokeDasharray="3 3"
                        label={{ value: 'Current Year', position: 'top', fill: 'hsl(var(--primary))', fontSize: 10 }}
                    />
                    <Line
                        yAxisId="left"
                        type="monotone"
                        dataKey="yield"
                        stroke="#eab308"
                        strokeWidth={2}
                        dot={{ r: 4, fill: '#eab308', strokeWidth: 2, stroke: '#fff' }}
                        activeDot={{ r: 6 }}
                        name="Yield (t/ha)"
                    />
                </ComposedChart>
            </ResponsiveContainer>
        </div>
    );
};

export default NDVIChart;

