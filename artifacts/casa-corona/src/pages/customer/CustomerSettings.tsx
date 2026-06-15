import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/context/AuthContext";
import { useLocation } from "wouter";

export default function CustomerSettings() {
  const { toast } = useToast();
  const { signOut } = useAuth();
  const [, setLocation] = useLocation();
  const [prefs, setPrefs] = useState({
    emailMessages: true,
    emailReviewReplies: true,
    emailPlatformUpdates: false,
    emailMarketing: false,
    pushMessages: true,
    pushAnnouncements: false,
  });

  const toggle = (key: keyof typeof prefs) => setPrefs(p => ({ ...p, [key]: !p[key] }));

  const deleteAccount = () => {
    signOut();
    setLocation("/");
    toast({ title: "Account deleted", description: "Your account has been removed." });
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-serif font-bold mb-1">Settings</h1>
        <p className="text-muted-foreground">Manage your notification and privacy preferences.</p>
      </div>

      <div className="bg-card border rounded-2xl p-6">
        <h2 className="font-semibold text-lg mb-5">Email Notifications</h2>
        <div className="space-y-5">
          {[
            { key: "emailMessages", label: "New messages", desc: "When a business replies to your message" },
            { key: "emailReviewReplies", label: "Review replies", desc: "When a business responds to your review" },
            { key: "emailPlatformUpdates", label: "Platform updates", desc: "Product news and feature announcements" },
            { key: "emailMarketing", label: "Promotions", desc: "Featured deals and special offers" },
          ].map(({ key, label, desc }) => (
            <div key={key} className="flex items-center justify-between gap-4">
              <div>
                <Label className="font-medium">{label}</Label>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </div>
              <Switch
                checked={prefs[key as keyof typeof prefs]}
                onCheckedChange={() => toggle(key as keyof typeof prefs)}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="bg-card border rounded-2xl p-6">
        <h2 className="font-semibold text-lg mb-5">Push Notifications</h2>
        <div className="space-y-5">
          {[
            { key: "pushMessages", label: "New messages", desc: "Instant notification for new messages" },
            { key: "pushAnnouncements", label: "Business announcements", desc: "Updates from businesses you follow" },
          ].map(({ key, label, desc }) => (
            <div key={key} className="flex items-center justify-between gap-4">
              <div>
                <Label className="font-medium">{label}</Label>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </div>
              <Switch
                checked={prefs[key as keyof typeof prefs]}
                onCheckedChange={() => toggle(key as keyof typeof prefs)}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="bg-card border rounded-2xl p-6">
        <h2 className="font-semibold text-lg mb-5">Privacy & Data</h2>
        <div className="space-y-3">
          <Button variant="outline" className="rounded-full" onClick={() => toast({ title: "Data export requested", description: "You'll receive an email with your data within 30 days." })}>
            Request Data Export
          </Button>
          <p className="text-xs text-muted-foreground">Receive a copy of all data we hold about you (NDPA 2023).</p>
        </div>
      </div>

      <div className="bg-destructive/5 border border-destructive/20 rounded-2xl p-6">
        <h2 className="font-semibold text-lg text-destructive mb-1">Danger Zone</h2>
        <p className="text-sm text-muted-foreground mb-4">Once you delete your account, there is no going back.</p>
        <Button variant="destructive" className="rounded-full" onClick={deleteAccount}>
          Delete Account
        </Button>
      </div>
    </div>
  );
}
