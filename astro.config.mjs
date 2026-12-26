import { defineConfig, envField } from "astro/config";

export default defineConfig({
  integrations: [],
  alias: {
    "@src": "/src",
  },
  env: {
    schema: {
      YT_API_KEY: envField.string({
        context: "client",
        access: "public",
        optional: true, // <-- تم التعديل هنا
      }),
    },
  },
  site: "https://me.moadel.eu.org/", // يفضل تحديثه لنطاقك
});
