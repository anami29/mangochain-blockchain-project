# MangoChain: Blockchain-Verified Mango Supply Network

A comprehensive blockchain-based mango supply chain tracking system with role-based access for Farmers, Warehouses, Distributors, Admins, and End Users.

---

## 📋 Project Overview

**Project Title:** MangoChain: Blockchain-Verified Mango Supply Network

**Objective:** Build a blockchain system that tracks mangoes from farmer → warehouse → distributor → end user, ensuring transparency, invoice authenticity, product traceability, and fraud prevention.

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js (v14 or higher)
- MetaMask Browser Extension
- Ganache (for local blockchain)
- Code Editor (VS Code recommended)

### Step 1: Install Dependencies
```bash
cd MangoChain
npm install
```

### Step 2: Start Ganache
1. Open Ganache
2. Create a new workspace
3. Note the RPC Server URL (usually http://127.0.0.1:7545)
4. Note the Account Addresses and Private Keys

### Step 3: Deploy Smart Contract
1. Go to [Remix IDE](https://remix.ethereum.org)
2. Create a new file: `MangoSupplyChain.sol`
3. Paste the smart contract code from `contracts/MangoSupplyChain.sol`
4. Compile the contract (Solidity v0.8.0)
5. In "Deploy & Run Transactions":
   - Select "Injected Provider - MetaMask"
   - Or select "Ganache Provider" with URL http://localhost:7545
6. Deploy the contract
7. Copy the deployed contract address

### Step 4: Configure the Application
1. Open `frontend/app.js`
2. Update `contractAddress` with your deployed address:
```javascript
let contractAddress = "0xYourDeployedContractAddress";
```

3. Open `backend/server.js`
4. Update:
```javascript
const CONTRACT_ADDRESS = '0xYourDeployedContractAddress';
const DEFAULT_ACCOUNT = '0xYourGanacheAccountAddress';
const PRIVATE_KEY = 'YourPrivateKey';
```

### Step 5: Start the Backend Server
```bash
npm start
```
Server will start at http://localhost:3000

### Step 6: Open the Application
1. Open `frontend/index.html` in your browser
2. Connect MetaMask wallet
3. Register as a user and start using the system

---

## 🏗️ System Architecture

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Farmer    │────▶│  Warehouse  │────▶│ Distributor │────▶│  End User  │
└─────────────┘     └─────────────┘     └─────────────┘        │
       │                  │                  │                  │
       └──────────────────┴──────────────────┴──────────────────┘
                                     │
                              ┌──────▼──────┐
                              │  Admin      │
                              └─────────────┘
                                     │
                    ┌────────────────┼────────────────┐
                    │                │                │
             ┌──────▼──────┐  ┌──────▼──────┐  ┌──────▼──────┐
             │  Ethereum   │  │    IPFS     │  │  Node.js    │
             │  Blockchain │  │  Storage    │  │  Backend    │
             └─────────────┘  └─────────────┘  └─────────────┘
```

## 👥 System Actors

| Role | Responsibilities |
|------|-----------------|
| **Farmer** | Registers mango batches, uploads harvest details, transfers to warehouse |
| **Warehouse Manager** | Receives batches, performs quality check & grading, updates storage details |
| **Distributor** | Collects mangoes, generates blockchain invoices, updates transport details |
| **Admin** | Approves users, monitors transactions, resolves disputes |
| **End User/Retailer** | Verifies mango origin, validates invoice authenticity, checks quality & journey |

## 🔄 Complete Workflow

### Stage 1: Farmer Registration & Batch Creation
1. Farmer registers with name, farm location, license number, wallet address
2. Admin verifies and approves farmer
3. Farmer creates batch with mango type, quantity, harvest date, farm location
4. Blockchain generates unique Batch ID
5. Data stored on blockchain (tamper-proof)

### Stage 2: Warehouse Processing
1. Warehouse receives batch and scans Batch ID
2. Updates arrival date, storage location, temperature conditions
3. Performs quality check & grading (A/B/C)
4. Records damage/spoilage percentage
5. Updates blockchain with warehouse details

### Stage 3: Distributor Processing
1. Distributor scans batch and updates pickup date, transport vehicle ID
2. Creates invoice containing Batch ID, Quantity, Price, Buyer details
3. Invoice stored in IPFS → Hash stored on blockchain
4. Updates dispatch date, estimated delivery time

### Stage 4: Retailer/End User Verification
1. System generates QR code containing Batch ID and verification link
2. Retailer scans QR → sees farmer details, warehouse grade, transport history
3. Invoice authenticity validated

### Stage 5: Admin Monitoring
1. User approval (farmers, warehouses, distributors)
2. Transaction monitoring via dashboard
3. Dispute handling using blockchain records

## ⚙️ Technology Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| Blockchain | Ethereum | Secure data storage, smart contracts |
| Smart Contracts | Solidity | Automate processes, tamper-proof logic |
| Frontend | HTML/CSS/JavaScript | User interface |
| Backend | Node.js + Express | APIs, blockchain connectivity |
| Storage | IPFS | Decentralized invoice storage |
| Wallet | MetaMask | Transaction signing |
| QR Code | qrcode.js | Product verification |

## 📁 Project Structure

```
MangoChain/
├── contracts/
│   └── MangoSupplyChain.sol
├── frontend/
│   ├── index.html
│   ├── styles.css
│   ├── app.js
│   └── verification.html
├── backend/
│   ├── server.js
│   ├── routes/
│   └── web3/
├── ipfs/
│   └── ipfsUpload.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js installed
- MetaMask browser extension
- Ganache (local blockchain)
- Remix IDE (for smart contract testing)

### Installation Steps
1. Clone the repository
2. Install dependencies: `npm install`
3. Deploy smart contract to Ganache
4. Update contract address in frontend
5. Run backend: `node server.js`
6. Open frontend in browser

## 🎯 Key Features

- ✅ Transparent mango supply chain
- ✅ Verified invoices (IPFS + Blockchain hash)
- ✅ QR-based traceability for consumers
- ✅ Tamper-proof records at every stage
- ✅ Quality grading system
- ✅ Role-based access control
- ✅ Real-time tracking

## 📊 Data Stored on Blockchain

### Farmer Data
- Farmer ID, Name, Farm Location, License Number

### Mango Batch Data
- Batch ID, Mango Type, Quantity, Harvest Date, Quality Grade

### Transaction Data
- Warehouse ID, Distributor Details, Invoice Hash, Transport Details

## 🎓 Academic Value

This project demonstrates:
- Real-world blockchain application
- Smart contract development
- Decentralized storage integration
- Supply chain management
- Modern web technologies

