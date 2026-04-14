import Image from "next/image";

export interface HeroProps {
  title: string;
  subtitle: string;
  primaryCTA: string;
  secondaryCTA?: string;
  imageUrl?: string;
}

export default function Hero({
  title,
  subtitle,
  primaryCTA,
  secondaryCTA,
  imageUrl,
}: HeroProps) {
  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden bg-gradient-to-b from-emerald-50 via-white to-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-10">
          <div className="flex flex-col items-start gap-6">
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg lg:text-xl">
              {subtitle}
            </p>
            <div className="flex w-full flex-col gap-3 pt-2 sm:w-auto sm:flex-row">
              <button className="rounded-lg bg-emerald-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-emerald-700">
                {primaryCTA}
              </button>
              {secondaryCTA && (
                <button className="rounded-lg border-2 border-emerald-600 px-6 py-3 text-base font-semibold text-emerald-700 transition-colors duration-200 hover:bg-emerald-50">
                  {secondaryCTA}
                </button>
              )}
            </div>
          </div>
          {imageUrl && (
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-lg sm:aspect-[16/10] lg:h-[460px] lg:aspect-auto">
              <Image
                src={imageUrl}
                alt={`${title} illustration`}
                fill
                className="object-cover"
                priority
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
