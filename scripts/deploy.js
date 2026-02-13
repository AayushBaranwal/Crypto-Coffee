const hre = require("hardhat");

async function main() {
    // Get contract factory
    const Coffee = await hre.ethers.getContractFactory("chai");

    // Deploy contract
    const coffee = await Coffee.deploy();

    // Wait for deployment (ethers v6 way)
    await coffee.waitForDeployment();

    // Get address
    const address = await coffee.getAddress();

    console.log("Coffee contract deployed to:", address);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});