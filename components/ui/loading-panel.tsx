type LoadingPanelProps = {
  title: string;
  description?: string;
};

export function LoadingPanel({ title, description }: LoadingPanelProps) {
  return (
    <div className="rounded-3xl border border-stone-200 bg-white/80 p-6 shadow-sm">
      <div className="animate-pulse space-y-4">
        <div className="h-5 w-40 rounded-full bg-stone-200" />
        <div className="h-10 rounded-2xl bg-stone-100" />
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="h-24 rounded-2xl bg-stone-100" />
          <div className="h-24 rounded-2xl bg-stone-100" />
        </div>
      </div>
      <p className="mt-5 text-sm font-medium text-stone-700">{title}</p>
      {description ? (
        <p className="mt-2 text-sm text-stone-500">{description}</p>
      ) : null}
    </div>
  );
}
