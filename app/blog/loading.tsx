export default function Loading() {
  return (
    <>
      <section className="relative overflow-hidden gradient-navy text-white">
        <div className="absolute inset-0 pattern-dots opacity-30" aria-hidden />
        <div className="relative container-custom py-16 md:py-24 animate-pulse">
          <div className="h-3 w-24 rounded bg-white/20" />
          <div className="mt-6 h-10 w-80 rounded bg-white/30" />
          <div className="mt-4 h-4 w-96 rounded bg-white/20" />
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-custom animate-pulse">
          <div className="h-12 w-full max-w-md rounded-lg bg-navy-100" />
          <div className="mt-4 flex flex-wrap gap-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-8 w-24 rounded-full bg-navy-100" />
            ))}
          </div>

          {/* Featured skeleton */}
          <div className="mt-10 grid overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-navy-100 lg:grid-cols-2">
            <div className="aspect-[16/10] bg-navy-100 lg:aspect-auto" />
            <div className="space-y-3 p-8 md:p-10">
              <div className="h-3 w-32 rounded bg-navy-100" />
              <div className="h-7 w-full rounded bg-navy-200" />
              <div className="h-7 w-2/3 rounded bg-navy-200" />
              <div className="h-4 w-full rounded bg-navy-100" />
              <div className="h-4 w-5/6 rounded bg-navy-100" />
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-navy-100">
                <div className="aspect-[16/10] bg-navy-100" />
                <div className="space-y-3 p-6">
                  <div className="h-4 w-2/3 rounded bg-navy-200" />
                  <div className="h-3 w-full rounded bg-navy-100" />
                  <div className="h-3 w-5/6 rounded bg-navy-100" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
