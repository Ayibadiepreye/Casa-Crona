import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { categories, vendors } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, LayoutGrid, Rows3, List as ListIcon, SlidersHorizontal, X } from "lucide-react";
import { BusinessCard } from "@/components/BusinessCard";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Layout = "grid" | "list" | "compact";
type Sort = "featured" | "rating" | "newest" | "name";

export default function Browse() {
  const [layout, setLayout] = useState<Layout>("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [sort, setSort] = useState<Sort>("featured");

  const filteredVendors = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    let result = vendors.filter(
      (v) =>
        (activeCategory === "all" || v.categoryId === activeCategory) &&
        (q === "" ||
          v.name.toLowerCase().includes(q) ||
          v.categoryName.toLowerCase().includes(q) ||
          v.city.toLowerCase().includes(q)),
    );

    if (sort === "rating") {
      result = [...result].sort((a, b) => b.rating - a.rating);
    } else if (sort === "newest") {
      // mock-data has no createdAt; use id ordering as a proxy (stable)
      result = [...result].reverse();
    } else if (sort === "name") {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    } else {
      // featured: featured first, then by rating
      result = [...result].sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return b.rating - a.rating;
      });
    }
    return result;
  }, [searchQuery, activeCategory, sort]);

  const clearFilters = () => {
    setSearchQuery("");
    setActiveCategory("all");
    setSort("featured");
  };

  const hasFilters = searchQuery !== "" || activeCategory !== "all" || sort !== "featured";

  // Card grid class for each layout mode
  const gridClass =
    layout === "grid"
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      : layout === "list"
        ? "grid-cols-1 lg:grid-cols-2"
        : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5";

  return (
    <div className="min-h-screen bg-background">
      <div className="relative overflow-hidden bg-muted/30 pt-10 pb-6 border-b">
        <div className="absolute inset-0 bg-gradient-brand-soft pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            Discover <span className="bg-gradient-to-r from-primary to-amber-600 bg-clip-text text-transparent">Experiences</span>
          </h1>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl">
            Browse the finest self-care businesses across Nigeria. From award-winning salons to exclusive wellness retreats.
          </p>

          <div className="relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
            <Input
              placeholder="Search by name, category, or city..."
              className="pl-12 h-14 rounded-full bg-background border-border text-base shadow-sm focus-visible:ring-primary/20"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="sticky top-20 z-40 bg-background/95 backdrop-blur-md border-b py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
          <div className="flex overflow-x-auto pb-2 sm:pb-0 gap-2 no-scrollbar w-full sm:w-auto -mx-4 px-4 sm:mx-0 sm:px-0">
            <Button
              variant={activeCategory === "all" ? "default" : "outline"}
              className="rounded-full shrink-0"
              onClick={() => setActiveCategory("all")}
            >
              All
            </Button>
            {categories.map((c) => (
              <Button
                key={c.id}
                variant={activeCategory === c.id ? "default" : "outline"}
                className="rounded-full shrink-0"
                onClick={() => setActiveCategory(c.id)}
              >
                {c.name}
              </Button>
            ))}
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end shrink-0">
            <Select value={sort} onValueChange={(v) => setSort(v as Sort)}>
              <SelectTrigger className="w-[160px] rounded-full h-10">
                <SlidersHorizontal className="w-4 h-4 mr-2 text-muted-foreground" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured First</SelectItem>
                <SelectItem value="rating">Top Rated</SelectItem>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="name">Name (A–Z)</SelectItem>
              </SelectContent>
            </Select>

            {/* Layout switch — three modes: grid / list / compact */}
            <div
              className="flex bg-muted/50 p-1 rounded-full border"
              role="group"
              aria-label="Layout"
            >
              <button
                aria-label="Grid view"
                title="Grid view"
                className={`p-1.5 rounded-full transition-all ${
                  layout === "grid"
                    ? "btn-brand-gradient text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                onClick={() => setLayout("grid")}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                aria-label="List view"
                title="List view"
                className={`p-1.5 rounded-full transition-all ${
                  layout === "list"
                    ? "btn-brand-gradient text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                onClick={() => setLayout("list")}
              >
                <Rows3 className="w-4 h-4" />
              </button>
              <button
                aria-label="Compact view"
                title="Compact view"
                className={`p-1.5 rounded-full transition-all ${
                  layout === "compact"
                    ? "btn-brand-gradient text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                onClick={() => setLayout("compact")}
              >
                <ListIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{filteredVendors.length}</span>{" "}
            {filteredVendors.length === 1 ? "result" : "results"}
            {activeCategory !== "all" && (
              <span>
                {" "}
                in <span className="font-medium text-foreground">{categories.find((c) => c.id === activeCategory)?.name}</span>
              </span>
            )}
          </p>
          {hasFilters && (
            <Button variant="ghost" size="sm" onClick={clearFilters} className="text-muted-foreground">
              <X className="w-4 h-4 mr-1" /> Clear filters
            </Button>
          )}
        </div>

        {filteredVendors.length > 0 ? (
          <div className={`grid gap-6 md:gap-8 ${gridClass}`}>
            {filteredVendors.map((vendor, index) => (
              <motion.div
                key={vendor.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
              >
                <BusinessCard
                  vendor={vendor}
                  layout={layout === "list" ? "list" : "grid"}
                  compact={layout === "compact"}
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="py-24 text-center">
            <div className="w-24 h-24 bg-muted/50 rounded-full flex items-center justify-center mx-auto mb-6 text-muted-foreground">
              <Search className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-serif font-bold mb-2">No businesses found</h3>
            <p className="text-muted-foreground mb-8">Try adjusting your filters or search query.</p>
            <Button onClick={clearFilters}>Clear all filters</Button>
          </div>
        )}

        {filteredVendors.length > 0 && (
          <div className="mt-16 flex justify-center">
            <div className="flex gap-2">
              <Button variant="outline" disabled>Previous</Button>
              <Button variant="default">1</Button>
              <Button variant="outline">2</Button>
              <Button variant="outline">3</Button>
              <Button variant="outline">Next</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
