import { Button } from "@/components/ui/button";
import { copy } from "@/lib/copy";
import { CATEGORIES } from "@/lib/filters";

interface WantPickerProps {
  selected: readonly string[];
  onToggle: (category: string) => void;
}

const LABEL_ID = "want-label";

/** Выбор типов еды прямо в форме бюджета; тот же параметр cat, что и в панели фильтров. */
export function WantPicker({ selected, onToggle }: WantPickerProps) {
  return (
    <div role="group" aria-labelledby={LABEL_ID} className="flex min-w-0 flex-col gap-2">
      <p id={LABEL_ID} className="font-semibold">
        {copy.filters.wantLabel}
      </p>
      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        {CATEGORIES.map((category) => (
          <Button
            key={category}
            type="button"
            variant="outline"
            size="sm"
            className="h-auto min-h-9 w-full min-w-0 whitespace-normal px-3 py-1.5 text-center sm:w-auto"
            aria-pressed={selected.includes(category)}
            onClick={() => onToggle(category)}
          >
            {copy.filters.categories[category]}
          </Button>
        ))}
      </div>
    </div>
  );
}
