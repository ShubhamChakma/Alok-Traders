import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import AdminLayout from "../layouts/AdminLayout";
import ProtectedRoute from "./ProtectedRoute";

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

import CustomerLogin from "../pages/CustomerLogin";
import CustomerRegister from "../pages/CustomerRegister";
import ForgotPassword from "../pages/ForgotPassword";
import CustomerAccount from "../pages/CustomerAccount";

import AdminLogin from "../pages/admin/Login";
import Dashboard from "../pages/admin/Dashboard";
import ManageProducts from "../pages/admin/ManageProducts";
import AddProduct from "../pages/admin/AddProduct";
import EditProduct from "../pages/admin/EditProduct";
import ManageCategories from "../pages/admin/ManageCategories";
import ManageBrands from "../pages/admin/ManageBrands";
import ManageEnquiries from "../pages/admin/ManageEnquiries";
import ManageBanners from "../pages/admin/ManageBanners";
import Analytics from "../pages/admin/Analytics";
import Settings from "../pages/admin/Settings";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="products" element={<Products />} />
        <Route path="products/:category" element={<Category />} />
        <Route
          path="products/:category/:subcategory"
          element={<Subcategory />}
        />
        <Route path="product/:slug" element={<ProductDetails />} />
        <Route path="compare" element={<CompareProducts />} />
        <Route path="contact" element={<Contact />} />
        <Route path="request-quote" element={<RequestQuote />} />
        <Route path="enquiry-basket" element={<EnquiryBasket />} />
        <Route path="brands" element={<Brands />} />
        <Route path="faq" element={<FAQ />} />
        <Route path="privacy" element={<PrivacyPolicy />} />

        <Route path="login" element={<CustomerLogin />} />
        <Route path="register" element={<CustomerRegister />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route path="account" element={<CustomerAccount defaultTab="overview" />} />
        <Route
          path="account/profile"
          element={<CustomerAccount defaultTab="profile" />}
        />
        <Route
          path="account/enquiries"
          element={<CustomerAccount defaultTab="enquiries" />}
        />

        <Route path="*" element={<NotFound />} />
      </Route>

      <Route path="/admin/login" element={<AdminLogin />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="products" element={<ManageProducts />} />
          <Route path="products/add" element={<AddProduct />} />
          <Route path="products/edit/:id" element={<EditProduct />} />
          <Route path="categories" element={<ManageCategories />} />
          <Route path="brands" element={<ManageBrands />} />
          <Route path="banners" element={<ManageBanners />} />
          <Route path="enquiries" element={<ManageEnquiries />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Route>
    </Routes>
  );
}
