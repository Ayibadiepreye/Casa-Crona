import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Shield, Bell, CreditCard, Globe, Lock, Zap } from "lucide-react";

export default function AdminSettings() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-serif font-bold">Platform Settings</h1>
        <p className="text-muted-foreground text-sm mt-1">Manage global platform configuration</p>
      </div>

      <div className="space-y-6 max-w-2xl">
        <Card className="border">
          <CardHeader>
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <Globe size={16} className="text-primary" />
              Platform Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-1.5 block">Platform Name</label>
              <Input defaultValue="Casa Corona" className="max-w-xs" />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Support Email</label>
              <Input defaultValue="support@casacorona.ng" className="max-w-xs" />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Platform Tagline</label>
              <Input defaultValue="Nigeria's Premium Self-Care Marketplace" />
            </div>
            <Button size="sm" className="rounded-full">Save Changes</Button>
          </CardContent>
        </Card>

        <Card className="border">
          <CardHeader>
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <CreditCard size={16} className="text-primary" />
              Commission & Pricing
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { label: "Platform Commission Rate", value: "8%", badge: "Active" },
              { label: "Standard Plan (monthly)", value: "₦12,500", badge: "Active" },
              { label: "Premium Plan (monthly)", value: "₦25,000", badge: "Active" },
              { label: "Featured Listing (monthly)", value: "₦8,000", badge: "Active" },
            ].map(({ label, value, badge }) => (
              <div key={label} className="flex items-center justify-between py-2 border-b last:border-0">
                <span className="text-sm">{label}</span>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm">{value}</span>
                  <Badge className="bg-emerald-500/10 text-emerald-700 border-emerald-200 hover:bg-emerald-500/10 text-xs">{badge}</Badge>
                </div>
              </div>
            ))}
            <Button size="sm" variant="outline" className="rounded-full">Edit Pricing</Button>
          </CardContent>
        </Card>

        <Card className="border">
          <CardHeader>
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <Shield size={16} className="text-primary" />
              Vendor Verification
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { setting: "Auto-approve verified businesses", enabled: false },
              { setting: "Require ID verification for vendors", enabled: true },
              { setting: "Require portfolio upload at sign-up", enabled: false },
              { setting: "Email verification required", enabled: true },
            ].map(({ setting, enabled }) => (
              <div key={setting} className="flex items-center justify-between py-2">
                <span className="text-sm">{setting}</span>
                <button className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${enabled ? "bg-primary" : "bg-muted"}`}>
                  <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${enabled ? "translate-x-4.5" : "translate-x-0.5"}`} />
                </button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border">
          <CardHeader>
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <Bell size={16} className="text-primary" />
              Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { setting: "Email alerts for new vendor applications", enabled: true },
              { setting: "Daily booking summary email", enabled: true },
              { setting: "Slack integration for critical alerts", enabled: false },
              { setting: "Revenue milestone notifications", enabled: true },
            ].map(({ setting, enabled }) => (
              <div key={setting} className="flex items-center justify-between py-2">
                <span className="text-sm">{setting}</span>
                <button className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${enabled ? "bg-primary" : "bg-muted"}`}>
                  <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${enabled ? "translate-x-4.5" : "translate-x-0.5"}`} />
                </button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border border-destructive/20 bg-destructive/5">
          <CardHeader>
            <CardTitle className="text-base font-semibold flex items-center gap-2 text-destructive">
              <Lock size={16} />
              Danger Zone
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Maintenance Mode</p>
                <p className="text-xs text-muted-foreground">Take the platform offline for maintenance</p>
              </div>
              <Button size="sm" variant="outline" className="rounded-full border-destructive/40 text-destructive hover:bg-destructive/10">
                <Zap size={13} className="mr-1" />
                Enable
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
