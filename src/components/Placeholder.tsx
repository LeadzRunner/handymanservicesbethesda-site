// Temporary marker for sections whose copy isn't written/approved yet.
// The whole site is noindex until launch, so this never reaches Google.
export function Placeholder({ note }: { note: string }) {
  return (
    <div className="rounded-md border-2 border-dashed border-slate-300 bg-surface p-6 text-muted">
      <p className="font-semibold">Content pending approval</p>
      <p className="mt-1 text-sm">{note}</p>
    </div>
  );
}
