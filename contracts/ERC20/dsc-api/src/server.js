import "dotenv/config";
import Fastify          from "fastify";
import cors             from "@fastify/cors";
import { swaggerPlugin }      from "./plugins/swagger.js";
import { accountRoutes }      from "./routes/account.routes.js";
import { collateralRoutes }   from "./routes/collateral.routes.js";
import { dscTokenRoutes }     from "./routes/dscToken.routes.js";
import { liquidationRoutes }  from "./routes/liquidation.routes.js";
import { protocolRoutes }     from "./routes/protocol.routes.js";

const fastify = Fastify({
  logger: {
    transport: {
      target:  "pino-pretty",
      options: { colorize: true, translateTime: "SYS:standard", ignore: "pid,hostname" }
    }
  }
});


await fastify.register(cors, { origin: "*" });
await fastify.register(swaggerPlugin);


fastify.get("/", {
  schema: {
    hide: true
  }
}, async () => ({
  status:  "ok",
  service: "DSC Protocol API",
  version: "1.0.0",
  docs:    "/docs"
}));

fastify.get("/health", {
  schema: { hide: true }
}, async () => ({ status: "ok", timestamp: new Date().toISOString() }));


fastify.register(accountRoutes,     { prefix: "/account"     });
fastify.register(collateralRoutes,  { prefix: "/collateral"  });
fastify.register(dscTokenRoutes,    { prefix: "/dsc"         });
fastify.register(liquidationRoutes, { prefix: "/liquidation" });
fastify.register(protocolRoutes,    { prefix: "/protocol"    });


fastify.setErrorHandler((error, _req, reply) => {
  fastify.log.error(error);
  reply.code(error.statusCode ?? 500).send({
    error:   error.message ?? "Internal Server Error",
    code:    error.code    ?? "INTERNAL_ERROR"
  });
});


const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || "0.0.0.0";

try {
  await fastify.listen({ port: PORT, host: HOST });
  fastify.log.info(`📄 Swagger UI  → http://localhost:${PORT}/docs`);
  fastify.log.info(`🔗 RPC         → ${process.env.RPC_URL}`);
  fastify.log.info(`🏦 DSCEngine   → ${process.env.DSC_ENGINE_ADDRESS}`);
  fastify.log.info(`💲 DSC Token   → ${process.env.DSC_TOKEN_ADDRESS}`);
} catch (err) {
  fastify.log.error(err);
  process.exit(1);
}
