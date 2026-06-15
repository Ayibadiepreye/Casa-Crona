import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Service { id: string; name: string; description: string; price: number; duration: string }

const initial: Service[] = [
  { id: "1", name: "Hair Braiding", description: "Traditional and modern braiding styles by expert stylists.", price: 15000, duration: "3 hours" },
  { id: "2", name: "Makeup Artistry", description: "Full glam, bridal, and editorial makeup services.", price: 25000, duration: "2 hours" },
  { id: "3", name: "Lash Extensions", description: "Classic, hybrid, and volume lash sets.", price: 18000, duration: "1.5 hours" },
  { id: "4", name: "Skincare Facial", description: "Deep-cleansing and hydrating facial treatments.", price: 12000, duration: "1 hour" },
];

export default function VendorServices() {
  const { toast } = useToast();
  const [services, setServices] = useState(initial);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ name: "", description: "", price: "", duration: "" });

  const handleAdd = () => {
    if (!form.name || !form.price) return;
    setServices(prev => [...prev, { id: Date.now().toString(), name: form.name, description: form.description, price: parseInt(form.price), duration: form.duration }]);
    setForm({ name: "", description: "", price: "", duration: "" });
    setAdding(false);
    toast({ title: "Service added" });
  };

  const remove = (id: string) => {
    setServices(prev => prev.filter(s => s.id !== id));
    toast({ title: "Service removed" });
  };

  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-serif font-bold mb-1">Services</h1>
          <p className="text-muted-foreground">Manage the services you offer.</p>
        </div>
        <Button className="rounded-full gap-2" onClick={() => setAdding(true)}>
          <Plus size={16} /> Add Service
        </Button>
      </div>

      {adding && (
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-5 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">New Service</h3>
            <button onClick={() => setAdding(false)} className="text-muted-foreground hover:text-foreground">
              <X size={18} />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div className="space-y-2">
              <Label>Service Name</Label>
              <Input placeholder="e.g. Hair Braiding" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} className="h-10" />
            </div>
            <div className="space-y-2">
              <Label>Price (₦)</Label>
              <Input type="number" placeholder="15000" value={form.price} onChange={e => setForm(p => ({ ...p, price: e.target.value }))} className="h-10" />
            </div>
            <div className="space-y-2">
              <Label>Duration</Label>
              <Input placeholder="e.g. 2 hours" value={form.duration} onChange={e => setForm(p => ({ ...p, duration: e.target.value }))} className="h-10" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label>Description</Label>
              <Textarea placeholder="Brief description of this service..." value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} rows={2} className="resize-none" />
            </div>
          </div>
          <div className="flex gap-3 justify-end">
            <Button variant="outline" className="rounded-full" onClick={() => setAdding(false)}>Cancel</Button>
            <Button className="rounded-full" onClick={handleAdd}>Save Service</Button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {services.map(s => (
          <div key={s.id} className="bg-card border rounded-2xl p-5 flex items-start gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-1">
                <p className="font-semibold">{s.name}</p>
                <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">{s.duration}</span>
              </div>
              <p className="text-sm text-muted-foreground mb-2">{s.description}</p>
              <p className="text-lg font-bold text-primary">₦{s.price.toLocaleString()}</p>
            </div>
            <div className="flex gap-1 shrink-0">
              <Button size="sm" variant="ghost" className="rounded-lg h-8 w-8 p-0" onClick={() => toast({ title: "Edit service", description: "Edit form coming soon." })}>
                <Pencil size={14} />
              </Button>
              <Button size="sm" variant="ghost" className="rounded-lg h-8 w-8 p-0 hover:text-destructive hover:bg-destructive/10" onClick={() => remove(s.id)}>
                <Trash2 size={14} />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
