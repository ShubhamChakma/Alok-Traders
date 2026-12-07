import AboutPreview from "../components/home/AboutPreview";

import WhyChooseUs from "../components/home/WhyChooseUs";

import EnquiryBanner from "../components/home/EnquiryBanner";

export default function About() {
  return (
    <>
      <div className="page-banner">
        <h1>About Alok Traders</h1>

        <p>
          Electrical and lighting products
          in New Delhi.
        </p>
      </div>

      <AboutPreview />

      <WhyChooseUs />

      <EnquiryBanner />
    </>
  );
}