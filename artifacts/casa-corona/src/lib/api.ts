// ================================================================
// CASA CORONA — API LAYER
// ================================================================
// All mock data is centralised here. When you build the backend,
// replace each function body with a real fetch() call.
// The endpoint URL is shown in the comment above every function.
// React components import from this file — they won't need changes.
// ================================================================

import { categories, vendors, formatNaira } from "./mock-data";

export { formatNaira };

// ── Types ────────────────────────────────────────────────────────

export type Category = (typeof categories)[number];
export type Vendor = (typeof vendors)[number];

export type AdminStats = {
  totalVendors: number;
  totalCustomers: number;
  monthlyBookings: number;
  totalRevenue: number;
  pendingApprovals: number;
  activeSubscriptions: number;
  revenueChange: number;
  bookingsChange: number;
};

export type AdminVendor = Vendor & {
  status: "active" | "pending" | "suspended";
  joinedDate: string;
  plan: "free" | "standard" | "premium";
  monthlyRevenue: number;
};

// ── Categories ───────────────────────────────────────────────────

// GET /api/categories
export async function getCategories(): Promise<Category[]> {
  return categories;
}

// ── Vendors (public) ─────────────────────────────────────────────

// GET /api/vendors
export async function getVendors(params?: {
  category?: string;
  search?: string;
  sort?: "featured" | "rating" | "newest";
}): Promise<Vendor[]> {
  let result = [...vendors];

  if (params?.category && params.category !== "all") {
    result = result.filter(v => v.categoryId === params.category);
  }

  if (params?.search) {
    const q = params.search.toLowerCase();
    result = result.filter(
      v =>
        v.name.toLowerCase().includes(q) ||
        v.categoryName.toLowerCase().includes(q) ||
        v.city.toLowerCase().includes(q)
    );
  }

  if (params?.sort === "rating") {
    result.sort((a, b) => b.rating - a.rating);
  } else {
    result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  }

  return result;
}

// GET /api/vendors/featured
export async function getFeaturedVendors(limit = 6): Promise<Vendor[]> {
  return vendors.filter(v => v.featured).slice(0, limit);
}

// GET /api/vendors/:slug
export async function getVendorBySlug(slug: string): Promise<Vendor | null> {
  return vendors.find(v => v.slug === slug) ?? null;
}

// GET /api/vendors?category=:categoryId
export async function getVendorsByCategory(categoryId: string): Promise<Vendor[]> {
  return vendors.filter(v => v.categoryId === categoryId);
}

// ── Admin ────────────────────────────────────────────────────────

// GET /api/admin/stats
export async function getAdminStats(): Promise<AdminStats> {
  return {
    totalVendors: 142,
    totalCustomers: 3840,
    monthlyBookings: 1256,
    totalRevenue: 18500000,
    pendingApprovals: 8,
    activeSubscriptions: 97,
    revenueChange: 12.4,
    bookingsChange: 8.1,
  };
}

// GET /api/admin/vendors
export async function getAdminVendors(): Promise<AdminVendor[]> {
  const plans: Array<"free" | "standard" | "premium"> = ["standard", "premium", "free", "standard", "premium", "standard"];
  return vendors.map((v, i) => ({
    ...v,
    status: v.verified ? "active" : "pending",
    joinedDate: `2024-0${(i % 9) + 1}-${String((i * 7 + 10) % 28 + 1).padStart(2, "0")}`,
    plan: plans[i % plans.length],
    monthlyRevenue: [120000, 250000, 85000, 310000, 60000, 175000][i % 6],
  }));
}

// GET /api/admin/recent-activity
export async function getAdminRecentActivity() {
  return [
    { id: 1, type: "new_vendor", message: "Lumière Beauty Studio joined the platform", time: "2 min ago" },
    { id: 2, type: "new_booking", message: "New booking at The Gentlemen's Lounge", time: "14 min ago" },
    { id: 3, type: "review", message: "5-star review posted for Serenity Spa Abuja", time: "1h ago" },
    { id: 4, type: "pending", message: "Radiance Skin Clinic pending verification", time: "2h ago" },
    { id: 5, type: "subscription", message: "Ink & Art Studio upgraded to Premium", time: "3h ago" },
    { id: 6, type: "new_customer", message: "47 new customers signed up today", time: "6h ago" },
  ];
}
