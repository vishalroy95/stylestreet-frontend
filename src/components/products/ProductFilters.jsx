import { ChevronDown, X } from "lucide-react";

export default function ProductFilters({
  options,
  filters,
  onToggle,
  onPriceChange,
  onClear,
  onClose,
}) {
  const hasFilters =
    Object.values(filters.selected).some((values) => values.length) ||
    filters.maxPrice < options.priceMax;

  return (
    <div className="flex h-full flex-col bg-white">
      <div className="flex items-center justify-between border-b border-black/8 px-5 py-4 lg:hidden">
        <h2 className="text-lg font-semibold">Filters</h2>
        <button
          onClick={onClose}
          className="grid h-11 w-11 place-items-center rounded-full bg-stone-100 hover:bg-charcoal hover:text-white"
          aria-label="Close filters"
        >
          <X size={19} />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto lg:overflow-visible">
        <div className="hidden items-center justify-between pb-5 lg:flex">
          <h2 className="font-semibold">Filters</h2>
          {hasFilters && (
            <button
              onClick={onClear}
              className="text-xs font-semibold text-accent hover:text-charcoal"
            >
              Clear all
            </button>
          )}
        </div>
        <div className="divide-y divide-black/8 px-5 lg:px-0">
          <FilterGroup
            title="Category"
            values={options.categories}
            selected={filters.selected.categories}
            onToggle={(value) => onToggle("categories", value)}
          />
          <FilterGroup
            title="Gender"
            values={options.genders}
            selected={filters.selected.genders}
            onToggle={(value) => onToggle("genders", value)}
          />
          <FilterGroup
            title="Size"
            values={options.sizes}
            selected={filters.selected.sizes}
            onToggle={(value) => onToggle("sizes", value)}
            compact
          />
          <FilterGroup
            title="Color"
            values={options.colors}
            selected={filters.selected.colors}
            onToggle={(value) => onToggle("colors", value)}
          />
          <div className="py-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold">Price Range</h3>
              <span className="text-xs text-black/50">
                Up to ₹{filters.maxPrice.toLocaleString("en-IN")}
              </span>
            </div>
            <input
              type="range"
              min={options.priceMin}
              max={options.priceMax}
              step="100"
              value={filters.maxPrice}
              onChange={(event) => onPriceChange(Number(event.target.value))}
              className="mt-5 w-full accent-[#202020]"
              aria-label="Maximum price"
            />
            <div className="mt-1 flex justify-between text-[10px] text-black/40">
              <span>₹{options.priceMin}</span>
              <span>₹{options.priceMax}</span>
            </div>
          </div>
          <FilterGroup
            title="Stock Status"
            values={options.stockStatuses}
            selected={filters.selected.stockStatuses}
            onToggle={(value) => onToggle("stockStatuses", value)}
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 border-t border-black/8 bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] lg:hidden">
        <button
          onClick={onClear}
          className="min-h-12 rounded-full border border-black/15 px-4 text-sm font-semibold"
        >
          Clear
        </button>
        <button
          onClick={onClose}
          className="min-h-12 rounded-full bg-charcoal px-4 text-sm font-semibold text-white hover:bg-accent"
        >
          View results
        </button>
      </div>
    </div>
  );
}

function FilterGroup({ title, values, selected, onToggle, compact = false }) {
  return (
    <details className="group py-5" open>
      <summary className="flex min-h-7 cursor-pointer list-none items-center justify-between text-sm font-semibold">
        {title}
        <ChevronDown size={16} className="transition group-open:rotate-180" />
      </summary>
      <div
        className={`mt-4 ${compact ? "flex flex-wrap gap-2" : "grid gap-1"}`}
      >
        {values.map((value) =>
          compact ? (
            <button
              key={value}
              onClick={() => onToggle(value)}
              className={`min-h-10 min-w-10 rounded-lg border px-2.5 py-2 text-xs ${selected.includes(value) ? "border-charcoal bg-charcoal text-white" : "border-black/10 hover:border-charcoal"}`}
            >
              {value}
            </button>
          ) : (
            <label
              key={value}
              className="flex min-h-10 cursor-pointer items-center gap-3 rounded-lg px-1 text-sm text-black/65 hover:bg-stone-50"
            >
              <input
                type="checkbox"
                checked={selected.includes(value)}
                onChange={() => onToggle(value)}
                className="h-4 w-4 rounded border-black/20 accent-[#202020]"
              />
              <span>{value}</span>
            </label>
          ),
        )}
      </div>
    </details>
  );
}
