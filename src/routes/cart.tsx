import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { STICKERS } from "@/data/stickers";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Cart — lavaas.co Stickers" },
      {
        name: "description",
        content:
          "Review your picked sticker sheets, adjust quantities, apply a promo code and check out. Free shipping all over India on orders above ₹499.",
      },
      { property: "og:title", content: "Your Cart — lavaas.co Stickers" },
      {
        property: "og:description",
        content: "Review your sticker sheets and check out — cute mail on its way.",
      },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { lines, subtotal, count, increment, decrement, remove } = useCart();

  const discount = subtotal >= 500 ? Math.round(subtotal * 0.15) : 0;
  const delivery = 0;
  const total = subtotal - discount + delivery;

  const suggestions = STICKERS.filter((s) => !lines.some((l) => l.sticker.id === s.id)).slice(0, 4);

  return (
    <div className="min-h-screen bg-brand-cream">
      <AnnouncementBar
        messages={[
          "Free shipping on orders above ₹499.",
          "Every 3 sheets come with a free mini surprise.",
        ]}
      />
      <SiteHeader />

      <main className="mx-auto max-w-6xl px-4 pt-8">
        <h1 className="font-display text-5xl text-primary sm:text-6xl">Cart</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {count === 0 ? "Nothing picked yet" : `${count} sticker sheet${count === 1 ? "" : "s"} in your basket`}
        </p>

        <div className="mt-6 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
          <section aria-label="Cart items">
            <div className="hidden grid-cols-[1fr_auto_5rem_3rem] items-center gap-4 rounded-3xl bg-card px-5 py-3 sm:grid">
              {["Product", "Quantity", "Total", "Delete"].map((label) => (
                <p
                  key={label}
                  className="font-display text-xs tracking-[0.18em] text-primary uppercase last:text-right"
                >
                  {label}
                </p>
              ))}
            </div>

            {lines.length === 0 ? (
              <div className="mt-3 rounded-3xl bg-card px-6 py-14 text-center">
                <ShoppingBag className="mx-auto size-8 text-primary" aria-hidden />
                <p className="font-display mt-3 text-lg text-foreground">Your basket is empty</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Go pick a few sticker sheets you love.
                </p>
                <Link
                  to="/shop"
                  className="font-display mt-5 inline-flex rounded-full bg-primary px-6 py-3 text-[11px] tracking-[0.16em] text-primary-foreground uppercase transition-transform hover:scale-[1.03]"
                >
                  Browse stickers
                </Link>
              </div>
            ) : (
              <ul className="mt-3 flex flex-col gap-3">
                {lines.map(({ sticker, quantity }) => (
                  <li
                    key={sticker.id}
                    className="grid grid-cols-[auto_1fr] items-center gap-4 rounded-3xl bg-card p-3 sm:grid-cols-[1fr_auto_5rem_3rem] sm:p-4"
                  >
                    <div className="col-span-2 flex items-center gap-4 sm:col-span-1">
                      <img
                        src={sticker.image}
                        alt={sticker.name}
                        width={800}
                        height={800}
                        loading="lazy"
                        className="size-20 rounded-2xl object-cover"
                      />
                      <div>
                        <p className="font-display text-base leading-snug text-primary">
                          {sticker.name}
                        </p>
                        <p className="text-xs text-muted-foreground">{sticker.category} sheet</p>
                        <p className="text-xs text-muted-foreground">₹{sticker.price} each</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 rounded-full bg-brand-cream px-2 py-1.5">
                      <RoundButton
                        label={`Add one ${sticker.name}`}
                        onClick={() => increment(sticker.id)}
                      >
                        <Plus className="size-3" aria-hidden />
                      </RoundButton>
                      <span className="w-5 text-center text-sm font-semibold">{quantity}</span>
                      <RoundButton
                        label={`Remove one ${sticker.name}`}
                        onClick={() => decrement(sticker.id)}
                      >
                        <Minus className="size-3" aria-hidden />
                      </RoundButton>
                    </div>

                    <p className="font-display text-base text-primary sm:text-right">
                      ₹{sticker.price * quantity}
                    </p>

                    <button
                      type="button"
                      aria-label={`Delete ${sticker.name} from cart`}
                      onClick={() => remove(sticker.id)}
                      className="justify-self-end rounded-full bg-primary p-2 text-primary-foreground transition-transform hover:scale-110"
                    >
                      <Trash2 className="size-3.5" aria-hidden />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <aside className="h-fit rounded-3xl bg-card p-6 lg:sticky lg:top-4">
            <h2 className="font-display text-center text-2xl text-primary">Order summary</h2>

            <form
              className="mt-4 flex items-center gap-2 rounded-full border border-border px-4 py-2"
              onSubmit={(event) => event.preventDefault()}
            >
              <input
                placeholder="Enter promotional code"
                aria-label="Promotional code"
                className="w-full bg-transparent text-xs text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Apply promotional code"
                className="size-5 shrink-0 rounded-full bg-brand-blush"
              />
            </form>

            <dl className="mt-5 flex flex-col gap-2 text-sm">
              <Row label="Sub total" value={`₹${subtotal}`} />
              <Row label="Discount (15%)" value={`₹${discount}`} />
              <Row label="Delivery free" value={`₹${delivery}`} />
            </dl>

            <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
              <p className="font-display text-base text-primary">Total</p>
              <p className="font-display text-xl text-primary">₹{total}</p>
            </div>

            <p className="mt-3 text-center text-[11px] text-muted-foreground">
              Sticker sheets are packed with love and a stiff backing board so nothing bends in the post.
            </p>

            <button
              type="button"
              disabled={lines.length === 0}
              className="font-display mt-4 w-full rounded-full bg-primary px-6 py-3 text-[11px] tracking-[0.16em] text-primary-foreground uppercase transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Checkout
            </button>
          </aside>
        </div>

        {suggestions.length > 0 ? (
          <section className="mt-14" aria-label="You might like">
            <h2 className="font-display text-4xl text-primary">You might like</h2>
            <ul className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {suggestions.map((sticker) => (
                <li
                  key={sticker.id}
                  className="overflow-hidden rounded-3xl bg-card transition-transform hover:-translate-y-1"
                >
                  <img
                    src={sticker.image}
                    alt={sticker.name}
                    width={800}
                    height={800}
                    loading="lazy"
                    className="aspect-square w-full object-cover"
                  />
                  <div className="flex items-center justify-between gap-2 p-3">
                    <div>
                      <p className="font-display text-sm text-primary">{sticker.name}</p>
                      <p className="text-xs text-muted-foreground">₹{sticker.price}</p>
                    </div>
                    <button
                      type="button"
                      aria-label={`Add ${sticker.name} to cart`}
                      onClick={() => increment(sticker.id)}
                      className="shrink-0 rounded-full bg-primary p-2 text-primary-foreground transition-transform hover:scale-110"
                    >
                      <ShoppingBag className="size-3.5" aria-hidden />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </main>

      <SiteFooter />
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-foreground">{label}</dt>
      <dd className="font-semibold text-primary">{value}</dd>
    </div>
  );
}

function RoundButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="rounded-full bg-primary p-1.5 text-primary-foreground transition-transform hover:scale-110"
    >
      {children}
    </button>
  );
}
