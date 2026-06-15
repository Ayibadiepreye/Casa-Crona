import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/context/AuthContext";
import { useLocation } from "wouter";

export default function VendorSettings() {
  const { toast } = useToast();
  const { signOut } = useAuth();
  const [, setLocation] = useLocation();
  const [prefs, setPrefs] = useState({
    emailMessages: true,
    emailSubscription: true,
    emailReviews: true,
    whatsappNotifications: false,
    pushMessages: true,
  });

  const toggle = (key: keyof typeof prefs) => setPrefs(p => ({ ...p, [key]: !p[key] }));

  const deactivate = () => {
    signOut();
    setLocation("/");
    toast({ title: "Listing deactivated" });
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-serif font-bold mb-1">Settings</h1>
        <p className="text-muted-foreground">Manage your vendor account preferences.</p>
      </div>

      <div className="bg-card border rounded-2xl p-6">
        <h2 className="font-semibold text-lg mb-5">Account</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Email Address</Label>
            <Input defaultValue="vendor@demo.com" type="email" className="h-11" />
          </div>
          <div className="space-y-2">
            <Label>New Password</Label>
            <Input type="password" placeholder="••••••••" className="h-11" />
          </div>
        </div>
        <div className="flex justify-end mt-4">
          <Button className="rounded-full" onClick={() => toast({ title: "Account updated" })}>Save</Button>
        </div>
      </div>

      <div className="bg-card border rounded-2xl p-6">
        <h2 className="font-semibold text-lg mb-5">Notifications</h2>
        <div className="space-y-5">
          {[
            { key: "emailMessages", label: "New messages", desc: "Email when a customer contacts you" },
            { key: "emailSubscription", label: "Subscription alerts", desc: "Expiry warnings and renewal receipts" },
            { key: "emailReviews", label: "New reviews", desc: "When a customer leaves a review" },
            { key: "whatsappNotifications", label: "WhatsApp notifications", desc: "Message alerts via WhatsApp" },
            { key: "pushMessages", label: "Push — new messages", desc: "Instant notification for messages" },
          ].map(({ key, label, desc }) => (
            <div key={key} className="flex items-center justify-between gap-4">
              <div>
                <Label className="font-medium">{label}</Label>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </div>
              <Switch checked={prefs[key as keyof typeof prefs]} onCheckedChange={() => toggle(key as keyof typeof prefs)} />
            </div>
          ))}
        </div>
      </div>

      <div className="bg-destructive/5 border border-destructive/20 rounded-2xl p-6">
        <h2 className="font-semibold text-lg text-destructive mb-1">Danger Zone</h2>
        <p className="text-sm text-muted-foreground mb-4">These actions are permanent and cannot be undone.</p>
        <div className="flex gap-3 flex-wrap">
          <Button variant="outline" className="rounded-full border-destructive/30 hover:bg-destructive/10 hover:text-destructive" onClick={deactivate}>
            Deactivate Listing
          </Button>
          <Button variant="destructive" className="rounded-full" onClick={() => { signOut(); setLocation("/"); }}>
            Delete Account
          </Button>
        </div>
      </div>
    </div>
  );
}
