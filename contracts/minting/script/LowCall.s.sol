//SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "forge-std/Script.sol";
import "@openzeppelin/contracts/token/ERC721/IERC721Receiver.sol";
import "../src/LowCall.sol";

contract DeployMinter is Script {

    function onERC721Received(address, address, uint256, bytes calldata) external pure returns (bytes4) {
    return IERC721Receiver.onERC721Received.selector; // This equals 0x150b7a02
}

    function run() external {
        vm.startBroadcast(vm.envUint("PRIVATE_KEY"));
        new LowLevelMinter();
        vm.stopBroadcast();
    }
}
// 0xaee7aAA73939a15C478AdB52F7200123A9A62dC9