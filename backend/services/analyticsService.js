import Product from "../models/Product.js";
import Category from "../models/Category.js";
import Enquiry from "../models/Enquiry.js";

export async function getDashboardStats() {
  const [
    products,
    categories,
    enquiries,
    newEnquiries,
    recentEnquiries,
    popularProducts,
  ] = await Promise.all([
    Product.countDocuments(),

    Category.countDocuments(),

    Enquiry.countDocuments(),

    Enquiry.countDocuments({ status: "new" }),

    Enquiry.find()
      .sort({ createdAt: -1 })
      .limit(5),

    Product.find({ active: true })
      .sort({ views: -1 })
      .limit(5)
      .select("name views"),
  ]);

  return {
    products,
    categories,
    enquiries,
    newEnquiries,
    recentEnquiries,
    popularProducts,
  };
}