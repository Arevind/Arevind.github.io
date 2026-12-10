import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "arevind-portfolio",
    compatibilityDate: "2026-12-01",
    domains: ["arevind.com", "www.arevind.com"],
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "none",
    },
  },
});
