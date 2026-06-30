// scripts/listenEvents.js
// ethers.js lets you subscribe to contract events in real-time
const { readContract, ethers } = require("../utils/provider");

console.log("Listening for Transfer and Mint events...\n");

// "on" sets up a persistent listener
readContract.on("Transfer", (from, to, value, event) => {
  const formatted = ethers.formatUnits(value, 18);
  if (from === ethers.ZeroAddress) {
    console.log(`🟢 MINT  → ${to} received ${formatted} tokens`);
  } else if (to === ethers.ZeroAddress) {
    console.log(`🔴 BURN  ← ${from} burned ${formatted} tokens`);
  } else {
    console.log(`🔵 TRANSFER: ${from} → ${to} | ${formatted} tokens`);
  }
});

// Keep the process alive
process.on("SIGINT", () => {
  console.log("\nStopping listener...");
  process.exit();
});