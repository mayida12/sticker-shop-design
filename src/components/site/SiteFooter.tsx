import { Link } from "@tanstack/react-router";
import { Instagram } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mx-auto mt-16 max-w-6xl px-4 pb-10">
      <div className="rounded-4xl bg-primary px-6 py-10 text-primary-foreground sm:px-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-4xl leading-none">lavaas.co</p>
            <p className="mt-3 max-w-xs text-sm text-primary-foreground/80">
              Handmade sticker sheets for planners, journals and happy mail.
            </p>
          </div>

          <FooterColumn
            title="Menu"
            links={[
              { label: "Home", to: "/" },
              { label: "Shop", to: "/shop" },
              { label: "Cart", to: "/cart" },
            ]}
          />
          <FooterColumn
            title="Shipping"
            links={[
              { label: "Delivery methods", to: "/shop" },
              { label: "Time & cost", to: "/shop" },
              { label: "Order tracking", to: "/shop" },
            ]}
          />

          <div>
            <p className="font-display text-sm tracking-[0.18em] uppercase">More cute. More often.</p>
            <p className="mt-2 text-xs text-primary-foreground/80">
              Sticker drops, restocks and tiny freebies in your inbox.
            </p>
            <form
              className="mt-4 flex items-center gap-2 border-b border-primary-foreground/40 pb-2"
              onSubmit={(event) => event.preventDefault()}
            >
              <input
                type="email"
                required
                placeholder="Email"
                aria-label="Email address"
                className="w-full bg-transparent text-sm text-primary-foreground placeholder:text-primary-foreground/60 focus:outline-none"
              />
              <button type="submit" aria-label="Subscribe" className="text-lg leading-none">
                →
              </button>
            </form>
            <a
              href="https://instagram.com"
              className="mt-4 inline-flex items-center gap-2 text-xs text-primary-foreground/80 transition-opacity hover:opacity-100"
            >
              <Instagram className="size-4" aria-hidden />
              @lavaas.co
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-primary-foreground/25 pt-5 text-[11px] text-primary-foreground/75">
          <p>All rights reserved. lavaas.co © 2026</p>
          <p>Privacy policy</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: Array<{ label: string; to: string }> }) {
  return (
    <div>
      <p className="font-display text-sm tracking-[0.18em] uppercase">{title}</p>
      <ul className="mt-3 flex flex-col gap-2 text-xs text-primary-foreground/85">
        {links.map((link) => (
          <li key={link.label}>
            <Link to={link.to} className="transition-opacity hover:opacity-70">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
