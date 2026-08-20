import Image from "next/image";
import { product } from "@/data/product";

export function Usage() {
  return (
    <section className="section-pad bg-background py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative order-2 aspect-[4/3] overflow-hidden rounded-sm lg:order-1">
          <Image
            src={product.growthImage}
            alt="نمو نباتات صحية"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <div className="order-1 lg:order-2">
          <h2 className="font-display text-3xl font-bold text-brand-deep md:text-4xl">
            طريقة الاستخدام
          </h2>
          <ol className="mt-10 space-y-8">
            {product.usageSteps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="font-display flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-1 leading-relaxed text-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
