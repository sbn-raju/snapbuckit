import { defineConfig } from "tsup";

export default defineConfig({
  // Two separate entries, so the AWS SDK never reaches a browser bundle.
  entry: {
    index: "src/client/index.ts",
    server: "src/server/index.ts"
  },

  format: ["esm", "cjs"],

  sourcemap: true,
  clean: true,
  splitting: false,
  dts: true
});
