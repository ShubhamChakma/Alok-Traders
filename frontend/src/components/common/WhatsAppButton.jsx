import { MessageCircle, Phone } from "lucide-react";

import {
  whatsappLink,
  company,
} from "../../data/company";

export default function WhatsAppButton() {
  const link = whatsappLink(
    "Hello Alok Traders, I would like to enquire about your products."
  );

  return (
    <a
      className="floating"
      href={link || `tel:${company.phone}`}
      aria-label={
        link ? "WhatsApp enquiry" : "Call Alok Traders"
      }
      {...(
        link
          ? { target: "_blank", rel: "noreferrer" }
          : {}
      )}
    >
      {link ? <MessageCircle /> : <Phone />}
    </a>
  );
}