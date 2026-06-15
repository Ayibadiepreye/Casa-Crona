import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Users, Store, DollarSign, ShoppingBag } from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const revenueData = [
  { month: "Jan", revenue: 9200000, bookings: 820 },
  { month: "Feb", revenue: 11400000, bookings: 980 },
  { month: "Mar", revenue: 10800000, bookings: 940 },
  { month: "Apr", revenue: 13200000, bookings: 1080 },
  { month: "May", revenue: 15600000, bookings: 1190 },
  { month: "Jun", revenue: 18500000, bookings: 1256 },
];

const vendorGrowth = [
  { month: "Jan", vendors: 84, customers: 2100 },
  { month: "Feb", vendors: 96, customers: 2480 },
  { month: "Mar", vendors: 108, customers: 2820 },
  { month: "Apr", vendors: 118, customers: 3140 },
  { month: "May", vendors: 130, customers: 3510 },
  { month: "Jun", vendors: 142, customers: 3840 },
];

const formatNairaShort = (n: number) => {
  if (n >= 1000000) return `₦${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `₦${(n / 1000).toFixed(0)}K`;
  return `₦${n}`;
};

export default function AdminAnalytics() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-serif font-bold">Platform Analytics</h1>
        <p className="text-muted-foreground text-sm mt-1">Growth metrics and performance trends</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Revenue (Jun)", value: "₦18.5M", change: "+12.4%", up: true, icon: DollarSign },
          { label: "Bookings (Jun)", value: "1,256", change: "+8.1%", up: true, icon: ShoppingBag },
          { label: "New Vendors", value: "+12", change: "+9.2%", up: true, icon: Store },
          { label: "Churn Rate", value: "3.2%", change: "+0.4%", up: false, icon: Users },
        ].map(({ label, value, change, up, icon: Icon }) => (
          <Card key={label} className="border">
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-3">
                <span className="text-xs text-muted-foreground">{label}</span>
                <div className="p-1.5 bg-primary/10 rounded-lg">
                  <Icon size={14} className="text-primary" />
                </div>
              </div>
              <p className="text-xl font-bold mb-1">{value}</p>
              <span className={`inline-flex items-center gap-1 text-xs font-medium ${up ? "text-emerald-600" : "text-destructive"}`}>
                {up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {change} vs last month
              </span>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold">Monthly Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tickFormatter={formatNairaShort} tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip formatter={(v: number) => [formatNairaShort(v), "Revenue"]} />
                <Line type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" strokeWidth={2.5} dot={{ r: 3, fill: "hsl(var(--primary))" }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold">Monthly Bookings</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip />
                <Bar dataKey="bookings" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold">Vendor Growth</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={vendorGrowth}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip />
                <Line type="monotone" dataKey="vendors" stroke="hsl(var(--primary))" strokeWidth={2.5} dot={{ r: 3 }} name="Vendors" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold">Customer Growth</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={vendorGrowth}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip />
                <Bar dataKey="customers" fill="#a855f7" radius={[4, 4, 0, 0]} name="Customers" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
