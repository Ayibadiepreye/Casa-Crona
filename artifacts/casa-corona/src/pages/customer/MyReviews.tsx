import { Star, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

const initial = [
  { id: "1", vendor: "Lumière Beauty Studio", date: "May 28, 2026", rating: 5, text: "Absolutely incredible experience. The team is professional, warm, and skilled. My lashes looked perfect for two full weeks. Will definitely be back." },
  { id: "2", vendor: "Glow Lab NG", date: "April 12, 2026", rating: 4, text: "Great skincare consultation and the facial left my skin glowing. Only minor issue was a short wait time, but service made up for it." },
];

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(i => (
        <Star key={i} size={14} className={i <= n ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30"} />
      ))}
    </div>
  );
}

export default function MyReviews() {
  const { toast } = useToast();
  const [reviews, setReviews] = useState(initial);

  const remove = (id: string) => {
    setReviews(prev => prev.filter(r => r.id !== id));
    toast({ title: "Review deleted" });
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-serif font-bold mb-1">My Reviews</h1>
      <p className="text-muted-foreground mb-8">Reviews you've written for businesses.</p>

      {reviews.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
            <Star size={28} className="text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-lg mb-1">No reviews yet</h3>
          <p className="text-muted-foreground text-sm">Your reviews will appear here after you write them.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map(r => (
            <div key={r.id} className="bg-card border rounded-2xl p-5">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <p className="font-semibold">{r.vendor}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Stars n={r.rating} />
                    <span className="text-xs text-muted-foreground">{r.date}</span>
                  </div>
                </div>
                <div className="flex gap-2 shrink-0">
                  <Button size="sm" variant="ghost" className="rounded-lg h-8 w-8 p-0" onClick={() => toast({ title: "Edit review", description: "Edit functionality coming soon." })}>
                    <Pencil size={14} />
                  </Button>
                  <Button size="sm" variant="ghost" className="rounded-lg h-8 w-8 p-0 hover:text-destructive hover:bg-destructive/10" onClick={() => remove(r.id)}>
                    <Trash2 size={14} />
                  </Button>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{r.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
