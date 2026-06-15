import { Eye, MessageSquare, Star, Users, TrendingUp, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { Link } from "wouter";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const chartData = [
  { day: "Jun 1", views: 34 }, { day: "Jun 5", views: 48 }, { day: "Jun 8", views: 41 },
  { day: "Jun 10", views: 67 }, { day: "Jun 12", views: 55 }, { day: "Jun 14", views: 82 }, { day: "Jun 15", views: 74 },
];

const recentMessages = [
  { name: "Amara O.", time: "2h ago", preview: "Hi, are you available this Saturday?" },
  { name: "Chisom E.", time: "5h ago", preview: "What's the price for the bridal package?" },
  { name: "Funke A.", time: "Yesterday", preview: "I'd love to book the lash extension service." },
];

const recentReviews = [
  { name: "Amara O.", rating: 5, text: "Absolutely incredible experience. Professional and skilled team." },
  { name: "Temi B.", rating: 4, text: "Great service overall. The makeup lasted all day at my event." },
];

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(i => (
        <Star key={i} size={12} className={i <= n ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30"} />
      ))}
    </div>
  );
}

export default function VendorDashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-serif font-bold mb-1">Welcome back, {user?.name?.split(" ")[0]}</h1>
        <p className="text-muted-foreground">Here's what's happening with your listing today.</p>
      </div>

      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-2xl p-4 flex items-center gap-3">
        <AlertCircle size={18} className="text-amber-600 shrink-0" />
        <p className="text-sm text-amber-800 dark:text-amber-200">
          Your subscription expires in <strong>7 days</strong>.{" "}
          <Link href="/vendor/subscription" className="underline font-semibold">Renew now</Link> to keep your listing active.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Profile Views", value: "401", sub: "This month", icon: Eye, change: "+12%" },
          { label: "Messages", value: "28", sub: "Unread: 3", icon: MessageSquare, change: "+5" },
          { label: "Reviews", value: "127", sub: "Avg 4.8 stars", icon: Star, change: "+4" },
          { label: "Followers", value: "312", sub: "New this week: 8", icon: Users, change: "+8" },
        ].map(({ label, value, sub, icon: Icon, change }) => (
          <div key={label} className="bg-card border rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-9 h-9 bg-primary/10 rounded-xl flex items-center justify-center">
                <Icon size={18} className="text-primary" />
              </div>
              <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-2 py-0.5 rounded-full">{change}</span>
            </div>
            <p className="text-2xl font-bold">{value}</p>
            <p className="text-sm text-muted-foreground mt-0.5">{label}</p>
            <p className="text-xs text-muted-foreground">{sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-card border rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-semibold">Profile Views — Last 14 Days</h2>
            <TrendingUp size={18} className="text-primary" />
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12, fontSize: 12 }}
              />
              <Line type="monotone" dataKey="views" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card border rounded-2xl p-6">
          <h2 className="font-semibold mb-4">Subscription</h2>
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Plan</span>
              <span className="font-medium">Standard</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Status</span>
              <span className="text-emerald-600 font-medium">Active</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Expires</span>
              <span className="font-medium text-amber-600">Jun 22, 2026</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Featured</span>
              <span className="font-medium text-amber-500">Active</span>
            </div>
          </div>
          <Button asChild className="w-full rounded-full bg-amber-500 hover:bg-amber-600 text-white">
            <Link href="/vendor/subscription">Renew Subscription</Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card border rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Recent Messages</h2>
            <Link href="/vendor/messages" className="text-sm text-primary hover:underline">View all</Link>
          </div>
          <div className="space-y-3">
            {recentMessages.map((m, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center shrink-0 text-xs font-semibold text-primary">
                  {m.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between">
                    <p className="text-sm font-medium">{m.name}</p>
                    <p className="text-xs text-muted-foreground">{m.time}</p>
                  </div>
                  <p className="text-xs text-muted-foreground truncate">{m.preview}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card border rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Recent Reviews</h2>
            <Link href="/vendor/reviews" className="text-sm text-primary hover:underline">View all</Link>
          </div>
          <div className="space-y-4">
            {recentReviews.map((r, i) => (
              <div key={i} className="border-b last:border-0 pb-4 last:pb-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-medium">{r.name}</p>
                  <Stars n={r.rating} />
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
