
const { ethers } = require("hardhat");

async function main() {

    // Deployed contract address
    const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

    // Connect to the deployed contract
    const contract = await ethers.getContractAt(
        "SimpleStorage",
        contractAddress
    );

    // Store data on the blockchain
    const tx = await contract.setData("Hello Blockchain!");

    // Wait for the transaction to be confirmed
    await tx.wait();

    console.log("Data stored successfully!");

    // Retrieve the stored data
    const data = await contract.getData();

    console.log("Stored Data:", data);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
