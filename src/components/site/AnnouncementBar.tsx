type AnnouncementBarProps = {
  messages: string[];
};

/**
 * Thin marquee-free notice strip. Kept dumb + prop driven so the same bar can
 * be reused for sale banners later without touching the component.
 */
export function AnnouncementBar({ messages }: AnnouncementBarProps) {
  return (
    <div className="bg-brand-berry px-4 py-2 text-center text-[11px] leading-relaxed tracking-wide text-brand-berry-foreground sm:text-xs">
      {messages.map((message) => (
        <p key={message}>{message}</p>
      ))}
    </div>
  );
}
