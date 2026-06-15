export const categories = [
  { id: "hair", name: "Hair", icon: "Scissors" },
  { id: "nails", name: "Nails", icon: "Sparkles" },
  { id: "skin-care", name: "Skin Care", icon: "Droplets" },
  { id: "tattoo-piercing", name: "Tattoo & Piercing", icon: "PenTool" },
  { id: "makeup", name: "Makeup", icon: "Brush" },
  { id: "barbers", name: "Barbers", icon: "ScissorsSquare" },
  { id: "lash-brow", name: "Lash & Brow", icon: "Eye" },
  { id: "massage-wellness", name: "Massage & Wellness", icon: "Heart" },
  { id: "beauty-supplies", name: "Beauty Supplies", icon: "ShoppingBag" },
  { id: "spa", name: "Spa", icon: "Flower" },
];

export const vendors = [
  {
    id: "lumiere-beauty-studio",
    slug: "lumiere-beauty-studio",
    name: "Lumière Beauty Studio",
    categoryId: "makeup",
    categoryName: "Hair & Makeup",
    city: "Victoria Island",
    state: "Lagos",
    rating: 4.8,
    reviewCount: 127,
    featured: true,
    verified: true,
    coverImage: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1600",
    logo: "https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?auto=format&fit=crop&q=80&w=200",
    bio: "Lagos's premier beauty destination since 2018. Award-winning team of 12 specialists.",
    services: [
      { id: 1, name: "Hair Braiding", description: "Premium knotless or box braids with extensions included.", price: 15000, duration: "3h" },
      { id: 2, name: "Makeup Artistry", description: "Full glam soft or bold look for any occasion.", price: 25000, duration: "2h" },
      { id: 3, name: "Lash Extensions", description: "Classic, hybrid or volume eyelash extensions.", price: 18000, duration: "1.5h" },
    ]
  },
  {
    id: "the-gentlemens-lounge",
    slug: "the-gentlemens-lounge",
    name: "The Gentlemen's Lounge",
    categoryId: "barbers",
    categoryName: "Barbers",
    city: "Lekki",
    state: "Lagos",
    rating: 4.9,
    reviewCount: 342,
    featured: true,
    verified: true,
    coverImage: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=1600",
    logo: "https://images.unsplash.com/photo-1621644081077-8d76e737be70?auto=format&fit=crop&q=80&w=200",
    bio: "An exclusive grooming experience for the modern man. Precision cuts, hot towel shaves, and premium styling.",
    services: [
      { id: 4, name: "Executive Haircut", description: "Precision cut with styling and hot towel finish.", price: 8000, duration: "1h" },
      { id: 5, name: "Beard Sculpting", description: "Trim, line up, and conditioning oil treatment.", price: 5000, duration: "45m" },
    ]
  },
  {
    id: "serenity-spa-abuja",
    slug: "serenity-spa-abuja",
    name: "Serenity Spa Abuja",
    categoryId: "massage-wellness",
    categoryName: "Massage & Wellness",
    city: "Maitama",
    state: "Abuja",
    rating: 4.7,
    reviewCount: 89,
    featured: false,
    verified: true,
    coverImage: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=1600",
    logo: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=200",
    bio: "Your urban retreat in the heart of Abuja. Specialized deep tissue and Swedish massage therapies.",
    services: [
      { id: 6, name: "Deep Tissue Massage", description: "Intensive therapy to relieve severe tension.", price: 35000, duration: "1.5h" },
      { id: 7, name: "Aromatherapy", description: "Relaxing massage with essential oils.", price: 28000, duration: "1h" },
    ]
  },
  {
    id: "ink-art-ph",
    slug: "ink-art-ph",
    name: "Ink & Art Studio",
    categoryId: "tattoo-piercing",
    categoryName: "Tattoo & Piercing",
    city: "GRA Phase 2",
    state: "Port Harcourt",
    rating: 4.9,
    reviewCount: 215,
    featured: true,
    verified: true,
    coverImage: "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&q=80&w=1600",
    logo: "https://images.unsplash.com/photo-1560522199-a864d3fbf7db?auto=format&fit=crop&q=80&w=200",
    bio: "Premium tattoo artistry and body piercing in a highly sterile, artistic environment.",
    services: [
      { id: 8, name: "Custom Tattoo Design", description: "Hourly rate for custom sleeve or piece work.", price: 50000, duration: "1h" },
      { id: 9, name: "Ear Piercing", description: "Lobe or cartilage piercing including basic jewelry.", price: 15000, duration: "30m" },
    ]
  },
  {
    id: "nail-envy",
    slug: "nail-envy",
    name: "Nail Envy Boutique",
    categoryId: "nails",
    categoryName: "Nails",
    city: "Ikeja",
    state: "Lagos",
    rating: 4.6,
    reviewCount: 64,
    featured: false,
    verified: false,
    coverImage: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=1600",
    logo: "https://images.unsplash.com/photo-1519014816548-bf5fe059e98b?auto=format&fit=crop&q=80&w=200",
    bio: "Acrylics, BIAB, and intricate nail art designs by certified technicians.",
    services: [
      { id: 10, name: "Acrylic Full Set", description: "Standard length with gel polish.", price: 12000, duration: "2h" },
      { id: 11, name: "Pedicure Deluxe", description: "Spa pedicure with callus removal and massage.", price: 15000, duration: "1.5h" },
    ]
  },
  {
    id: "radiance-skin-clinic",
    slug: "radiance-skin-clinic",
    name: "Radiance Skin Clinic",
    categoryId: "skin-care",
    categoryName: "Skin Care",
    city: "Wuse 2",
    state: "Abuja",
    rating: 4.8,
    reviewCount: 102,
    featured: true,
    verified: true,
    coverImage: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=1600",
    logo: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=200",
    bio: "Advanced dermatological treatments, chemical peels, and customized skin regimens.",
    services: [
      { id: 12, name: "Chemical Peel", description: "Medical-grade peel for hyperpigmentation.", price: 45000, duration: "45m" },
      { id: 13, name: "Hydrafacial", description: "Deep cleansing and hydration treatment.", price: 35000, duration: "1h" },
    ]
  }
];

export const formatNaira = (amount: number) => {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
};
