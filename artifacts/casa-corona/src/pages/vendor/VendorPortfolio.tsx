import { useState } from "react";
import { Upload, Trash2, Image } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const initial = [
  { id: "1", url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80" },
  { id: "2", url: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=400&q=80" },
  { id: "3", url: "https://images.unsplash.com/photo-1516914943479-89db7d9ae7f2?w=400&q=80" },
  { id: "4", url: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&q=80" },
  { id: "5", url: "https://images.unsplash.com/photo-1519415943484-9fa1873496d4?w=400&q=80" },
  { id: "6", url: "https://images.unsplash.com/photo-1583241800698-e8ab01830a24?w=400&q=80" },
];

const MAX = 20;

export default function VendorPortfolio() {
  const { toast } = useToast();
  const [photos, setPhotos] = useState(initial);

  const remove = (id: string) => {
    setPhotos(prev => prev.filter(p => p.id !== id));
    toast({ title: "Photo removed" });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-serif font-bold mb-1">Portfolio</h1>
          <p className="text-muted-foreground">Showcase your best work to potential clients.</p>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground">{photos.length}/{MAX} photos used</span>
          <Button className="rounded-full gap-2" onClick={() => toast({ title: "Upload", description: "File upload functionality requires backend storage." })}>
            <Upload size={16} /> Upload Photos
          </Button>
        </div>
      </div>

      <div className="w-full bg-muted rounded-full h-2 mb-8">
        <div className="bg-primary h-2 rounded-full transition-all" style={{ width: `${(photos.length / MAX) * 100}%` }} />
      </div>

      {photos.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 border-2 border-dashed rounded-2xl text-center">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
            <Image size={28} className="text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-lg mb-1">No photos yet</h3>
          <p className="text-muted-foreground text-sm mb-4">Upload photos of your work to attract clients.</p>
          <Button className="rounded-full gap-2">
            <Upload size={16} /> Upload Photos
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {photos.map(p => (
            <div key={p.id} className="group relative aspect-square">
              <img src={p.url} alt="Portfolio" className="w-full h-full object-cover rounded-2xl" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all rounded-2xl flex items-center justify-center">
                <button
                  onClick={() => remove(p.id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity w-9 h-9 bg-white/90 rounded-full flex items-center justify-center hover:bg-destructive hover:text-white"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
          <button
            onClick={() => toast({ title: "Upload", description: "File upload requires backend storage." })}
            className="aspect-square border-2 border-dashed border-muted-foreground/30 rounded-2xl flex flex-col items-center justify-center gap-2 hover:border-primary hover:bg-primary/5 transition-all group"
          >
            <Upload size={20} className="text-muted-foreground group-hover:text-primary" />
            <span className="text-xs text-muted-foreground group-hover:text-primary">Add photo</span>
          </button>
        </div>
      )}
    </div>
  );
}
