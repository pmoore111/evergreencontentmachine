import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

export type Quarter = "Q1" | "Q2" | "Q3" | "Q4";

interface QuarterSelectorProps {
  selected: Quarter;
  onSelect: (q: Quarter) => void;
}

const quarters = [
  { id: "Q1", label: "Q1", sub: "Jan - Mar" },
  { id: "Q2", label: "Q2", sub: "Apr - Jun" },
  { id: "Q3", label: "Q3", sub: "Jul - Sep" },
  { id: "Q4", label: "Q4", sub: "Oct - Dec" },
] as const;

export function QuarterSelector({ selected, onSelect }: QuarterSelectorProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
      {quarters.map((q) => (
        <button
          key={q.id}
          onClick={() => onSelect(q.id)}
          className={cn(
            "relative flex flex-col items-center justify-center p-4 border-2 rounded-md transition-all duration-200 hover:border-primary/50 hover:bg-muted/50",
            selected === q.id
              ? "border-primary bg-primary/5 shadow-md"
              : "border-border bg-card"
          )}
        >
          {selected === q.id && (
            <div className="absolute top-2 right-2 text-primary">
              <Check className="h-4 w-4" />
            </div>
          )}
          <span className="font-heading text-2xl font-bold text-foreground">{q.label}</span>
          <span className="text-sm text-muted-foreground font-medium">{q.sub}</span>
        </button>
      ))}
    </div>
  );
}
