// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ZamaEthereumConfig} from "@fhevm/solidity/config/ZamaConfig.sol";

contract ContractPlatform is ZamaEthereumConfig {
    struct Contract {
        address partyA;
        address partyB;
        bytes32 encryptedTerms;
        uint256 deadline;
        bool executed;
    }

    mapping(uint256 => Contract) public contracts;
    uint256 public contractCounter;

    event ContractCreated(uint256 indexed contractId, address indexed partyA, address indexed partyB);
    event ConditionMet(uint256 indexed contractId, string condition);
    event ContractExecuted(uint256 indexed contractId);

    function createContract(
        address partyB,
        bytes32 encryptedTerms,
        uint256 deadline
    ) external returns (uint256 contractId) {
        contractId = contractCounter++;
        contracts[contractId] = Contract({
            partyA: msg.sender,
            partyB: partyB,
            encryptedTerms: encryptedTerms,
            deadline: deadline,
            executed: false
        });
        emit ContractCreated(contractId, msg.sender, partyB);
    }

    function executeContract(uint256 contractId) external {
        Contract storage contract_ = contracts[contractId];
        require(msg.sender == contract_.partyA || msg.sender == contract_.partyB, "Not party");
        require(block.timestamp <= contract_.deadline, "Contract expired");
        require(!contract_.executed, "Already executed");
        
        contract_.executed = true;
        emit ContractExecuted(contractId);
    }
}


