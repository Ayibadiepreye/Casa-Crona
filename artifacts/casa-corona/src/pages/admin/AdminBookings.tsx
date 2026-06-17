import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Search,
  ShoppingBag,
  MoreHorizontal,
  CheckCircle2,
  XCircle,
  RotateCcw,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

const mockBookings = [
  { id: "BK-001", customer: "Amara Okafor", vendor: "Lumière Beauty Studio", service: "Hair Braiding", amount: 15000, date: "Jun 15, 2026", status: "completed" },
  { id: "BK-002", customer: "Chisom Eze", vendor: "The Gentlemen's Lounge", service: "Executive Haircut", amount: 8000, date: "Jun 15, 2026", status: "completed" },
  { id: "BK-003", customer: "Funke Adeleke", vendor: "Serenity Spa Abuja", service: "Deep Tissue Massage", amount: 35000, date: "Jun 14, 2026", status: "pending" },
  { id: "BK-004", customer: "Temi Balogun", vendor: "Ink & Art Studio", service: "Custom Tattoo", amount: 50000, date: "Jun 14, 2026", status: "confirmed" },
  { id: "BK-005", customer: "Kemi Williams", vendor: "Nail Envy Boutique", service: "Acrylic Full Set", amount: 12000, date: "Jun 13, 2026", status: "cancelled" },
  { id: "BK-006", customer: "Ngozi Chukwu", vendor: "Radiance Skin Clinic", service: "Hydrafacial", amount: 35000, date: "Jun 13, 2026", status: "completed" },
];

const statusBadge = (status: string) => {
  const map: Record<string, string> = {
    completed: "bg-emerald-500/10 text-emerald-700 border-emerald-200",
    confirmed: "bg-blue-500/10 text-blue-700 border-blue-200",
    pending: "bg-amber-500/10 text-amber-700 border-amber-200",
    cancelled: "bg-destructive/10 text-destructive border-destructive/20",
  };
  return <Badge className={`${map[status] ?? ""} hover:${map[status] ?? ""} text-xs capitalize`}>{status}</Badge>;
};

const formatNaira = (n: number) => new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(n);

export default function AdminBookings() {
  const [bookings, setBookings] = useState(mockBookings);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "completed" | "confirmed" | "pending" | "cancelled">("all");
  const [confirm, setConfirm] = useState<{ action: "complete" | "cancel" | "reopen"; id: string; service: string } | null>(null);
  const { toast } = useToast();

  const updateStatus = (id: string, status: typeof mockBookings[number]["status"]) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
  };

  const filtered = bookings.filter(b =>
    (b.customer.toLowerCase().includes(search.toLowerCase()) ||
     b.vendor.toLowerCase().includes(search.toLowerCase()) ||
     b.service.toLowerCase().includes(search.toLowerCase()) ||
     b.id.toLowerCase().includes(search.toLowerCase())) &&
    (filter === "all" || b.status === filter)
  );

  const counts = {
    all: bookings.length,
    completed: bookings.filter(b => b.status === "completed").length,
    confirmed: bookings.filter(b => b.status === "confirmed").length,
    pending: bookings.filter(b => b.status === "pending").length,
    cancelled: bookings.filter(b => b.status === "cancelled").length,
  };

  const performAction = () => {
    if (!confirm) return;
    const { action, id, service } = confirm;
    if (action === "complete") {
      updateStatus(id, "completed");
      toast({ title: "Booking completed", description: `${service} marked as completed.` });
    } else if (action === "cancel") {
      updateStatus(id, "cancelled");
      toast({ title: "Booking cancelled", description: `${service} was cancelled.` });
    } else {
      updateStatus(id, "pending");
      toast({ title: "Booking reopened", description: `${service} is now pending again.` });
    }
    setConfirm(null);
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-serif font-bold">Bookings</h1>
        <p className="text-muted-foreground text-sm mt-1">All platform bookings and transactions</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: "Total Bookings", value: "1,256", color: "text-foreground" },
          { label: "Completed", value: "1,048", color: "text-emerald-600" },
          { label: "Pending", value: "124", color: "text-amber-600" },
          { label: "Cancelled", value: "84", color: "text-destructive" },
        ].map(({ label, value, color }) => (
          <Card key={label} className="border">
            <CardContent className="p-4">
              <p className={`text-xl font-bold ${color}`}>{value}</p>
              <p className="text-xs text-muted-foreground mt-1">{label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex items-center gap-3 mb-4 flex-wrap">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search bookings..."
            className="pl-9 rounded-full"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2 ml-auto flex-wrap">
          {(["all", "pending", "confirmed", "completed", "cancelled"] as const).map(s => (
            <Button
              key={s}
              variant={filter === s ? "default" : "outline"}
              size="sm"
              className="rounded-full capitalize"
              onClick={() => setFilter(s)}
            >
              {s} ({counts[s]})
            </Button>
          ))}
        </div>
      </div>

      <div className="border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/30">
              <th className="text-left px-6 py-3.5 font-medium text-muted-foreground">Booking ID</th>
              <th className="text-left px-4 py-3.5 font-medium text-muted-foreground">Customer</th>
              <th className="text-left px-4 py-3.5 font-medium text-muted-foreground">Vendor</th>
              <th className="text-left px-4 py-3.5 font-medium text-muted-foreground">Service</th>
              <th className="text-left px-4 py-3.5 font-medium text-muted-foreground">Amount</th>
              <th className="text-left px-4 py-3.5 font-medium text-muted-foreground">Date</th>
              <th className="text-left px-4 py-3.5 font-medium text-muted-foreground">Status</th>
              <th className="text-left px-4 py-3.5 font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-6 py-12 text-center text-muted-foreground">
                  <ShoppingBag size={32} className="mx-auto mb-2 opacity-30" />
                  No bookings found
                </td>
              </tr>
            ) : filtered.map(b => (
              <tr key={b.id} className="border-b last:border-0 hover:bg-muted/20 transition-colors">
                <td className="px-6 py-3.5">
                  <span className="font-mono text-xs text-muted-foreground">{b.id}</span>
                </td>
                <td className="px-4 py-3.5 font-medium">{b.customer}</td>
                <td className="px-4 py-3.5 text-muted-foreground text-xs">{b.vendor}</td>
                <td className="px-4 py-3.5 text-muted-foreground">{b.service}</td>
                <td className="px-4 py-3.5 font-medium">{formatNaira(b.amount)}</td>
                <td className="px-4 py-3.5 text-muted-foreground text-xs">{b.date}</td>
                <td className="px-4 py-3.5">{statusBadge(b.status)}</td>
                <td className="px-4 py-3.5">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-7 w-7 p-0 rounded-full" aria-label="Open actions menu">
                        <MoreHorizontal size={14} />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Manage booking</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      {(b.status === "pending" || b.status === "confirmed") && (
                        <DropdownMenuItem
                          onSelect={() => setConfirm({ action: "complete", id: b.id, service: b.service })}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 mr-2" /> Mark completed
                        </DropdownMenuItem>
                      )}
                      {b.status !== "cancelled" && (
                        <DropdownMenuItem
                          onSelect={() => setConfirm({ action: "cancel", id: b.id, service: b.service })}
                          className="text-destructive focus:text-destructive"
                        >
                          <XCircle className="w-3.5 h-3.5 mr-2" /> Cancel booking
                        </DropdownMenuItem>
                      )}
                      {(b.status === "completed" || b.status === "cancelled") && (
                        <DropdownMenuItem
                          onSelect={() => setConfirm({ action: "reopen", id: b.id, service: b.service })}
                        >
                          <RotateCcw className="w-3.5 h-3.5 mr-2" /> Reopen as pending
                        </DropdownMenuItem>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={!!confirm} onOpenChange={(o) => !o && setConfirm(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {confirm?.action === "complete" && "Mark booking completed"}
              {confirm?.action === "cancel" && "Cancel booking"}
              {confirm?.action === "reopen" && "Reopen booking"}
            </DialogTitle>
            <DialogDescription>
              {confirm?.action === "complete" &&
                `Mark ${confirm.service} as completed? This will release payment to the vendor.`}
              {confirm?.action === "cancel" &&
                `Cancel ${confirm.service}? This cannot be undone without reopening.`}
              {confirm?.action === "reopen" &&
                `Reopen ${confirm.service} as pending? The booking will need to be re-confirmed.`}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirm(null)}>
              Cancel
            </Button>
            <Button
              onClick={performAction}
              className={
                confirm?.action === "cancel"
                  ? "bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  : "btn-brand-gradient border-0 text-primary-foreground"
              }
            >
              {confirm?.action === "complete" && "Mark completed"}
              {confirm?.action === "cancel" && "Cancel booking"}
              {confirm?.action === "reopen" && "Reopen"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
