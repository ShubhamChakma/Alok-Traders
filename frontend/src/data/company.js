export const company = {

  name: "Alok Traders",

  phone: "+919971553627",

  alternatePhone: "+919015494833",

  email: "aloktraderswz9@gmail.com",

  address:
    "WZ-9, Kailash Park, Moti Nagar, New Delhi - 110015",

  indiamart:
    "https://www.indiamart.com/alok-tradersdelhi/",

  whatsapp: "",

};


// WhatsApp enquiry link

export const whatsappLink = (message) => {

  return company.whatsapp

    ? `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}`

    : null;

};


// Email enquiry link

export const emailLink = (message) => {

  return `mailto:${company.email}?subject=${encodeURIComponent(
    "Product quotation enquiry"
  )}&body=${encodeURIComponent(message)}`;

};