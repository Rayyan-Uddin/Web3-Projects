// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.19;

import { Script } from "forge-std/Script.sol";
import { DSCEngineV2 } from "../src/DSCEngineV2.sol";

contract UpgradeDSCEngine is Script {
    // Your existing proxy address from V1 deployment
    address constant ENGINE_PROXY = 0x747758346959099DC0F12434108b585d197924fb;

    // Address that will receive all transaction fees
    address constant FEE_RECIPIENT = 0x17e39b93830a1d83E2778eBDb463A95c436846f9;

    // 0.0001 ETH per transaction
    uint256 constant TRANSACTION_FEE = 0.0001 ether;

    function run() external {
        uint256 deployerKey = vm.envUint("PRIVATE_KEY");
        vm.startBroadcast(deployerKey);

        // 1. Deploy new V2 implementation
        DSCEngineV2 newImpl = new DSCEngineV2();

        // 2. Upgrade proxy to V2 AND call initializeV2 in one transaction
        bytes memory initData = abi.encodeWithSelector(
            DSCEngineV2.initializeV2.selector,
            FEE_RECIPIENT,
            TRANSACTION_FEE
        );
        DSCEngineV2(ENGINE_PROXY).upgradeToAndCall(address(newImpl), initData);

        vm.stopBroadcast();
    }
}