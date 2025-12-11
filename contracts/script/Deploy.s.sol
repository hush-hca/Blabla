// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Script, console} from "forge-std/Script.sol";
import {BlaToken} from "../src/BlaToken.sol";

contract DeployScript is Script {
    function run() external {
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");
        address deployer = vm.addr(deployerPrivateKey);
        
        vm.startBroadcast(deployerPrivateKey);
        
        // Initial supply: 1 billion tokens (1e9 * 1e18)
        uint256 initialSupply = 1_000_000_000 * 1e18;
        
        // Message transmission cost: 1 token (1e18)
        uint256 messageCost = 1e18;
        
        // Reward pool percentage: 50% (5000 basis points)
        uint256 rewardPoolPercentage = 5000;
        
        BlaToken token = new BlaToken(
            deployer,
            initialSupply,
            messageCost,
            rewardPoolPercentage
        );
        
        vm.stopBroadcast();
        
        console.log("BlaToken deployed at:", address(token));
        console.log("Deployer:", deployer);
    }
}

