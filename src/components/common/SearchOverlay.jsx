import { useMemo, useState } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import { Link } from "react-router-dom";
import { products } from "../../data/products";
import ModalShell from "./ModalShell";
import SmartImage from "../ui/SmartImage";

const popularSearches = [
  "T-Shirts",
  "Dresses",
  "Hoodies",
  "Jeans",
  "New Arrivals",
];

export default function SearchOverlay({ onClose }) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const search = query.trim().toLowerCase();
    if (!search)
      return products.filter((product) => product.isTrending).slice(0, 5);
    if (search === "new" || search === "new arrivals")
      return products.filter((product) => product.isNew).slice(0, 8);
    return products
      .filter((product) =>
        [product.name, product.category, product.gender, product.fabric].some(
          (value) => value.toLowerCase().includes(search),
        ),
      )
      .slice(0, 8);
  }, [query]);

  return (
    <ModalShell
      onClose={onClose}
      labelledBy="search-title"
      panelClassName="max-w-3xl"
    >
      <div className="flex max-h-[94dvh] flex-col sm:max-h-[calc(100vh-3rem)]">
        <div className="border-b border-black/8 p-5 sm:p-7">
          <div className="flex items-center justify-between">
            <div>
              <p className="eyebrow">Find your style</p>
              <h2
                id="search-title"
                className="mt-1 text-xl font-semibold sm:text-2xl"
              >
                Search StyleStreet
              </h2>
            </div>
            <button
              onClick={onClose}
              className="grid h-10 w-10 place-items-center rounded-full bg-stone-100 hover:bg-charcoal hover:text-white"
              aria-label="Close search"
            >
              <X size={19} />
            </button>
          </div>
          <label className="relative mt-5 block">
            <Search
              className="absolute top-1/2 left-4 -translate-y-1/2 text-black/35"
              size={20}
            />
            <input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search products, categories, or fabric..."
              className="w-full rounded-2xl border border-black/10 bg-stone-50 py-4 pr-11 pl-12 text-sm outline-none transition focus:border-charcoal focus:bg-white"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute top-1/2 right-4 -translate-y-1/2 text-black/35 hover:text-charcoal"
                aria-label="Clear search"
              >
                <X size={17} />
              </button>
            )}
          </label>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[10px] font-semibold tracking-wider text-black/40 uppercase">
              Popular
            </span>
            {popularSearches.map((tag) => (
              <button
                key={tag}
                onClick={() => setQuery(tag === "New Arrivals" ? "new" : tag)}
                className="rounded-full border border-black/8 px-3 py-1.5 text-xs text-black/60 hover:border-charcoal hover:text-charcoal"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-5 sm:p-7">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-xs font-semibold tracking-wider text-black/40 uppercase">
              {query
                ? `${results.length} matching products`
                : "Trending searches"}
            </p>
            {query && (
              <Link
                to={`/products?search=${encodeURIComponent(query)}`}
                onClick={onClose}
                className="text-xs font-semibold text-accent hover:text-charcoal"
              >
                View all
              </Link>
            )}
          </div>
          {results.length ? (
            <div className="grid gap-2 sm:grid-cols-2">
              {results.map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  onClick={onClose}
                  className="group flex items-center gap-3 rounded-2xl p-2 hover:bg-stone-50"
                >
                  <SmartImage
                    src={product.images[0]}
                    alt={`${product.name} search result`}
                    containerClassName="h-18 w-14 shrink-0 rounded-xl"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] tracking-wider text-black/40 uppercase">
                      {product.category}
                    </p>
                    <h3 className="mt-1 truncate text-sm font-medium group-hover:text-accent">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-sm font-semibold">
                      ₹{product.price.toLocaleString("en-IN")}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={17}
                    className="mr-2 text-black/25 transition group-hover:text-accent"
                  />
                </Link>
              ))}
            </div>
          ) : (
            <div className="py-12 text-center">
              <Search size={28} className="mx-auto text-black/20" />
              <p className="mt-4 font-semibold">No matching products</p>
              <p className="mt-1 text-sm text-black/45">
                Try a different product name or category.
              </p>
            </div>
          )}
        </div>
      </div>
    </ModalShell>
  );
}
