import { createFileRoute } from "@tanstack/react-router";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Hero } from "@/components/site/Hero";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "lavaas.co — Cute Stationery & Kawaii Gifts" },
      {
        name: "description",
        content:
          "Kawaii stationery, cozy socks and cookie-cute gifts, shipped all over India. New must-gets drop every month at lavaas.co.",
      },
      { property: "og:title", content: "lavaas.co — Cute Stationery & Kawaii Gifts" },
      {
        property: "og:description",
        content: "Kawaii stationery, cozy socks and cookie-cute gifts, shipped all over India.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar
        messages={[
          "Please read the terms & conditions before ordering.",
          "Shipping all over India.",
        ]}
      />
      <SiteHeader />
      <main>
        <h1 className="sr-only">lavaas.co — cute stationery and kawaii gifts</h1>
        <Hero />
        {/* Next up: "New must gets" product carousel. */}
      </main>
    </div>
  );
}
