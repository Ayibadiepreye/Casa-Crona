import { useState } from "react";
import { Star, Flag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const initial = [
  { id: "1", name: "Amara Okafor", rating: 5, date: "June 10, 2026", text: "Absolutely incredible experience. The team is professional, warm, and skilled. My lashes looked perfect for two full weeks.", reply: "" },
  { id: "2", name: "Temi Balogun", rating: 4, date: "May 28, 2026", text: "Great service overall. The makeup lasted all day at my event. Will definitely be back for my next function.", reply: "Thank you so much Temi! We're so glad you loved the result. See you next time!" },
  { id: "3", name: "Funke Adeleke", rating: 5, date: "May 15, 2026", text: "Best braiding session I've ever had. They were so gentle and the style is gorgeous. Highly recommend.", reply: "" },
  { id: "4", name: "Chisom Eze", rating: 3, date: "April 30, 2026", text: "Good work but the wait time was a bit long. Service quality itself was excellent though.", reply: "" },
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

export default function VendorReviews() {
  const { toast } = useToast();
  const [reviews, setReviews] = useState(initial);
  const [replyText, setReplyText] = useState<Record<string, string>>({});

  const submitReply = (id: string) => {
    const text = replyText[id];
    if (!text?.trim()) return;
    setReviews(prev => prev.map(r => r.id === id ? { ...r, reply: text } : r));
    setReplyText(p => ({ ...p, [id]: "" }));
    toast({ title: "Reply posted" });
  };

  const avg = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-serif font-bold mb-1">Reviews</h1>
      <p className="text-muted-foreground mb-6">What your customers are saying.</p>

      <div className="bg-card border rounded-2xl p-5 mb-6 flex items-center gap-6">
        <div className="text-center">
          <p className="text-5xl font-bold font-serif">{avg}</p>
          <Stars n={Math.round(parseFloat(avg))} />
          <p className="text-xs text-muted-foreground mt-1">{reviews.length} reviews</p>
        </div>
        <div className="flex-1 space-y-2">
          {[5,4,3,2,1].map(n => {
            const count = reviews.filter(r => r.rating === n).length;
            const pct = (count / reviews.length) * 100;
            return (
              <div key={n} className="flex items-center gap-2">
                <span className="text-xs w-3">{n}</span>
                <Star size={10} className="fill-amber-400 text-amber-400 shrink-0" />
                <div className="flex-1 bg-muted rounded-full h-1.5">
                  <div className="bg-amber-400 h-1.5 rounded-full" style={{ width: `${pct}%` }} />
                </div>
                <span className="text-xs text-muted-foreground w-4">{count}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="space-y-4">
        {reviews.map(r => (
          <div key={r.id} className="bg-card border rounded-2xl p-5">
            <div className="flex items-start justify-between gap-4 mb-2">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-primary/10 rounded-full flex items-center justify-center text-sm font-semibold text-primary">
                  {r.name[0]}
                </div>
                <div>
                  <p className="font-semibold text-sm">{r.name}</p>
                  <div className="flex items-center gap-2">
                    <Stars n={r.rating} />
                    <span className="text-xs text-muted-foreground">{r.date}</span>
                  </div>
                </div>
              </div>
              <button className="text-muted-foreground hover:text-destructive transition-colors" title="Flag review" onClick={() => toast({ title: "Review flagged" })}>
                <Flag size={15} />
              </button>
            </div>
            <p className="text-sm text-muted-foreground mb-3">{r.text}</p>

            {r.reply ? (
              <div className="bg-muted/60 rounded-xl p-3 border-l-2 border-primary">
                <p className="text-xs font-semibold text-primary mb-1">Your response</p>
                <p className="text-sm text-muted-foreground">{r.reply}</p>
              </div>
            ) : (
              <div className="space-y-2">
                <Textarea
                  placeholder="Write a response to this review..."
                  rows={2}
                  className="resize-none text-sm"
                  value={replyText[r.id] ?? ""}
                  onChange={e => setReplyText(p => ({ ...p, [r.id]: e.target.value }))}
                />
                <Button size="sm" className="rounded-full" onClick={() => submitReply(r.id)}>Post Reply</Button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
