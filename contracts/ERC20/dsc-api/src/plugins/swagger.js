import swagger   from "@fastify/swagger";
import swaggerUi from "@fastify/swagger-ui";

export async function swaggerPlugin(fastify) {
  await fastify.register(swagger, {
    openapi: {
      openapi: "3.0.0",
      info: {
        title:       "DSC Protocol API",
        description: [
          "REST API for interacting with the Decentralized Stablecoin (DSC) protocol.",
          "",
          "## Overview",
          "The protocol allows users to:",
          "- Deposit WETH or WBTC as collateral",
          "- Mint DSC stablecoin against that collateral (max 50% LTV)",
          "- Burn DSC to reduce their debt",
          "- Redeem collateral back",
          "- Liquidate under-collateralised positions",
          "",
          "## Amount Format",
          "All token amounts are in **ether units** (human-readable, e.g. `'1.5'` = 1.5 ETH = 1.5e18 wei).",
          "Raw `*Raw` fields in responses contain the full wei representation.",
          "",
          "## Health Factor",
          "A health factor ≥ 1.0 (1e18 raw) is solvent. Below 1.0 the position is liquidatable."
        ].join("\n"),
        version: "1.0.0"
      },
      tags: [
        { name: "Account",     description: "User account information and health factor" },
        { name: "Collateral",  description: "Deposit and redeem collateral (WETH / WBTC)" },
        { name: "DSC Token",   description: "Mint, burn, and inspect the DSC stablecoin" },
        { name: "Liquidation", description: "Check and execute liquidations" },
        { name: "Protocol",    description: "Protocol constants, price feeds, and oracle queries" }
      ]
    }
  });

  await fastify.register(swaggerUi, {
    routePrefix: "/docs",
    uiConfig: {
      docExpansion:  "list",
      deepLinking:   true,
      tryItOutEnabled: true
    },
    staticCSP: true
  });
}
