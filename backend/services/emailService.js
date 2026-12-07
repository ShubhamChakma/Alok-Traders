import nodemailer from "nodemailer";

export async function sendEnquiryEmail(enquiry) {
  if (
    !process.env.SMTP_HOST ||
    !process.env.SMTP_USER ||
    !process.env.SMTP_PASSWORD ||
    !process.env.ENQUIRY_EMAIL
  ) {
    return false;
  }

  const port = Number(process.env.SMTP_PORT || 587);

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    requireTLS: port !== 465,

    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
  });

  const items = enquiry.items
    .map(
      (item) =>
        `${item.productName}: ${item.quantity} units`
    )
    .join("\n");

  await transporter.sendMail({
    from:
      process.env.SMTP_FROM ||
      process.env.SMTP_USER,

    to: process.env.ENQUIRY_EMAIL,

    subject: "New enquiry - Alok Traders",

    text: [
      `Enquiry ID: ${enquiry._id}`,
      `Name: ${enquiry.name}`,
      `Phone: ${enquiry.phone}`,
      `Email: ${enquiry.email}`,
      `Company: ${enquiry.companyName}`,
      `Requirements: ${enquiry.message}`,
      "",
      "Selected products:",
      items,
    ].join("\n"),
  });

  return true;
}