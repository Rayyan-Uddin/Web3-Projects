// scripts/readInfo.js
// "view" functions don't cost gas — they just read from the chain
const { readContract, signer, ethers } = require("../utils/provider");

async function main() {
  const name        = await readContract.name();
  const symbol      = await readContract.symbol();
  const decimals    = await readContract.decimals();
  const totalSupply = await readContract.totalSupply();

  // formatUnits converts from raw 18-decimal units → human-readable
  const supplyFormatted = ethers.formatUnits(totalSupply, decimals);

  console.log(`Token : ${name} (${symbol})`);
  console.log(`Supply: ${supplyFormatted} ${symbol}`);

  // Check our own balance
  const myAddress = await signer.getAddress();
  const balance   = await readContract.balanceOf(myAddress);
  console.log(`My Balance: ${ethers.formatUnits(balance, decimals)} ${symbol}`);
}

main().catch(console.error);