import { useState } from "react";
import { Heart, Star, MapPin } from "lucide-react";
import { Link } from "wouter";

const saved = [
  { id: "1", slug: "lumiere-beauty-studio", name: "Lumière Beauty Studio", category: "Hair & Makeup", city: "Victoria Island", state: "Lagos", rating: 4.8, reviews: 127, featured: true, verified: true, image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80" },
  { id: "2", slug: "glow-lab-ng", name: "Glow Lab NG", category: "Skin Care", city: "Lekki", state: "Lagos", rating: 4.6, reviews: 84, featured: false, verified: true, image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80" },
  { id: "3", slug: "kings-cut-abuja", name: "King's Cut Barbershop", category: "Barbers", city: "Wuse", state: "Abuja", rating: 4.9, reviews: 203, featured: true, verified: true, image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&q=80" },
];

export default function Saved() {
  const [items, setItems] = useState(saved);

  const remove = (id: string) => setItems(prev => prev.filter(b => b.id !== id));

  return (
    <div>
      <h1 className="text-2xl font-serif font-bold mb-1">Saved Businesses</h1>
      <p className="text-muted-foreground mb-8">Businesses you've bookmarked for later.</p>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
            <Heart size={28} className="text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-lg mb-1">No saved businesses yet</h3>
          <p className="text-muted-foreground text-sm">Businesses you save will appear here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map(b => (
            <div key={b.id} className="relative group bg-card border rounded-2xl overflow-hidden hover:border-primary/30 transition-all">
              <Link href={`/vendor/${b.slug}`}>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={b.image} alt={b.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  {b.featured && (
                    <span className="absolute top-3 left-3 text-[10px] font-bold bg-amber-500 text-white px-2 py-0.5 rounded-full">Featured</span>
                  )}
                </div>
                <div className="p-4">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">{b.category} · <MapPin className="inline w-3 h-3" /> {b.city}, {b.state}</p>
                  <p className="font-semibold font-serif">{b.name}</p>
                  <div className="flex items-center gap-1 mt-1 text-sm">
                    <Star size={13} className="fill-amber-400 text-amber-400" />
                    <span className="font-medium">{b.rating}</span>
                    <span className="text-muted-foreground">({b.reviews})</span>
                  </div>
                </div>
              </Link>
              <button
                onClick={() => remove(b.id)}
                className="absolute top-3 right-3 w-8 h-8 bg-white/90 dark:bg-black/60 rounded-full flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition-opacity hover:scale-110"
                title="Remove from saved"
              >
                <Heart size={15} className="fill-rose-500 text-rose-500" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
