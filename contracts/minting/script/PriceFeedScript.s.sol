//SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Script} from "forge-std/Script.sol";
import {MintingNFT} from "../src/pricefeed.sol";
import {console} from "forge-std/Script.sol";

contract DeployMintingNFT is Script {

    address constant SEPOLIA_ETH_USD = 0x694AA1769357215DE4FAC081bf1f309aDC325306;

    function run() external {
        
        uint256 minterPrivateKey = vm.envUint("PRIVATE_KEY");

        vm.startBroadcast(minterPrivateKey);

        MintingNFT nft = new MintingNFT(SEPOLIA_ETH_USD);
        
        console.log("Contract deployed at:", address(nft));

        vm.stopBroadcast();
    }
}



