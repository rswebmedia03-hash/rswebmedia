export default function Loading() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
      <div className="relative h-10 w-10">
        <span className="absolute inset-0 animate-ping rounded-full bg-primary/30" />
        <span className="absolute inset-2 rounded-full bg-primary" />
      </div>
      <p className="text-xs font-medium text-secondary-400">Loading…</p>
    </div>
  );
}
