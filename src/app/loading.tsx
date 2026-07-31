export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading Lotus Hospital"
      className="flex min-h-screen flex-col items-center justify-center gap-8 bg-ivory px-6"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="h-14 w-14 rounded-full border-2 border-brick/20 border-t-brick animate-spin" />
        <p className="font-display text-lg tracking-wide text-brick-dark">
          Lotus Hospital
        </p>
      </div>

      <div className="w-full max-w-content space-y-6">
        <div className="skeleton mx-auto h-10 w-2/3 rounded-full" />
        <div className="skeleton mx-auto h-4 w-1/2 rounded-full" />
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="skeleton h-24 rounded-2xl" />
          ))}
        </div>
      </div>
    </div>
  );
}
