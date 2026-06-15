import { Clock, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

const history = [
  { id: "1", vendor: "Lumière Beauty Studio", date: "June 10, 2026", lastMessage: "Thank you for visiting! We hope to see you again soon.", status: "active" },
  { id: "2", vendor: "Glow Lab NG", date: "May 3, 2026", lastMessage: "Your appointment is confirmed for Saturday at 2pm.", status: "expired" },
  { id: "3", vendor: "King's Cut Barbershop", date: "March 22, 2026", lastMessage: "Walk-ins are welcome on weekdays before 3pm.", status: "expired" },
];

export default function History() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-serif font-bold mb-1">Chat History</h1>
      <p className="text-muted-foreground mb-8">Your past conversations with businesses.</p>

      {history.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
            <Clock size={28} className="text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-lg mb-1">No chat history yet</h3>
          <p className="text-muted-foreground text-sm">Past conversations will show up here.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {history.map(h => (
            <div key={h.id} className="bg-card border rounded-2xl p-4 flex items-start gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                <MessageSquare size={18} className="text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <p className="font-semibold">{h.vendor}</p>
                  <span className="text-xs text-muted-foreground shrink-0">{h.date}</span>
                </div>
                {h.status === "expired" ? (
                  <p className="text-sm text-muted-foreground italic">Chat expired — messages are no longer available.</p>
                ) : (
                  <p className="text-sm text-muted-foreground truncate">{h.lastMessage}</p>
                )}
              </div>
              {h.status === "active" && (
                <Button size="sm" variant="outline" className="rounded-full shrink-0">View</Button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
