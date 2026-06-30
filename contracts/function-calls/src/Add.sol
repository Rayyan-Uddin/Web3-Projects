// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Add{
  uint256 public result;
    function add(uint256 a, uint256 b) public returns (uint256){
      result = a + b;
        return result;
    }/
}

contract DelegateCall {
  
    uint256 public result; 
    
    address public addContractAddress;

    constructor(address _addAddress) {
        addContractAddress = _addAddress;
    }

    function performAddition(uint256 _a, uint256 _b) public {
        bytes memory data = abi.encodeWithSignature("add(uint256,uint256)", _a, _b);

        (bool success, bytes memory returnData) = addContractAddress.delegatecall(data);


        require(success, "Delegatecall failed");
    }
}


