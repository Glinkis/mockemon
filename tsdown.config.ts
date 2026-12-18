import { defineConfig } from "tsdown";

const config: unknown = defineConfig({
  entry: ["src/*.ts"],
  format: ["cjs", "esm"],
});

export default config;
