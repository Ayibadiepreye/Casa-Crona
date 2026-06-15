import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const plans = [
  { months: 1, price: 15000, label: "Monthly", badge: null },
  { months: 3, price: 40000, label: "3 Months", badge: "Save ₦5,000" },
  { months: 6, price: 75000, label: "6 Months", badge: "Save ₦15,000" },
  { months: 12, price: 130000, label: "Annual", badge: "Best Value" },
];

const features = [
  "Active listing on Casa Corona",
  "Unlimited service & product listings",
  "Portfolio photos (up to 20)",
  "Customer messaging",
  "Review management",
  "Analytics dashboard",
  "WhatsApp deep link button",
  "Subscription badge",
];

export default function VendorSubscription() {
  const { toast } = useToast();

  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h1 className="text-2xl font-serif font-bold mb-1">Subscription</h1>
        <p className="text-muted-foreground">Manage your Casa Corona listing subscription.</p>
      </div>

      <div className="bg-card border rounded-2xl p-6">
        <h2 className="font-semibold text-lg mb-4">Current Plan</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
          <div><p className="text-muted-foreground mb-1">Plan</p><p className="font-semibold">Standard Monthly</p></div>
          <div><p className="text-muted-foreground mb-1">Status</p><p className="font-semibold text-emerald-600">Active</p></div>
          <div><p className="text-muted-foreground mb-1">Renewal Date</p><p className="font-semibold text-amber-600">Jun 22, 2026</p></div>
          <div><p className="text-muted-foreground mb-1">Days Remaining</p><p className="font-semibold">7 days</p></div>
        </div>
      </div>

      <div>
        <h2 className="font-semibold text-lg mb-4">Renew or Upgrade</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {plans.map(p => (
            <div key={p.months} className={`relative bg-card border rounded-2xl p-5 flex flex-col ${p.months === 3 ? "border-primary ring-1 ring-primary" : ""}`}>
              {p.badge && (
                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 text-[10px] font-bold bg-primary text-primary-foreground px-2 py-0.5 rounded-full">
                  {p.badge}
                </span>
              )}
              <p className="text-sm font-medium text-muted-foreground mb-1">{p.label}</p>
              <p className="text-2xl font-bold mb-1">₦{p.price.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground mb-4">₦{Math.round(p.price / p.months).toLocaleString()} / month</p>
              <Button
                className="rounded-full mt-auto"
                variant={p.months === 3 ? "default" : "outline"}
                onClick={() => toast({ title: "Payment initiated", description: "Redirecting to Paystack... (demo only)" })}
              >
                Select
              </Button>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-card border rounded-2xl p-6">
        <h2 className="font-semibold text-lg mb-4">What's Included</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {features.map(f => (
            <div key={f} className="flex items-center gap-3">
              <div className="w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                <Check size={12} className="text-primary" />
              </div>
              <span className="text-sm">{f}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-card border rounded-2xl p-6">
        <h2 className="font-semibold text-lg mb-4">Featured Listing</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Get priority placement in search results, a gold Featured badge, and inclusion on the homepage for ₦8,000/month.
        </p>
        <div className="flex items-center gap-4">
          <div className="text-sm text-emerald-600 font-medium bg-emerald-50 dark:bg-emerald-900/20 px-3 py-1 rounded-full">Currently Active</div>
          <Button variant="outline" className="rounded-full" onClick={() => toast({ title: "Featured listing cancelled" })}>
            Cancel Featured
          </Button>
        </div>
      </div>
    </div>
  );
}
