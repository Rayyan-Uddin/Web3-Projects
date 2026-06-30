// scripts/transfer.js
const { writeContract, readContract, signer, ethers } = require("../utils/provider");

async function main() {
  const RECIPIENT = "0xRecipientAddressHere"; // ← replace with a real address
  const decimals  = await readContract.decimals();

  // parseUnits converts "50" → 50000000000000000000n (18 decimal big number)
  const amount = ethers.parseUnits("50", decimals);

  console.log(`Transferring 50 tokens to ${RECIPIENT}...`);
  const tx = await writeContract.transfer(RECIPIENT, amount);
  console.log(`Tx Hash: ${tx.hash}`);

  const receipt = await tx.wait(1);
  console.log(`Done! Gas used: ${receipt.gasUsed.toString()}`);
}

main().catch(console.error);