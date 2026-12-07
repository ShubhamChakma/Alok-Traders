import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home";
import About from "../pages/About";
import Products from "../pages/Products";
import Category from "../pages/Category";
import Subcategory from "../pages/Subcategory";
import ProductDetails from "../pages/ProductDetails";
import CompareProducts from "../pages/CompareProducts";
import Contact from "../pages/Contact";
import RequestQuote from "../pages/RequestQuote";
import EnquiryBasket from "../pages/EnquiryBasket";
import Brands from "../pages/Brands";
import FAQ from "../pages/FAQ";
import PrivacyPolicy from "../pages/PrivacyPolicy";
import NotFound from "../pages/NotFound";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />

        <Route path="about" element={<About />} />

        <Route path="products" element={<Products />} />

        <Route
          path="products/:category"
          element={<Category />}
        />

        <Route
          path="products/:category/:subcategory"
          element={<Subcategory />}
        />

        <Route
          path="product/:slug"
          element={<ProductDetails />}
        />

        <Route
          path="compare"
          element={<CompareProducts />}
        />

        <Route path="contact" element={<Contact />} />

        <Route
          path="request-quote"
          element={<RequestQuote />}
        />

        <Route
          path="enquiry-basket"
          element={<EnquiryBasket />}
        />

        <Route path="brands" element={<Brands />} />

        <Route path="faq" element={<FAQ />} />

        <Route
          path="privacy"
          element={<PrivacyPolicy />}
        />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}