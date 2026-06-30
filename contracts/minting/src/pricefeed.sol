// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
// import "@chainlink/contracts/src/v0.8/interfaces/AggregatorV3Interface.sol";
import {AggregatorV3Interface} from "@chainlink/contracts/src/v0.8/shared/interfaces/AggregatorV3Interface.sol";


contract MintingNFT is ERC721, Ownable {
    //VARIABLES
    uint256 public mintCounter;
    
    uint256 public constant USD_PRICE = 10 * 1e18;

    AggregatorV3Interface public immutable i_priceFeed;
    
    //EVENT
    event mintinglog(address indexed minter, uint256 indexed tokenId, uint256 price);

    constructor(address _priceFeed) ERC721("MintingNFT", "MNFT") Ownable(msg.sender) {
        i_priceFeed = AggregatorV3Interface(_priceFeed);
    }

    //FUNCTIONs
   function getLatestPrice() public view returns (uint256) {
        (, int256 price, , , ) = i_priceFeed.latestRoundData();
        // Scale Chainlink's 8-decimal price to 18 decimals
        return uint256(price) * 1e10;
    }

    function getMintPrice() public view returns (uint256) {
        uint256 ethPrice = getLatestPrice();
        // Correctly calculate the required Wei for a $10 mint
        return (USD_PRICE * 1e18) / ethPrice;
    }

    function mint() public payable {
        uint256 requiredEth = getMintPrice();
        require(msg.value >= requiredEth, "Send at least required ETH");

        mintCounter += 1;
        _safeMint(msg.sender, mintCounter);

        if (msg.value > requiredEth) {
            payable(msg.sender).transfer(msg.value - requiredEth);
        }

        emit mintinglog(msg.sender, mintCounter, msg.value);
    }

    function withdraw() public onlyOwner {
        uint256 balance = address(this).balance;
        payable(owner()).transfer(balance);
    }
}


