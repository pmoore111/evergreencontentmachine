import { cn } from "@/lib/utils";

export type Month = "January" | "February" | "March" | "April" | "May" | "June" | 
                    "July" | "August" | "September" | "October" | "November" | "December";

export type Quarter = "Q1" | "Q2" | "Q3" | "Q4";

const QUARTER_MONTHS: Record<Quarter, Month[]> = {
  Q1: ["January", "February", "March"],
  Q2: ["April", "May", "June"],
  Q3: ["July", "August", "September"],
  Q4: ["October", "November", "December"],
};

interface MonthSelectorProps {
  quarter: Quarter;
  selected: Month;
  onSelect: (month: Month) => void;
}

export function MonthSelector({ quarter, selected, onSelect }: MonthSelectorProps) {
  const months = QUARTER_MONTHS[quarter];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {months.map((month) => (
        <button
          key={month}
          data-testid={`button-month-${month.toLowerCase()}`}
          onClick={() => onSelect(month)}
          className={cn(
            "group relative overflow-hidden rounded-lg border-2 p-6 text-left transition-all duration-300",
            "hover:shadow-lg hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
            selected === month
              ? "border-primary bg-primary/10 shadow-md"
              : "border-border bg-card hover:border-primary/50"
          )}
        >
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h3 className={cn(
                "text-xl font-heading font-bold mb-1 transition-colors",
                selected === month ? "text-primary" : "text-foreground group-hover:text-primary"
              )}>
                {month}
              </h3>
              <p className="text-sm text-muted-foreground">
                4 weeks of content
              </p>
            </div>
            
            {selected === month && (
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            )}
          </div>
        </button>
      ))}
    </div>
  );
}
