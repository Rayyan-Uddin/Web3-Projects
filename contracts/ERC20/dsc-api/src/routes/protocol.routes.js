import {
  getUsdValue,
  getTokenAmountFromUsd,
  calculateHealthFactor,
  getProtocolConfig,
  getCollateralTokens,
  getPriceFeed
} from "../services/dscEngine.service.js";
import { parseContractError, isValidAddress } from "../config/helpers.js";

export async function protocolRoutes(fastify) {

  // GET /protocol/config
  fastify.get(
    "/config",
    {
      schema: {
        tags:    ["Protocol"],
        summary: "Get all protocol configuration constants",
        description:
          "Returns liquidation threshold, bonus, min health factor, precision values, collateral tokens, and DSC address"
      }
    },
    async (_req, reply) => {
      try {
        return await getProtocolConfig();
      } catch (err) {
        return reply.code(500).send({ error: parseContractError(err) });
      }
    }
  );

  // GET /protocol/collateral-tokens
  fastify.get(
    "/collateral-tokens",
    {
      schema: {
        tags:    ["Protocol"],
        summary: "Get list of allowed collateral tokens"
      }
    },
    async (_req, reply) => {
      try {
        return await getCollateralTokens();
      } catch (err) {
        return reply.code(500).send({ error: parseContractError(err) });
      }
    }
  );

  // GET /protocol/price-feed/:token
  fastify.get(
    "/price-feed/:token",
    {
      schema: {
        tags:    ["Protocol"],
        summary: "Get Chainlink price feed address for a collateral token",
        params: {
          type:       "object",
          properties: { token: { type: "string", description: "Collateral token address" } },
          required:   ["token"]
        }
      }
    },
    async (req, reply) => {
      const { token } = req.params;
      if (!isValidAddress(token))
        return reply.code(400).send({ error: "Invalid token address" });

      try {
        return await getPriceFeed(token);
      } catch (err) {
        return reply.code(500).send({ error: parseContractError(err) });
      }
    }
  );

  // GET /protocol/usd-value?token=&amount=
  fastify.get(
    "/usd-value",
    {
      schema: {
        tags:    ["Protocol"],
        summary: "Get USD value of a token amount (via Chainlink price feed)",
        querystring: {
          type:     "object",
          required: ["token", "amount"],
          properties: {
            token:  { type: "string", description: "Token address (WETH or WBTC)" },
            amount: { type: "string", description: "Amount in ether units" }
          }
        }
      }
    },
    async (req, reply) => {
      const { token, amount } = req.query;
      if (!isValidAddress(token))
        return reply.code(400).send({ error: "Invalid token address" });
      if (isNaN(Number(amount)) || Number(amount) <= 0)
        return reply.code(400).send({ error: "Amount must be a positive number" });

      try {
        return await getUsdValue(token, amount);
      } catch (err) {
        return reply.code(500).send({ error: parseContractError(err) });
      }
    }
  );

  // GET /protocol/token-amount?token=&usdAmount=
  fastify.get(
    "/token-amount",
    {
      schema: {
        tags:    ["Protocol"],
        summary: "Get token amount for a given USD value (via Chainlink price feed)",
        querystring: {
          type:     "object",
          required: ["token", "usdAmount"],
          properties: {
            token:     { type: "string", description: "Token address (WETH or WBTC)" },
            usdAmount: { type: "string", description: "USD amount in ether units (18 decimals)" }
          }
        }
      }
    },
    async (req, reply) => {
      const { token, usdAmount } = req.query;
      if (!isValidAddress(token))
        return reply.code(400).send({ error: "Invalid token address" });
      if (isNaN(Number(usdAmount)) || Number(usdAmount) <= 0)
        return reply.code(400).send({ error: "usdAmount must be a positive number" });

      try {
        return await getTokenAmountFromUsd(token, usdAmount);
      } catch (err) {
        return reply.code(500).send({ error: parseContractError(err) });
      }
    }
  );

  // GET /protocol/health-factor?totalDscMinted=&collateralValueInUsd=
  fastify.get(
    "/health-factor",
    {
      schema: {
        tags:    ["Protocol"],
        summary: "Calculate hypothetical health factor",
        description: "Pure calculation — useful for pre-flight checks before minting or redeeming",
        querystring: {
          type:     "object",
          required: ["totalDscMinted", "collateralValueInUsd"],
          properties: {
            totalDscMinted:       { type: "string", description: "DSC debt in ether units" },
            collateralValueInUsd: { type: "string", description: "Collateral USD value in ether units" }
          }
        }
      }
    },
    async (req, reply) => {
      const { totalDscMinted, collateralValueInUsd } = req.query;
      if (isNaN(Number(totalDscMinted)) || isNaN(Number(collateralValueInUsd)))
        return reply.code(400).send({ error: "Both parameters must be valid numbers" });

      try {
        return await calculateHealthFactor(totalDscMinted, collateralValueInUsd);
      } catch (err) {
        return reply.code(500).send({ error: parseContractError(err) });
      }
    }
  );
}
