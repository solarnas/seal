import { ethers } from "hardhat";
import * as dotenv from "dotenv";

dotenv.config();

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts...");
  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("Account balance:", ethers.formatEther(balance), "ETH");

  // Deploy ContractPlatform
  console.log("\nDeploying ContractPlatform...");
  const ContractPlatform = await ethers.getContractFactory("ContractPlatform");
  const contractPlatform = await ContractPlatform.deploy();
  await contractPlatform.waitForDeployment();
  const contractPlatformAddress = await contractPlatform.getAddress();
  console.log("ContractPlatform deployed to:", contractPlatformAddress);

  // Deploy TemplateManager
  console.log("\nDeploying TemplateManager...");
  const TemplateManager = await ethers.getContractFactory("TemplateManager");
  const templateManager = await TemplateManager.deploy();
  await templateManager.waitForDeployment();
  const templateManagerAddress = await templateManager.getAddress();
  console.log("TemplateManager deployed to:", templateManagerAddress);

  // Deploy SignatureVerifier
  console.log("\nDeploying SignatureVerifier...");
  const SignatureVerifier = await ethers.getContractFactory("SignatureVerifier");
  const signatureVerifier = await SignatureVerifier.deploy();
  await signatureVerifier.waitForDeployment();
  const signatureVerifierAddress = await signatureVerifier.getAddress();
  console.log("SignatureVerifier deployed to:", signatureVerifierAddress);

  // Summary
  console.log("\n" + "=".repeat(60));
  console.log("Deployment Summary");
  console.log("=".repeat(60));
  console.log("CONTRACT_PLATFORM:", contractPlatformAddress);
  console.log("TEMPLATE_MANAGER:", templateManagerAddress);
  console.log("SIGNATURE_VERIFIER:", signatureVerifierAddress);
  console.log("=".repeat(60));

  // Save addresses to .env format
  console.log("\nAdd these to your .env file:");
  console.log(`CONTRACT_PLATFORM_ADDRESS=${contractPlatformAddress}`);
  console.log(`TEMPLATE_MANAGER_ADDRESS=${templateManagerAddress}`);
  console.log(`SIGNATURE_VERIFIER_ADDRESS=${signatureVerifierAddress}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });