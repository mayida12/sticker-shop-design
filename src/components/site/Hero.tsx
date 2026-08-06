import heroAsset from "@/assets/lavaas-hero.png.asset.json";

/**
 * Hero band: the brand artwork (stripes + scalloped badge + bow) is a single
 * image, so it renders full-bleed with `object-cover` instead of being rebuilt
 * in CSS. The aspect ratio is taller on mobile so the badge never gets cropped.
 */
export function Hero() {
  return (
    <section>
      <div className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[4/3] lg:aspect-[3/2]">
        <img
          src={heroAsset.url}
          alt="lavaas.co brand badge — kawaii butter bun mascot on a candy-striped background"
          width={1024}
          height={1024}
          className="absolute inset-0 size-full object-cover object-[center_55%]"
        />
      </div>

      <div className="flex flex-col items-center bg-brand-cream px-4 py-10">
        <p className="max-w-md text-center text-sm text-foreground/80 sm:text-base">
          Cute stationery, cozy socks and cookie-soft gifts — hand-picked in small batches and
          shipped all over India.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#new-must-gets"
            className="font-display rounded-full bg-primary px-7 py-3 text-xs tracking-[0.16em] text-primary-foreground uppercase shadow-sm transition-transform hover:-translate-y-0.5"
          >
            Shop new drops
          </a>
          <a
            href="#new-must-gets"
            className="font-display rounded-full border-2 border-primary/30 bg-brand-butter px-7 py-3 text-xs tracking-[0.16em] text-primary uppercase transition-colors hover:bg-brand-blush"
          >
            Best sellers
          </a>
        </div>
      </div>
    </section>
  );
}
