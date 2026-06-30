import { ethers } from "ethers";

/**
 * Converts a BigInt/bigint wei value to a human-readable string (18 decimals).
 * Returns the original value stringified if conversion fails.
 */
export function formatWei(value) {
  try {
    return ethers.formatEther(value);
  } catch {
    return value.toString();
  }
}

/**
 * Converts a BigInt/bigint value using a given number of decimals.
 */
export function formatUnits(value, decimals = 18) {
  try {
    return ethers.formatUnits(value, decimals);
  } catch {
    return value.toString();
  }
}

/**
 * Parses a human-readable number string to wei (BigInt).
 */
export function parseWei(value) {
  return ethers.parseEther(String(value));
}

/**
 * Serialises a transaction receipt into a clean plain object.
 */
export function serializeReceipt(tx, receipt) {
  return {
    transactionHash: receipt.hash,
    blockNumber:     receipt.blockNumber,
    blockHash:       receipt.blockHash,
    from:            receipt.from,
    to:              receipt.to,
    gasUsed:         receipt.gasUsed.toString(),
    status:          receipt.status === 1 ? "success" : "reverted",
    logs:            receipt.logs.length
  };
}

/**
 * Extracts a friendly message from an ethers contract error.
 */
export function parseContractError(err) {
  // Custom error name (e.g. DSCEngine__BreaksHealthFactor)
  if (err.errorName) return err.errorName;

  // Revert reason string
  if (err.reason)    return err.reason;

  // Encoded revert data — try to parse
  if (err.data) {
    const match = err.message?.match(/reason="([^"]+)"/);
    if (match) return match[1];
  }

  return err.message ?? "Unknown contract error";
}

/**
 * Validates that a string is a valid Ethereum address.
 */
export function isValidAddress(addr) {
  return ethers.isAddress(addr);
}
