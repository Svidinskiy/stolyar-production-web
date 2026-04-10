type StatCardProps = {
  label: string;
  value: number;
  hint: string;
  accentClassName: string;
};

export function StatCard({
  label,
  value,
  hint,
  accentClassName,
}: StatCardProps) {
  return (
    <div className="rounded-3xl border border-stone-200/80 bg-white/85 p-5 shadow-sm">
      <div
        className={`mb-4 h-2 w-16 rounded-full ${accentClassName}`}
        aria-hidden="true"
      />
      <p className="text-sm font-medium text-stone-500">{label}</p>
      <p className="mt-2 text-4xl font-semibold text-stone-950">{value}</p>
      <p className="mt-3 text-sm text-stone-600">{hint}</p>
    </div>
  );
}
