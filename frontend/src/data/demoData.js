// Isolated development-only demonstration data.
// Replace with live backend API responses when connected.

export const DEMO_PROPRIETOR = {
  name: "Gauri Shankar Paswan",
  role: "Proprietor & Owner",
  email: "aloktraderswz9@gmail.com",
  business: "Alok Traders",
  location: "WZ-9, Kailash Park, Moti Nagar, New Delhi - 110015",
};

export const DEMO_CUSTOMER = {
  id: "cust-demo-01",
  fullName: "Rajesh Kumar Sharma",
  companyName: "Sharma Electricals & Hardware",
  email: "rajesh@sharmaelectricals.in",
  phone: "+91 98112 34567",
  gstin: "07AABCS1429B1Z5",
  address: "Shop 14, Bhagirath Palace, Chandni Chowk, New Delhi - 110006",
};

export const DEMO_CUSTOMER_ENQUIRIES = [
  {
    id: "ENQ-2026-104",
    date: "2026-12-05",
    items: "Havells 18W LED Panel Light (x50), Polycab 2.5 sqmm Wire (x20)",
    totalQty: 70,
    status: "Quotation Sent",
    notes: "Required for commercial office fit-out in Noida.",
  },
  {
    id: "ENQ-2026-098",
    date: "2026-11-28",
    items: "Crompton High-Speed Ceiling Fan (x30)",
    totalQty: 30,
    status: "Under Review",
    notes: "Bulk institutional order.",
  },
  {
    id: "ENQ-2026-085",
    date: "2026-11-12",
    items: "Philips 20W LED Batten (x100)",
    totalQty: 100,
    status: "Closed",
    notes: "Order confirmed offline.",
  },
];

export const DEMO_ADMIN_ENQUIRIES = [
  {
    _id: "ENQ-2026-104",
    customerName: "Rajesh Kumar Sharma",
    companyName: "Sharma Electricals & Hardware",
    phone: "+91 98112 34567",
    email: "rajesh@sharmaelectricals.in",
    productSummary: "Havells 18W LED Panel Light, Polycab 2.5 sqmm Wire",
    quantity: 70,
    date: "2026-12-05",
    status: "Quotation Sent",
  },
  {
    _id: "ENQ-2026-103",
    customerName: "Anil Verma",
    companyName: "Verma Builders & Contractors",
    phone: "+91 98730 11223",
    email: "anil@vermabuilders.com",
    productSummary: "Schneider 32A MCB Distribution Box",
    quantity: 25,
    date: "2026-12-04",
    status: "New",
  },
  {
    _id: "ENQ-2026-101",
    customerName: "Sandeep Gupta",
    companyName: "Gupta Lighting House",
    phone: "+91 99100 44556",
    email: "sandeep@guptalighting.in",
    productSummary: "Syska 12W LED Bulb (Warm White)",
    quantity: 200,
    date: "2026-12-02",
    status: "Under Review",
  },
  {
    _id: "ENQ-2026-097",
    customerName: "Meera Nair",
    companyName: "Apex Facility Management",
    phone: "+91 98180 77889",
    email: "procurement@apexfacility.in",
    productSummary: "Crompton Exhaust Fan 300mm",
    quantity: 40,
    date: "2026-11-27",
    status: "Closed",
  },
];

export const DEMO_BANNERS = [
  {
    id: "ban-1",
    title: "Wholesale LED & Commercial Lighting",
    subtitle: "Bulk pricing for contractors, builders & dealers across Delhi NCR",
    active: true,
    order: 1,
  },
  {
    id: "ban-2",
    title: "Authorised Stockist — Havells, Philips, Polycab & Crompton",
    subtitle: "Genuine electrical goods with GST billing",
    active: true,
    order: 2,
  },
  {
    id: "ban-3",
    title: "Festive & Industrial Fan Clearance",
    subtitle: "Special MOQ rates on ceiling and exhaust fans",
    active: false,
    order: 3,
  },
];

export const DEMO_MONTHLY_TRENDS = [
  { month: "Jul", enquiries: 18 },
  { month: "Aug", enquiries: 24 },
  { month: "Sep", enquiries: 21 },
  { month: "Oct", enquiries: 32 },
  { month: "Nov", enquiries: 29 },
  { month: "Dec", enquiries: 36 },
];
