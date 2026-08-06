import { Check, Heart, Plus } from "lucide-react";
import type { Sticker } from "@/data/stickers";
import { cn } from "@/lib/utils";

const TONE_BG: Record<Sticker["tone"], string> = {
  blush: "bg-brand-blush/60",
  butter: "bg-brand-butter/60",
  sky: "bg-brand-sky/50",
  sage: "bg-brand-sage/40",
};

export function StickerCard({
  sticker,
  quantity,
  onAdd,
}: {
  sticker: Sticker;
  quantity: number;
  onAdd: () => void;
}) {
  const selected = quantity > 0;

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-3xl border bg-card p-2 transition-all duration-300 hover:-translate-y-1",
        selected
          ? "border-brand-berry/50 shadow-[0_10px_30px_-12px_var(--brand-berry)]"
          : "border-border/70 shadow-sm hover:shadow-lg",
      )}
    >
      <div className={cn("relative overflow-hidden rounded-2xl", TONE_BG[sticker.tone])}>
        <img
          src={sticker.image}
          alt={sticker.name}
          width={800}
          height={800}
          loading="lazy"
          className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {sticker.badge ? (
          <span className="font-display absolute top-2 left-2 rounded-full bg-brand-cookie px-2.5 py-1 text-[10px] tracking-[0.16em] text-brand-berry-foreground uppercase">
            {sticker.badge}
          </span>
        ) : null}
        {selected ? (
          <span className="absolute top-2 right-2 inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-[11px] font-semibold text-primary-foreground">
            <Check className="size-3" aria-hidden />
            {quantity}
          </span>
        ) : (
          <span className="absolute top-2 right-2 rounded-full bg-card/80 p-1.5 text-primary opacity-0 transition-opacity group-hover:opacity-100">
            <Heart className="size-3.5" aria-hidden />
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col items-center gap-1 px-2 pt-3 pb-2 text-center">
        <h3 className="font-display text-sm leading-snug text-foreground">{sticker.name}</h3>
        <p className="text-sm">
          <span className="font-semibold text-primary">₹{sticker.price}</span>
          {sticker.compareAt ? (
            <span className="ml-2 text-muted-foreground line-through">₹{sticker.compareAt}</span>
          ) : null}
        </p>
        <button
          type="button"
          onClick={onAdd}
          className="font-display mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-accent px-4 py-2.5 text-[11px] tracking-[0.16em] text-accent-foreground uppercase transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          <Plus className="size-3.5" aria-hidden />
          {selected ? "Add one more" : "Add to cart"}
        </button>
      </div>
    </article>
  );
}
