# SimpleStorage – Smart Contract Storage Project

## Project Overview

This project demonstrates a simple smart contract for storing, updating, and retrieving text data on a blockchain using Solidity and Hardhat.

The `SimpleStorage` contract provides two basic functions:

- `setData()`: Stores or updates a text value.
- `getData()`: Retrieves the stored text value.

## Project Structure

```text
base/
│
├── contracts/
│   └── SimpleStorage.sol
│
├── scripts/
│   └── deploy.js
│
├── test/
│   └── interact.js
│
├── hardhat.config.js
├── package.json
└── README.md
```

## Prerequisites

Make sure the following tools are installed:

- Node.js ----> v18.20.4
- npm -----> 10.7.0
- Hardhat
- Solidity 0.8.17
- Ethers.js v5

## Installation

**Note:** If the `node_modules` folder already exists in the project directory, the dependencies have already been installed. You can skip this step.

Otherwise, install the project dependencies by running:

```bash
npm install
```

## Running the Project

### Step 1: Start the Local Blockchain

Open the first terminal in VS Code by pressing `Ctrl + `` (backtick), then run the following command:

```bash
npx hardhat node
```

This starts a local Hardhat blockchain at:

```text
http://127.0.0.1:8545
```

Keep this terminal running.

### Step 2: Deploy the Smart Contract

Open a second terminal and execute:

```bash
npx hardhat run scripts/deploy.js --network localhost
```

After successful deployment, the contract address will be displayed in the terminal.

### Step 3: Configure the Contract Address

Open `test/interact.js` and replace the placeholder address with the deployed contract address:

```javascript
const contractAddress = "YOUR_CONTRACT_ADDRESS";
```

### Step 4: Interact with the Smart Contract

Run the following command to store and retrieve data:

```bash
npx hardhat run test/interact.js --network localhost
```

## Smart Contract Functions

| Function    | Description                                       |
| ----------- | ------------------------------------------------- |
| `setData()` | Stores or updates a text value on the blockchain. |
| `getData()` | Retrieves the stored text value.                  |

## Expected Output

```text
Data stored successfully!
Stored Data: Hello Blockchain!
```

## Important Notes

1. The local Hardhat blockchain must remain active during deployment and interaction.
2. If the local blockchain is restarted, the contract must be deployed again.
3. The new contract address must be updated in `test/interact.js`.
4. Calling `setData()` creates a blockchain transaction and requires gas.
5. Calling `getData()` reads the stored value without creating a transaction when executed as a standard read-only call.

## Learning Objectives

This project introduces the following fundamental concepts:

- Writing smart contracts using Solidity.
- Compiling smart contracts with Hardhat.
- Deploying smart contracts to a local blockchain.
- Connecting JavaScript applications to smart contracts using Ethers.js.
- Storing and retrieving data on the blockchain.
