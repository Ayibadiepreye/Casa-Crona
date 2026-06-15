import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";

const viewsData = [
  { week: "May W1", views: 120 }, { week: "May W2", views: 145 }, { week: "May W3", views: 98 },
  { week: "May W4", views: 167 }, { week: "Jun W1", views: 189 }, { week: "Jun W2", views: 221 },
];
const msgData = [
  { week: "May W1", msgs: 8 }, { week: "May W2", msgs: 12 }, { week: "May W3", msgs: 6 },
  { week: "May W4", msgs: 15 }, { week: "Jun W1", msgs: 18 }, { week: "Jun W2", msgs: 22 },
];

const topServices = [
  { name: "Hair Braiding", inquiries: 38 },
  { name: "Makeup Artistry", inquiries: 27 },
  { name: "Lash Extensions", inquiries: 21 },
  { name: "Skincare Facial", inquiries: 14 },
];

const tooltipStyle = {
  contentStyle: {
    background: "hsl(var(--card))",
    border: "1px solid hsl(var(--border))",
    borderRadius: 12,
    fontSize: 12,
  }
};

export default function VendorAnalytics() {
  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-2xl font-serif font-bold mb-1">Analytics</h1>
        <p className="text-muted-foreground">Insights into your listing performance.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Views", value: "940" },
          { label: "Total Messages", value: "81" },
          { label: "Follower Growth", value: "+47" },
          { label: "Avg Rating", value: "4.8" },
        ].map(({ label, value }) => (
          <div key={label} className="bg-card border rounded-2xl p-5">
            <p className="text-3xl font-bold">{value}</p>
            <p className="text-sm text-muted-foreground mt-1">{label}</p>
            <p className="text-xs text-muted-foreground">Last 6 weeks</p>
          </div>
        ))}
      </div>

      <div className="bg-card border rounded-2xl p-6">
        <h2 className="font-semibold mb-6">Profile Views by Week</h2>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={viewsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="week" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
            <Tooltip {...tooltipStyle} />
            <Line type="monotone" dataKey="views" stroke="hsl(var(--primary))" strokeWidth={2.5} dot={{ r: 4, fill: "hsl(var(--primary))" }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card border rounded-2xl p-6">
          <h2 className="font-semibold mb-6">Messages per Week</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={msgData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="week" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
              <Tooltip {...tooltipStyle} />
              <Bar dataKey="msgs" fill="hsl(var(--primary))" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card border rounded-2xl p-6">
          <h2 className="font-semibold mb-5">Top Services by Inquiries</h2>
          <div className="space-y-4">
            {topServices.map((s, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium">{s.name}</span>
                  <span className="text-muted-foreground">{s.inquiries} inquiries</span>
                </div>
                <div className="bg-muted rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full"
                    style={{ width: `${(s.inquiries / topServices[0].inquiries) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
