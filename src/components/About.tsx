import Image from "next/image";
import { product } from "@/data/product";

export function About() {
  return (
    <section
      id="about"
      className="section-pad relative overflow-hidden bg-background py-20 md:py-28"
    >
      <div
        className="pointer-events-none absolute -start-24 top-10 h-72 w-72 rounded-full bg-leaf/10 blur-3xl"
        aria-hidden
      />
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="font-display text-3xl font-bold text-brand-deep md:text-4xl">
            عن المنتج
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted md:text-xl">
            {product.description}
          </p>
        </div>
        <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-sm shadow-[0_24px_60px_-28px_rgba(15,47,28,0.45)]">
          <Image
            src={product.productImage}
            alt={`عبوة سماد ${product.name}`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 90vw, 420px"
          />
        </div>
      </div>
    </section>
  );
}
