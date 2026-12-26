import Hero from "./components/hero";
import Newest from "./components/newest";
import Banner from "./components/banner";
import Footer from "./components/footer";
import FeaturedPackages from "./components/FeaturedPackages";
import WhyChooseUs from "./components/WhyChooseUs";
import FaqSection from "./components/FaqSection";

// Location entity: homepage only. Every field below must be verifiable
// against something shown on the site or confirmed by the client.
const businessSchema = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "@id": "https://gitravels.lk/#business",
  name: "G.I. Travels",
  url: "https://gitravels.lk",
  image: "https://gitravels.lk/logo.png",
  description:
    "Trusted Hajj & Umrah travel partner offering visa processing, flights, accommodation near Haram Shariff, Ziyarat tours, and religious guidance.",
  parentOrganization: { "@id": "https://gitravels.lk/#organization" },

  // CONFIRM with client before restoring. No phone/email visible in scraped content.
  // telephone: "",
  // email: "",

  address: {
    "@type": "PostalAddress",
    // CONFIRM with client. No street address appears anywhere on the site.
    // streetAddress: "",
    addressLocality: "Sri Lanka",
    addressCountry: "LK",
  },

  // CONFIRM coordinates against the actual office before restoring.
  // geo: { "@type": "GeoCoordinates", latitude: 0, longitude: 0 },

  // CONFIRM trading hours with the client before restoring.
  // openingHoursSpecification: [],

  // CONFIRM the profiles exist before restoring.
  // sameAs: [],

  // Service offering — verifiable against the two packages listed on the site.
  makesOffer: [
    {
      "@type": "Offer",
      name: "Regular Umrah Package",
      description:
        "10-day Umrah package including visa processing, air tickets, accommodation near Haram Shariff with three meals, Ziyarat tours, religious guidance, and 24/7 group assistance.",
      availability: "https://schema.org/InStock",
      // CONFIRM price/currency and exact departure date with client.
      // priceCurrency: "LKR",
      // price: "",
      // validFrom: "",
    },
    {
      "@type": "Offer",
      name: "Regular Hajj Package",
      description:
        "25-day Hajj package including visa processing, air tickets, accommodation near Haram Shariff with three meals, premium (B) category tent in Mina & Arafa, Ziyarat tours, religious guidance, and 24/7 group assistance.",
      availability: "https://schema.org/InStock",
      // CONFIRM price/currency and exact departure date with client.
      // priceCurrency: "LKR",
      // price: "",
      // validFrom: "",
    },
  ],

  // CONFIRM the aggregate claims with the client and evidence before restoring.
  // The site states 1,000+ pilgrims, 99% success, 4.7 rating, 21+ years,
  // but these are self-reported and unverified.
  // aggregateRating: {
  //   "@type": "AggregateRating",
  //   ratingValue: "4.7",
  //   bestRating: "5",
  //   ratingCount: "",
  // },
};

export default function Home() {
  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(businessSchema).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <Banner />
      <FeaturedPackages />
      <WhyChooseUs />
      <FaqSection />
      <Footer />
    </div>
  );
}
