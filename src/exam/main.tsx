import React from "react";
import { createRoot } from "react-dom/client";
import { registerSW } from "virtual:pwa-register";
import ExamApp from "./App";
import "./exam.css";

registerSW({ immediate: true });

createRoot(document.getElementById("root")!).render(
  <React.StrictMode><ExamApp /></React.StrictMode>
);
