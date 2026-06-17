import { useParams, Link } from "wouter";
import { vendors, formatNaira } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  MapPin, Star, Award, CheckCircle, Clock, 
  Phone, Mail, Share2, MessageCircle, Heart, ChevronRight
} from "lucide-react";

export default function Vendor() {
  const { slug } = useParams();
  const vendor = vendors.find(v => v.slug === slug);

  if (!vendor) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h1 className="text-3xl font-serif font-bold mb-4">Vendor not found</h1>
        <Button asChild><Link href="/browse">Back to Browse</Link></Button>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen">
      {/* Cover Image */}
      <div className="h-64 md:h-80 w-full relative">
        <img 
          src={vendor.coverImage} 
          alt={vendor.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent md:via-background/40 md:to-transparent" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative -mt-24 md:-mt-32">
        {/* Breadcrumb */}
        <div className="hidden md:flex items-center gap-2 text-sm text-white/80 mb-6 drop-shadow-md">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link href="/browse" className="hover:text-white transition-colors">Vendors</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="font-medium text-white">{vendor.name}</span>
        </div>

        {/* Profile Header */}
        <div className="bg-background/80 backdrop-blur-xl border shadow-lg rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 md:gap-8 items-start relative z-10">
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-background overflow-hidden shrink-0 shadow-sm bg-background">
            <img src={vendor.logo} alt={vendor.name} className="w-full h-full object-cover" />
          </div>
          
          <div className="flex-1 w-full">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <Badge variant="secondary" className="uppercase tracking-wider text-[10px] md:text-xs font-semibold rounded-sm bg-primary/10 text-primary hover:bg-primary/20">
                    {vendor.categoryName}
                  </Badge>
                  {vendor.featured && (
                    <Badge className="pill-gold border-yellow-500/20 hover:bg-yellow-500/20">
                      <Award className="w-3 h-3 mr-1" /> Featured
                    </Badge>
                  )}
                </div>
                
                <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground flex items-center gap-2 mb-2">
                  {vendor.name}
                  {vendor.verified && <CheckCircle className="w-6 h-6 text-emerald-500 dark:text-emerald-400" />}
                </h1>
                
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center"><MapPin className="w-4 h-4 mr-1" />{vendor.city}, {vendor.state}</span>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 mr-1 fill-amber-500 text-amber-500" />
                    <span className="font-semibold text-foreground mr-1">{vendor.rating}</span>
                    <span>({vendor.reviewCount} reviews)</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-2 mt-2 md:mt-0 w-full md:w-auto">
                <Button size="icon" variant="outline" className="rounded-full shrink-0">
                  <Share2 className="w-4 h-4" />
                </Button>
                <Button size="icon" variant="outline" className="rounded-full shrink-0">
                  <Heart className="w-4 h-4" />
                </Button>
                <Button className="rounded-full flex-1 md:flex-none">
                  Book Now
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Content Tabs */}
        <div className="mt-8 mb-24">
          <Tabs defaultValue="services" className="w-full">
            <TabsList className="w-full justify-start bg-transparent border-b rounded-none h-12 p-0 space-x-6 overflow-x-auto overflow-y-hidden no-scrollbar">
              <TabsTrigger value="services" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 pb-3 pt-2 font-medium">Services</TabsTrigger>
              <TabsTrigger value="about" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 pb-3 pt-2 font-medium">About</TabsTrigger>
              <TabsTrigger value="portfolio" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 pb-3 pt-2 font-medium">Portfolio</TabsTrigger>
              <TabsTrigger value="reviews" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 pb-3 pt-2 font-medium">Reviews</TabsTrigger>
              <TabsTrigger value="location" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 pb-3 pt-2 font-medium">Location</TabsTrigger>
            </TabsList>
            
            <div className="py-8">
              <TabsContent value="services" className="m-0 focus-visible:outline-none">
                <div className="grid gap-4 md:gap-6">
                  {vendor.services.map((service) => (
                    <div key={service.id} className="bg-card border rounded-xl p-5 hover-elevate transition-shadow">
                      <div className="flex flex-col sm:flex-row justify-between gap-4">
                        <div>
                          <h3 className="font-bold text-lg mb-1">{service.name}</h3>
                          <p className="text-muted-foreground text-sm max-w-xl">{service.description}</p>
                          <div className="flex items-center gap-2 mt-3 text-sm font-medium text-primary">
                            <Clock className="w-4 h-4" />
                            {service.duration}
                          </div>
                        </div>
                        <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-4">
                          <span className="text-xl font-bold font-serif">{formatNaira(service.price)}</span>
                          <Button variant="outline" size="sm" className="rounded-full">Select</Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="about" className="m-0 focus-visible:outline-none space-y-8">
                <div>
                  <h3 className="text-xl font-serif font-bold mb-4">About {vendor.name}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {vendor.bio}
                    <br/><br/>
                    Our mission is to provide an oasis of relaxation and premium care. We use only top-tier products and our specialists are continuously trained in the latest techniques.
                  </p>
                </div>
                
                <div className="grid sm:grid-cols-2 gap-8">
                  <div className="bg-muted/30 p-6 rounded-xl border">
                    <h4 className="font-bold mb-4 flex items-center gap-2"><Clock className="w-5 h-5 text-primary" /> Opening Hours</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex justify-between"><span className="text-muted-foreground">Monday - Friday</span> <span>9:00 AM - 7:00 PM</span></li>
                      <li className="flex justify-between"><span className="text-muted-foreground">Saturday</span> <span>10:00 AM - 8:00 PM</span></li>
                      <li className="flex justify-between"><span className="text-muted-foreground">Sunday</span> <span className="text-destructive font-medium">Closed</span></li>
                    </ul>
                  </div>
                  
                  <div className="bg-muted/30 p-6 rounded-xl border">
                    <h4 className="font-bold mb-4 flex items-center gap-2"><Phone className="w-5 h-5 text-primary" /> Contact</h4>
                    <ul className="space-y-4 text-sm">
                      <li className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-background flex items-center justify-center border"><Phone className="w-3.5 h-3.5" /></div>
                        <span>+234 800 000 0000</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-background flex items-center justify-center border"><MessageCircle className="w-3.5 h-3.5" /></div>
                        <span>WhatsApp Available</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-background flex items-center justify-center border"><Mail className="w-3.5 h-3.5" /></div>
                        <span>hello@example.com</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="portfolio" className="m-0 focus-visible:outline-none">
                <div className="columns-2 md:columns-3 gap-4 space-y-4">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="break-inside-avoid rounded-xl overflow-hidden bg-muted">
                      <img 
                        src={`https://images.unsplash.com/photo-${1500000000000 + i * 10000}?auto=format&fit=crop&q=80&w=600`} 
                        alt="Portfolio item" 
                        className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
                        style={{ aspectRatio: i % 2 === 0 ? '4/5' : '1/1' }}
                      />
                    </div>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="reviews" className="m-0 focus-visible:outline-none">
                <div className="flex flex-col md:flex-row gap-8 mb-10 p-6 bg-muted/20 border rounded-2xl">
                  <div className="text-center md:text-left flex flex-col items-center md:items-start justify-center min-w-[200px]">
                    <div className="text-5xl font-serif font-bold text-foreground mb-2">{vendor.rating}</div>
                    <div className="flex gap-1 mb-2">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className={`w-5 h-5 ${s <= Math.floor(vendor.rating) ? 'fill-amber-500 text-amber-500' : 'text-muted'}`} />
                      ))}
                    </div>
                    <div className="text-sm text-muted-foreground">Based on {vendor.reviewCount} reviews</div>
                  </div>
                  <div className="flex-1 space-y-2 border-t md:border-t-0 md:border-l pt-6 md:pt-0 md:pl-8">
                    {[5, 4, 3, 2, 1].map((rating) => (
                      <div key={rating} className="flex items-center gap-3 text-sm">
                        <div className="flex items-center gap-1 w-12 text-muted-foreground">{rating} <Star className="w-3 h-3" /></div>
                        <div className="h-2 flex-1 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-amber-500 rounded-full" style={{ width: rating === 5 ? '80%' : rating === 4 ? '15%' : '5%' }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-6">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="border-b pb-6 last:border-0">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary/10 text-primary font-bold rounded-full flex items-center justify-center">
                            JD
                          </div>
                          <div>
                            <div className="font-bold">Jane Doe</div>
                            <div className="text-xs text-muted-foreground">2 weeks ago</div>
                          </div>
                        </div>
                        <div className="flex gap-0.5">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star key={s} className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                          ))}
                        </div>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        Absolutely amazing experience. The staff was professional and the atmosphere is pure luxury. Will definitely be returning for more services!
                      </p>
                    </div>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="location" className="m-0 focus-visible:outline-none">
                <div className="bg-muted rounded-2xl h-80 flex items-center justify-center border mb-6 relative overflow-hidden">
                  <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_30%_40%,rgba(154,44,18,0.4),transparent_50%),radial-gradient(circle_at_70%_60%,rgba(40,54,30,0.4),transparent_55%)]" />
                  <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                  </svg>
                  <div className="bg-background/90 backdrop-blur p-4 rounded-xl shadow-lg flex items-center gap-3 z-10 border">
                    <MapPin className="text-primary w-6 h-6" />
                    <div>
                      <div className="font-bold">{vendor.name}</div>
                      <div className="text-sm text-muted-foreground">{vendor.city}, {vendor.state}</div>
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-center bg-card border rounded-xl p-4">
                  <div>
                    <h4 className="font-bold text-sm mb-1">Full Address</h4>
                    <p className="text-muted-foreground text-sm">123 Example Street, {vendor.city}, {vendor.state}, Nigeria</p>
                  </div>
                  <Button variant="outline">Get Directions</Button>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
