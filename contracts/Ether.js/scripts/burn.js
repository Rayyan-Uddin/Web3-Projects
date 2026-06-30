// scripts/burn.js
const { writeContract, readContract, ethers } = require("../utils/provider");

async function main() {
  const decimals = await readContract.decimals();
  const amount   = ethers.parseUnits("10", decimals); // burn 10 tokens

  console.log("Burning 10 tokens...");
  const tx = await writeContract.burn(amount);
  await tx.wait(1);
  console.log("Burned! Total supply is now reduced.");
}

main().catch(console.error);