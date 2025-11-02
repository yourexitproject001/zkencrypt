# ZKEncrypt Examples

Example applications and tutorials for building with ZKEncrypt Network. Learn how to integrate FHE privacy into your dApps.

## 📚 Examples

> **Current Status**: This repository contains starter templates and documentation. Only the Basic FHE example is currently implemented. Other examples are planned for future releases.

### 1. Basic FHE Operations ✅ IMPLEMENTED
Location: `/basic-fhe`

Simple examples demonstrating encryption, decryption, and homomorphic operations.

```typescript
import { ZKEncryptSDK } from '@zkencrypt/sdk';

const sdk = new ZKEncryptSDK({ network: 'devnet' });
const encrypted = await sdk.encrypt({ data: 'Hello', publicKey });
const decrypted = await sdk.decrypt({ ciphertext: encrypted.ciphertext, privateKey });
```

[View Full Example →](./basic-fhe)

### 2. Confidential Token 🔜 COMING SOON
ERC20 token with private balances using FHE.

### 3. Private Auction DApp 🔜 COMING SOON
Sealed-bid auction where bids remain encrypted until the auction ends.

### 4. Encrypted Voting System 🔜 COMING SOON
DAO governance with secret ballot voting.

### 5. Private DeFi Lending 🔜 COMING SOON
Privacy-preserving lending protocol where collateral amounts remain hidden.

### 6. x402 Micropayments 🔜 COMING SOON
Send privacy-preserving micropayments on Solana with sub-cent fees.

### 7. AI Oracle Integration 🔜 COMING SOON
Query AI models with encrypted prompts and receive encrypted responses.

### 8. Private NFT Marketplace 🔜 COMING SOON
NFT marketplace with hidden bids and private sales.

### 9. Shielded DEX Swap 🔜 COMING SOON
Decentralized exchange with private swap amounts.

### 10. Full-Stack dApp Template 🔜 COMING SOON
Complete dApp template with React frontend, Solana backend, and FHE integration.

## 🚀 Quick Start

### Prerequisites

- Node.js >= 16
- npm or yarn
- Solana wallet (Phantom, Solflare, etc.)

### Installation

```bash
# Clone the repository
git clone https://github.com/ZKEncrypt-AI/zkencrypt-examples.git
cd zkencrypt-examples

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env
```

### Running Examples

```bash
# Navigate to an example
cd basic-fhe

# Install dependencies
npm install

# Run the example
npm start
```

## 🛠️ Development

### Using with Local SDK

```bash
# Link local SDK
cd /path/to/zkencrypt-sdk
npm link

cd /path/to/zkencrypt-examples/basic-fhe
npm link @zkencrypt/sdk
```

### Environment Variables

Each example includes an `.env.example` file. Copy it to `.env` and fill in your values:

```env
VITE_NETWORK=devnet
VITE_RPC_URL=https://api.devnet.solana.com
VITE_FHE_ENDPOINT=https://fhe.zkencrypt.ai
VITE_ORACLE_ENDPOINT=https://oracle.zkencrypt.ai
```

## 📖 Tutorials

> **Status**: Tutorials are planned but not yet written. Check back for future updates.

**Planned Tutorials**:
1. Building Your First FHE dApp
2. Private Token Transfers
3. Sealed-Bid Auction

## 🎯 Use Cases

### DeFi
- Private lending/borrowing
- Confidential trading
- Hidden liquidity pools
- Encrypted collateral

### Gaming
- Hidden game state
- Private loot boxes
- Confidential player stats
- Sealed-bid tournaments

### Governance
- Anonymous voting
- Private proposals
- Hidden vote counts
- Sybil-resistant polls

### Enterprise
- Confidential supply chain
- Private B2B transactions
- Encrypted employee data
- GDPR-compliant storage

## 🔗 Resources

- [ZKEncrypt SDK](https://github.com/ZKEncrypt-AI/zkencrypt-sdk)
- [Solidity Contracts](https://github.com/ZKEncrypt-AI/zkencrypt-solidity)
- [CLI Tool](https://github.com/ZKEncrypt-AI/zkencrypt-cli)
- [Documentation](https://docs.zkencrypt.ai)

## 🤝 Contributing

We welcome new examples! Please:
1. Fork the repository
2. Create an example in a new folder
3. Add README with clear instructions
4. Submit a pull request

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

---

Built with ❤️ by the ZKEncrypt AI team
