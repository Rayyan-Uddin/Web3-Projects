import {
  mintDsc,
  burnDsc,
  getDscTokenInfo,
  getDscAllowance
} from "../services/dscEngine.service.js";
import { parseContractError, isValidAddress } from "../config/helpers.js";

export async function dscTokenRoutes(fastify) {

  // GET /dsc/info
  fastify.get(
    "/info",
    {
      schema: {
        tags:        ["DSC Token"],
        summary:     "Get DSC token metadata and optional user balance",
        querystring: {
          type:       "object",
          properties: {
            user: {
              type:        "string",
              description: "Optional wallet address to fetch balance for"
            }
          }
        }
      }
    },
    async (req, reply) => {
      const { user } = req.query;
      if (user && !isValidAddress(user))
        return reply.code(400).send({ error: "Invalid user address" });

      try {
        return await getDscTokenInfo(user || null);
      } catch (err) {
        return reply.code(500).send({ error: parseContractError(err) });
      }
    }
  );

  // GET /dsc/allowance
  fastify.get(
    "/allowance",
    {
      schema: {
        tags:        ["DSC Token"],
        summary:     "Get DSC allowance from owner to spender",
        querystring: {
          type:     "object",
          required: ["owner", "spender"],
          properties: {
            owner:   { type: "string", description: "Token owner address" },
            spender: { type: "string", description: "Approved spender address" }
          }
        }
      }
    },
    async (req, reply) => {
      const { owner, spender } = req.query;
      if (!isValidAddress(owner) || !isValidAddress(spender))
        return reply.code(400).send({ error: "Invalid address" });

      try {
        return await getDscAllowance(owner, spender);
      } catch (err) {
        return reply.code(500).send({ error: parseContractError(err) });
      }
    }
  );

  // POST /dsc/mint
  fastify.post(
    "/mint",
    {
      schema: {
        tags:        ["DSC Token"],
        summary:     "Mint DSC stablecoin",
        description: "Mints DSC against existing collateral. Health factor must stay above 1.",
        body: {
          type:     "object",
          required: ["amount"],
          properties: {
            amount: {
              type:        "string",
              description: "Amount of DSC to mint in ether units (e.g. '100')"
            }
          }
        }
      }
    },
    async (req, reply) => {
      const { amount } = req.body;
      if (isNaN(Number(amount)) || Number(amount) <= 0)
        return reply.code(400).send({ error: "Amount must be a positive number" });

      try {
        return await mintDsc(amount);
      } catch (err) {
        return reply.code(500).send({ error: parseContractError(err) });
      }
    }
  );

  // POST /dsc/burn
  fastify.post(
    "/burn",
    {
      schema: {
        tags:        ["DSC Token"],
        summary:     "Burn DSC stablecoin",
        description: "Burns DSC to reduce debt. Approves engine then calls burnDsc.",
        body: {
          type:     "object",
          required: ["amount"],
          properties: {
            amount: {
              type:        "string",
              description: "Amount of DSC to burn in ether units (e.g. '50')"
            }
          }
        }
      }
    },
    async (req, reply) => {
      const { amount } = req.body;
      if (isNaN(Number(amount)) || Number(amount) <= 0)
        return reply.code(400).send({ error: "Amount must be a positive number" });

      try {
        return await burnDsc(amount);
      } catch (err) {
        return reply.code(500).send({ error: parseContractError(err) });
      }
    }
  );
}
