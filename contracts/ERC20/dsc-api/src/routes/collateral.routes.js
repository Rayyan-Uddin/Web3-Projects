import {
  depositCollateral,
  depositCollateralAndMintDsc,
  redeemCollateral,
  redeemCollateralForDsc
} from "../services/dscEngine.service.js";
import { parseContractError, isValidAddress } from "../config/helpers.js";

export async function collateralRoutes(fastify) {

  // POST /collateral/deposit
  fastify.post(
    "/deposit",
    {
      schema: {
        tags:        ["Collateral"],
        summary:     "Deposit collateral",
        description: "Approves the engine and deposits WETH or WBTC as collateral",
        body: {
          type:     "object",
          required: ["tokenAddress", "amount"],
          properties: {
            tokenAddress: {
              type:        "string",
              description: "Collateral token address (WETH or WBTC)"
            },
            amount: {
              type:        "string",
              description: "Amount to deposit in ether units (e.g. '0.5')"
            }
          }
        }
      }
    },
    async (req, reply) => {
      const { tokenAddress, amount } = req.body;
      if (!isValidAddress(tokenAddress))
        return reply.code(400).send({ error: "Invalid token address" });
      if (isNaN(Number(amount)) || Number(amount) <= 0)
        return reply.code(400).send({ error: "Amount must be a positive number" });

      try {
        return await depositCollateral(tokenAddress, amount);
      } catch (err) {
        return reply.code(500).send({ error: parseContractError(err) });
      }
    }
  );

  // POST /collateral/deposit-and-mint
  fastify.post(
    "/deposit-and-mint",
    {
      schema: {
        tags:        ["Collateral"],
        summary:     "Deposit collateral and mint DSC in one transaction",
        description: "Deposits collateral and mints DSC atomically. Ensure health factor stays above 1.",
        body: {
          type:     "object",
          required: ["tokenAddress", "amountCollateral", "amountDscToMint"],
          properties: {
            tokenAddress:    { type: "string", description: "Collateral token address" },
            amountCollateral:{ type: "string", description: "Collateral amount in ether units" },
            amountDscToMint: { type: "string", description: "DSC amount to mint in ether units" }
          }
        }
      }
    },
    async (req, reply) => {
      const { tokenAddress, amountCollateral, amountDscToMint } = req.body;
      if (!isValidAddress(tokenAddress))
        return reply.code(400).send({ error: "Invalid token address" });
      if (isNaN(Number(amountCollateral)) || Number(amountCollateral) <= 0)
        return reply.code(400).send({ error: "amountCollateral must be a positive number" });
      if (isNaN(Number(amountDscToMint)) || Number(amountDscToMint) <= 0)
        return reply.code(400).send({ error: "amountDscToMint must be a positive number" });

      try {
        return await depositCollateralAndMintDsc(tokenAddress, amountCollateral, amountDscToMint);
      } catch (err) {
        return reply.code(500).send({ error: parseContractError(err) });
      }
    }
  );

  // POST /collateral/redeem
  fastify.post(
    "/redeem",
    {
      schema: {
        tags:        ["Collateral"],
        summary:     "Redeem collateral",
        description: "Withdraws collateral back to the caller. Health factor must remain above 1.",
        body: {
          type:     "object",
          required: ["tokenAddress", "amount"],
          properties: {
            tokenAddress: { type: "string", description: "Collateral token address" },
            amount:       { type: "string", description: "Amount to redeem in ether units" }
          }
        }
      }
    },
    async (req, reply) => {
      const { tokenAddress, amount } = req.body;
      if (!isValidAddress(tokenAddress))
        return reply.code(400).send({ error: "Invalid token address" });
      if (isNaN(Number(amount)) || Number(amount) <= 0)
        return reply.code(400).send({ error: "Amount must be a positive number" });

      try {
        return await redeemCollateral(tokenAddress, amount);
      } catch (err) {
        return reply.code(500).send({ error: parseContractError(err) });
      }
    }
  );

  // POST /collateral/redeem-for-dsc
  fastify.post(
    "/redeem-for-dsc",
    {
      schema: {
        tags:        ["Collateral"],
        summary:     "Redeem collateral by burning DSC",
        description: "Burns DSC and withdraws the corresponding collateral atomically",
        body: {
          type:     "object",
          required: ["tokenAddress", "amountCollateral", "amountDscToBurn"],
          properties: {
            tokenAddress:     { type: "string", description: "Collateral token address" },
            amountCollateral: { type: "string", description: "Collateral to redeem in ether units" },
            amountDscToBurn:  { type: "string", description: "DSC to burn in ether units" }
          }
        }
      }
    },
    async (req, reply) => {
      const { tokenAddress, amountCollateral, amountDscToBurn } = req.body;
      if (!isValidAddress(tokenAddress))
        return reply.code(400).send({ error: "Invalid token address" });
      if (isNaN(Number(amountCollateral)) || Number(amountCollateral) <= 0)
        return reply.code(400).send({ error: "amountCollateral must be a positive number" });
      if (isNaN(Number(amountDscToBurn)) || Number(amountDscToBurn) <= 0)
        return reply.code(400).send({ error: "amountDscToBurn must be a positive number" });

      try {
        return await redeemCollateralForDsc(tokenAddress, amountCollateral, amountDscToBurn);
      } catch (err) {
        return reply.code(500).send({ error: parseContractError(err) });
      }
    }
  );
}
