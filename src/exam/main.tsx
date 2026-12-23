import React from "react";
import { createRoot } from "react-dom/client";
import ExamApp from "./App";
import "./exam.css";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode><ExamApp /></React.StrictMode>
);
