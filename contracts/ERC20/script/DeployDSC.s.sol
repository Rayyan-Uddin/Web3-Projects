// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.19;

import { Script } from "forge-std/Script.sol";
import { HelperConfig } from "./HelperConfig.s.sol";
import { DecentralizedStableCoin } from "../src/DecentralizedStableCoin.sol";
import { DSCEngine } from "../src/DSCEngine.sol";
import { ERC1967Proxy } from "@openzeppelin/contracts/proxy/ERC1967/ERC1967Proxy.sol";

contract DeployDSC is Script {
    address[] public tokenAddresses;
    address[] public priceFeedAddresses;

    function run()
        external
        returns (
            DecentralizedStableCoin dscProxy,
            DSCEngine engineProxy,
            HelperConfig helperConfig
        )
    {
        helperConfig = new HelperConfig();

        (
            address wethUsdPriceFeed,
            address wbtcUsdPriceFeed,
            address weth,
            address wbtc,
            uint256 deployerKey
        ) = helperConfig.activeNetworkConfig();

        tokenAddresses = [weth, wbtc];
        priceFeedAddresses = [wethUsdPriceFeed, wbtcUsdPriceFeed];

        vm.startBroadcast(deployerKey);

    
        DecentralizedStableCoin dscImpl = new DecentralizedStableCoin();

    
        bytes memory dscInitData = abi.encodeWithSelector(
            DecentralizedStableCoin.initialize.selector
        );
        ERC1967Proxy dscProxyContract = new ERC1967Proxy(address(dscImpl), dscInitData);
        dscProxy = DecentralizedStableCoin(address(dscProxyContract));

       
        DSCEngine engineImpl = new DSCEngine();

    
        bytes memory engineInitData = abi.encodeWithSelector(
            DSCEngine.initialize.selector,
            tokenAddresses,
            priceFeedAddresses,
            address(dscProxy)
        );
        ERC1967Proxy engineProxyContract = new ERC1967Proxy(address(engineImpl), engineInitData);
        engineProxy = DSCEngine(address(engineProxyContract));

    
        dscProxy.transferOwnership(address(engineProxy));

        vm.stopBroadcast();
    }
}