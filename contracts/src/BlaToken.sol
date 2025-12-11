// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title BlaToken
 * @dev ERC-20 token for the Blabla app
 * - Users burn tokens to send messages
 * - Popular messages receive rewards from the reward pool
 */
contract BlaToken is ERC20, ERC20Burnable, Ownable {
    // Reward pool for popular messages
    uint256 public rewardPool;
    
    // Message transmission cost (in wei)
    uint256 public messageTransmissionCost;
    
    // Percentage of burn that goes to reward pool (basis points, e.g., 5000 = 50%)
    uint256 public rewardPoolPercentage;
    
    // Scream mode (Bear Market) - halves the transmission cost
    bool public screamMode;
    
    // Events
    event MessageTransmitted(address indexed user, uint256 burnAmount, uint256 rewardPoolContribution);
    event PopularMessageRewarded(address indexed user, uint256 amount);
    event ScreamModeToggled(bool enabled);
    event RewardPoolDeposited(uint256 amount);
    
    constructor(
        address initialOwner,
        uint256 initialSupply,
        uint256 _messageTransmissionCost,
        uint256 _rewardPoolPercentage
    ) ERC20("Bla Token", "BLA") Ownable(initialOwner) {
        _mint(initialOwner, initialSupply);
        messageTransmissionCost = _messageTransmissionCost;
        rewardPoolPercentage = _rewardPoolPercentage;
        screamMode = false;
    }
    
    /**
     * @dev Burn tokens for message transmission
     * @param amount Amount of tokens to burn
     * @return actualBurnAmount The actual amount burned (after scream mode discount)
     */
    function burnForMessage(uint256 amount) external returns (uint256 actualBurnAmount) {
        // Apply scream mode discount (50% off)
        if (screamMode) {
            actualBurnAmount = amount / 2;
        } else {
            actualBurnAmount = amount;
        }
        
        // Calculate reward pool contribution
        uint256 rewardContribution = (actualBurnAmount * rewardPoolPercentage) / 10000;
        uint256 burnAmount = actualBurnAmount - rewardContribution;
        
        // Burn tokens
        _burn(msg.sender, burnAmount);
        
        // Add to reward pool
        rewardPool += rewardContribution;
        
        emit MessageTransmitted(msg.sender, burnAmount, rewardContribution);
        emit RewardPoolDeposited(rewardContribution);
        
        return actualBurnAmount;
    }
    
    /**
     * @dev Reward a popular message from the reward pool
     * @param recipient Address to receive the reward
     * @param amount Amount of tokens to reward
     */
    function rewardPopularMessage(address recipient, uint256 amount) external onlyOwner {
        require(rewardPool >= amount, "Insufficient reward pool");
        require(recipient != address(0), "Invalid recipient");
        
        rewardPool -= amount;
        _mint(recipient, amount);
        
        emit PopularMessageRewarded(recipient, amount);
    }
    
    /**
     * @dev Toggle scream mode (Bear Market special)
     */
    function toggleScreamMode() external onlyOwner {
        screamMode = !screamMode;
        emit ScreamModeToggled(screamMode);
    }
    
    /**
     * @dev Update message transmission cost
     */
    function setMessageTransmissionCost(uint256 newCost) external onlyOwner {
        messageTransmissionCost = newCost;
    }
    
    /**
     * @dev Update reward pool percentage
     */
    function setRewardPoolPercentage(uint256 newPercentage) external onlyOwner {
        require(newPercentage <= 10000, "Percentage cannot exceed 100%");
        rewardPoolPercentage = newPercentage;
    }
    
    /**
     * @dev Get current message transmission cost (considering scream mode)
     */
    function getCurrentMessageCost() external view returns (uint256) {
        if (screamMode) {
            return messageTransmissionCost / 2;
        }
        return messageTransmissionCost;
    }
}

