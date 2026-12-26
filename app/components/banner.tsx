import Image from "next/image";
import Link from "next/link";
import { client, urlFor } from "../lib/sanity";

async function getBannerData() {
  const query = `*[_type == 'banner' && isActive == true] | order(displayOrder asc)[0]`;
  const data = await client.fetch(query);
  return data;
}

export default async function Banner() {
  const data = await getBannerData();

  if (!data) return null;

  return (
    <section
      className={`relative overflow-hidden ${
        data.backgroundColor || "bg-emerald-900"
      } ${data.textColor || "text-white"}`}
    >
      {/* Background Image */}
      {data.backgroundImage && (
        <div className="absolute inset-0 z-0">
          <Image
            src={urlFor(data.backgroundImage).url()}
            alt="Upcoming pilgrimage banner background"
            fill
            className="object-cover opacity-20"
            priority
          />
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between py-12 lg:py-20 gap-8">
          {/* Left Content */}
          <div className="flex-1 space-y-6 text-center lg:text-left max-w-xl">
            {data.subtitle && (
              <div className="inline-block rounded-full bg-white/15 px-4 py-1 text-sm font-medium tracking-wide uppercase opacity-95">
                {data.subtitle}
              </div>
            )}

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              {data.title || "Upcoming Umrah & Hajj Departures"}
            </h2>

            {data.description && (
              <p className="text-base sm:text-lg leading-relaxed opacity-90 max-w-lg">
                {data.description}
              </p>
            )}

            {data.buttonText && (
              <div className="pt-4">
                <Link
                  href={data.buttonLink || "/umrah"}
                  className="inline-block bg-white text-emerald-900 font-semibold px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors duration-200 shadow-lg"
                >
                  {data.buttonText}
                </Link>
              </div>
            )}
          </div>

          {/* Right Content - Images */}
          <div className="flex-1 relative flex justify-center lg:justify-end">
            {/* Main Featured Image (e.g. Kaaba / Mosque / Group) */}
            {data.productImage && (
              <div className="relative z-20">
                <Image
                  src={urlFor(data.productImage).width(360).height(360).url()}
                  alt={
                    data.productImage?.alt || "Upcoming Umrah or Hajj package"
                  }
                  width={360}
                  height={360}
                  className="object-cover rounded-2xl shadow-2xl border-4 border-white/20"
                  priority
                />
              </div>
            )}

            {/* Decorative Badge / Emblem (e.g. "Departure: Dec 2026") */}
            {data.decorativeImage && (
              <div className="absolute -top-4 -right-2 lg:top-0 lg:right-4 z-30 w-28 h-28 lg:w-36 lg:h-36">
                <Image
                  src={urlFor(data.decorativeImage)
                    .width(200)
                    .height(200)
                    .url()}
                  alt={data.decorativeImage?.alt || "Departure badge"}
                  fill
                  className="object-contain drop-shadow-lg"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Decorative Circles */}
      <div className="pointer-events-none absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32" />
      <div className="pointer-events-none absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-16 -translate-x-16" />
    </section>
  );
}
