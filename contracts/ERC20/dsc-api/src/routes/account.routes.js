import {
  getAccountInfo,
  getHealthFactor,
  getCollateralValue,
  getCollateralBalance
} from "../services/dscEngine.service.js";
import { parseContractError, isValidAddress } from "../config/helpers.js";

export async function accountRoutes(fastify) {

  // GET /account/:address
  fastify.get(
    "/:address",
    {
      schema: {
        tags:        ["Account"],
        summary:     "Get full account information",
        description: "Returns total DSC minted and total collateral value in USD for a user",
        params: {
          type:       "object",
          properties: { address: { type: "string", description: "User wallet address" } },
          required:   ["address"]
        },
        response: {
          200: {
            type: "object",
            properties: {
              user:                    { type: "string" },
              totalDscMinted:          { type: "string" },
              totalDscMintedRaw:       { type: "string" },
              collateralValueInUsd:    { type: "string" },
              collateralValueInUsdRaw: { type: "string" }
            }
          }
        }
      }
    },
    async (req, reply) => {
      const { address } = req.params;
      if (!isValidAddress(address))
        return reply.code(400).send({ error: "Invalid Ethereum address" });

      try {
        return await getAccountInfo(address);
      } catch (err) {
        return reply.code(500).send({ error: parseContractError(err) });
      }
    }
  );

  // GET /account/:address/health-factor
  fastify.get(
    "/:address/health-factor",
    {
      schema: {
        tags:        ["Account"],
        summary:     "Get health factor",
        description: "Returns the current health factor. Values below 1e18 are liquidatable",
        params: {
          type:       "object",
          properties: { address: { type: "string" } },
          required:   ["address"]
        },
        response: {
          200: {
            type: "object",
            properties: {
              user:            { type: "string" },
              healthFactor:    { type: "string" },
              healthFactorRaw: { type: "string" },
              isSolvent:       { type: "boolean" },
              isLiquidatable:  { type: "boolean" }
            }
          }
        }
      }
    },
    async (req, reply) => {
      const { address } = req.params;
      if (!isValidAddress(address))
        return reply.code(400).send({ error: "Invalid Ethereum address" });

      try {
        return await getHealthFactor(address);
      } catch (err) {
        return reply.code(500).send({ error: parseContractError(err) });
      }
    }
  );

  // GET /account/:address/collateral-value
  fastify.get(
    "/:address/collateral-value",
    {
      schema: {
        tags:        ["Account"],
        summary:     "Get total collateral value in USD",
        params: {
          type:       "object",
          properties: { address: { type: "string" } },
          required:   ["address"]
        }
      }
    },
    async (req, reply) => {
      const { address } = req.params;
      if (!isValidAddress(address))
        return reply.code(400).send({ error: "Invalid Ethereum address" });

      try {
        return await getCollateralValue(address);
      } catch (err) {
        return reply.code(500).send({ error: parseContractError(err) });
      }
    }
  );

  // GET /account/:address/collateral-balance/:token
  fastify.get(
    "/:address/collateral-balance/:token",
    {
      schema: {
        tags:        ["Account"],
        summary:     "Get collateral balance for a specific token",
        params: {
          type:       "object",
          properties: {
            address: { type: "string", description: "User wallet address" },
            token:   { type: "string", description: "Collateral token address (WETH or WBTC)" }
          },
          required: ["address", "token"]
        }
      }
    },
    async (req, reply) => {
      const { address, token } = req.params;
      if (!isValidAddress(address) || !isValidAddress(token))
        return reply.code(400).send({ error: "Invalid Ethereum address" });

      try {
        return await getCollateralBalance(address, token);
      } catch (err) {
        return reply.code(500).send({ error: parseContractError(err) });
      }
    }
  );
}
