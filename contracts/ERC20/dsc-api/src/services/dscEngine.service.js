import { ethers }         from "ethers";
import { getDSCEngine, getDSCToken, getERC20 } from "../config/blockchain.js";
import { ERC20_ABI }       from "../abis/index.js";
import {
  formatWei,
  parseWei,
  serializeReceipt,
  parseContractError
} from "../config/helpers.js";

// ─────────────────────────────────────────────────────────────────────────────
// READ  — Account / Health
// ─────────────────────────────────────────────────────────────────────────────

export async function getAccountInfo(userAddress) {
  const engine = getDSCEngine();
  const [totalDscMinted, collateralValueInUsd] = await engine.getAccountInformation(userAddress);
  return {
    user:                 userAddress,
    totalDscMinted:       formatWei(totalDscMinted),
    totalDscMintedRaw:    totalDscMinted.toString(),
    collateralValueInUsd: formatWei(collateralValueInUsd),
    collateralValueInUsdRaw: collateralValueInUsd.toString()
  };
}

export async function getHealthFactor(userAddress) {
  const engine = getDSCEngine();
  const hf = await engine.getHealthFactor(userAddress);
  const MIN_HF = ethers.parseEther("1");

  return {
    user:              userAddress,
    healthFactor:      formatWei(hf),
    healthFactorRaw:   hf.toString(),
    isSolvent:         hf >= MIN_HF,
    isLiquidatable:    hf < MIN_HF
  };
}

export async function getCollateralValue(userAddress) {
  const engine = getDSCEngine();
  const value = await engine.getAccountCollateralValue(userAddress);
  return {
    user:                    userAddress,
    totalCollateralValueInUsd:    formatWei(value),
    totalCollateralValueInUsdRaw: value.toString()
  };
}

export async function getCollateralBalance(userAddress, tokenAddress) {
  const engine  = getDSCEngine();
  const balance = await engine.getCollateralBalanceOfUser(userAddress, tokenAddress);
  return {
    user:       userAddress,
    token:      tokenAddress,
    balance:    formatWei(balance),
    balanceRaw: balance.toString()
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// READ  — Oracle / Price
// ─────────────────────────────────────────────────────────────────────────────

export async function getUsdValue(tokenAddress, amount) {
  const engine = getDSCEngine();
  const amountWei = parseWei(amount);
  const value     = await engine.getUsdValue(tokenAddress, amountWei);
  return {
    token:          tokenAddress,
    amount:         amount.toString(),
    usdValue:       formatWei(value),
    usdValueRaw:    value.toString()
  };
}

export async function getTokenAmountFromUsd(tokenAddress, usdAmount) {
  const engine    = getDSCEngine();
  const usdWei    = parseWei(usdAmount);
  const tokenAmt  = await engine.getTokenAmountFromUsd(tokenAddress, usdWei);
  return {
    token:           tokenAddress,
    usdAmount:       usdAmount.toString(),
    tokenAmount:     formatWei(tokenAmt),
    tokenAmountRaw:  tokenAmt.toString()
  };
}

export async function calculateHealthFactor(totalDscMinted, collateralValueInUsd) {
  const engine = getDSCEngine();
  const hf     = await engine.calculateHealthFactor(
    parseWei(totalDscMinted),
    parseWei(collateralValueInUsd)
  );
  return {
    totalDscMinted,
    collateralValueInUsd,
    healthFactor:    formatWei(hf),
    healthFactorRaw: hf.toString()
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// READ  — Protocol Config
// ─────────────────────────────────────────────────────────────────────────────

export async function getProtocolConfig() {
  const engine = getDSCEngine();
  const [
    liquidationThreshold,
    liquidationBonus,
    liquidationPrecision,
    minHealthFactor,
    precision,
    additionalFeedPrecision,
    collateralTokens,
    dscAddress
  ] = await Promise.all([
    engine.getLiquidationThreshold(),
    engine.getLiquidationBonus(),
    engine.getLiquidationPrecision(),
    engine.getMinHealthFactor(),
    engine.getPrecision(),
    engine.getAdditionalFeedPrecision(),
    engine.getCollateralTokens(),
    engine.getDsc()
  ]);

  return {
    liquidationThreshold:     liquidationThreshold.toString(),
    liquidationBonus:         liquidationBonus.toString(),
    liquidationPrecision:     liquidationPrecision.toString(),
    minHealthFactor:          formatWei(minHealthFactor),
    precision:                precision.toString(),
    additionalFeedPrecision:  additionalFeedPrecision.toString(),
    collateralTokens,
    dscTokenAddress:          dscAddress
  };
}

export async function getCollateralTokens() {
  const engine = getDSCEngine();
  const tokens = await engine.getCollateralTokens();
  return { collateralTokens: tokens };
}

export async function getPriceFeed(tokenAddress) {
  const engine    = getDSCEngine();
  const priceFeed = await engine.getCollateralTokenPriceFeed(tokenAddress);
  return { token: tokenAddress, priceFeedAddress: priceFeed };
}

// ─────────────────────────────────────────────────────────────────────────────
// WRITE — Collateral
// ─────────────────────────────────────────────────────────────────────────────

export async function depositCollateral(tokenAddress, amount) {
  const engine        = getDSCEngine(true);
  const collateral    = getERC20(tokenAddress, ERC20_ABI, true);
  const amountWei     = parseWei(amount);
  const engineAddress = process.env.DSC_ENGINE_ADDRESS;

  // Step 1 — approve
  const approveTx = await collateral.approve(engineAddress, amountWei);
  await approveTx.wait();

  // Step 2 — deposit
  const tx      = await engine.depositCollateral(tokenAddress, amountWei);
  const receipt = await tx.wait();

  return {
    message: "Collateral deposited successfully",
    token:   tokenAddress,
    amount,
    ...serializeReceipt(tx, receipt)
  };
}

export async function depositCollateralAndMintDsc(tokenAddress, amountCollateral, amountDscToMint) {
  const engine        = getDSCEngine(true);
  const collateral    = getERC20(tokenAddress, ERC20_ABI, true);
  const collateralWei = parseWei(amountCollateral);
  const dscWei        = parseWei(amountDscToMint);
  const engineAddress = process.env.DSC_ENGINE_ADDRESS;

  // Approve collateral spend
  const approveTx = await collateral.approve(engineAddress, collateralWei);
  await approveTx.wait();

  const tx      = await engine.depositCollateralAndMintDsc(tokenAddress, collateralWei, dscWei);
  const receipt = await tx.wait();

  return {
    message:          "Collateral deposited and DSC minted successfully",
    token:            tokenAddress,
    amountCollateral,
    amountDscMinted:  amountDscToMint,
    ...serializeReceipt(tx, receipt)
  };
}

export async function redeemCollateral(tokenAddress, amount) {
  const engine    = getDSCEngine(true);
  const amountWei = parseWei(amount);
  const tx        = await engine.redeemCollateral(tokenAddress, amountWei);
  const receipt   = await tx.wait();

  return {
    message: "Collateral redeemed successfully",
    token:   tokenAddress,
    amount,
    ...serializeReceipt(tx, receipt)
  };
}

export async function redeemCollateralForDsc(tokenAddress, amountCollateral, amountDscToBurn) {
  const engine        = getDSCEngine(true);
  const dscToken      = getDSCToken(true);
  const collateralWei = parseWei(amountCollateral);
  const dscWei        = parseWei(amountDscToBurn);
  const engineAddress = process.env.DSC_ENGINE_ADDRESS;

  // Approve DSC transfer so engine can burn
  const approveTx = await dscToken.approve(engineAddress, dscWei);
  await approveTx.wait();

  const tx      = await engine.redeemCollateralForDsc(tokenAddress, collateralWei, dscWei);
  const receipt = await tx.wait();

  return {
    message:          "Collateral redeemed and DSC burned successfully",
    token:            tokenAddress,
    amountCollateral,
    amountDscBurned:  amountDscToBurn,
    ...serializeReceipt(tx, receipt)
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// WRITE — DSC Token
// ─────────────────────────────────────────────────────────────────────────────

export async function mintDsc(amount) {
  const engine    = getDSCEngine(true);
  const amountWei = parseWei(amount);
  const tx        = await engine.mintDsc(amountWei);
  const receipt   = await tx.wait();

  return {
    message: "DSC minted successfully",
    amount,
    ...serializeReceipt(tx, receipt)
  };
}

export async function burnDsc(amount) {
  const engine        = getDSCEngine(true);
  const dscToken      = getDSCToken(true);
  const amountWei     = parseWei(amount);
  const engineAddress = process.env.DSC_ENGINE_ADDRESS;

  // Approve engine to pull DSC from signer wallet
  const approveTx = await dscToken.approve(engineAddress, amountWei);
  await approveTx.wait();

  const tx      = await engine.burnDsc(amountWei);
  const receipt = await tx.wait();

  return {
    message: "DSC burned successfully",
    amount,
    ...serializeReceipt(tx, receipt)
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// WRITE — Liquidation
// ─────────────────────────────────────────────────────────────────────────────

export async function liquidate(collateralAddress, userAddress, debtToCover) {
  const engine        = getDSCEngine(true);
  const dscToken      = getDSCToken(true);
  const debtWei       = parseWei(debtToCover);
  const engineAddress = process.env.DSC_ENGINE_ADDRESS;

  // Liquidator must approve DSC spend equal to debt covered
  const approveTx = await dscToken.approve(engineAddress, debtWei);
  await approveTx.wait();

  const tx      = await engine.liquidate(collateralAddress, userAddress, debtWei);
  const receipt = await tx.wait();

  return {
    message:        "Liquidation executed successfully",
    collateral:     collateralAddress,
    liquidatedUser: userAddress,
    debtCovered:    debtToCover,
    ...serializeReceipt(tx, receipt)
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// READ  — DSC Token
// ─────────────────────────────────────────────────────────────────────────────

export async function getDscTokenInfo(userAddress) {
  const token = getDSCToken();
  const [name, symbol, decimals, totalSupply, balance] = await Promise.all([
    token.name(),
    token.symbol(),
    token.decimals(),
    token.totalSupply(),
    userAddress ? token.balanceOf(userAddress) : Promise.resolve(null)
  ]);

  return {
    name,
    symbol,
    decimals:         Number(decimals),
    totalSupply:      formatWei(totalSupply),
    totalSupplyRaw:   totalSupply.toString(),
    ...(userAddress && {
      userBalance:    formatWei(balance),
      userBalanceRaw: balance.toString(),
      user:           userAddress
    })
  };
}

export async function getDscAllowance(ownerAddress, spenderAddress) {
  const token     = getDSCToken();
  const allowance = await token.allowance(ownerAddress, spenderAddress);
  return {
    owner:         ownerAddress,
    spender:       spenderAddress,
    allowance:     formatWei(allowance),
    allowanceRaw:  allowance.toString()
  };
}
