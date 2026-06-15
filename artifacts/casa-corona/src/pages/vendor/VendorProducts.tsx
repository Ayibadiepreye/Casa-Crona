import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Product { id: string; name: string; description: string; price: number; image: string }

const initial: Product[] = [
  { id: "1", name: "Lash Serum", description: "Nourishing serum for lash growth and strength. 10ml bottle.", price: 8500, image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=200&q=80" },
  { id: "2", name: "Hair Growth Oil", description: "Premium blend of natural oils for scalp health and hair growth.", price: 6000, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=200&q=80" },
];

export default function VendorProducts() {
  const { toast } = useToast();
  const [products, setProducts] = useState(initial);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ name: "", description: "", price: "" });

  const handleAdd = () => {
    if (!form.name || !form.price) return;
    setProducts(prev => [...prev, { id: Date.now().toString(), name: form.name, description: form.description, price: parseInt(form.price), image: "" }]);
    setForm({ name: "", description: "", price: "" });
    setAdding(false);
    toast({ title: "Product added" });
  };

  const remove = (id: string) => { setProducts(prev => prev.filter(p => p.id !== id)); toast({ title: "Product removed" }); };

  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-serif font-bold mb-1">Products</h1>
          <p className="text-muted-foreground">Retail products available at your business.</p>
        </div>
        <Button className="rounded-full gap-2" onClick={() => setAdding(true)}>
          <Plus size={16} /> Add Product
        </Button>
      </div>

      {adding && (
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-5 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">New Product</h3>
            <button onClick={() => setAdding(false)} className="text-muted-foreground hover:text-foreground"><X size={18} /></button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div className="space-y-2">
              <Label>Product Name</Label>
              <Input placeholder="e.g. Lash Serum" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} className="h-10" />
            </div>
            <div className="space-y-2">
              <Label>Price (₦)</Label>
              <Input type="number" placeholder="8500" value={form.price} onChange={e => setForm(p => ({ ...p, price: e.target.value }))} className="h-10" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label>Description</Label>
              <Textarea placeholder="Brief description..." value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} rows={2} className="resize-none" />
            </div>
          </div>
          <div className="flex gap-3 justify-end">
            <Button variant="outline" className="rounded-full" onClick={() => setAdding(false)}>Cancel</Button>
            <Button className="rounded-full" onClick={handleAdd}>Save Product</Button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {products.map(p => (
          <div key={p.id} className="bg-card border rounded-2xl p-4 flex items-center gap-4">
            {p.image ? (
              <img src={p.image} alt={p.name} className="w-14 h-14 rounded-xl object-cover shrink-0" />
            ) : (
              <div className="w-14 h-14 bg-muted rounded-xl shrink-0" />
            )}
            <div className="flex-1 min-w-0">
              <p className="font-semibold">{p.name}</p>
              <p className="text-sm text-muted-foreground">{p.description}</p>
              <p className="text-lg font-bold text-primary mt-1">₦{p.price.toLocaleString()}</p>
            </div>
            <div className="flex gap-1 shrink-0">
              <Button size="sm" variant="ghost" className="h-8 w-8 p-0 rounded-lg" onClick={() => toast({ title: "Edit product" })}>
                <Pencil size={14} />
              </Button>
              <Button size="sm" variant="ghost" className="h-8 w-8 p-0 rounded-lg hover:text-destructive hover:bg-destructive/10" onClick={() => remove(p.id)}>
                <Trash2 size={14} />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
