import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Camera } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function VendorProfile() {
  const { toast } = useToast();

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-serif font-bold mb-1">Business Profile</h1>
        <p className="text-muted-foreground">How your business appears publicly on Casa Corona.</p>
      </div>

      <div className="bg-card border rounded-2xl overflow-hidden">
        <div className="relative h-36 bg-gradient-to-r from-primary/20 to-primary/5">
          <button className="absolute bottom-3 right-3 flex items-center gap-2 bg-black/50 text-white text-xs px-3 py-1.5 rounded-full hover:bg-black/70 transition">
            <Camera size={13} /> Change Cover
          </button>
        </div>
        <div className="px-6 pb-6">
          <div className="flex items-end gap-4 -mt-8 mb-6">
            <div className="relative">
              <div className="w-20 h-20 bg-primary rounded-2xl border-4 border-card flex items-center justify-center text-primary-foreground font-serif font-bold text-2xl shadow">
                L
              </div>
              <button className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center shadow">
                <Camera size={11} className="text-primary-foreground" />
              </button>
            </div>
            <div className="pb-1">
              <p className="font-semibold">Lumière Beauty Studio</p>
              <p className="text-sm text-muted-foreground">Victoria Island, Lagos</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <Label>Business Name</Label>
              <Input defaultValue="Lumière Beauty Studio" className="h-11" />
            </div>
            <div className="space-y-2">
              <Label>Category</Label>
              <Input defaultValue="Hair & Makeup" className="h-11" />
            </div>
            <div className="space-y-2">
              <Label>Phone Number</Label>
              <Input defaultValue="+234 801 234 5678" className="h-11" />
            </div>
            <div className="space-y-2">
              <Label>WhatsApp Number</Label>
              <Input defaultValue="+234 801 234 5678" className="h-11" />
            </div>
            <div className="space-y-2">
              <Label>Website</Label>
              <Input placeholder="https://yourwebsite.com" className="h-11" />
            </div>
            <div className="space-y-2">
              <Label>City</Label>
              <Input defaultValue="Victoria Island" className="h-11" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label>Full Address</Label>
              <Input defaultValue="14 Adeola Odeku Street, Victoria Island, Lagos" className="h-11" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label>Business Description</Label>
              <Textarea
                defaultValue="Lagos's premier beauty destination since 2018. Award-winning team of 12 specialists offering hair braiding, makeup artistry, lash extensions, and skincare services."
                rows={4}
                className="resize-none"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-card border rounded-2xl p-6">
        <h2 className="font-semibold text-lg mb-4">Opening Hours</h2>
        <div className="space-y-3">
          {days.map(day => (
            <div key={day} className="flex items-center gap-4">
              <span className="text-sm font-medium w-24 shrink-0">{day}</span>
              <Input defaultValue={day === "Sunday" ? "Closed" : "9:00 AM"} className="h-9 text-sm" />
              {day !== "Sunday" && (
                <>
                  <span className="text-muted-foreground text-sm">–</span>
                  <Input defaultValue="7:00 PM" className="h-9 text-sm" />
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <Button className="rounded-full px-8" onClick={() => toast({ title: "Profile saved", description: "Your business profile has been updated." })}>
          Save Changes
        </Button>
      </div>
    </div>
  );
}
