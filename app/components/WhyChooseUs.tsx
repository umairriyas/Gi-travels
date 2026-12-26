import Link from "next/link";
import {
  ShieldCheck,
  MapPin,
  Hotel,
  Plane,
  BookOpen,
  Clock,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const highlights = [
  {
    icon: MapPin,
    title: "Prime Accommodation Near the Harams",
    description:
      "Stay just steps away from the Holy Mosques — carefully selected hotels near Haram Shariff in Makkah and within walking distance of Masjid an-Nabawi in Madinah.",
    badge: "Makkah & Madinah",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Hajj & Umrah Partner",
    description:
      "With 21+ years of experience and over 1,000 pilgrims served, we handle visa processing, flights, and Saudi ground operations so you can focus purely on your Ibadah.",
    badge: "21+ Years Experience",
  },
  {
    icon: Hotel,
    title: "Complete Facilities & 3 Meals Daily",
    description:
      "Enjoy comfortable rooms with three-time daily meals, smooth local transportation, and Premium (B) category tents in Mina & Arafa for our Regular Hajj package.",
    badge: "All-Inclusive Comfort",
  },
  {
    icon: BookOpen,
    title: "Qualified Religious Guidance",
    description:
      "Our team includes experienced scholars and mentors who guide you step-by-step through all Hajj and Umrah rituals, along with organized Ziyarat tours.",
    badge: "Scholar-Led Guidance",
  },
  {
    icon: Plane,
    title: "Seamless Visa & Flight Handling",
    description:
      "From document collection and visa processing to trusted airline bookings and airport assistance, every travel detail is managed by our caring team.",
    badge: "One-Stop Shop",
  },
  {
    icon: Clock,
    title: "On-Ground & 24/7 Group Assistance",
    description:
      "Our local staff in Makkah and Madinah assist directly with accommodation and transport, backed by 24/7 group support from departure to return.",
    badge: "Local Ground Team",
  },
];

const hotelStays = [
  {
    city: "Makkah Al-Mukarramah",
    mosque: "Near Haram Shariff (Masjid al-Haram)",
    points: [
      "Close proximity to Haram for easy access to Tawaf and daily prayers",
      "Comfortable rooms with 3-time daily meals included",
      "Direct group transport for Umrah rituals and Ziyarat tours",
    ],
    icon: "🕋",
  },
  {
    city: "Madinah Al-Munawwarah",
    mosque: "Near Masjid an-Nabawi",
    points: [
      "Walking-distance accommodation near the Prophet’s Mosque",
      "Peaceful stay with meals and group assistance throughout",
      "Guided Ziyarat visits to historical and religious sites in Madinah",
    ],
    icon: "🕌",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-widest text-emerald-700">
            <Sparkles className="h-4 w-4" />
            Why Pilgrims Choose G.I. Travels
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Your Sacred Journey, Handled with Care
          </h2>
          <p className="mt-4 text-base leading-relaxed text-gray-600">
            We make the sacred journey of Hajj and Umrah smooth, affordable, and
            spiritually fulfilling — with trusted hotels, complete facilities,
            and caring guidance at every step.
          </p>
        </div>

        {/* 6 Feature Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group relative rounded-2xl border border-gray-100 bg-slate-50/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:bg-white hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-800 text-white shadow-sm">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-emerald-800">
                    {item.badge}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Hotel Accommodation Highlight */}
        <div className="mt-16 overflow-hidden rounded-3xl bg-emerald-900 text-white shadow-xl">
          <div className="px-6 py-10 sm:px-10 lg:px-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-amber-300">
                Accommodation Near the Holy Mosques
              </p>
              <h3 className="mt-2 text-2xl font-bold sm:text-3xl">
                Stay Close to Haram in Makkah & Masjid an-Nabawi in Madinah
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-emerald-100">
                We know that proximity to the Harams makes a huge difference to
                your worship and comfort. Our packages include carefully
                selected accommodation in both holy cities.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {hotelStays.map((stay, i) => (
                <div
                  key={i}
                  className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm ring-1 ring-white/15"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{stay.icon}</span>
                    <div>
                      <h4 className="text-lg font-bold text-white">
                        {stay.city}
                      </h4>
                      <p className="text-xs font-medium text-amber-300">
                        {stay.mosque}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2.5">
                    {stay.points.map((point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-emerald-50"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/umrah"
                className="inline-block rounded-lg bg-amber-400 px-6 py-3 text-sm font-bold text-emerald-950 shadow transition hover:bg-amber-300"
              >
                Explore Umrah Packages
              </Link>
              <Link
                href="/contact"
                className="inline-block rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Ask About Hotel Locations
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
