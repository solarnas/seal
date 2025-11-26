# WEBSITE_SPEC.md - Seal (Encrypted Contracts Platform)

> **NOTE:** This file is for the frontend developer. After the website is created, this file can be deleted from the repository.

## General Description

Seal is a contract management platform with encrypted terms and signatures. Contract details remain private until decrypted by authorized parties.

## Website Structure

### Home Page (/)

**Header:**
- Logo "Seal" (click → home)
- Navigation:
  - "Contracts" (click → /contracts)
  - "Create Contract" (click → /create-contract)
  - "My Contracts" (click → /my-contracts)
  - "Signatures" (click → /signatures)
- "Connect Wallet" button

**Hero:**
- Title: "Private Contract Management"
- Subtitle: "Create and sign contracts with encrypted terms"
- Button "Create Contract" (click → /create-contract)

**Features:**
- "Encrypted Terms" - contract terms stay private
- "Digital Signatures" - secure signing with encryption
- "Private Storage" - contracts stored encrypted
- "Selective Decryption" - decrypt only when needed

### Page "Contracts" (/contracts)

**Contract List:**
- Cards for each contract:
  - Contract ID
  - Title (encrypted, shown as "***")
  - Parties (encrypted)
  - Status (Draft, Pending Signature, Signed, Expired)
  - Created Date
  - Button "View Details"
  - Button "Sign" (if pending your signature)

**Filters:**
- By Status
- By Party (encrypted search)
- By Date
- Search bar

### Page "Create Contract" (/create-contract)

**Form:**
- Field "Contract Title" (text, will be encrypted)
- Field "Party 2 Wallet Address" (address input)
- Field "Terms" (textarea, will be encrypted)
- Field "Conditions" (textarea, will be encrypted)
- Field "Expiration Date" (date picker, optional)
- Field "Amount" (number, in ETH/USDC, optional, will be encrypted)
- Button "Encrypt & Create Contract"
  - On click: encrypts contract and creates
  - Shows "Contract created successfully"
  - Redirects to /contracts

### Page "Contract Details" (/contract/[contractId])

**Contract Information:**
- Title (encrypted, button "Decrypt")
- Parties (encrypted)
- Terms (encrypted, button "Decrypt")
- Conditions (encrypted, button "Decrypt")
- Amount (if applicable, encrypted, button "Decrypt")
- Status
- Created Date
- Expiration Date

**Signatures:**
- Party 1 signature status
- Party 2 signature status
- Signature timestamps (encrypted)
- Button "Sign Contract" (if pending your signature)
- Button "Decrypt Contract" - decrypt all terms
- Button "Download Contract" - download encrypted contract

### Page "My Contracts" (/my-contracts)

**Tabs:**
- "Draft" (contracts you created)
- "Pending Signature" (awaiting signatures)
- "Signed" (signed contracts)
- "Expired" (expired contracts)

**Tab "Draft":**
- List of draft contracts
- Button "Edit Contract"
- Button "Send for Signature"
- Button "Delete Contract"

**Tab "Pending Signature":**
- Contracts awaiting signatures
- Your signature status
- Other party signature status
- Button "Sign Contract"
- Button "View Contract"

**Tab "Signed":**
- All signed contracts
- Contract details (encrypted, button "Decrypt")
- Signatures (encrypted, button "Decrypt")
- Button "View Contract"
- Button "Verify Signature"

### Page "Signatures" (/signatures)

**Signature Management:**
- List of contracts requiring signatures
- Signature status
- Button "Sign" - sign contract
  - Opens signature interface
  - Encrypts signature before submission
- Signature verification
- Button "Verify Signature" - verify signature authenticity

## Common UI Elements

### Modals

**Modal "Contract Details":**
- Full contract information
- Encrypted fields shown as "***"
- Button "Decrypt Contract"
- Button "Sign Contract"
- Button "Close"

**Modal "Sign Contract":**
- Contract preview (encrypted)
- Signature confirmation
- Button "Encrypt & Sign"
- Button "Cancel"

**Modal "Decrypt Contract":**
- Warning: "Decrypting will reveal contract terms. Continue?"
- Buttons: "Cancel", "Confirm Decrypt"

### Notifications

- "Contract created successfully" (green)
- "Contract signed successfully" (green)
- "Signature verified" (green)
- "Contract decrypted" (info)

### Loading

- "Encrypting contract..."
- "Creating contract..."
- "Signing contract..."
- "Decrypting contract..."

## Navigation

- `/` - Home
- `/contracts` - Browse contracts
- `/create-contract` - Create contract
- `/contract/[id]` - Contract details
- `/my-contracts` - My contracts
- `/signatures` - Signatures

## Design

- Legal/contract theme
- Professional design
- Encrypted data as "***"
- Signature visualization
- Responsive design

## Technical Requirements

- Web3 wallet integration
- Zama FHEVM for contract encryption
- Display encrypted data as "***"
- Digital signature support
- Signature verification
- Decryption on authorized request
- PDF export (optional)

