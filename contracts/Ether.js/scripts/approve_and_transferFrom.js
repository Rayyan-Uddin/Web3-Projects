// scripts/approve_and_transferFrom.js
// This shows the approve → transferFrom flow used by DEXes and DeFi protocols
const { writeContract, readContract, signer, ethers } = require("../utils/provider");

async function main() {
  const SPENDER  = "0xb0ddA55D2Db5bc894993E2218b6C23D84ADc0467"; // address allowed to spend on your behalf
  const decimals = await readContract.decimals();
  const amount   = ethers.parseUnits("100", decimals);

  // Step 1: Approve the spender
  console.log("Approving spender...");
  const approveTx = await writeContract.approve(SPENDER, amount);
  await approveTx.wait(1);
  console.log("Approved!");

  // Check allowance
  const myAddress = await signer.getAddress();
  const allowed   = await readContract.allowance(myAddress, SPENDER);
  console.log(`Allowance set: ${ethers.formatUnits(allowed, decimals)} tokens`);

  // Step 2: Spender calls transferFrom (would run from spender's wallet in reality)
  // Shown here for demo — normally the SPENDER's script would do this
  // const tx = await writeContract.transferFrom(myAddress, "0xDestination", amount);
  // await tx.wait(1);
}

main().catch(console.error);