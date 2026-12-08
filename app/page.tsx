import { BundlesSection } from "@/components/BundlesSection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { MenuSection } from "@/components/MenuSection";
import { OrderSteps } from "@/components/OrderSteps";
import { StorySection } from "@/components/StorySection";
import { Testimonials } from "@/components/Testimonials";
import { Ticker } from "@/components/Ticker";
import { site } from "@/lib/data";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: site.name,
  description: site.description,
  url: site.url,
  image: `${site.url}/images/hero.jpg`,
  telephone: `+${site.whatsappNumber}`,
  priceRange: "Rp",
  servesCuisine: "Coffee",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. Cigadung Raya No. 14",
    addressLocality: "Bandung",
    addressCountry: "ID",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "07:00",
    closes: "21:00",
  },
  sameAs: [site.instagramUrl],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main>
        <Hero />
        <Ticker />
        <MenuSection />
        <StorySection />
        <BundlesSection />
        <Testimonials />
        <OrderSteps />
      </main>
      <Footer />
    </>
  );
}
