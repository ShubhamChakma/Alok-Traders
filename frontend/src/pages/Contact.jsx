import { company } from "../data/company";

import EnquiryForm from "../components/enquiry/EnquiryForm";

export default function Contact() {
  return (
    <>
      <div className="page-banner">
        <h1>Contact Us</h1>

        <p>
          Speak to our team about your requirements.
        </p>
      </div>

      <section className="container section split contact">
        <div>
          <h2>Get in Touch</h2>

          <div className="card card-body">
            <h3>Address</h3>

            <p>{company.address}</p>

            <h3>Phone</h3>

            <p>
              <a href={`tel:${company.phone}`}>
                {company.phone}
              </a>

              <br />

              <a
                href={`tel:${company.alternatePhone}`}
              >
                {company.alternatePhone}
              </a>
            </p>

            <h3>Email</h3>

            <p>
              <a href={`mailto:${company.email}`}>
                {company.email}
              </a>
            </p>

            <h3>Listed Business Hours</h3>

            <p>
              Monday: 9 AM – 6 PM

              <br />

              Tuesday–Sunday: 9 AM – 9 PM
            </p>

            <a
              className="btn outline"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                company.address
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              Find on Google Maps
            </a>
          </div>
        </div>

        <EnquiryForm />
      </section>
    </>
  );
}