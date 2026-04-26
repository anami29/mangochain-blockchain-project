// MangoChain Frontend Controller - FIXED VERSION
const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

const contractABI = [
    {
      "inputs": [],
      "stateMutability": "nonpayable",
      "type": "constructor"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "uint256",
          "name": "batchId",
          "type": "uint256"
        },
        {
          "indexed": false,
          "internalType": "uint256",
          "name": "farmerId",
          "type": "uint256"
        },
        {
          "indexed": false,
          "internalType": "string",
          "name": "mangoType",
          "type": "string"
        }
      ],
      "name": "BatchCreated",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "uint256",
          "name": "batchId",
          "type": "uint256"
        },
        {
          "indexed": false,
          "internalType": "uint256",
          "name": "retailerId",
          "type": "uint256"
        }
      ],
      "name": "BatchDelivered",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "uint256",
          "name": "batchId",
          "type": "uint256"
        },
        {
          "indexed": false,
          "internalType": "string",
          "name": "transportDetails",
          "type": "string"
        }
      ],
      "name": "BatchInTransit",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "uint256",
          "name": "batchId",
          "type": "uint256"
        },
        {
          "indexed": false,
          "internalType": "uint256",
          "name": "distributorId",
          "type": "uint256"
        }
      ],
      "name": "BatchTransferredToDistributor",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "uint256",
          "name": "batchId",
          "type": "uint256"
        },
        {
          "indexed": false,
          "internalType": "uint256",
          "name": "warehouseId",
          "type": "uint256"
        }
      ],
      "name": "BatchTransferredToWarehouse",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "uint256",
          "name": "batchId",
          "type": "uint256"
        },
        {
          "indexed": false,
          "internalType": "address",
          "name": "verifier",
          "type": "address"
        }
      ],
      "name": "BatchVerified",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "uint256",
          "name": "invoiceId",
          "type": "uint256"
        },
        {
          "indexed": false,
          "internalType": "uint256",
          "name": "batchId",
          "type": "uint256"
        },
        {
          "indexed": false,
          "internalType": "string",
          "name": "invoiceHash",
          "type": "string"
        }
      ],
      "name": "InvoiceGenerated",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "uint256",
          "name": "batchId",
          "type": "uint256"
        },
        {
          "indexed": false,
          "internalType": "enum MangoSupplyChain.QualityGrade",
          "name": "grade",
          "type": "uint8"
        }
      ],
      "name": "QualityGradeUpdated",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "uint256",
          "name": "userId",
          "type": "uint256"
        },
        {
          "indexed": false,
          "internalType": "address",
          "name": "walletAddress",
          "type": "address"
        }
      ],
      "name": "UserApproved",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "uint256",
          "name": "userId",
          "type": "uint256"
        },
        {
          "indexed": false,
          "internalType": "string",
          "name": "name",
          "type": "string"
        },
        {
          "indexed": false,
          "internalType": "enum MangoSupplyChain.UserRole",
          "name": "role",
          "type": "uint8"
        },
        {
          "indexed": false,
          "internalType": "address",
          "name": "walletAddress",
          "type": "address"
        }
      ],
      "name": "UserRegistered",
      "type": "event"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "_walletAddress",
          "type": "address"
        }
      ],
      "name": "approveUser",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "batchCount",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "name": "batches",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "batchId",
          "type": "uint256"
        },
        {
          "internalType": "string",
          "name": "mangoType",
          "type": "string"
        },
        {
          "internalType": "uint256",
          "name": "quantity",
          "type": "uint256"
        },
        {
          "internalType": "string",
          "name": "harvestDate",
          "type": "string"
        },
        {
          "internalType": "string",
          "name": "farmLocation",
          "type": "string"
        },
        {
          "internalType": "bool",
          "name": "isOrganic",
          "type": "bool"
        },
        {
          "internalType": "uint256",
          "name": "farmerId",
          "type": "uint256"
        },
        {
          "internalType": "uint256",
          "name": "warehouseId",
          "type": "uint256"
        },
        {
          "internalType": "uint256",
          "name": "distributorId",
          "type": "uint256"
        },
        {
          "internalType": "uint256",
          "name": "retailerId",
          "type": "uint256"
        },
        {
          "internalType": "enum MangoSupplyChain.BatchStatus",
          "name": "status",
          "type": "uint8"
        },
        {
          "internalType": "enum MangoSupplyChain.QualityGrade",
          "name": "qualityGrade",
          "type": "uint8"
        },
        {
          "internalType": "string",
          "name": "warehouseNotes",
          "type": "string"
        },
        {
          "internalType": "string",
          "name": "invoiceHash",
          "type": "string"
        },
        {
          "internalType": "string",
          "name": "transportDetails",
          "type": "string"
        },
        {
          "internalType": "string",
          "name": "currentLocation",
          "type": "string"
        },
        {
          "internalType": "uint256",
          "name": "createdAt",
          "type": "uint256"
        },
        {
          "internalType": "uint256",
          "name": "updatedAt",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "string",
          "name": "_mangoType",
          "type": "string"
        },
        {
          "internalType": "uint256",
          "name": "_quantity",
          "type": "uint256"
        },
        {
          "internalType": "string",
          "name": "_harvestDate",
          "type": "string"
        },
        {
          "internalType": "string",
          "name": "_farmLocation",
          "type": "string"
        },
        {
          "internalType": "bool",
          "name": "_isOrganic",
          "type": "bool"
        }
      ],
      "name": "createBatch",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "_batchId",
          "type": "uint256"
        },
        {
          "internalType": "uint256",
          "name": "_retailerId",
          "type": "uint256"
        }
      ],
      "name": "deliverToRetailer",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "_batchId",
          "type": "uint256"
        },
        {
          "internalType": "string",
          "name": "_buyerName",
          "type": "string"
        },
        {
          "internalType": "uint256",
          "name": "_price",
          "type": "uint256"
        },
        {
          "internalType": "string",
          "name": "_invoiceHash",
          "type": "string"
        }
      ],
      "name": "generateInvoice",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "_batchId",
          "type": "uint256"
        }
      ],
      "name": "getBatch",
      "outputs": [
        {
          "components": [
            {
              "internalType": "uint256",
              "name": "batchId",
              "type": "uint256"
            },
            {
              "internalType": "string",
              "name": "mangoType",
              "type": "string"
            },
            {
              "internalType": "uint256",
              "name": "quantity",
              "type": "uint256"
            },
            {
              "internalType": "string",
              "name": "harvestDate",
              "type": "string"
            },
            {
              "internalType": "string",
              "name": "farmLocation",
              "type": "string"
            },
            {
              "internalType": "bool",
              "name": "isOrganic",
              "type": "bool"
            },
            {
              "internalType": "uint256",
              "name": "farmerId",
              "type": "uint256"
            },
            {
              "internalType": "uint256",
              "name": "warehouseId",
              "type": "uint256"
            },
            {
              "internalType": "uint256",
              "name": "distributorId",
              "type": "uint256"
            },
            {
              "internalType": "uint256",
              "name": "retailerId",
              "type": "uint256"
            },
            {
              "internalType": "enum MangoSupplyChain.BatchStatus",
              "name": "status",
              "type": "uint8"
            },
            {
              "internalType": "enum MangoSupplyChain.QualityGrade",
              "name": "qualityGrade",
              "type": "uint8"
            },
            {
              "internalType": "string",
              "name": "warehouseNotes",
              "type": "string"
            },
            {
              "internalType": "string",
              "name": "invoiceHash",
              "type": "string"
            },
            {
              "internalType": "string",
              "name": "transportDetails",
              "type": "string"
            },
            {
              "internalType": "string",
              "name": "currentLocation",
              "type": "string"
            },
            {
              "internalType": "uint256",
              "name": "createdAt",
              "type": "uint256"
            },
            {
              "internalType": "uint256",
              "name": "updatedAt",
              "type": "uint256"
            }
          ],
          "internalType": "struct MangoSupplyChain.MangoBatch",
          "name": "",
          "type": "tuple"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "getBatchCount",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "_walletAddress",
          "type": "address"
        }
      ],
      "name": "getUser",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        },
        {
          "internalType": "string",
          "name": "",
          "type": "string"
        },
        {
          "internalType": "string",
          "name": "",
          "type": "string"
        },
        {
          "internalType": "enum MangoSupplyChain.UserRole",
          "name": "",
          "type": "uint8"
        },
        {
          "internalType": "bool",
          "name": "",
          "type": "bool"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "getUserCount",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        },
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "name": "invoices",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "invoiceId",
          "type": "uint256"
        },
        {
          "internalType": "uint256",
          "name": "batchId",
          "type": "uint256"
        },
        {
          "internalType": "uint256",
          "name": "distributorId",
          "type": "uint256"
        },
        {
          "internalType": "string",
          "name": "buyerName",
          "type": "string"
        },
        {
          "internalType": "uint256",
          "name": "price",
          "type": "uint256"
        },
        {
          "internalType": "string",
          "name": "invoiceHash",
          "type": "string"
        },
        {
          "internalType": "uint256",
          "name": "createdAt",
          "type": "uint256"
        },
        {
          "internalType": "bool",
          "name": "isVerified",
          "type": "bool"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "_batchId",
          "type": "uint256"
        },
        {
          "internalType": "string",
          "name": "_transportDetails",
          "type": "string"
        }
      ],
      "name": "markInTransit",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "owner",
      "outputs": [
        {
          "internalType": "address",
          "name": "",
          "type": "address"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "string",
          "name": "_name",
          "type": "string"
        },
        {
          "internalType": "string",
          "name": "_location",
          "type": "string"
        },
        {
          "internalType": "string",
          "name": "_licenseNumber",
          "type": "string"
        },
        {
          "internalType": "enum MangoSupplyChain.UserRole",
          "name": "_role",
          "type": "uint8"
        }
      ],
      "name": "registerUser",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "",
          "type": "address"
        }
      ],
      "name": "registeredAddresses",
      "outputs": [
        {
          "internalType": "bool",
          "name": "",
          "type": "bool"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "_batchId",
          "type": "uint256"
        },
        {
          "internalType": "uint256",
          "name": "_distributorId",
          "type": "uint256"
        }
      ],
      "name": "transferToDistributor",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "_batchId",
          "type": "uint256"
        },
        {
          "internalType": "uint256",
          "name": "_warehouseId",
          "type": "uint256"
        }
      ],
      "name": "transferToWarehouse",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "_batchId",
          "type": "uint256"
        },
        {
          "internalType": "enum MangoSupplyChain.QualityGrade",
          "name": "_grade",
          "type": "uint8"
        },
        {
          "internalType": "string",
          "name": "_notes",
          "type": "string"
        }
      ],
      "name": "updateQualityGrade",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "string",
          "name": "",
          "type": "string"
        }
      ],
      "name": "usedInvoiceHashes",
      "outputs": [
        {
          "internalType": "bool",
          "name": "",
          "type": "bool"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "userCount",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "",
          "type": "address"
        }
      ],
      "name": "users",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "userId",
          "type": "uint256"
        },
        {
          "internalType": "string",
          "name": "name",
          "type": "string"
        },
        {
          "internalType": "string",
          "name": "location",
          "type": "string"
        },
        {
          "internalType": "string",
          "name": "licenseNumber",
          "type": "string"
        },
        {
          "internalType": "address",
          "name": "walletAddress",
          "type": "address"
        },
        {
          "internalType": "enum MangoSupplyChain.UserRole",
          "name": "role",
          "type": "uint8"
        },
        {
          "internalType": "bool",
          "name": "isApproved",
          "type": "bool"
        },
        {
          "internalType": "uint256",
          "name": "createdAt",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "_batchId",
          "type": "uint256"
        }
      ],
      "name": "verifyBatch",
      "outputs": [
        {
          "internalType": "bool",
          "name": "",
          "type": "bool"
        }
      ],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "_batchId",
          "type": "uint256"
        },
        {
          "internalType": "string",
          "name": "_invoiceHash",
          "type": "string"
        }
      ],
      "name": "verifyInvoice",
      "outputs": [
        {
          "internalType": "bool",
          "name": "",
          "type": "bool"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    }
  ];

let web3;
let contract;
const BACKEND_URL = "http://localhost:3000";

let userAccount = null;

// ================= INIT =================
document.addEventListener("DOMContentLoaded", init);

async function init() {
  if (typeof window.ethereum === "undefined") {
    alert("Please install MetaMask");
    return;
  }

  web3 = new Web3(window.ethereum);
  contract = new web3.eth.Contract(contractABI, contractAddress);

  console.log("✅ Contract connected");
  console.log("✅ App initialized");

  setupUI();
  restoreWallet();
  updateHomepageStats();
}

// ================= WALLET =================
function restoreWallet() {
  const saved = localStorage.getItem("wallet");

  if (saved) {
    userAccount = saved;

    const walletText = document.getElementById("walletText");
    if (walletText) {
      walletText.innerText =
        userAccount.substring(0, 6) + "..." + userAccount.substring(38);
    }

    document.getElementById("connectWallet")?.classList.add("connected");

    console.log("✅ Wallet restored:", userAccount);

    loadFarmerBatches();
  }
}

async function connectWallet() {
  try {
    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });

    userAccount = accounts[0];
    localStorage.setItem("wallet", userAccount);

    const walletText = document.getElementById("walletText");
    if (walletText) {
      walletText.innerText =
        userAccount.substring(0, 6) + "..." + userAccount.substring(38);
    }

    document.getElementById("connectWallet")?.classList.add("connected");

    alert("✅ Wallet connected");

    loadFarmerBatches();
  } catch (err) {
    console.error("Wallet error:", err);
  }
}

// ================= UI SETUP =================
function setupUI() {
  // Connect wallet
  document
    .getElementById("connectWallet")
    ?.addEventListener("click", connectWallet);

  // Get Started
  document.getElementById("getStarted")?.addEventListener("click", () => {
    if (!userAccount) {
      alert("Please connect wallet first");
      return;
    }
    document.getElementById("roleModal")?.classList.add("active");
  });

  // Close modal
  document.querySelector(".close-modal")?.addEventListener("click", () => {
    document.getElementById("roleModal")?.classList.remove("active");
  });

  // Role selection
  document.querySelectorAll(".role-card").forEach((card) => {
    card.addEventListener("click", () => {
      const role = card.dataset.role;
      document.getElementById("roleModal")?.classList.remove("active");
      showDashboard(role);
    });
  });

  // Verify button (Home)
  document.getElementById("verifyProduct")?.addEventListener("click", () => {
    window.location.href = "verification.html";
  });

  // Disconnect wallet
  document
    .getElementById("disconnectWallet")
    ?.addEventListener("click", () => {
      userAccount = null;
      localStorage.removeItem("wallet");

      const walletText = document.getElementById("walletText");
      if (walletText) walletText.innerText = "Connect Wallet";

      document.getElementById("connectWallet")?.classList.remove("connected");
      document.getElementById("dashboard")?.classList.add("hidden");

      alert("Wallet disconnected");
    });

  // Create Batch Form
  document
    .getElementById("createBatchForm")
    ?.addEventListener("submit", async function (e) {
      e.preventDefault();

      if (!userAccount) {
        alert("Connect wallet first");
        return;
      }

      const batchData = {
        mangoType: document.getElementById("mangoType").value,
        quantity: parseInt(document.getElementById("quantity").value),
        harvestDate: document.getElementById("harvestDate").value,
        farmLocation: document.getElementById("farmLocation").value,
        isOrganic: document.getElementById("isOrganic").checked,
        walletAddress: userAccount,
        description: `Fresh ${
          document.getElementById("mangoType").value
        } from ${document.getElementById("farmLocation").value}`,
      };

      try {
        const response = await fetch(`${BACKEND_URL}/api/batches/create`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(batchData),
        });

        const result = await response.json();

        if (result.status === "success") {
          alert(`✅ Batch #${result.batchId} created`);
          updateHomepageStats();
          loadFarmerBatches();
          this.reset();
        } else {
          alert("❌ Error: " + result.message);
        }
      } catch (err) {
        console.error("❌ Backend error:", err);
      }
    });

  // Verify Page Button
  document
    .getElementById("verifyBtn")
    ?.addEventListener("click", verifyBatchFrontend);
    const verifyPageBtn = document.getElementById("verifyBtn");
if (verifyPageBtn) {
    console.log("Found Verify Button, attaching listener..."); // Check console for this!
    verifyPageBtn.onclick = verifyBatchFrontend; 
}
  
}

async function verifyBatchFrontend() {
  const batchId = document.getElementById("batchIdInput")?.value?.trim();
  const resultBox = document.getElementById("verificationResult");

  if (!batchId) {
    alert("Enter Batch ID");
    return;
  }

  resultBox.style.display = "block"; // ✅ FIX
  resultBox.innerHTML = "<p>Loading...</p>";

  try {
    const response = await fetch(`${BACKEND_URL}/api/batches/${batchId}`);
    const result = await response.json();

    console.log("API Response:", result);

    if (result?.status === "success") {
      const batch = result.data;

      resultBox.innerHTML = `
        <h2>🍋 Batch Verified</h2>
        <div><b>Batch ID:</b> ${batch.batchId}</div>
        <div><b>Mango Type:</b> ${batch.mangoType}</div>
        <div><b>Quantity:</b> ${batch.quantity} kg</div>
        <div><b>Farm Location:</b> ${batch.farmLocation}</div>
        <div><b>Status:</b> ${batch.status}</div>
      `;
    } else {
      resultBox.innerHTML = `<p style="color:red;">❌ ${result.message}</p>`;
    }
  } catch (err) {
    console.error(err);
    resultBox.innerHTML = `<p style="color:red;">❌ Error fetching data</p>`;
  }
}

// ================= STATS =================
async function updateHomepageStats() {
  try {
    const res = await fetch(`${BACKEND_URL}/api/stats`);
    const result = await res.json();

    if (result.status === "success") {
      const totalBatchesEl = document.getElementById("totalBatches");
if (totalBatchesEl) {
  totalBatchesEl.innerText = result.data.totalBatches;
}

const totalUsersEl = document.getElementById("totalUsers");
if (totalUsersEl) {
  totalUsersEl.innerText = result.data.totalUsers;
}
    }
  } catch (err) {
    console.error("Stats error:", err);
  }
}

async function loadFarmerBatches() {
  const container = document.getElementById("farmerBatchesList");

  console.log("FUNCTION CALLED");

  if (!userAccount) {
    console.log("No wallet connected");
    return;
  }

  try {
    // ✅ FIXED ROUTE
    const response = await fetch(
      `${BACKEND_URL}/api/batches/farmer/${userAccount}`
    );

    const result = await response.json();

    console.log("API RESULT:", result);

    if (!container) {
      console.log("Container NOT FOUND");
      return;
    }

    if (result.status !== "success" || result.data.length === 0) {
      container.innerHTML = "<p>No batches found</p>";
      return;
    }

    container.innerHTML = "";

    result.data.forEach((batch) => {
      const div = document.createElement("div");

      div.className = "batch-card"; // optional styling

      div.innerHTML = `
        <h4>Batch #${batch.batchId}</h4>
        <p><b>Type:</b> ${batch.mangoType}</p>
        <p><b>Quantity:</b> ${batch.quantity} kg</p>
        <p><b>Location:</b> ${batch.farmLocation}</p>
        <p><b>Status:</b> ${batch.status}</p>
      `;

      container.appendChild(div);
    });

  } catch (err) {
    console.error("FETCH ERROR:", err);
    container.innerHTML = "<p>Error loading batches</p>";
  }
}

// ================= DASHBOARD =================
function showDashboard(role) {
  const dashboard = document.getElementById("dashboard");
  if (!dashboard) return;

  dashboard.classList.remove("hidden");

  document.getElementById("currentRole").innerText = role;

  document
    .querySelectorAll(".role-dashboard")
    .forEach((d) => d.classList.add("hidden"));

  document.getElementById(`${role}Dashboard`)?.classList.remove("hidden");

  document.getElementById("dashboardTitle").innerText =
    role.charAt(0).toUpperCase() + role.slice(1) + " Dashboard";

  dashboard.scrollIntoView({ behavior: "smooth" });
}