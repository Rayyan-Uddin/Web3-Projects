// scripts/mint.js
const { writeContract, signer, ethers } = require("../utils/provider");

async function main() {
  const recipient = await signer.getAddress(); // mint to ourselves
  const amount    = 1000; // 

  console.log(`Minting ${amount} tokens to ${recipient}...`);

  // Calling a write function returns a transaction object
  const tx = await writeContract.mint(recipient, amount);
  console.log(`Tx sent! Hash: ${tx.hash}`);

  // Wait for 1 block confirmation
  const receipt = await tx.wait(1);
  console.log(`Confirmed in block: ${receipt.blockNumber}`);
}

main().catch(console.error);