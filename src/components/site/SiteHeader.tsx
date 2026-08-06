import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import logoAsset from "@/assets/lavaas-logo.jpeg.asset.json";
import { cn } from "@/lib/utils";
import { useCart } from "@/lib/cart";

export type NavItem = {
  label: string;
  to: string;
  hasChildren?: boolean;
};

const NAV_ITEMS: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/shop" },
  { label: "About", to: "/" },
  { label: "FAQs", to: "/" },
  { label: "Contact us", to: "/" },
];

export function SiteHeader() {
  const { count } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="bg-brand-butter text-brand-berry">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => !open)}
          className="rounded-full p-2 transition-colors hover:bg-brand-cream md:hidden"
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>

        <Link to="/" className="mx-auto flex flex-col items-center gap-0.5 md:mx-0 md:flex-1">
          <img
            src={logoAsset.url}
            alt="lavaas.co butter cookie logo"
            width={512}
            height={512}
            className="size-10 rounded-full object-cover shadow-sm sm:size-12"
          />
          <span className="font-display text-[10px] tracking-[0.25em] uppercase">lavaas.co</span>
        </Link>

        <nav className="hidden flex-1 justify-center md:flex" aria-label="Main">
          <ul className="flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <NavLinkItem item={item} />
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-1 items-center justify-end gap-1">
          <IconButton label="Search">
            <Search className="size-[18px]" />
          </IconButton>
          <IconButton label="Account">
            <User className="size-[18px]" />
          </IconButton>
          <Link
            to="/cart"
            aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}
            className="relative rounded-full p-2 transition-colors hover:bg-brand-cream"
          >
            <ShoppingBag className="size-[18px]" />
            {count > 0 ? (
              <span className="absolute -top-0.5 -right-0.5 inline-flex min-w-4 justify-center rounded-full bg-primary px-1 text-[10px] leading-4 font-semibold text-primary-foreground">
                {count}
              </span>
            ) : null}
          </Link>
        </div>
      </div>

      {/* Mobile nav: same data source as desktop, different presentation only. */}
      <nav
        aria-label="Mobile"
        className={cn(
          "overflow-hidden border-t border-brand-berry/10 md:hidden",
          mobileOpen ? "max-h-80" : "max-h-0",
          "transition-[max-height] duration-300 ease-out",
        )}
      >
        <ul className="flex flex-col px-6 py-2">
          {NAV_ITEMS.map((item) => (
            <li key={item.label} className="border-b border-brand-berry/10 last:border-none">
              <div className="py-3">
                <NavLinkItem item={item} />
              </div>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

function NavLinkItem({ item }: { item: NavItem }) {
  return (
    <Link
      to={item.to}
      className="font-display inline-flex items-center gap-1 text-xs tracking-[0.14em] uppercase transition-colors hover:text-brand-berry/70"
    >
      {item.label}
      {item.hasChildren ? <ChevronDown className="size-3.5" aria-hidden /> : null}
    </Link>
  );
}

function IconButton({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="rounded-full p-2 transition-colors hover:bg-brand-cream"
    >
      {children}
    </button>
  );
}
