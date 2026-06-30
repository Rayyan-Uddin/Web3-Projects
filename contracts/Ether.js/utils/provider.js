// utils/provider.js
require("dotenv").config();
const { ethers } = require("ethers");

// Provider = read-only connection to the blockchain
const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);

// Signer = provider + private key (can send transactions)
const signer = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

// ABI = the interface — tells ethers what functions exist on the contract
const ABI = [
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
  "function totalSupply() view returns (uint256)",
  "function balanceOf(address) view returns (uint256)",
  "function allowance(address,address) view returns (uint256)",
  "function mint(address to, uint256 amount)",
  "function transfer(address to, uint256 amount) returns (bool)",
  "function approve(address spender, uint256 amount) returns (bool)",
  "function transferFrom(address from, address to, uint256 amount) returns (bool)",
  "function burn(uint256 amount)",
  "event Transfer(address indexed from, address indexed to, uint256 value)",
  "event Mint(address indexed to, uint256 value)",
];

// readContract = no signer needed (just reading data)
const readContract = new ethers.Contract(process.env.CONTRACT_ADDRESS, ABI, provider);

// writeContract = needs signer (sending transactions costs gas)
const writeContract = new ethers.Contract(process.env.CONTRACT_ADDRESS, ABI, signer);

module.exports = { provider, signer, readContract, writeContract, ethers };