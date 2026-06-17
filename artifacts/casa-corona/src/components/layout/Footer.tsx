import { Link } from "wouter";
import { Facebook, Instagram, Twitter, Mail, MapPin, Phone } from "lucide-react";

const discover = [
  { label: "All Businesses", href: "/browse" },
  { label: "Hair Salons", href: "/category/hair" },
  { label: "Spas & Wellness", href: "/category/spa" },
  { label: "Barbershops", href: "/category/barbers" },
  { label: "Skin Care", href: "/category/skincare" },
  { label: "Nail Studios", href: "/category/nails" },
];

const company = [
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
  { label: "List Your Business", href: "/signup" },
];

const legal = [
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
];

const socials = [
  { label: "Twitter", href: "#", Icon: Twitter },
  { label: "Instagram", href: "#", Icon: Instagram },
  { label: "Facebook", href: "#", Icon: Facebook },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-foreground via-foreground to-foreground/95 text-background border-t mt-24">
      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(154,44,18,0.18),transparent_55%),radial-gradient(circle_at_bottom_right,rgba(40,54,30,0.25),transparent_60%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Top: Brand + columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-14">
          {/* Brand block — takes 4 cols on md+ */}
          <div className="md:col-span-4">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <img
                src="/logo.png"
                alt="Casa Corona"
                className="h-16 w-16 md:h-20 md:w-20 object-contain drop-shadow-md"
              />
              <span className="font-serif font-bold text-2xl md:text-3xl tracking-tight">
                Casa <span className="bg-gradient-to-r from-amber-300 via-amber-200 to-amber-400 bg-clip-text text-transparent">Corona</span>
              </span>
            </Link>
            <p className="text-sm text-background/70 mb-6 max-w-xs leading-relaxed">
              Nigeria's premium digital marketplace connecting you with the finest self-care businesses — salons, spas, barbers, and aesthetic clinics.
            </p>
            <ul className="space-y-2 text-sm text-background/70">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-300" />
                <a href="mailto:hello@casacorona.ng" className="hover:text-amber-300 transition-colors">
                  hello@casacorona.ng
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-300" />
                <a href="tel:+2348000000000" className="hover:text-amber-300 transition-colors">
                  +234 800 000 0000
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-300" />
                <span>Lagos · Abuja · Port Harcourt</span>
              </li>
            </ul>
          </div>

          {/* Discover */}
          <div className="md:col-span-3">
            <h4 className="font-semibold mb-5 text-background text-sm uppercase tracking-wider">
              Discover
            </h4>
            <ul className="space-y-3">
              {discover.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-background/70 hover:text-amber-300 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="md:col-span-2">
            <h4 className="font-semibold mb-5 text-background text-sm uppercase tracking-wider">
              Company
            </h4>
            <ul className="space-y-3">
              {company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-background/70 hover:text-amber-300 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="md:col-span-3">
            <h4 className="font-semibold mb-5 text-background text-sm uppercase tracking-wider">
              Legal
            </h4>
            <ul className="space-y-3">
              {legal.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-background/70 hover:text-amber-300 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-background/20 to-transparent mb-8" />

        {/* Bottom: copyright + socials */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-background/60">
            © {new Date().getFullYear()} Casa Corona. All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-10 h-10 rounded-full border border-background/20 bg-background/5 flex items-center justify-center text-background/70 hover:text-amber-300 hover:border-amber-300/60 hover:bg-amber-300/10 transition-all"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>

          <p className="text-xs text-background/50">
            Made with care in Nigeria
          </p>
        </div>
      </div>
    </footer>
  );
}