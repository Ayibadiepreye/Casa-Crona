import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Camera } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

function initials(name: string) {
  return name.split(" ").map(p => p[0]).join("").slice(0, 2).toUpperCase();
}

export default function Account() {
  const { user } = useAuth();
  const { toast } = useToast();

  const handleSave = () => {
    toast({ title: "Profile updated", description: "Your changes have been saved." });
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-serif font-bold mb-1">My Profile</h1>
      <p className="text-muted-foreground mb-8">Manage your personal information.</p>

      <div className="bg-card border rounded-2xl p-6 mb-6">
        <div className="flex items-center gap-6 mb-8">
          <div className="relative">
            <Avatar className="h-20 w-20">
              <AvatarFallback className="bg-primary/10 text-primary font-semibold text-2xl">
                {initials(user?.name ?? "U")}
              </AvatarFallback>
            </Avatar>
            <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-primary rounded-full flex items-center justify-center shadow-md hover:opacity-90 transition-opacity">
              <Camera size={14} className="text-primary-foreground" />
            </button>
          </div>
          <div>
            <p className="font-semibold text-lg">{user?.name}</p>
            <p className="text-sm text-muted-foreground">{user?.email}</p>
            <span className="inline-flex items-center text-xs bg-primary/10 text-primary rounded-full px-2 py-0.5 font-medium mt-1">
              Customer
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-2">
            <Label>Full Name</Label>
            <Input defaultValue={user?.name} className="h-11" />
          </div>
          <div className="space-y-2">
            <Label>Email Address</Label>
            <Input defaultValue={user?.email} type="email" className="h-11" />
          </div>
          <div className="space-y-2">
            <Label>Phone Number</Label>
            <Input placeholder="+234 800 000 0000" className="h-11" />
          </div>
          <div className="space-y-2">
            <Label>City</Label>
            <Input placeholder="Lagos" className="h-11" />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label>State</Label>
            <Input placeholder="Lagos State" className="h-11" />
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <Button className="rounded-full px-8" onClick={handleSave}>Save Changes</Button>
        </div>
      </div>

      <div className="bg-card border rounded-2xl p-6">
        <h2 className="font-semibold text-lg mb-4">Change Password</h2>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Current Password</Label>
            <Input type="password" placeholder="••••••••" className="h-11" />
          </div>
          <div className="space-y-2">
            <Label>New Password</Label>
            <Input type="password" placeholder="••••••••" className="h-11" />
          </div>
          <div className="space-y-2">
            <Label>Confirm New Password</Label>
            <Input type="password" placeholder="••••••••" className="h-11" />
          </div>
          <div className="flex justify-end">
            <Button variant="outline" className="rounded-full px-8" onClick={() => toast({ title: "Password updated" })}>
              Update Password
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
