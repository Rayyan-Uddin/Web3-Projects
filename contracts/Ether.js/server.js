require("dotenv").config();
const Fastify = require("fastify");
const { ethers } = require("ethers");

const app  = Fastify({ logger: true }); // logger shows requests in terminal
const PORT = 3000;

// Connect to Sepolia
const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);


app.get("/balance/:address", async (req, reply) => {
  try {
    const { address } = req.params;

    // Validate the address
    if (!ethers.isAddress(address)) {
      return reply.status(400).send({
        success: false,
        error: "Invalid Ethereum address",
      });
    }

    // Get ETH balance from blockchain
    const rawBalance = await provider.getBalance(address);

    // Convert from wei to ETH
    const ethBalance = ethers.formatEther(rawBalance);

    return reply.send({
      success: true,
      wallet:  address,
      balance: ethBalance,
      unit:    "ETH",
      network: "Sepolia Testnet",
    });

  } catch (err) {
    return reply.status(500).send({
      success: false,
      error: err.message,
    });
  }
});

// Health check
app.get("/", async (req, reply) => {
  return reply.send({ status: "API TO CHECK BALANCE" });
});

// Start server
app.listen({ port: PORT }, (err) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
});