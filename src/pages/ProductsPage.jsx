import { useEffect, useMemo, useState } from "react";
import { ChevronRight, Search, SlidersHorizontal, X } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import ProductCard from "../components/products/ProductCard";
import ProductFilters from "../components/products/ProductFilters";
import { products } from "../data/products";
import PageMeta from "../components/common/PageMeta";

const unique = (values) =>
  [...new Set(values)].sort((a, b) =>
    String(a).localeCompare(String(b), undefined, { numeric: true }),
  );

const filterOptions = {
  categories: unique(products.map((product) => product.category)),
  genders: unique(products.map((product) => product.gender)),
  sizes: unique(products.flatMap((product) => product.sizes)),
  colors: unique(products.flatMap((product) => product.colors)),
  stockStatuses: unique(products.map((product) => product.stockStatus)),
  priceMin: 0,
  priceMax:
    Math.ceil(Math.max(...products.map((product) => product.price)) / 500) *
    500,
};

function getInitialFilters(searchParams) {
  const categoryParam = searchParams.get("category");
  const matchedGender = filterOptions.genders.find(
    (value) => value.toLowerCase() === categoryParam?.toLowerCase(),
  );
  const matchedCategory = filterOptions.categories.find(
    (value) => value.toLowerCase() === categoryParam?.toLowerCase(),
  );
  return {
    selected: {
      categories: matchedCategory ? [matchedCategory] : [],
      genders: matchedGender ? [matchedGender] : [],
      sizes: [],
      colors: [],
      stockStatuses: [],
    },
    maxPrice: filterOptions.priceMax,
  };
}

export default function ProductsPage() {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState(() => getInitialFilters(searchParams));
  const [query, setQuery] = useState(() => searchParams.get("search") || "");
  const [sortBy, setSortBy] = useState("latest");
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const visibleProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const collection = searchParams.get("collection");
    const saleOnly = searchParams.get("sale") === "true";
    const filtered = products.filter((product) => {
      const matchesSearch =
        !normalizedQuery ||
        (normalizedQuery === "new" && product.isNew) ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery);
      const matchesCategory =
        !filters.selected.categories.length ||
        filters.selected.categories.includes(product.category);
      const matchesGender =
        !filters.selected.genders.length ||
        filters.selected.genders.includes(product.gender);
      const matchesSize =
        !filters.selected.sizes.length ||
        filters.selected.sizes.some((size) => product.sizes.includes(size));
      const matchesColor =
        !filters.selected.colors.length ||
        filters.selected.colors.some((color) => product.colors.includes(color));
      const matchesStock =
        !filters.selected.stockStatuses.length ||
        filters.selected.stockStatuses.includes(product.stockStatus);
      const matchesCollection =
        collection === "new"
          ? product.isNew
          : collection === "trending"
            ? product.isTrending
            : true;
      return (
        matchesSearch &&
        matchesCategory &&
        matchesGender &&
        matchesSize &&
        matchesColor &&
        matchesStock &&
        product.price <= filters.maxPrice &&
        matchesCollection &&
        (!saleOnly || product.discount > 0)
      );
    });
    return [...filtered].sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      if (sortBy === "trending")
        return (
          Number(b.isTrending) - Number(a.isTrending) || b.rating - a.rating
        );
      return Number(b.isNew) - Number(a.isNew) || b.id - a.id;
    });
  }, [filters, query, searchParams, sortBy]);

  const toggleFilter = (group, value) =>
    setFilters((current) => ({
      ...current,
      selected: {
        ...current.selected,
        [group]: current.selected[group].includes(value)
          ? current.selected[group].filter((item) => item !== value)
          : [...current.selected[group], value],
      },
    }));
  const clearFilters = () => {
    setFilters(getInitialFilters(new URLSearchParams()));
    setQuery("");
  };
  const activeFilterCount =
    Object.values(filters.selected).reduce(
      (count, values) => count + values.length,
      0,
    ) + Number(filters.maxPrice < filterOptions.priceMax);
  const filterProps = {
    options: filterOptions,
    filters,
    onToggle: toggleFilter,
    onPriceChange: (maxPrice) =>
      setFilters((current) => ({ ...current, maxPrice })),
    onClear: clearFilters,
    onClose: () => setDrawerOpen(false),
  };

  return (
    <>
      <PageMeta
        title="Shop Collection"
        description="Explore the latest StyleStreet clothing collection, including shirts, dresses, jeans, ethnic wear, jackets, and accessories."
      />
      <section className="border-b border-black/5 bg-[#faf9f7]">
        <div className="container-page py-10 sm:py-14">
          <nav
            className="flex items-center gap-1.5 text-xs text-black/45"
            aria-label="Breadcrumb"
          >
            <Link to="/" className="hover:text-charcoal">
              Home
            </Link>
            <ChevronRight size={13} />
            <span className="text-charcoal">Products</span>
          </nav>
          <h1 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">
            Shop Collection
          </h1>
          <p className="mt-3 text-sm text-black/55 sm:text-base">
            Explore our latest premium clothing collection.
          </p>
        </div>
      </section>

      <section className="container-page section-space pt-8 sm:pt-10">
        <div className="flex flex-col gap-3 border-b border-black/8 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <label className="relative w-full sm:max-w-md">
            <Search
              size={18}
              className="absolute top-1/2 left-4 -translate-y-1/2 text-black/40"
            />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search products or categories..."
              className="w-full rounded-full border border-black/10 bg-white py-3 pr-10 pl-11 text-sm outline-none transition focus:border-charcoal"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute top-1/2 right-4 -translate-y-1/2 text-black/40 hover:text-charcoal"
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </label>
          <div className="flex gap-2">
            <button
              onClick={() => setDrawerOpen(true)}
              className="relative flex flex-1 items-center justify-center gap-2 rounded-full border border-black/10 px-4 py-3 text-sm font-semibold lg:hidden"
            >
              <SlidersHorizontal size={17} /> Filters
              {activeFilterCount > 0 && (
                <span className="grid h-5 min-w-5 place-items-center rounded-full bg-charcoal px-1 text-[10px] text-white">
                  {activeFilterCount}
                </span>
              )}
            </button>
            <label className="relative flex-1 sm:flex-none">
              <span className="sr-only">Sort products</span>
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="h-full min-w-43 appearance-none rounded-full border border-black/10 bg-white py-3 pr-10 pl-4 text-sm outline-none focus:border-charcoal"
              >
                <option value="latest">Latest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="trending">Trending</option>
              </select>
              <ChevronRight
                size={16}
                className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 rotate-90 text-black/40"
              />
            </label>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[240px_minmax(0,1fr)]">
          <aside className="hidden lg:block">
            <div className="sticky top-26">
              <ProductFilters {...filterProps} />
            </div>
          </aside>
          <div>
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-black/50">
                <span className="font-semibold text-charcoal">
                  {visibleProducts.length}
                </span>{" "}
                products
              </p>
              {activeFilterCount > 0 && (
                <button
                  onClick={clearFilters}
                  className="text-xs font-semibold text-accent hover:text-charcoal"
                >
                  Clear filters
                </button>
              )}
            </div>
            {visibleProducts.length ? (
              <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-5 xl:grid-cols-4">
                {visibleProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="grid min-h-96 place-items-center rounded-3xl border border-dashed border-black/15 bg-stone-50 text-center">
                <div>
                  <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-white text-black/35 shadow-sm">
                    <Search size={23} />
                  </div>
                  <h2 className="mt-5 text-xl font-semibold">
                    No products found
                  </h2>
                  <p className="mt-2 text-sm text-black/45">
                    Try changing your search or selected filters.
                  </p>
                  <button
                    onClick={clearFilters}
                    className="mt-6 rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-white hover:bg-accent"
                  >
                    Clear Filters
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {drawerOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <button
            className="absolute inset-0 animate-[fadeIn_.2s_ease-out] bg-black/50 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close filter drawer"
          />
          <aside className="absolute top-0 right-0 h-[100dvh] w-[min(92vw,390px)] animate-[drawerIn_.25s_ease-out] shadow-2xl">
            <ProductFilters {...filterProps} />
          </aside>
        </div>
      )}
    </>
  );
}
