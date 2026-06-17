import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { categories, vendors } from "@/lib/mock-data";
import { Star, MapPin, CheckCircle, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background pt-16 pb-24 md:pt-24 md:pb-32">
        <div className="absolute inset-0 z-0 bg-gradient-brand-soft" />
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_right,rgba(154,44,18,0.08),transparent_55%),radial-gradient(circle_at_bottom_left,rgba(40,54,30,0.10),transparent_60%)] dark:bg-[radial-gradient(circle_at_top_right,rgba(154,44,48,0.18),transparent_55%),radial-gradient(circle_at_bottom_left,rgba(40,54,30,0.22),transparent_60%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="outline" className="mb-6 py-1.5 px-4 rounded-full text-sm bg-background border-primary/20 text-primary">
              Nigeria's Premium Self-Care Network
            </Badge>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-foreground tracking-tight mb-6 max-w-4xl mx-auto">
              Find Exceptional <br className="hidden md:block" />
              <span className="bg-gradient-to-r from-primary via-primary to-amber-600 bg-clip-text text-transparent italic">Beauty & Wellness</span> Near You
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Discover and book top-rated salons, spas, barbers, and aesthetic clinics across Lagos, Abuja, and Port Harcourt.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="rounded-full px-8 text-base h-14 w-full sm:w-auto" asChild>
                <Link href="/browse">Explore Businesses</Link>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8 text-base h-14 w-full sm:w-auto" asChild>
                <Link href="/signup">List Your Business</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-muted/30 border-y">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto pb-4 gap-3 no-scrollbar snap-x">
            {categories.map((category) => (
              <Link 
                key={category.id} 
                href={`/category/${category.id}`}
                className="snap-start shrink-0"
              >
                <div className="bg-background border rounded-full px-6 py-3 flex items-center gap-2 hover:border-primary hover:text-primary transition-all whitespace-nowrap font-medium text-sm hover-elevate">
                  {category.name}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Businesses */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-3">Curated Experiences</h2>
              <p className="text-muted-foreground">The highest-rated establishments in our network.</p>
            </div>
            <Link href="/browse" className="hidden md:flex text-primary font-medium hover:underline items-center gap-1">
              View all
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {vendors.slice(0, 6).map((vendor) => (
              <Link key={vendor.id} href={`/vendor/${vendor.slug}`}>
                <Card className="overflow-hidden h-full hover-elevate transition-all duration-300 border-border hover:border-primary/30 group">
                  <div className="relative aspect-[4/3] overflow-hidden">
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
                  
                  <CardContent className="p-6 pt-5">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground mb-2">
                      <span className="uppercase tracking-wider">{vendor.categoryName}</span>
                      <span>•</span>
                      <span className="flex items-center"><MapPin className="w-3 h-3 mr-0.5" />{vendor.city}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold font-serif mb-2 line-clamp-1 flex items-center gap-2">
                      {vendor.name}
                      {vendor.verified && <CheckCircle className="w-4 h-4 text-green-500" />}
                    </h3>
                    
                    <div className="flex items-center gap-1 text-sm">
                      <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                      <span className="font-semibold">{vendor.rating}</span>
                      <span className="text-muted-foreground">({vendor.reviewCount} reviews)</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          
          <div className="mt-10 text-center md:hidden">
            <Button variant="outline" className="rounded-full w-full" asChild>
              <Link href="/browse">View all businesses</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">How Casa Corona Works</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Your journey to exceptional self-care is just three steps away.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-background border shadow-sm flex items-center justify-center text-primary text-xl font-bold mb-6">1</div>
              <h3 className="text-xl font-bold mb-3">Discover</h3>
              <p className="text-muted-foreground">Browse our curated selection of premium salons, spas, and specialists.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-background border shadow-sm flex items-center justify-center text-primary text-xl font-bold mb-6">2</div>
              <h3 className="text-xl font-bold mb-3">Connect</h3>
              <p className="text-muted-foreground">Review portfolios, read verified reviews, and check service menus.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-primary shadow-sm flex items-center justify-center text-primary-foreground text-xl font-bold mb-6">3</div>
              <h3 className="text-xl font-bold mb-3">Book</h3>
              <p className="text-muted-foreground">Reach out directly via WhatsApp or message to secure your appointment.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 border-y">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-border">
            <div className="px-4">
              <div className="text-4xl font-serif font-bold text-foreground mb-2">500+</div>
              <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Premium Vendors</div>
            </div>
            <div className="px-4">
              <div className="text-4xl font-serif font-bold text-foreground mb-2">20</div>
              <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Cities Covered</div>
            </div>
            <div className="px-4">
              <div className="text-4xl font-serif font-bold text-foreground mb-2">10k+</div>
              <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Happy Clients</div>
            </div>
            <div className="px-4">
              <div className="text-4xl font-serif font-bold text-foreground mb-2">4.8</div>
              <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-brand z-0" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=2000')] opacity-10 mix-blend-overlay object-cover z-0" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(200,169,81,0.18),transparent_55%)] pointer-events-none z-0" />
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center text-primary-foreground">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Elevate Your Business</h2>
          <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto">
            Join Nigeria's most exclusive network of self-care professionals. Reach high-intent clients and grow your brand.
          </p>
          <Button size="lg" variant="gold" className="rounded-full px-8 text-base h-14 hover-lift" asChild>
            <Link href="/signup">Apply to List Your Business</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
