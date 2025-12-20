import { cn } from "@/lib/utils";

import januaryImg from "@assets/generated_images/new_year_celebration_fireworks.png";
import februaryImg from "@assets/generated_images/valentine's_day_romantic_hearts.png";
import marchImg from "@assets/generated_images/st_patrick's_day_shamrocks.png";
import aprilImg from "@assets/generated_images/easter_eggs_spring_flowers.png";
import mayImg from "@assets/generated_images/memorial_day_patriotic_flags.png";
import juneImg from "@assets/generated_images/summer_sunshine_celebration.png";
import julyImg from "@assets/generated_images/july_4th_fireworks_patriotic.png";
import augustImg from "@assets/generated_images/august_back_to_school.png";
import septemberImg from "@assets/generated_images/labor_day_early_fall.png";
import octoberImg from "@assets/generated_images/halloween_pumpkins_spooky.png";
import novemberImg from "@assets/generated_images/thanksgiving_harvest_pumpkins.png";
import decemberImg from "@assets/generated_images/christmas_tree_holiday_festive.png";

export type Month = "January" | "February" | "March" | "April" | "May" | "June" | 
                    "July" | "August" | "September" | "October" | "November" | "December";

export type Quarter = "Q1" | "Q2" | "Q3" | "Q4";

const QUARTER_MONTHS: Record<Quarter, Month[]> = {
  Q1: ["January", "February", "March"],
  Q2: ["April", "May", "June"],
  Q3: ["July", "August", "September"],
  Q4: ["October", "November", "December"],
};

const MONTH_IMAGES: Record<Month, string> = {
  January: januaryImg,
  February: februaryImg,
  March: marchImg,
  April: aprilImg,
  May: mayImg,
  June: juneImg,
  July: julyImg,
  August: augustImg,
  September: septemberImg,
  October: octoberImg,
  November: novemberImg,
  December: decemberImg,
};

const MONTH_THEMES: Record<Month, string> = {
  January: "New Year's",
  February: "Valentine's Day",
  March: "St. Patrick's Day",
  April: "Easter",
  May: "Memorial Day",
  June: "Summer",
  July: "Independence Day",
  August: "Back to School",
  September: "Labor Day",
  October: "Halloween",
  November: "Thanksgiving",
  December: "Christmas",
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
            "group relative overflow-hidden rounded-lg border-2 text-left transition-all duration-300",
            "hover:shadow-lg hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
            selected === month
              ? "border-primary shadow-md"
              : "border-border hover:border-primary/50"
          )}
        >
          <div className="relative h-32 w-full overflow-hidden">
            <img 
              src={MONTH_IMAGES[month]} 
              alt={`${month} - ${MONTH_THEMES[month]}`}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
            
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-heading font-bold text-white drop-shadow-lg">
                    {month}
                  </h3>
                  <p className="text-sm text-white/90 drop-shadow">
                    {MONTH_THEMES[month]}
                  </p>
                </div>
                
                {selected === month && (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white shadow-lg">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </div>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}
