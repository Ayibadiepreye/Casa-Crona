import { useState } from "react";
import { Bell, MessageSquare, Star, Megaphone, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const initial = [
  { id: "1", type: "message", title: "New message from Lumière Beauty Studio", time: "2 hours ago", read: false },
  { id: "2", type: "review", title: "Glow Lab NG replied to your review", time: "Yesterday", read: false },
  { id: "3", type: "announcement", title: "King's Cut Barbershop posted an update", time: "3 days ago", read: true },
  { id: "4", type: "platform", title: "Welcome to Casa Corona! Your account is ready.", time: "June 10, 2026", read: true },
];

const icons: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  message: MessageSquare,
  review: Star,
  announcement: Megaphone,
  platform: Info,
};

export default function Notifications() {
  const [items, setItems] = useState(initial);

  const markAllRead = () => setItems(prev => prev.map(n => ({ ...n, read: true })));

  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-serif font-bold mb-1">Notifications</h1>
          <p className="text-muted-foreground">Stay updated on your activity.</p>
        </div>
        <Button variant="ghost" size="sm" className="text-primary text-sm" onClick={markAllRead}>
          Mark all as read
        </Button>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
            <Bell size={28} className="text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-lg mb-1">All caught up</h3>
          <p className="text-muted-foreground text-sm">No notifications at the moment.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {items.map(n => {
            const Icon = icons[n.type] ?? Bell;
            return (
              <div
                key={n.id}
                onClick={() => setItems(prev => prev.map(i => i.id === n.id ? { ...i, read: true } : i))}
                className={cn(
                  "flex items-start gap-4 p-4 rounded-2xl border cursor-pointer transition-all",
                  n.read ? "bg-card" : "bg-primary/5 border-primary/20"
                )}
              >
                <div className={cn(
                  "w-9 h-9 rounded-full flex items-center justify-center shrink-0 mt-0.5",
                  n.read ? "bg-muted" : "bg-primary/10"
                )}>
                  <Icon size={16} className={n.read ? "text-muted-foreground" : "text-primary"} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className={cn("text-sm", !n.read && "font-semibold")}>{n.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{n.time}</p>
                </div>
                {!n.read && <div className="w-2 h-2 bg-primary rounded-full shrink-0 mt-2" />}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
