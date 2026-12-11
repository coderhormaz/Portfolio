import { bindings, defineConfig, defineWorker } from "cf/config";
import { createWorkersResponseStoreSelfContainedConfig } from "@vinext/cloudflare/cache/config";

const cache = await createWorkersResponseStoreSelfContainedConfig({
  // Must match the Workers Builds-connected Worker name in the dashboard:
  // CI overrides the deployed Worker name, and the DO binding below
  // references its class by this script name (mismatch = API error 10061).
  worker: "portfolio",
  bucket: "hormazdaruwala-portfolio-response-store-cache-bodies",
});

export default defineConfig({
  worker: defineWorker({
    ...cache,
    name: "portfolio",
    domains: ["hormazdaruwala.com", "www.hormazdaruwala.com"],
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-11",
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ...cache.env,
      ASSETS: bindings.assets(),
      IMAGES: bindings.images(),
    },
  }),
});
