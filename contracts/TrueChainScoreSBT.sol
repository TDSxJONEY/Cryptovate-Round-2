// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title TrueChainScoreSBT
 * @author Joney
 * @notice This contract represents a user's on-chain reputation score as a
 * non-transferable Soul-Bound Token (SBT). The score can only be updated
 * by the trusted owner (the off-chain scoring engine).
 */
contract TrueChainScoreSBT is ERC721, Ownable {
    // Mapping from a user's address to their score (e.g., 300-850)
    mapping(address => uint256) public scores;

    // Mapping from a token ID to the address it represents
    mapping(uint256 => address) private _tokenAddresses;

    // Counter for token IDs
    uint256 private _nextTokenId;

    constructor() ERC721("TrueChainScore", "TCS") Ownable(msg.sender) {}

    /**
     * @notice Mints a new score SBT for a user or updates an existing one.
     * @dev This function is permissioned and can only be called by the contract owner.
     * It first checks if the user already has a token. If not, it mints a new one.
     * Then, it updates the score.
     * @param user The address of the user whose score is being updated.
     * @param score The new score to assign.
     */
    function setScore(address user, uint256 score) external onlyOwner {
        require(score >= 300 && score <= 850, "Score must be between 300 and 850");

        // Check if the user already has a token by checking their balance
        if (balanceOf(user) == 0) {
            _mintSBT(user);
        }

        scores[user] = score;
    }

    /**
     * @notice Internal function to mint a new SBT for a user.
     * @param user The address of the user to receive the SBT.
     */
    function _mintSBT(address user) private {
        uint256 tokenId = _nextTokenId++;
        _safeMint(user, tokenId);
        _tokenAddresses[tokenId] = user;
    }

    /**
     * @notice Overrides the default transfer functions to make the token non-transferable.
     * @dev This is the core mechanism that makes the token "Soul-Bound".
     */
    function _beforeTokenTransfer(address from, address to, uint256 firstTokenId, uint256 batchSize)
        internal
        override
    {
        require(from == address(0), "SBT: This token is not transferable");
        super._beforeTokenTransfer(from, to, firstTokenId, batchSize);
    }
}