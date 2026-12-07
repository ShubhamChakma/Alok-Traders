import EnquiryForm from "../components/enquiry/EnquiryForm";

export default function RequestQuote() {
  return (
    <section className="container section narrow">
      <h1>Request a Quote</h1>

      <p>
        Tell us what products you need.
      </p>

      <EnquiryForm />
    </section>
  );
}