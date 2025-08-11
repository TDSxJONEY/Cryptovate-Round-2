/**
 * @file calculateScore.js
 * @author Joney
 * @notice This script is a proof-of-concept for the TrueChainScore off-chain scoring engine.
 * It demonstrates how a user's on-chain data could be fetched and processed
 * to calculate a reputation score based on the defined multi-factor model.
 *
 * In a real-world application, the `fetchOnChainData` function would make API calls
 * to an indexing service like The Graph to get real data. For this hackathon demo,
 * we are using mocked data.
 */

console.log("--- TrueChainScore: Off-Chain Scoring Engine (Proof-of-Concept) ---");

// A sample wallet address for demonstration
const SAMPLE_WALLET_ADDRESS = "0xAb5801a7D398351b8bE11C439e05C5B3259aeC9B"; // Vitalik Buterin's address

/**
 * Simulates fetching on-chain data for a given wallet address.
 * In a real application, this would query The Graph or other blockchain indexers.
 * @param {string} address The wallet address to fetch data for.
 * @returns {object} A mock data object representing on-chain activity.
 */
function fetchOnChainData(address) {
    console.log(`\n[1] Fetching mock on-chain data for address: ${address}`);
    // Mock data for demonstration purposes
    return {
        walletAgeDays: 1500,    // Represents a very established wallet
        transactionCount: 8500, // High activity
        defiHealth: {
            repaymentsOnTime: 98, // % of loans repaid on time
            liquidations: 1,      // Number of times liquidated
        },
        riskFactors: {
            interactedWithMaliciousContracts: false,
        }
    };
}

/**
 * Calculates the score based on the fetched on-chain data.
 * This function implements the logic from our presentation.
 * @param {object} data The on-chain data for a user.
 * @returns {number} The calculated score, rounded to the nearest integer.
 */
function calculateScore(data) {
    console.log("[2] Applying the multi-factor scoring algorithm...");

    // --- α: Historical Consistency (40% weight) ---
    // Normalize wallet age (e.g., score increases up to 2 years)
    const ageScore = Math.min(data.walletAgeDays / 730, 1) * 100;
    // Normalize transaction count (log scale to reduce impact of extreme outliers)
    const txnCountScore = Math.log10(data.transactionCount) * 20;
    const historyComponent = (ageScore + txnCountScore) / 2; // Average score for this component

    // --- β: DeFi Health (50% weight) ---
    const repaymentScore = data.defiHealth.repaymentsOnTime;
    // Heavy penalty for liquidations
    const liquidationPenalty = data.defiHealth.liquidations * 25;
    const defiComponent = Math.max(0, repaymentScore - liquidationPenalty);

    // --- γ: Risk Exposure (10% weight) ---
    let riskPenalty = 0;
    if (data.riskFactors.interactedWithMaliciousContracts) {
        riskPenalty = 50; // Significant penalty for interacting with bad actors
    }
    const riskComponent = riskPenalty;

    // --- Final Score Calculation ---
    // Base score of 300, with factors adding up to 550 points on top.
    // Weights are applied to each component's contribution to the total score range.
    const finalScore = 300 +
        (historyComponent * 0.40 * 5.5) + // 40% of the 550 points
        (defiComponent * 0.50 * 5.5) -    // 50% of the 550 points
        (riskComponent * 0.10 * 5.5);     // 10% of the 550 points

    // Ensure the score is within the 300-850 range
    const clampedScore = Math.max(300, Math.min(850, finalScore));

    return Math.round(clampedScore);
}

/**
 * Main function to run the proof-of-concept.
 */
function main() {
    const userData = fetchOnChainData(SAMPLE_WALLET_ADDRESS);
    const score = calculateScore(userData);

    console.log("\n[3] Calculation Complete!");
    console.log("-----------------------------------------");
    console.log(`✅ TrueChainScore for ${SAMPLE_WALLET_ADDRESS}: ${score}`);
    console.log("-----------------------------------------");
    console.log("\nThis score would now be sent to the TrueChainScoreSBT smart contract to be updated on-chain.");
}

// Run the main function
main();