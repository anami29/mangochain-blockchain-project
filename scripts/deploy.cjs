const hre = require("hardhat");

async function main() {

  const Mango = await hre.ethers.getContractFactory("MangoSupplyChain");

  const mango = await Mango.deploy();

  await mango.deployed();

  console.log("MangoSupplyChain deployed to:", mango.address);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });