import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";

import {
  AuthProvider,
} from "./context/AuthContext";

import {
  EnquiryProvider,
} from "./context/EnquiryContext";

import {
  CompareProvider,
} from "./context/CompareContext";

import "./styles/global.css";
import "./styles/responsive.css";
import "./styles/admin.css";

createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <EnquiryProvider>
          <CompareProvider>
            <App />
          </CompareProvider>
        </EnquiryProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);