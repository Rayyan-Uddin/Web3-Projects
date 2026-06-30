import { liquidate }                          from "../services/dscEngine.service.js";
import { getHealthFactor }                     from "../services/dscEngine.service.js";
import { parseContractError, isValidAddress }  from "../config/helpers.js";

export async function liquidationRoutes(fastify) {

  // GET /liquidation/check/:address
  fastify.get(
    "/check/:address",
    {
      schema: {
        tags:        ["Liquidation"],
        summary:     "Check if a user is liquidatable",
        description: "Returns health factor and whether the position can be liquidated",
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
        const hfData = await getHealthFactor(address);
        return {
          ...hfData,
          message: hfData.isLiquidatable
            ? "⚠️  Position is under-collateralised and can be liquidated"
            : "✅  Position is healthy"
        };
      } catch (err) {
        return reply.code(500).send({ error: parseContractError(err) });
      }
    }
  );

  // POST /liquidation/liquidate
  fastify.post(
    "/liquidate",
    {
      schema: {
        tags:        ["Liquidation"],
        summary:     "Liquidate an under-collateralised position",
        description: [
          "Caller must hold enough DSC to cover the debt.",
          "The engine approves will be handled automatically.",
          "Caller receives the collateral + 10% liquidation bonus."
        ].join(" "),
        body: {
          type:     "object",
          required: ["collateralAddress", "userAddress", "debtToCover"],
          properties: {
            collateralAddress: {
              type:        "string",
              description: "Address of the collateral token (WETH or WBTC)"
            },
            userAddress: {
              type:        "string",
              description: "Address of the user to liquidate"
            },
            debtToCover: {
              type:        "string",
              description: "Amount of DSC debt to cover in ether units (e.g. '50')"
            }
          }
        }
      }
    },
    async (req, reply) => {
      const { collateralAddress, userAddress, debtToCover } = req.body;

      if (!isValidAddress(collateralAddress))
        return reply.code(400).send({ error: "Invalid collateral address" });
      if (!isValidAddress(userAddress))
        return reply.code(400).send({ error: "Invalid user address" });
      if (isNaN(Number(debtToCover)) || Number(debtToCover) <= 0)
        return reply.code(400).send({ error: "debtToCover must be a positive number" });

      try {
        return await liquidate(collateralAddress, userAddress, debtToCover);
      } catch (err) {
        return reply.code(500).send({ error: parseContractError(err) });
      }
    }
  );
}
