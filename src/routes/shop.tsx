import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { SiteHeader } from "@/components/site/SiteHeader";
import { StickerCard } from "@/components/shop/StickerCard";
import { SelectionTray, type CartLine } from "@/components/shop/SelectionTray";
import { CATEGORIES, STICKERS, type StickerCategory } from "@/data/stickers";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop Stickers — lavaas.co" },
      {
        name: "description",
        content:
          "Pick your favourite kawaii sticker sheets — planner stickers, washi strips, fruit, smiles and sparkles. Shipped all over India.",
      },
      { property: "og:title", content: "Shop Stickers — lavaas.co" },
      {
        property: "og:description",
        content: "Cute sticker sheets for planners and journals. Pick the ones you love.",
      },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  const [filter, setFilter] = useState<StickerCategory | "All">("All");
  const [cart, setCart] = useState<Record<string, number>>({});

  const visible = useMemo(
    () => (filter === "All" ? STICKERS : STICKERS.filter((s) => s.category === filter)),
    [filter],
  );

  const lines: CartLine[] = useMemo(
    () =>
      STICKERS.filter((s) => (cart[s.id] ?? 0) > 0).map((sticker) => ({
        sticker,
        quantity: cart[sticker.id]!,
      })),
    [cart],
  );

  const total = lines.reduce((sum, line) => sum + line.sticker.price * line.quantity, 0);

  const increment = (id: string) => setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
  const decrement = (id: string) =>
    setCart((c) => {
      const next = (c[id] ?? 0) - 1;
      const copy = { ...c };
      if (next <= 0) delete copy[id];
      else copy[id] = next;
      return copy;
    });

  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar
        messages={[
          "Please read the terms & conditions before ordering.",
          "Shipping all over India.",
        ]}
      />
      <SiteHeader />

      <main className="pb-16">
        <section className="bg-brand-blush/50 py-10 text-center">
          <p className="font-display text-[11px] tracking-[0.3em] text-primary/70 uppercase">
            lavaas.co stickers
          </p>
          <h1 className="font-display mt-2 text-4xl text-primary sm:text-5xl">Sticker Shop</h1>
          <p className="mx-auto mt-3 max-w-md px-6 text-sm text-muted-foreground">
            Tap the sheets you love and they'll pop into your basket. Mix & match — every 3 sheets
            come with a free mini surprise.
          </p>
        </section>

        <div className="mx-auto max-w-6xl px-4 py-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <ul className="flex flex-wrap gap-2" aria-label="Sticker categories">
              {CATEGORIES.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => setFilter(category)}
                    aria-pressed={filter === category}
                    className={cn(
                      "font-display rounded-full border px-4 py-2 text-[11px] tracking-[0.16em] uppercase transition-colors",
                      filter === category
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-foreground hover:bg-muted",
                    )}
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
            <p className="text-xs text-muted-foreground">{visible.length} sticker sheets</p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {visible.map((sticker) => (
              <StickerCard
                key={sticker.id}
                sticker={sticker}
                quantity={cart[sticker.id] ?? 0}
                onAdd={() => increment(sticker.id)}
              />
            ))}
          </div>
        </div>

        <SelectionTray
          lines={lines}
          total={total}
          onIncrement={increment}
          onDecrement={decrement}
          onClear={() => setCart({})}
        />
      </main>
    </div>
  );
}
