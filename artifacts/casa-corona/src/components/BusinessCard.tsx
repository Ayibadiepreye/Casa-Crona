import { Link } from "wouter";
import { Star, MapPin, CheckCircle, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type VendorProps = {
  id: string;
  slug: string;
  name: string;
  categoryName: string;
  city: string;
  state: string;
  rating: number;
  reviewCount: number;
  featured: boolean;
  verified: boolean;
  coverImage: string;
  logo: string;
  layout?: "grid" | "list";
};

export function BusinessCard({
  vendor,
  layout = "grid",
  compact = false,
}: {
  vendor: VendorProps;
  layout?: "grid" | "list";
  compact?: boolean;
}) {
  // Compact mode: small horizontal tile, no description, smaller cover
  if (compact) {
    return (
      <Link href={`/vendor/${vendor.slug}`}>
        <Card className="overflow-hidden h-full hover-elevate transition-all duration-300 border-border hover:border-primary/30 group">
          <div className="relative aspect-[4/3] overflow-hidden">
            <img
              src={vendor.coverImage}
              alt={vendor.name}
              className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

            {vendor.featured && (
              <div className="absolute top-2 left-2">
                <Badge className="pill-gold border-none font-semibold shadow-sm text-[10px] px-1.5 py-0">
                  <Award className="w-2.5 h-2.5 mr-0.5" />
                  Featured
                </Badge>
              </div>
            )}
            {vendor.verified && (
              <div className="absolute top-2 right-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 fill-emerald-500/20" />
              </div>
            )}
          </div>

          <CardContent className="p-3">
            <h3 className="text-sm font-bold font-serif line-clamp-1 mb-1">
              {vendor.name}
            </h3>
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-0.5">
                <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                <span className="font-semibold">{vendor.rating}</span>
              </div>
              <span className="text-muted-foreground truncate ml-2 flex items-center gap-0.5">
                <MapPin className="w-2.5 h-2.5" />
                {vendor.city}
              </span>
            </div>
          </CardContent>
        </Card>
      </Link>
    );
  }

  if (layout === "list") {
    return (
      <Link href={`/vendor/${vendor.slug}`}>
        <Card className="overflow-hidden hover-elevate transition-all duration-300 border-border hover:border-primary/30 group flex flex-col sm:flex-row">
          <div className="relative w-full sm:w-64 shrink-0 aspect-[4/3] sm:aspect-auto">
            <img 
              src={vendor.coverImage} 
              alt={vendor.name} 
              className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-black/60 to-transparent" />
            
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {vendor.featured && (
                <Badge className="pill-gold border-none font-semibold shadow-sm backdrop-blur-sm">
                  <Award className="w-3 h-3 mr-1" />
                  Featured
                </Badge>
              )}
            </div>
            
            <div className="absolute -bottom-6 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 right-6 sm:-right-6">
              <div className="w-14 h-14 rounded-full border-4 border-background overflow-hidden bg-background">
                <img src={vendor.logo} alt={`${vendor.name} logo`} className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
          
          <CardContent className="p-6 pt-8 sm:pt-6 flex-1 flex flex-col justify-center">
            <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground mb-2">
              <span className="uppercase tracking-wider">{vendor.categoryName}</span>
              <span>•</span>
              <span className="flex items-center"><MapPin className="w-3 h-3 mr-0.5" />{vendor.city}, {vendor.state}</span>
            </div>
            
            <h3 className="text-xl font-bold font-serif mb-2 line-clamp-1 flex items-center gap-2">
              {vendor.name}
              {vendor.verified && <CheckCircle className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />}
            </h3>
            
            <div className="flex items-center gap-1 text-sm mt-auto">
              <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
              <span className="font-semibold">{vendor.rating}</span>
              <span className="text-muted-foreground">({vendor.reviewCount} reviews)</span>
            </div>
          </CardContent>
        </Card>
      </Link>
    );
  }

  return (
    <Link href={`/vendor/${vendor.slug}`}>
      <Card className="overflow-hidden h-full hover-elevate transition-all duration-300 border-border hover:border-primary/30 group flex flex-col">
        <div className="relative aspect-[4/3] overflow-hidden shrink-0">
          <img 
            src={vendor.coverImage} 
            alt={vendor.name} 
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {vendor.featured && (
              <Badge className="pill-gold border-none font-semibold shadow-sm backdrop-blur-sm">
                <Award className="w-3 h-3 mr-1" />
                Featured
              </Badge>
            )}
          </div>
          
          <div className="absolute -bottom-6 right-6">
            <div className="w-14 h-14 rounded-full border-4 border-background overflow-hidden bg-background">
              <img src={vendor.logo} alt={`${vendor.name} logo`} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
        
        <CardContent className="p-6 pt-8 flex-1 flex flex-col">
          <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground mb-2">
            <span className="uppercase tracking-wider">{vendor.categoryName}</span>
            <span>•</span>
            <span className="flex items-center"><MapPin className="w-3 h-3 mr-0.5" />{vendor.city}</span>
          </div>
          
          <h3 className="text-xl font-bold font-serif mb-2 line-clamp-1 flex items-center gap-2">
            {vendor.name}
            {vendor.verified && <CheckCircle className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />}
          </h3>
          
          <div className="flex items-center gap-1 text-sm mt-auto">
            <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
            <span className="font-semibold">{vendor.rating}</span>
            <span className="text-muted-foreground">({vendor.reviewCount} reviews)</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
