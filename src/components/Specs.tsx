import { product } from "@/data/product";

export function Specs() {
  return (
    <section className="section-pad border-y border-brand/10 bg-[linear-gradient(180deg,#e8f0e4_0%,#f3f7f1_100%)] py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-display text-3xl font-bold text-brand-deep md:text-4xl">
          التركيب والمواصفات
        </h2>
        <p className="mt-3 text-muted">قيم تجريبية يمكن تعديلها لاحقاً حسب التركيبة الفعلية.</p>

        <div className="mt-12 flex flex-wrap items-end gap-6">
          <div>
            <p className="text-sm font-medium text-earth">N - P - K</p>
            <p className="font-display mt-1 text-5xl font-bold tracking-wide text-brand md:text-6xl">
              {product.composition.npk}
            </p>
          </div>
        </div>

        <ul className="mt-10 max-w-2xl space-y-4">
          {product.composition.notes.map((note) => (
            <li key={note} className="flex gap-3 text-muted">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-leaf" aria-hidden />
              <span className="leading-relaxed">{note}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
