import { ethers } from "ethers";
import { DSC_ENGINE_ABI, DSC_TOKEN_ABI } from "../abis/index.js";

let _provider = null;
let _signer   = null;

/**
 * Returns a cached provider connected to RPC_URL.
 */
export function getProvider() {
  if (!_provider) {
    const rpcUrl = process.env.RPC_URL;
    if (!rpcUrl) throw new Error("RPC_URL is not set in environment");
    _provider = new ethers.JsonRpcProvider(rpcUrl);
  }
  return _provider;
}

/**
 * Returns a cached signer (wallet) for write transactions.
 */
export function getSigner() {
  if (!_signer) {
    const privateKey = process.env.PRIVATE_KEY;
    if (!privateKey) throw new Error("PRIVATE_KEY is not set in environment");
    _signer = new ethers.Wallet(privateKey, getProvider());
  }
  return _signer;
}

/**
 * DSCEngine contract — read-only (provider) or read-write (signer).
 */
export function getDSCEngine(withSigner = false) {
  const address = process.env.DSC_ENGINE_ADDRESS;
  if (!address || address === "0x0000000000000000000000000000000000000000") {
    throw new Error("DSC_ENGINE_ADDRESS is not set in environment");
  }
  const runner = withSigner ? getSigner() : getProvider();
  return new ethers.Contract(address, DSC_ENGINE_ABI, runner);
}

/**
 * DSC token contract — read-only (provider) or read-write (signer).
 */
export function getDSCToken(withSigner = false) {
  const address = process.env.DSC_TOKEN_ADDRESS;
  if (!address || address === "0x0000000000000000000000000000000000000000") {
    throw new Error("DSC_TOKEN_ADDRESS is not set in environment");
  }
  const runner = withSigner ? getSigner() : getProvider();
  return new ethers.Contract(address, DSC_TOKEN_ABI, runner);
}

/**
 * Returns a generic ERC20 contract instance for collateral tokens (WETH/WBTC).
 */
export function getERC20(address, abi, withSigner = false) {
  const runner = withSigner ? getSigner() : getProvider();
  return new ethers.Contract(address, abi, runner);
}
