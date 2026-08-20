import Image from "next/image";
import { product } from "@/data/product";

export function Hero() {
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden text-white">
      <Image
        src={product.heroImage}
        alt="حقل محاصيل صحي"
        fill
        priority
        className="animate-soft-zoom object-cover"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-gradient-to-l from-brand-deep/90 via-brand-deep/70 to-brand/45"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,transparent_0%,rgba(15,47,28,0.35)_70%)]"
        aria-hidden
      />

      <div className="section-pad relative z-10 flex min-h-[100svh] flex-col justify-end pb-16 pt-10 md:justify-center md:pb-24">
        <div className="max-w-2xl">
          <p className="animate-fade-up mb-3 text-sm font-medium tracking-wide text-leaf-soft md:text-base">
            سماد زراعي
          </p>
          <h1 className="font-display animate-fade-up-delay text-5xl font-bold leading-tight md:text-7xl lg:text-8xl">
            {product.name}
          </h1>
          <p className="animate-fade-up-delay-2 mt-5 max-w-lg text-lg text-white/90 md:text-xl">
            {product.tagline}
          </p>
          <a
            href={product.ctaHref}
            className="animate-fade-up-delay-2 mt-8 inline-flex items-center justify-center rounded-md bg-leaf px-7 py-3.5 text-base font-semibold text-white transition duration-300 hover:bg-leaf-soft hover:text-brand-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {product.ctaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
