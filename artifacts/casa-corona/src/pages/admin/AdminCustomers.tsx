import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Search, Users, MoreHorizontal, Mail, Ban, CheckCircle } from "lucide-react";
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

const mockCustomers = [
  { id: 1, name: "Amara Okafor", email: "amara@example.com", city: "Lagos", bookings: 12, spent: 285000, joined: "Jan 2024", status: "active" },
  { id: 2, name: "Chisom Eze", email: "chisom@example.com", city: "Abuja", bookings: 7, spent: 134000, joined: "Feb 2024", status: "active" },
  { id: 3, name: "Funke Adeleke", email: "funke@example.com", city: "Port Harcourt", bookings: 3, spent: 62000, joined: "Mar 2024", status: "active" },
  { id: 4, name: "Temi Balogun", email: "temi@example.com", city: "Lagos", bookings: 21, spent: 560000, joined: "Nov 2023", status: "active" },
  { id: 5, name: "Kemi Williams", email: "kemi@example.com", city: "Lagos", bookings: 0, spent: 0, joined: "Jun 2024", status: "inactive" },
  { id: 6, name: "Ngozi Chukwu", email: "ngozi@example.com", city: "Abuja", bookings: 5, spent: 98000, joined: "Apr 2024", status: "active" },
];

const formatNaira = (n: number) => new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(n);

export default function AdminCustomers() {
  const [customers, setCustomers] = useState(mockCustomers);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "inactive">("all");
  const [confirm, setConfirm] = useState<{ action: "suspend" | "activate"; name: string; id: number } | null>(null);
  const { toast } = useToast();

  const updateStatus = (id: number, status: "active" | "inactive") => {
    setCustomers((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));
  };

  const filtered = customers.filter(c =>
    (c.name.toLowerCase().includes(search.toLowerCase()) ||
     c.email.toLowerCase().includes(search.toLowerCase()) ||
     c.city.toLowerCase().includes(search.toLowerCase())) &&
    (filter === "all" || c.status === filter)
  );

  const counts = {
    all: customers.length,
    active: customers.filter(c => c.status === "active").length,
    inactive: customers.filter(c => c.status === "inactive").length,
  };

  const performAction = () => {
    if (!confirm) return;
    if (confirm.action === "suspend") {
      updateStatus(confirm.id, "inactive");
      toast({ title: "Customer suspended", description: `${confirm.name} has been suspended.` });
    } else {
      updateStatus(confirm.id, "active");
      toast({ title: "Customer activated", description: `${confirm.name} can now use the platform.` });
    }
    setConfirm(null);
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-serif font-bold">Customer Management</h1>
        <p className="text-muted-foreground text-sm mt-1">View and manage platform customers</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: "Total Customers", value: "3,840", sub: "+47 this week" },
          { label: "Active This Month", value: "1,284", sub: "33% of total" },
          { label: "Avg. Spend", value: "₦74,000", sub: "per customer" },
          { label: "Retention Rate", value: "68%", sub: "+3% vs last month" },
        ].map(({ label, value, sub }) => (
          <Card key={label} className="border">
            <CardContent className="p-4">
              <p className="text-xl font-bold">{value}</p>
              <p className="text-xs font-medium text-muted-foreground">{label}</p>
              <p className="text-xs text-primary mt-1">{sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex items-center gap-3 mb-4 flex-wrap">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search customers..."
            className="pl-9 rounded-full"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2 ml-auto">
          <Button
            variant={filter === "all" ? "default" : "outline"}
            size="sm"
            className="rounded-full"
            onClick={() => setFilter("all")}
          >
            All ({counts.all})
          </Button>
          <Button
            variant={filter === "active" ? "default" : "outline"}
            size="sm"
            className="rounded-full"
            onClick={() => setFilter("active")}
          >
            Active ({counts.active})
          </Button>
          <Button
            variant={filter === "inactive" ? "default" : "outline"}
            size="sm"
            className="rounded-full"
            onClick={() => setFilter("inactive")}
          >
            Inactive ({counts.inactive})
          </Button>
        </div>
      </div>

      <div className="border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/30">
              <th className="text-left px-6 py-3.5 font-medium text-muted-foreground">Customer</th>
              <th className="text-left px-4 py-3.5 font-medium text-muted-foreground">City</th>
              <th className="text-left px-4 py-3.5 font-medium text-muted-foreground">Bookings</th>
              <th className="text-left px-4 py-3.5 font-medium text-muted-foreground">Total Spent</th>
              <th className="text-left px-4 py-3.5 font-medium text-muted-foreground">Joined</th>
              <th className="text-left px-4 py-3.5 font-medium text-muted-foreground">Status</th>
              <th className="text-left px-4 py-3.5 font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-muted-foreground">
                  <Users size={32} className="mx-auto mb-2 opacity-30" />
                  No customers found
                </td>
              </tr>
            ) : filtered.map(c => (
              <tr key={c.id} className="border-b last:border-0 hover:bg-muted/20 transition-colors">
                <td className="px-6 py-3.5">
                  <div>
                    <p className="font-medium">{c.name}</p>
                    <p className="text-xs text-muted-foreground">{c.email}</p>
                  </div>
                </td>
                <td className="px-4 py-3.5 text-muted-foreground">{c.city}</td>
                <td className="px-4 py-3.5 font-medium">{c.bookings}</td>
                <td className="px-4 py-3.5 font-medium">{formatNaira(c.spent)}</td>
                <td className="px-4 py-3.5 text-muted-foreground text-xs">{c.joined}</td>
                <td className="px-4 py-3.5">
                  {c.status === "active"
                    ? <Badge className="bg-emerald-500/10 text-emerald-700 border-emerald-200 hover:bg-emerald-500/10 text-xs">Active</Badge>
                    : <Badge variant="secondary" className="text-xs">Inactive</Badge>
                  }
                </td>
                <td className="px-4 py-3.5">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-7 w-7 p-0 rounded-full" aria-label="Open actions menu">
                        <MoreHorizontal size={14} />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Manage customer</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        onSelect={() => {
                          window.location.href = `mailto:${c.email}`;
                        }}
                      >
                        <Mail className="w-3.5 h-3.5 mr-2" /> Email customer
                      </DropdownMenuItem>
                      {c.status === "active" ? (
                        <DropdownMenuItem
                          onSelect={() => setConfirm({ action: "suspend", name: c.name, id: c.id })}
                          className="text-destructive focus:text-destructive"
                        >
                          <Ban className="w-3.5 h-3.5 mr-2" /> Suspend account
                        </DropdownMenuItem>
                      ) : (
                        <DropdownMenuItem
                          onSelect={() => setConfirm({ action: "activate", name: c.name, id: c.id })}
                        >
                          <CheckCircle className="w-3.5 h-3.5 mr-2" /> Activate account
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
              {confirm?.action === "suspend" ? "Suspend customer" : "Activate customer"}
            </DialogTitle>
            <DialogDescription>
              {confirm?.action === "suspend"
                ? `Suspend ${confirm.name}? They won't be able to book or message vendors until reactivated.`
                : `Reactivate ${confirm?.name ?? ""}? They'll regain full access to the platform.`}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirm(null)}>
              Cancel
            </Button>
            <Button
              onClick={performAction}
              className={
                confirm?.action === "suspend"
                  ? "bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  : "btn-brand-gradient border-0 text-primary-foreground"
              }
            >
              {confirm?.action === "suspend" ? "Suspend" : "Activate"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
