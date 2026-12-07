import Hero from "../components/home/Hero";

import WhyChooseUs from "../components/home/WhyChooseUs";

import CategorySection from "../components/home/CategorySection";

import FeaturedProducts from "../components/home/FeaturedProducts";

import AboutPreview from "../components/home/AboutPreview";

import EnquiryBanner from "../components/home/EnquiryBanner";

export default function Home() {
  return (
    <>
      <Hero />

      <WhyChooseUs />

      <CategorySection />

      <FeaturedProducts />

      <AboutPreview />

      <EnquiryBanner />
    </>
  );
}