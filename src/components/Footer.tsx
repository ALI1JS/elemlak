import { product } from "@/data/product";

export function Footer() {
  const whatsappUrl = `https://wa.me/${product.whatsapp}`;
  const telUrl = `tel:${product.phone}`;

  return (
    <footer id="contact" className="bg-brand-deep text-white">
      <div className="section-pad mx-auto max-w-6xl py-16 md:py-20">
        <h2 className="font-display text-3xl font-bold md:text-4xl">{product.contactCta}</h2>
        <p className="mt-3 max-w-lg text-white/75">
          تواصل معنا للاستفسار عن سماد {product.name} أو لطلب الكمية المناسبة لمزرعتك.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md bg-leaf px-6 py-3 font-semibold text-white transition hover:bg-leaf-soft hover:text-brand-deep"
          >
            واتساب
          </a>
          <a
            href={telUrl}
            className="inline-flex items-center justify-center rounded-md border border-white/30 px-6 py-3 font-semibold text-white transition hover:border-white hover:bg-white/10"
          >
            اتصال: {product.phone}
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="section-pad mx-auto flex max-w-6xl flex-col gap-2 py-6 text-sm text-white/55 md:flex-row md:items-center md:justify-between">
          <p className="font-display text-base text-white/80">{product.name}</p>
          <p>{product.footerNote}</p>
        </div>
      </div>
    </footer>
  );
}
