export default function Loading() {
  return (
    <div className="animate-pulse">
      <div className="mb-8 flex flex-col gap-3">
        <div className="h-3 w-32 rounded bg-navy-100" />
        <div className="h-8 w-64 rounded bg-navy-200" />
        <div className="h-4 w-96 rounded bg-navy-100" />
      </div>
      <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-navy-100">
        <div className="h-10 rounded bg-navy-50" />
      </div>
      <div className="mt-4 space-y-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-navy-100">
            <div className="h-12 w-16 rounded bg-navy-100" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-2/3 rounded bg-navy-100" />
              <div className="h-3 w-1/2 rounded bg-navy-50" />
            </div>
            <div className="h-6 w-16 rounded-full bg-navy-100" />
          </div>
        ))}
      </div>
    </div>
  );
}
