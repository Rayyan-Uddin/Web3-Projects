// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/IERC721Receiver.sol";

contract LowLevelMinter is IERC721Receiver {
    

    function onERC721Received(address, address, uint256, bytes calldata) external pure override returns (bytes4) {
        return IERC721Receiver.onERC721Received.selector;
    }

    
    receive() external payable {}

    function callMint(address _contract) external payable returns(bool) {
        bytes memory data = abi.encodeWithSignature("mint()");
        
        
        (bool ok, ) = _contract.call{value: msg.value}(data);
        require(ok, "Call Failed");


        if (address(this).balance > 0) {
            payable(msg.sender).transfer(address(this).balance);
        }

        return ok;
    }
}