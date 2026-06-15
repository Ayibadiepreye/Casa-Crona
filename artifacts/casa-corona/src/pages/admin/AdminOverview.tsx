import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Users, Store, ShoppingBag, Bell, CheckCircle, Clock,
  AlertTriangle, Activity, DollarSign, Star, TrendingUp, Shield
} from "lucide-react";
import { getAdminStats, getAdminVendors, getAdminRecentActivity, formatNaira, type AdminStats, type AdminVendor } from "@/lib/api";

type ActivityItem = { id: number; type: string; message: string; time: string };

const activityIcon: Record<string, React.ElementType> = {
  new_vendor: Store,
  new_booking: ShoppingBag,
  review: Star,
  pending: AlertTriangle,
  subscription: TrendingUp,
  new_customer: Users,
};

const activityColor: Record<string, string> = {
  new_vendor: "bg-primary/10 text-primary",
  new_booking: "bg-blue-500/10 text-blue-600",
  review: "bg-amber-500/10 text-amber-600",
  pending: "bg-orange-500/10 text-orange-600",
  subscription: "bg-emerald-500/10 text-emerald-600",
  new_customer: "bg-purple-500/10 text-purple-600",
};

const statusBadge = (status: string) => {
  if (status === "active") return <Badge className="bg-emerald-500/10 text-emerald-700 border-emerald-200 hover:bg-emerald-500/10 text-xs">Active</Badge>;
  if (status === "pending") return <Badge className="bg-amber-500/10 text-amber-700 border-amber-200 hover:bg-amber-500/10 text-xs">Pending</Badge>;
  return <Badge variant="destructive" className="text-xs">Suspended</Badge>;
};

const planBadge = (plan: string) => {
  if (plan === "premium") return <span className="text-xs font-medium text-purple-600">Premium</span>;
  if (plan === "standard") return <span className="text-xs font-medium text-primary">Standard</span>;
  return <span className="text-xs font-medium text-muted-foreground">Free</span>;
};

export default function AdminOverview() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [vendors, setVendors] = useState<AdminVendor[]>([]);
  const [activity, setActivity] = useState<ActivityItem[]>([]);

  useEffect(() => {
    getAdminStats().then(setStats);
    getAdminVendors().then(setVendors);
    getAdminRecentActivity().then(setActivity);
  }, []);

  const statCards = stats
    ? [
        { label: "Total Vendors", value: stats.totalVendors.toLocaleString(), icon: Store, sub: `${stats.pendingApprovals} pending approval`, subColor: "text-amber-600" },
        { label: "Total Customers", value: stats.totalCustomers.toLocaleString(), icon: Users, sub: "+47 today", subColor: "text-emerald-600" },
        { label: "Monthly Bookings", value: stats.monthlyBookings.toLocaleString(), icon: ShoppingBag, sub: `+${stats.bookingsChange}% this month`, subColor: "text-primary" },
        { label: "Total Revenue", value: formatNaira(stats.totalRevenue), icon: DollarSign, sub: `+${stats.revenueChange}% this month`, subColor: "text-emerald-600" },
      ]
    : [];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-serif font-bold">Admin Overview</h1>
          <p className="text-muted-foreground text-sm mt-1">Platform health at a glance</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative p-2 rounded-xl hover:bg-muted transition-colors">
            <Bell size={20} className="text-muted-foreground" />
            {stats?.pendingApprovals ? (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full" />
            ) : null}
          </button>
          <Badge variant="outline" className="gap-1.5 text-destructive border-destructive/30 bg-destructive/5">
            <Shield size={12} />
            Admin Mode
          </Badge>
        </div>
      </div>

      {stats?.pendingApprovals ? (
        <div className="flex items-center gap-3 p-4 mb-6 bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 rounded-xl">
          <AlertTriangle size={18} className="text-amber-600 shrink-0" />
          <p className="text-sm font-medium text-amber-800 dark:text-amber-400">
            {stats.pendingApprovals} vendors are awaiting verification.{" "}
            <a href="/admin/vendors" className="underline hover:no-underline">Review now →</a>
          </p>
        </div>
      ) : null}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {statCards.map(({ label, value, icon: Icon, sub, subColor }) => (
          <Card key={label} className="border shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-4">
                <span className="text-sm font-medium text-muted-foreground">{label}</span>
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Icon size={16} className="text-primary" />
                </div>
              </div>
              <p className="text-2xl font-bold font-serif mb-1">{value}</p>
              <p className={`text-xs font-medium ${subColor}`}>{sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <Card className="xl:col-span-2 border shadow-sm">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold">Recent Vendor Listings</CardTitle>
              <Button variant="outline" size="sm" className="rounded-full text-xs h-8" asChild>
                <a href="/admin/vendors">View all</a>
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-muted/30">
                    <th className="text-left px-6 py-3 font-medium text-muted-foreground">Business</th>
                    <th className="text-left px-4 py-3 font-medium text-muted-foreground">Plan</th>
                    <th className="text-left px-4 py-3 font-medium text-muted-foreground">Status</th>
                    <th className="text-left px-4 py-3 font-medium text-muted-foreground">Revenue</th>
                    <th className="text-left px-4 py-3 font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {vendors.slice(0, 5).map((vendor) => (
                    <tr key={vendor.id} className="border-b last:border-0 hover:bg-muted/20 transition-colors">
                      <td className="px-6 py-3">
                        <div>
                          <p className="font-medium truncate max-w-[160px]">{vendor.name}</p>
                          <p className="text-xs text-muted-foreground">{vendor.city}, {vendor.state}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3">{planBadge(vendor.plan)}</td>
                      <td className="px-4 py-3">{statusBadge(vendor.status)}</td>
                      <td className="px-4 py-3">
                        <span className="font-medium text-xs">{formatNaira(vendor.monthlyRevenue)}</span>
                      </td>
                      <td className="px-4 py-3">
                        {vendor.status === "pending" ? (
                          <Button size="sm" className="h-7 text-xs rounded-full px-3">
                            <CheckCircle size={12} className="mr-1" />
                            Approve
                          </Button>
                        ) : (
                          <button className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                            View →
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Card className="border shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <Activity size={16} className="text-primary" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {activity.map((item) => {
              const Icon = activityIcon[item.type] ?? Bell;
              const colorClass = activityColor[item.type] ?? "bg-muted text-muted-foreground";
              return (
                <div key={item.id} className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg shrink-0 ${colorClass}`}>
                    <Icon size={13} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium leading-snug">{item.message}</p>
                    <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                      <Clock size={10} />
                      {item.time}
                    </p>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6 border shadow-sm">
        <CardHeader>
          <CardTitle className="text-base font-semibold">Subscription Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-6 text-center">
            {[
              { label: "Free", count: 45, color: "bg-muted text-muted-foreground", pct: 32 },
              { label: "Standard", count: 72, color: "bg-primary/10 text-primary", pct: 51 },
              { label: "Premium", count: 25, color: "bg-purple-500/10 text-purple-600", pct: 17 },
            ].map(({ label, count, color, pct }) => (
              <div key={label} className="space-y-2">
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl text-lg font-bold ${color}`}>
                  {count}
                </div>
                <p className="text-sm font-medium">{label}</p>
                <div className="w-full bg-muted rounded-full h-1.5">
                  <div className="bg-primary h-1.5 rounded-full" style={{ width: `${pct}%` }} />
                </div>
                <p className="text-xs text-muted-foreground">{pct}%</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
