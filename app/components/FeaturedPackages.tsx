import Image from "next/image";
import Link from "next/link";
import { client, urlFor } from "../lib/sanity";
import { Check, Calendar, Clock, ArrowRight } from "lucide-react";

type PackageItem = {
  _id?: string;
  title: string;
  slug?: { current: string };
  type?: "Umrah" | "Hajj" | string;
  duration: string;
  departure: string;
  price?: string;
  image?: any;
  includedServices: string[];
  featured?: boolean;
  displayOrder?: number;
};

const FALLBACK_PACKAGES: PackageItem[] = [
  {
    title: "Regular Umrah Package",
    slug: { current: "regular-umrah" },
    type: "Umrah",
    duration: "10 Days",
    departure: "September 1st Week",
    includedServices: [
      "Visa processing",
      "Return air tickets",
      "Accommodation near Haram Shariff (with 3 meals)",
      "Ziyarat tours (historical & religious sites)",
      "Religious guidance (Sheikh / Guide during trip)",
      "24/7 group assistance",
    ],
    featured: true,
    displayOrder: 1,
  },
  {
    title: "Regular Hajj Package",
    slug: { current: "regular-hajj" },
    type: "Hajj",
    duration: "25 Days",
    departure: "June",
    includedServices: [
      "Visa processing",
      "Return air tickets",
      "Accommodation near Haram Shariff (with 3 meals)",
      "Premium (B) category tent in Mina & Arafa",
      "Ziyarat tours (historical & religious sites)",
      "Religious guidance (Sheikh / Guide during trip)",
      "24/7 group assistance",
    ],
    featured: true,
    displayOrder: 2,
  },
];

async function getPackages(): Promise<PackageItem[]> {
  const query = `*[_type == "package" && featured == true] | order(displayOrder asc){
    _id,
    title,
    slug,
    type,
    duration,
    departure,
    price,
    image,
    includedServices,
    featured,
    displayOrder
  }`;
  try {
    const data = await client.fetch(query);
    return data && data.length > 0 ? data : FALLBACK_PACKAGES;
  } catch {
    return FALLBACK_PACKAGES;
  }
}

export default async function FeaturedPackages() {
  const packages = await getPackages();

  return (
    <section className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-700">
            Choose Your Sacred Journey
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Hajj & Umrah Packages
          </h2>
          <p className="mt-4 text-base leading-relaxed text-gray-600">
            Complete, reliable packages designed to let you focus on your Ibadah
            while we handle every detail — from visa to Ziyarat.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {packages.map((pkg, index) => {
            const href = pkg.slug?.current
              ? `/packages/${pkg.slug.current}`
              : "/contact";
            const isHajj = pkg.type?.toLowerCase() === "hajj";

            return (
              <div
                key={pkg._id || pkg.title}
                className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-gray-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* Top Image or Gradient Header */}
                <div className="relative h-52 w-full overflow-hidden bg-emerald-900">
                  {pkg.image ? (
                    <Image
                      src={urlFor(pkg.image).width(800).height(500).url()}
                      alt={pkg.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className={`flex h-full w-full items-center justify-center ${
                        isHajj
                          ? "bg-gradient-to-br from-emerald-800 to-emerald-950"
                          : "bg-gradient-to-br from-teal-700 to-emerald-900"
                      }`}
                    >
                      <span className="text-6xl opacity-30">
                        {isHajj ? "🕌" : "🕋"}
                      </span>
                    </div>
                  )}

                  {/* Type Badge */}
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-900 shadow">
                    {pkg.type || "Package"}
                  </span>

                  {/* Price Badge */}
                  {pkg.price && (
                    <span className="absolute right-4 top-4 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white shadow">
                      {pkg.price}
                    </span>
                  )}
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <h3 className="text-2xl font-bold text-gray-900">
                    {pkg.title}
                  </h3>

                  {/* Duration & Departure */}
                  <div className="mt-4 flex flex-wrap gap-4 text-sm font-medium text-gray-600">
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-4 w-4 text-emerald-700" />
                      <span>{pkg.duration}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 text-emerald-700" />
                      <span>Departure: {pkg.departure}</span>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="my-6 border-t border-gray-100" />

                  {/* Included Services */}
                  <div className="flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                      Included Services
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {pkg.includedServices?.map((service, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm text-gray-700"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA */}
                  <div className="mt-8 pt-4">
                    <Link
                      href={href}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-800 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-900"
                    >
                      View Package Details
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-600">
            Need a custom package or have questions about upcoming dates?{" "}
            <Link
              href="/contact"
              className="font-semibold text-emerald-800 underline underline-offset-4 hover:text-emerald-950"
            >
              Speak with our travel advisor
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
