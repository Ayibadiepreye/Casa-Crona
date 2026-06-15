import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Search, CheckCircle, XCircle, Filter, Store } from "lucide-react";
import { getAdminVendors, formatNaira, type AdminVendor } from "@/lib/api";

const statusBadge = (status: string) => {
  if (status === "active") return <Badge className="bg-emerald-500/10 text-emerald-700 border-emerald-200 hover:bg-emerald-500/10 text-xs">Active</Badge>;
  if (status === "pending") return <Badge className="bg-amber-500/10 text-amber-700 border-amber-200 hover:bg-amber-500/10 text-xs">Pending</Badge>;
  return <Badge variant="destructive" className="text-xs">Suspended</Badge>;
};

const planBadge = (plan: string) => {
  if (plan === "premium") return <span className="text-xs font-semibold text-purple-600 bg-purple-500/10 px-2 py-0.5 rounded-full">Premium</span>;
  if (plan === "standard") return <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">Standard</span>;
  return <span className="text-xs font-semibold text-muted-foreground bg-muted px-2 py-0.5 rounded-full">Free</span>;
};

export default function AdminVendors() {
  const [vendors, setVendors] = useState<AdminVendor[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "pending" | "suspended">("all");

  useEffect(() => { getAdminVendors().then(setVendors); }, []);

  const filtered = vendors.filter(v => {
    const matchesSearch = v.name.toLowerCase().includes(search.toLowerCase()) || v.city.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" || v.status === filter;
    return matchesSearch && matchesFilter;
  });

  const counts = {
    all: vendors.length,
    active: vendors.filter(v => v.status === "active").length,
    pending: vendors.filter(v => v.status === "pending").length,
    suspended: vendors.filter(v => v.status === "suspended").length,
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-serif font-bold">Vendor Management</h1>
        <p className="text-muted-foreground text-sm mt-1">Review, approve, and manage all vendor listings</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {(["all", "active", "pending", "suspended"] as const).map(s => (
          <Card
            key={s}
            className={`cursor-pointer border transition-all ${filter === s ? "border-primary bg-primary/5" : "hover:border-primary/40"}`}
            onClick={() => setFilter(s)}
          >
            <CardContent className="p-4 text-center">
              <p className="text-xl font-bold">{counts[s]}</p>
              <p className="text-xs text-muted-foreground capitalize">{s === "all" ? "All Vendors" : s}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex items-center gap-3 mb-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search vendors..."
            className="pl-9 rounded-full"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <Button variant="outline" size="sm" className="rounded-full gap-2">
          <Filter size={14} />
          Filter
        </Button>
      </div>

      <div className="border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/30">
              <th className="text-left px-6 py-3.5 font-medium text-muted-foreground">Business</th>
              <th className="text-left px-4 py-3.5 font-medium text-muted-foreground">Category</th>
              <th className="text-left px-4 py-3.5 font-medium text-muted-foreground">Plan</th>
              <th className="text-left px-4 py-3.5 font-medium text-muted-foreground">Status</th>
              <th className="text-left px-4 py-3.5 font-medium text-muted-foreground">Revenue / mo</th>
              <th className="text-left px-4 py-3.5 font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-muted-foreground">
                  <Store size={32} className="mx-auto mb-2 opacity-30" />
                  No vendors match your search
                </td>
              </tr>
            ) : filtered.map((vendor) => (
              <tr key={vendor.id} className="border-b last:border-0 hover:bg-muted/20 transition-colors">
                <td className="px-6 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-muted overflow-hidden shrink-0">
                      <img src={vendor.logo} alt={vendor.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="font-medium">{vendor.name}</p>
                      <p className="text-xs text-muted-foreground">{vendor.city}, {vendor.state}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3.5">
                  <span className="text-xs text-muted-foreground">{vendor.categoryName}</span>
                </td>
                <td className="px-4 py-3.5">{planBadge(vendor.plan)}</td>
                <td className="px-4 py-3.5">{statusBadge(vendor.status)}</td>
                <td className="px-4 py-3.5">
                  <span className="font-medium">{formatNaira(vendor.monthlyRevenue)}</span>
                </td>
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-2">
                    {vendor.status === "pending" && (
                      <Button size="sm" className="h-7 text-xs rounded-full px-3">
                        <CheckCircle size={12} className="mr-1" />
                        Approve
                      </Button>
                    )}
                    {vendor.status === "active" && (
                      <button className="text-xs text-muted-foreground hover:text-destructive transition-colors flex items-center gap-1">
                        <XCircle size={12} />
                        Suspend
                      </button>
                    )}
                    <button className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                      View →
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
