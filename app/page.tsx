import Hero from "@/components/Hero";
import CoreAdvantages from "@/components/CoreAdvantages";
import FeaturedProducts from "@/components/FeaturedProducts";
import ClientTestimonials from "@/components/ClientTestimonials";
import ProductCategories from "@/components/ProductCategories";
import HomeCta from "@/components/HomeCta";
import HomeVisualStory from "@/components/HomeVisualStory";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <ProductCategories />
      <FeaturedProducts />
      <HomeVisualStory />
      <CoreAdvantages />
      <ClientTestimonials />
      <HomeCta />
    </div>
  );
}
