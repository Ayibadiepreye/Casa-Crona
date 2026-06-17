import { useState } from "react";
import { Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const conversations = [
  { id: "1", name: "Amara Okafor", lastMsg: "Hi, are you available this Saturday?", time: "2h ago", unread: 2 },
  { id: "2", name: "Chisom Eze", lastMsg: "What's the price for the bridal package?", time: "5h ago", unread: 1 },
  { id: "3", name: "Funke Adeleke", lastMsg: "I'd love to book the lash extension.", time: "Yesterday", unread: 0 },
  { id: "4", name: "Temi Balogun", lastMsg: "Thank you! See you on Friday.", time: "Jun 12", unread: 0 },
];

const mockMessages: Record<string, { from: "me" | "them"; text: string; time: string }[]> = {
  "1": [
    { from: "them", text: "Hello! I'd like to enquire about your braiding services.", time: "10:02 AM" },
    { from: "me", text: "Hi! Of course. We have various braiding styles from ₦12,000. Would you like to come in for a consultation?", time: "10:15 AM" },
    { from: "them", text: "That sounds great! Hi, are you available this Saturday?", time: "10:18 AM" },
  ],
  "2": [
    { from: "them", text: "Good afternoon. What's the price for the bridal makeup package?", time: "9:30 AM" },
    { from: "me", text: "Our bridal package starts at ₦45,000 and includes makeup, touch-ups, and lash application.", time: "9:45 AM" },
    { from: "them", text: "What's the price for the bridal package exactly with all add-ons?", time: "9:50 AM" },
  ],
};

export default function VendorMessages() {
  const [active, setActive] = useState("1");
  const [input, setInput] = useState("");
  const [chats, setChats] = useState(mockMessages);

  const send = () => {
    if (!input.trim()) return;
    setChats(p => ({
      ...p,
      [active]: [...(p[active] ?? []), { from: "me", text: input, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }],
    }));
    setInput("");
  };

  const activeConvo = conversations.find(c => c.id === active);
  const messages = chats[active] ?? [];

  return (
    <div className="h-full -m-6 lg:-m-8 flex">
      <div className="w-72 shrink-0 border-r bg-card flex flex-col">
        <div className="p-4 border-b">
          <h2 className="font-serif font-bold text-lg">Messages</h2>
        </div>
        <div className="flex-1 overflow-y-auto">
          {conversations.map(c => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={cn(
                "w-full text-left p-4 border-b hover:bg-muted/50 transition-colors",
                active === c.id && "bg-gradient-brand-soft border-l-2 border-l-primary"
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 bg-primary/10 rounded-full flex items-center justify-center text-sm font-semibold text-primary shrink-0">
                    {c.name[0]}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate">{c.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{c.lastMsg}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <span className="text-xs text-muted-foreground">{c.time}</span>
                  {c.unread > 0 && (
                    <span className="w-4 h-4 bg-primary text-primary-foreground text-[10px] rounded-full flex items-center justify-center font-bold">
                      {c.unread}
                    </span>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 flex flex-col min-w-0">
        <div className="p-4 border-b bg-card flex items-center gap-3">
          <div className="w-9 h-9 bg-primary/10 rounded-full flex items-center justify-center text-sm font-semibold text-primary">
            {activeConvo?.name[0]}
          </div>
          <div>
            <p className="font-semibold text-sm">{activeConvo?.name}</p>
            <p className="text-xs text-muted-foreground">Customer</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((m, i) => (
            <div key={i} className={cn("flex", m.from === "me" ? "justify-end" : "justify-start")}>
              <div className={cn(
                "max-w-xs lg:max-w-sm px-4 py-2.5 rounded-2xl text-sm shadow-sm",
                m.from === "me"
                  ? "btn-brand-gradient text-primary-foreground rounded-br-sm"
                  : "bg-card border rounded-bl-sm"
              )}>
                <p>{m.text}</p>
                <p className={cn("text-[10px] mt-1", m.from === "me" ? "text-primary-foreground/70 text-right" : "text-muted-foreground")}>{m.time}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t bg-card">
          <div className="flex gap-3">
            <Input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && send()}
              placeholder="Type a message..."
              className="flex-1"
            />
            <Button className="rounded-full px-4" onClick={send}>
              <Send size={16} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
