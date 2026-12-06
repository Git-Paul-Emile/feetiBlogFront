import React from "react";
import ReactDOM from "react-dom/client";
import { QueryClientProvider } from "@tanstack/react-query";
import App from "./App";
import { queryClient } from "./lib/queryClient";
import { isAdminSite } from "./router/siteMode";
import "./styles/globals.css";

// L'espace d'administration ne doit jamais être indexé (EX-07). L'en-tête HTTP X-Robots-Tag
// posé par vercel.json reste la protection principale ; cette balise couvre le rendu client.
if (isAdminSite && !import.meta.env.DEV) {
  const robots = document.createElement("meta");
  robots.name = "robots";
  robots.content = "noindex, nofollow";
  document.head.appendChild(robots);
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </React.StrictMode>,
);
