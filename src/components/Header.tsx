import { Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';

interface HeaderProps {
    selectedYear: number;
    onYearChange: (year: number) => void;
}

const Header = ({ selectedYear, onYearChange }: HeaderProps) => {
    const years = [2020, 2021, 2022, 2023, 2024];

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center justify-between px-4 lg:px-8 max-w-[1600px] mx-auto">
                <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary shadow-lg shadow-primary/20">
                        <Calendar className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <span className="text-lg font-bold tracking-tight text-foreground">
                        Agrisat <span className="text-primary">Analytics</span>
                    </span>
                </div>

                <div className="flex items-center gap-1 rounded-xl bg-secondary/30 p-1 border border-border">
                    {years.map((year) => (
                        <button
                            key={year}
                            onClick={() => onYearChange(year)}
                            className={cn(
                                "px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200",
                                selectedYear === year
                                    ? "bg-background text-primary shadow-sm ring-1 ring-border"
                                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                            )}
                        >
                            {year}
                        </button>
                    ))}
                </div>
            </div>
        </header>
    );
};

export default Header;

