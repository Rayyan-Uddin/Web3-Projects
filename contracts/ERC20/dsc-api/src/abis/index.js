export const DSC_ENGINE_ABI = [
  // ── Write Functions ──────────────────────────────────────────────────
  {
    name: "depositCollateral",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [
      { name: "tokenCollateralAddress", type: "address" },
      { name: "amountCollateral",       type: "uint256" }
    ],
    outputs: []
  },
  {
    name: "depositCollateralAndMintDsc",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [
      { name: "tokenCollateralAddress", type: "address" },
      { name: "amountCollateral",       type: "uint256" },
      { name: "amountDscToMint",        type: "uint256" }
    ],
    outputs: []
  },
  {
    name: "mintDsc",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [{ name: "amountDscToMint", type: "uint256" }],
    outputs: []
  },
  {
    name: "burnDsc",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [{ name: "amount", type: "uint256" }],
    outputs: []
  },
  {
    name: "redeemCollateral",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [
      { name: "tokenCollateralAddress", type: "address" },
      { name: "amountCollateral",       type: "uint256" }
    ],
    outputs: []
  },
  {
    name: "redeemCollateralForDsc",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [
      { name: "tokenCollateralAddress", type: "address" },
      { name: "amountCollateral",       type: "uint256" },
      { name: "amountDscToBurn",        type: "uint256" }
    ],
    outputs: []
  },
  {
    name: "liquidate",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [
      { name: "collateral",   type: "address" },
      { name: "user",         type: "address" },
      { name: "debtToCover",  type: "uint256" }
    ],
    outputs: []
  },

  // ── Read Functions ───────────────────────────────────────────────────
  {
    name: "getAccountInformation",
    type: "function",
    stateMutability: "view",
    inputs: [{ name: "user", type: "address" }],
    outputs: [
      { name: "totalDscMinted",       type: "uint256" },
      { name: "collateralValueInUsd", type: "uint256" }
    ]
  },
  {
    name: "getHealthFactor",
    type: "function",
    stateMutability: "view",
    inputs: [{ name: "user", type: "address" }],
    outputs: [{ name: "", type: "uint256" }]
  },
  {
    name: "getAccountCollateralValue",
    type: "function",
    stateMutability: "view",
    inputs: [{ name: "user", type: "address" }],
    outputs: [{ name: "totalCollateralValueInUsd", type: "uint256" }]
  },
  {
    name: "getCollateralBalanceOfUser",
    type: "function",
    stateMutability: "view",
    inputs: [
      { name: "user",  type: "address" },
      { name: "token", type: "address" }
    ],
    outputs: [{ name: "", type: "uint256" }]
  },
  {
    name: "getUsdValue",
    type: "function",
    stateMutability: "view",
    inputs: [
      { name: "token",  type: "address" },
      { name: "amount", type: "uint256" }
    ],
    outputs: [{ name: "", type: "uint256" }]
  },
  {
    name: "getTokenAmountFromUsd",
    type: "function",
    stateMutability: "view",
    inputs: [
      { name: "token",          type: "address" },
      { name: "usdAmountInWei", type: "uint256" }
    ],
    outputs: [{ name: "", type: "uint256" }]
  },
  {
    name: "calculateHealthFactor",
    type: "function",
    stateMutability: "pure",
    inputs: [
      { name: "totalDscMinted",       type: "uint256" },
      { name: "collateralValueInUsd", type: "uint256" }
    ],
    outputs: [{ name: "", type: "uint256" }]
  },
  {
    name: "getCollateralTokens",
    type: "function",
    stateMutability: "view",
    inputs: [],
    outputs: [{ name: "", type: "address[]" }]
  },
  {
    name: "getCollateralTokenPriceFeed",
    type: "function",
    stateMutability: "view",
    inputs: [{ name: "token", type: "address" }],
    outputs: [{ name: "", type: "address" }]
  },
  {
    name: "getDsc",
    type: "function",
    stateMutability: "view",
    inputs: [],
    outputs: [{ name: "", type: "address" }]
  },
  {
    name: "getLiquidationThreshold",
    type: "function",
    stateMutability: "pure",
    inputs: [],
    outputs: [{ name: "", type: "uint256" }]
  },
  {
    name: "getLiquidationBonus",
    type: "function",
    stateMutability: "pure",
    inputs: [],
    outputs: [{ name: "", type: "uint256" }]
  },
  {
    name: "getLiquidationPrecision",
    type: "function",
    stateMutability: "pure",
    inputs: [],
    outputs: [{ name: "", type: "uint256" }]
  },
  {
    name: "getMinHealthFactor",
    type: "function",
    stateMutability: "pure",
    inputs: [],
    outputs: [{ name: "", type: "uint256" }]
  },
  {
    name: "getPrecision",
    type: "function",
    stateMutability: "pure",
    inputs: [],
    outputs: [{ name: "", type: "uint256" }]
  },
  {
    name: "getAdditionalFeedPrecision",
    type: "function",
    stateMutability: "pure",
    inputs: [],
    outputs: [{ name: "", type: "uint256" }]
  },

  // ── Events ───────────────────────────────────────────────────────────
  {
    name: "CollateralDeposited",
    type: "event",
    inputs: [
      { name: "user",   type: "address", indexed: true },
      { name: "token",  type: "address", indexed: true },
      { name: "amount", type: "uint256", indexed: true }
    ]
  },
  {
    name: "CollateralRedeemed",
    type: "event",
    inputs: [
      { name: "redeemFrom", type: "address", indexed: true },
      { name: "redeemTo",   type: "address", indexed: true },
      { name: "token",      type: "address", indexed: false },
      { name: "amount",     type: "uint256", indexed: false }
    ]
  }
];

export const DSC_TOKEN_ABI = [
  {
    name: "mint",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [
      { name: "_to",     type: "address" },
      { name: "_amount", type: "uint256" }
    ],
    outputs: [{ name: "", type: "bool" }]
  },
  {
    name: "burn",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [{ name: "_amount", type: "uint256" }],
    outputs: []
  },
  {
    name: "balanceOf",
    type: "function",
    stateMutability: "view",
    inputs: [{ name: "account", type: "address" }],
    outputs: [{ name: "", type: "uint256" }]
  },
  {
    name: "totalSupply",
    type: "function",
    stateMutability: "view",
    inputs: [],
    outputs: [{ name: "", type: "uint256" }]
  },
  {
    name: "allowance",
    type: "function",
    stateMutability: "view",
    inputs: [
      { name: "owner",   type: "address" },
      { name: "spender", type: "address" }
    ],
    outputs: [{ name: "", type: "uint256" }]
  },
  {
    name: "approve",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [
      { name: "spender", type: "address" },
      { name: "amount",  type: "uint256" }
    ],
    outputs: [{ name: "", type: "bool" }]
  },
  {
    name: "transfer",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [
      { name: "to",     type: "address" },
      { name: "amount", type: "uint256" }
    ],
    outputs: [{ name: "", type: "bool" }]
  },
  {
    name: "transferFrom",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [
      { name: "from",   type: "address" },
      { name: "to",     type: "address" },
      { name: "amount", type: "uint256" }
    ],
    outputs: [{ name: "", type: "bool" }]
  },
  {
    name: "name",
    type: "function",
    stateMutability: "view",
    inputs: [],
    outputs: [{ name: "", type: "string" }]
  },
  {
    name: "symbol",
    type: "function",
    stateMutability: "view",
    inputs: [],
    outputs: [{ name: "", type: "string" }]
  },
  {
    name: "decimals",
    type: "function",
    stateMutability: "view",
    inputs: [],
    outputs: [{ name: "", type: "uint8" }]
  }
];

export const ERC20_ABI = [
  {
    name: "approve",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [
      { name: "spender", type: "address" },
      { name: "amount",  type: "uint256" }
    ],
    outputs: [{ name: "", type: "bool" }]
  },
  {
    name: "allowance",
    type: "function",
    stateMutability: "view",
    inputs: [
      { name: "owner",   type: "address" },
      { name: "spender", type: "address" }
    ],
    outputs: [{ name: "", type: "uint256" }]
  },
  {
    name: "balanceOf",
    type: "function",
    stateMutability: "view",
    inputs: [{ name: "account", type: "address" }],
    outputs: [{ name: "", type: "uint256" }]
  }
];
