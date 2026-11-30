import type { NextConfig } from "next";

const config: NextConfig = {
  agentRules: false,
  distDir: process.env.BBT_DEMO_MODE === "1" ? ".next-demo" : ".next",
  serverExternalPackages: ["@electric-sql/pglite", "firebase-admin"],
};

export default config;
