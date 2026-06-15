import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Search, ShoppingBag } from "lucide-react";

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
  const [search, setSearch] = useState("");

  const filtered = mockBookings.filter(b =>
    b.customer.toLowerCase().includes(search.toLowerCase()) ||
    b.vendor.toLowerCase().includes(search.toLowerCase()) ||
    b.service.toLowerCase().includes(search.toLowerCase())
  );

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

      <div className="relative max-w-sm mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search bookings..."
          className="pl-9 rounded-full"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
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
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-muted-foreground">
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
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
