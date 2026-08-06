import { Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import type { Sticker } from "@/data/stickers";

export type CartLine = { sticker: Sticker; quantity: number };

export function SelectionTray({
  lines,
  total,
  onIncrement,
  onDecrement,
  onClear,
}: {
  lines: CartLine[];
  total: number;
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
  onClear: () => void;
}) {
  if (lines.length === 0) return null;

  const count = lines.reduce((sum, line) => sum + line.quantity, 0);

  return (
    <div className="sticky bottom-4 z-30 mx-auto w-full max-w-3xl px-4">
      <div className="rounded-3xl border border-brand-berry/20 bg-card/95 p-4 shadow-[0_20px_40px_-20px_var(--brand-berry)] backdrop-blur">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-display inline-flex items-center gap-2 text-sm text-foreground">
            <ShoppingBag className="size-4 text-primary" aria-hidden />
            {count} sticker{count === 1 ? "" : "s"} picked · ₹{total}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClear}
              className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-xs text-muted-foreground transition-colors hover:text-primary"
            >
              <Trash2 className="size-3.5" aria-hidden />
              Clear
            </button>
            <Link
              to="/cart"
              className="font-display rounded-full bg-primary px-5 py-2.5 text-[11px] tracking-[0.16em] text-primary-foreground uppercase transition-transform hover:scale-[1.03]"
            >
              View cart
            </Link>
          </div>
        </div>

        <ul className="mt-3 flex flex-col gap-2 border-t border-border/60 pt-3">
          {lines.map(({ sticker, quantity }) => (
            <li key={sticker.id} className="flex items-center gap-3">
              <img
                src={sticker.image}
                alt=""
                width={800}
                height={800}
                loading="lazy"
                className="size-10 rounded-xl object-cover"
              />
              <span className="flex-1 truncate text-sm text-foreground">{sticker.name}</span>
              <div className="flex items-center gap-1.5 rounded-full bg-muted px-1.5 py-1">
                <QtyButton label={`Remove one ${sticker.name}`} onClick={() => onDecrement(sticker.id)}>
                  <Minus className="size-3" aria-hidden />
                </QtyButton>
                <span className="w-5 text-center text-xs font-semibold">{quantity}</span>
                <QtyButton label={`Add one ${sticker.name}`} onClick={() => onIncrement(sticker.id)}>
                  <Plus className="size-3" aria-hidden />
                </QtyButton>
              </div>
              <span className="w-16 text-right text-sm font-semibold text-primary">
                ₹{sticker.price * quantity}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function QtyButton({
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
      className="rounded-full bg-card p-1.5 text-foreground transition-colors hover:bg-accent"
    >
      {children}
    </button>
  );
}
