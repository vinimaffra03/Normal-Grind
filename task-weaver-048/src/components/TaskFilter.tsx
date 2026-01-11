import { cn } from '@/lib/utils';

export type FilterType = 'all' | 'pending' | 'completed';

interface TaskFilterProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  counts: {
    all: number;
    pending: number;
    completed: number;
  };
}

export function TaskFilter({ currentFilter, onFilterChange, counts }: TaskFilterProps) {
  const filters: { value: FilterType; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'pending', label: 'Pending' },
    { value: 'completed', label: 'Done' },
  ];

  return (
    <div className="flex gap-4 border-b border-border">
      {filters.map((filter) => (
        <button
          key={filter.value}
          onClick={() => onFilterChange(filter.value)}
          className={cn(
            "pb-2 text-xs uppercase tracking-wide transition-colors border-b-2 -mb-px",
            currentFilter === filter.value
              ? "border-foreground text-foreground"
              : "border-transparent text-muted-foreground hover:text-foreground"
          )}
        >
          {filter.label}
          <span className="ml-1.5 text-muted-foreground">
            {counts[filter.value]}
          </span>
        </button>
      ))}
    </div>
  );
}
