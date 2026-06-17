import { useMemo, useState } from "react";
import { Link, useParams } from "wouter";
import { categories, vendors } from "@/lib/mock-data";
import { motion } from "framer-motion";
import { BusinessCard } from "@/components/BusinessCard";
import {
  LayoutGrid,
  Rows3,
  List as ListIcon,
  ChevronRight,
  SlidersHorizontal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Layout = "grid" | "list" | "compact";
type Sort = "featured" | "rating" | "newest" | "name";

export default function Category() {
  const { slug } = useParams();
  const [layout, setLayout] = useState<Layout>("grid");
  const [sort, setSort] = useState<Sort>("featured");

  const category = categories.find((c) => c.id === slug);

  const categoryVendors = useMemo(() => {
    let result = vendors.filter((v) => v.categoryId === slug);
    if (sort === "rating") {
      result = [...result].sort((a, b) => b.rating - a.rating);
    } else if (sort === "newest") {
      result = [...result].reverse();
    } else if (sort === "name") {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    } else {
      result = [...result].sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return b.rating - a.rating;
      });
    }
    return result;
  }, [slug, sort]);

  if (!category) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl font-serif font-bold mb-4">Category not found</h1>
        <p className="text-muted-foreground mb-6 max-w-md">
          We don't have a category with that ID yet. Try one of the available categories.
        </p>
        <Button asChild>
          <Link href="/browse">Browse all categories</Link>
        </Button>
      </div>
    );
  }

  const gridClass =
    layout === "grid"
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      : layout === "list"
        ? "grid-cols-1 lg:grid-cols-2"
        : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5";

  return (
    <div className="min-h-screen bg-background">
      <div className="relative overflow-hidden bg-primary/5 border-b pt-8 pb-16">
        <div className="absolute inset-0 bg-gradient-brand-soft pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/browse" className="hover:text-foreground transition-colors">
              Categories
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground font-medium">{category.name}</span>
          </div>

          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6">
              {category.name}{" "}
              <span className="bg-gradient-to-r from-primary to-amber-600 bg-clip-text text-transparent">
                specialists
              </span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Discover the best {category.name.toLowerCase()} professionals in Nigeria. From luxury salons to independent specialists, find exactly what you're looking for.
            </p>
          </div>
        </div>
      </div>

      <div className="sticky top-20 z-40 bg-background/95 backdrop-blur-md border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row gap-3 justify-between items-start sm:items-center">
          <p className="text-muted-foreground text-sm font-medium">
            Showing {categoryVendors.length}{" "}
            {categoryVendors.length === 1 ? "business" : "businesses"}
          </p>

          <div className="flex items-center gap-3 flex-wrap">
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

            {/* Layout switch — three modes */}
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
        {categoryVendors.length > 0 ? (
          <div className={`grid gap-6 md:gap-8 ${gridClass}`}>
            {categoryVendors.map((vendor, index) => (
              <motion.div
                key={vendor.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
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
          <div className="py-20 text-center">
            <h3 className="text-2xl font-serif font-bold mb-4">No businesses yet</h3>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              We're still growing our network of {category.name.toLowerCase()} professionals. Check back soon or list your own business!
            </p>
            <Button asChild>
              <Link href="/signup">List Your Business</Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}