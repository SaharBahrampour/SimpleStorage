
const { ethers } = require("hardhat");

async function main() {

    // Get the contract factory
    const SimpleStorage = await ethers.getContractFactory("SimpleStorage");

    // Deploy the smart contract
    const simpleStorage = await SimpleStorage.deploy();

    // Wait for the deployment to complete
    await simpleStorage.deployed();

    // Display the deployed contract address
    console.log(
        "Contract deployed to:",
        simpleStorage.address
    );
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
