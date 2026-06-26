import React from "react";
import { createRoot } from "react-dom/client";
import { SummerLandingPage } from "./pages/SummerLandingPage/SummerLandingPage";
import "./styles/base.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <SummerLandingPage />
  </React.StrictMode>,
);
