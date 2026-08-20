import { product } from "@/data/product";

export function Benefits() {
  return (
    <section className="relative overflow-hidden bg-brand-deep py-20 text-white md:py-28">
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(61,122,74,0.25)_0%,transparent_45%,rgba(168,148,110,0.12)_100%)]"
        aria-hidden
      />
      <div className="section-pad relative mx-auto max-w-6xl">
        <h2 className="font-display text-3xl font-bold md:text-4xl">المميزات</h2>
        <p className="mt-3 max-w-xl text-white/75">
          لماذا يختار المزارعون سماد {product.name} لتعزيز قوة المحصول.
        </p>
        <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {product.benefits.map((item, index) => (
            <li key={item.title} className="border-t border-white/20 pt-6">
              <span className="text-sm font-medium text-leaf-soft">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display mt-2 text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-white/75">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
