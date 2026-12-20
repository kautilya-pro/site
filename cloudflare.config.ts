import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "kautilya-pro-site",
    compatibilityDate: "2026-12-20",
    compatibilityFlags: ["nodejs_compat"],
    env: {
      DB: bindings.d1({
        name: "kautilya-blog-db",
        id: "a9e35687-d7b6-433a-af88-92d86444d2fd",
      }),
    },
  },
});
