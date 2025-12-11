import { createConfig, http, fallback } from "wagmi";
import { base } from "wagmi/chains";
import { farcasterMiniApp } from "@farcaster/miniapp-sdk";
import { getDefaultConfig } from "@rainbow-me/rainbowkit";

// Base RPC endpoints - 10+ endpoints for fallback strategy
const baseRpcEndpoints = [
  "https://mainnet.base.org",
  "https://base-mainnet.g.alchemy.com/v2/demo",
  "https://base.llamarpc.com",
  "https://base-rpc.publicnode.com",
  "https://1rpc.io/base",
  "https://base.meowrpc.com",
  "https://base.drpc.org",
  "https://base.gateway.tenderly.co",
  "https://base-mainnet.public.blastapi.io",
  "https://base.publicnode.com",
  "https://base-mainnet-rpc.allthatnode.com",
  "https://base-rpc.quicknode.com",
];

// Create transports with 2-second timeout and 0 retries (ReviewMe Guideline 3)
const transports = baseRpcEndpoints.map((url) =>
  http(url, { timeout: 2000, retryCount: 0 })
);

// Get default config from RainbowKit
const defaultConfig = getDefaultConfig({
  appName: "Blabla",
  projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || "demo",
  chains: [base],
  transports: {
    [base.id]: fallback(transports),
  },
});

// Create wagmi config with farcasterMiniApp connector as highest priority (ReviewMe Guideline 2)
export const config = createConfig({
  ...defaultConfig,
  connectors: [
    farcasterMiniApp(), // Highest priority connector
    ...defaultConfig.connectors,
  ],
});

