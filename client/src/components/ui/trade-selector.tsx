import { cn } from "@/lib/utils";
import { Hammer, Wrench, Zap, Thermometer, HardHat, Lightbulb } from "lucide-react";

export type Trade = "hvac" | "plumbing" | "electrical" | "gc" | "led";

interface TradeSelectorProps {
  selected: Trade;
  onSelect: (t: Trade) => void;
}

const trades = [
  { id: "hvac", label: "HVAC", icon: Thermometer },
  { id: "plumbing", label: "Plumbing", icon: Wrench },
  { id: "electrical", label: "Electrical", icon: Zap },
  { id: "gc", label: "General Contractor", icon: Hammer },
  { id: "led", label: "LED Lighting", icon: Lightbulb },
] as const;

export function TradeSelector({ selected, onSelect }: TradeSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2 md:gap-4 justify-center">
      {trades.map((t) => {
        const Icon = t.icon;
        const isSelected = selected === t.id;
        return (
          <button
            key={t.id}
            onClick={() => onSelect(t.id as Trade)}
            className={cn(
              "flex items-center gap-2 px-6 py-3 rounded-full border-2 transition-all duration-200 font-medium uppercase tracking-wide text-sm md:text-base",
              isSelected
                ? "border-primary bg-primary text-primary-foreground shadow-md scale-105"
                : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
            )}
          >
            <Icon className="h-4 w-4 md:h-5 md:w-5" />
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
