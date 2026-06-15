import { useState } from "react";
import { Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";

const initial = [
  { id: "1", slug: "lumiere-beauty-studio", name: "Lumière Beauty Studio", category: "Hair & Makeup", city: "Victoria Island, Lagos", image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80" },
  { id: "2", slug: "queens-nail-bar", name: "Queen's Nail Bar", category: "Nails", city: "Ikeja, Lagos", image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80" },
  { id: "3", slug: "kings-cut-abuja", name: "King's Cut Barbershop", category: "Barbers", city: "Wuse, Abuja", image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&q=80" },
];

export default function Following() {
  const { toast } = useToast();
  const [following, setFollowing] = useState(initial);

  const unfollow = (id: string) => {
    setFollowing(prev => prev.filter(b => b.id !== id));
    toast({ title: "Unfollowed" });
  };

  return (
    <div>
      <h1 className="text-2xl font-serif font-bold mb-1">Following</h1>
      <p className="text-muted-foreground mb-8">Businesses you follow for updates.</p>

      {following.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
            <Users size={28} className="text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-lg mb-1">Not following anyone yet</h3>
          <p className="text-muted-foreground text-sm">Follow businesses to see their updates here.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {following.map(b => (
            <div key={b.id} className="bg-card border rounded-2xl p-4 flex items-center gap-4">
              <img src={b.image} alt={b.name} className="w-14 h-14 rounded-xl object-cover shrink-0" />
              <div className="flex-1 min-w-0">
                <Link href={`/vendor/${b.slug}`} className="font-semibold hover:text-primary transition-colors truncate block">
                  {b.name}
                </Link>
                <p className="text-sm text-muted-foreground">{b.category} · {b.city}</p>
              </div>
              <Button size="sm" variant="outline" className="rounded-full shrink-0" onClick={() => unfollow(b.id)}>
                Unfollow
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
