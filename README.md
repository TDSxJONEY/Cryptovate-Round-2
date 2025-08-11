# TrueChainScore - A Transparent On-Chain Credit Score

**A Submission for the CryptoVate Hackathon by Joney.**

---

## 1. The Problem: DeFi's Trust Gap

The decentralized financial (DeFi) ecosystem is limited by its reliance on over-collateralization. This "trust-minimized" model creates significant capital inefficiency, locks up capital, and excludes users who lack substantial assets to pledge. There is no standard, reliable way to gauge the trustworthiness or reputation of a pseudonymous blockchain address.

## 2. Our Solution: TrueChainScore

**TrueChainScore** is a decentralized protocol that analyzes an address's on-chain behavior to generate a transparent, non-transferable **crypto credit score**. This score is minted as a Soul-Bound Token (SBT), creating a persistent, verifiable on-chain reputation.

This bridges the trust gap, enabling a more nuanced financial system where on-chain actions translate directly into trustworthiness, paving the way for capital-efficient applications like under-collateralized lending.

## 3. How It Works: The Scoring Model

The score (ranging from 300-850) is calculated using a transparent, multi-factor model designed to reflect genuine on-chain behavior.

**Formula:** `Score = α (History) + β (DeFi Health) - γ (Risk)`

-   **α: Historical Consistency:** Rewards wallet age, transaction count, and consistent activity.
-   **β: DeFi Health:** Measures responsible DeFi interaction, such as loan repayments and staking behavior, while penalizing liquidations.
-   **γ: Risk Exposure:** Penalizes interaction with known malicious contracts and patterns of risky behavior.

## 4. System Architecture

The architecture is designed for efficiency and decentralization.

1.  **Data Indexing (The Graph):** On-chain data from Polygon is indexed for efficient querying.
2.  **Off-Chain Scoring Engine (Node.js/Python):** A secure, off-chain script runs periodically. It fetches data from the subgraph, calculates the TrueChainScore for addresses, and calls the smart contract to update the score.
3.  **Smart Contract (Solidity):** A Soul-Bound Token (SBT) contract on Polygon. It stores the score for each address and has a permissioned `updateScore` function that can only be called by the trusted scoring engine.
4.  **DApp Frontend (React):** A simple frontend allows users to connect their wallet and view their score.

## 5. Hackathon Proof-of-Concept

This repository contains a simplified proof-of-concept:

-   **`contracts/TrueChainScoreSBT.sol`**: A basic SBT contract to hold the score.
-   **`scripts/calculateScore.js`**: A script that simulates the scoring logic with mocked data.

### How to Run the Demo

1.  **Prerequisites:** Node.js installed.
2.  **Run the Scoring Script:** Open your terminal and run the following command:
    ```bash
    node scripts/calculateScore.js
    ```
3.  **Observe the Output:** The script will simulate calculating a score for a sample wallet address and print the result, demonstrating the core logic of the scoring engine.

## 6. Next Steps & Roadmap

1.  **Phase 1 (Core Protocol):** Refine and backtest the scoring algorithm on historical data. Audit the SBT smart contract.
2.  **Phase 2 (Testnet MVP):** Deploy the full system (subgraph, contract, DApp) to the Polygon Mumbai testnet for public testing and feedback.
3.  **Phase 3 (Mainnet & Integration):** Launch on Polygon mainnet and seek a pilot integration with a DeFi protocol to prove the score's utility in a live environment.

---