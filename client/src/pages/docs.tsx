import { useState } from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { 
  Menu, 
  X, 
  Book, 
  FileText, 
  Shield, 
  Users, 
  Code, 
  Lock,
  ChevronRight,
  ChevronDown,
  Home,
  Zap,
  Network,
  CheckCircle,
  Target
} from 'lucide-react';
import logoImage from '@assets/Frame 1171274976_1760487531895.png';

interface DocSection {
  id: string;
  title: string;
  icon: any;
  content: React.ReactNode;
  subsections?: { id: string; title: string }[];
}

export default function Docs() {
  const [activeSection, setActiveSection] = useState('about');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState<string[]>(['getting-started']);

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev =>
      prev.includes(sectionId)
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const sections: DocSection[] = [
    {
      id: 'about',
      title: 'About ZKEncrypt',
      icon: Book,
      content: (
        <div className="space-y-6">
          <h1 className="text-3xl sm:text-4xl font-bold break-words">About ZKEncrypt Network</h1>
          <p className="text-base sm:text-lg text-gray-400">
            ZKEncrypt Network is a revolutionary blockchain infrastructure that brings Fully Homomorphic Encryption (FHE) to decentralized applications on BSC Mainnet.
          </p>
          
          <h2 className="text-xl sm:text-2xl font-semibold mt-8 break-words">What is FHE?</h2>
          <p className="text-gray-400">
            Fully Homomorphic Encryption allows computation on encrypted data without ever decrypting it. This groundbreaking technology enables:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-400 ml-4">
            <li>Private smart contracts that preserve user data confidentiality</li>
            <li>Secure multi-party computation without trusted intermediaries</li>
            <li>Zero-knowledge proofs for enhanced privacy</li>
            <li>Encrypted DeFi transactions that maintain complete privacy</li>
          </ul>

          <h2 className="text-xl sm:text-2xl font-semibold mt-8 break-words">Our Mission</h2>
          <p className="text-gray-400">
            To democratize privacy-preserving computation on the blockchain, making FHE accessible to developers and users worldwide while maintaining the highest standards of security and performance.
          </p>

          <Card className="p-6 mt-8 bg-primary/10 border-primary/20">
            <h3 className="text-lg sm:text-xl font-semibold mb-3 break-words">Key Features</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="text-sm sm:text-base font-semibold text-primary mb-2 flex items-center gap-2 break-words">
                  <Zap className="h-4 w-4" /> High Performance
                </h4>
                <p className="text-sm text-gray-400">Optimized FHE operations with minimal overhead</p>
              </div>
              <div>
                <h4 className="text-sm sm:text-base font-semibold text-primary mb-2 flex items-center gap-2 break-words">
                  <Lock className="h-4 w-4" /> Maximum Security
                </h4>
                <p className="text-sm text-gray-400">Military-grade encryption for all operations</p>
              </div>
              <div>
                <h4 className="text-sm sm:text-base font-semibold text-primary mb-2 flex items-center gap-2 break-words">
                  <Network className="h-4 w-4" /> Cross-Chain
                </h4>
                <p className="text-sm text-gray-400">Interoperable with major blockchain networks</p>
              </div>
              <div>
                <h4 className="text-sm sm:text-base font-semibold text-primary mb-2 flex items-center gap-2 break-words">
                  <Users className="h-4 w-4" /> Developer Friendly
                </h4>
                <p className="text-sm text-gray-400">Comprehensive SDK and documentation</p>
              </div>
            </div>
          </Card>
        </div>
      )
    },
    {
      id: 'background',
      title: 'Background & Research',
      icon: FileText,
      content: (
        <div className="space-y-6">
          <h1 className="text-3xl sm:text-4xl font-bold break-words">Background & Research</h1>
          
          <h2 className="text-xl sm:text-2xl font-semibold mt-8 break-words">The Privacy Problem in Blockchain</h2>
          <p className="text-gray-400">
            Traditional blockchain technology faces a fundamental challenge: transparency versus privacy. While transparency ensures trustlessness and verifiability, it compromises user privacy by exposing all transaction data publicly.
          </p>

          <h2 className="text-xl sm:text-2xl font-semibold mt-8 break-words">FHE: A Breakthrough Solution</h2>
          <p className="text-gray-400">
            Fully Homomorphic Encryption (FHE) represents a paradigm shift in cryptography. First theorized in the 1970s and made practical in 2009 by Craig Gentry, FHE allows arbitrary computations on encrypted data without decryption.
          </p>

          <h2 className="text-xl sm:text-2xl font-semibold mt-8 break-words">Academic Foundation</h2>
          <p className="text-gray-400">Our implementation builds upon:</p>
          <ul className="list-disc list-inside space-y-2 text-gray-400 ml-4">
            <li>BGV Scheme (Brakerski-Gentry-Vaikuntanathan, 2012)</li>
            <li>CKKS Scheme for approximate arithmetic (2017)</li>
            <li>TFHE for fast bootstrapping (2016)</li>
            <li>Lattice-based cryptography for quantum resistance</li>
          </ul>

          <h2 className="text-xl sm:text-2xl font-semibold mt-8 break-words">Real-World Applications</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <Card className="p-4">
              <h3 className="text-sm sm:text-base font-semibold mb-2 break-words">Healthcare</h3>
              <p className="text-sm text-gray-400">Secure analysis of medical records without exposing patient data</p>
            </Card>
            <Card className="p-4">
              <h3 className="text-sm sm:text-base font-semibold mb-2 break-words">Finance</h3>
              <p className="text-sm text-gray-400">Private portfolio management and risk assessment</p>
            </Card>
            <Card className="p-4">
              <h3 className="text-sm sm:text-base font-semibold mb-2 break-words">Voting</h3>
              <p className="text-sm text-gray-400">Transparent yet private electoral systems</p>
            </Card>
            <Card className="p-4">
              <h3 className="text-sm sm:text-base font-semibold mb-2 break-words">AI/ML</h3>
              <p className="text-sm text-gray-400">Privacy-preserving machine learning on sensitive datasets</p>
            </Card>
          </div>
        </div>
      )
    },
    {
      id: 'product',
      title: 'Product Overview',
      icon: Shield,
      content: (
        <div className="space-y-6">
          <h1 className="text-3xl sm:text-4xl font-bold break-words">Product Overview</h1>
          
          <h2 className="text-xl sm:text-2xl font-semibold mt-8 break-words">Core Components</h2>
          
          <Card className="p-6 mt-4">
            <h3 className="text-lg sm:text-xl font-semibold mb-3 break-words">1. ZKEncrypt Protocol</h3>
            <p className="text-gray-400">
              The foundational layer providing FHE primitives and cryptographic operations on BSC Mainnet.
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-400 ml-4 mt-3">
              <li>Key generation and management</li>
              <li>Homomorphic encryption/decryption</li>
              <li>Computation verification</li>
              <li>Gas-optimized smart contracts</li>
            </ul>
          </Card>

          <Card className="p-6 mt-4">
            <h3 className="text-lg sm:text-xl font-semibold mb-3 break-words">2. Developer SDK</h3>
            <p className="text-gray-400">
              Comprehensive toolkit for building privacy-preserving dApps with ease.
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-400 ml-4 mt-3">
              <li>JavaScript/TypeScript libraries</li>
              <li>Solidity smart contract templates</li>
              <li>CLI tools for deployment</li>
              <li>Testing and debugging utilities</li>
            </ul>
          </Card>

          <Card className="p-6 mt-4">
            <h3 className="text-lg sm:text-xl font-semibold mb-3 break-words">3. HTTPZ Protocol</h3>
            <p className="text-gray-400">
              Secure communication layer for encrypted data transmission between clients and blockchain.
            </p>
          </Card>

          <h2 className="text-xl sm:text-2xl font-semibold mt-8 break-words">Technical Specifications</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <Card className="p-4">
              <div className="text-2xl font-bold text-primary">256-bit</div>
              <div className="text-sm text-gray-400">Security Level</div>
            </Card>
            <Card className="p-4">
              <div className="text-2xl font-bold text-primary">&lt;2s</div>
              <div className="text-sm text-gray-400">Average Encryption Time</div>
            </Card>
            <Card className="p-4">
              <div className="text-2xl font-bold text-primary">99.9%</div>
              <div className="text-sm text-gray-400">Uptime SLA</div>
            </Card>
          </div>
        </div>
      )
    },
    {
      id: 'usecases',
      title: 'Use Cases',
      icon: Users,
      content: (
        <div className="space-y-6">
          <h1 className="text-3xl sm:text-4xl font-bold break-words">Use Cases</h1>
          
          <h2 className="text-xl sm:text-2xl font-semibold mt-8 break-words">DeFi Applications</h2>
          <Card className="p-6 mt-4">
            <h3 className="text-lg sm:text-xl font-semibold mb-3 break-words">Private DEX Trading</h3>
            <p className="text-gray-400">
              Trade cryptocurrencies without revealing portfolio positions, trading strategies, or transaction amounts to the public.
            </p>
            <div className="mt-4 p-4 bg-black/30 rounded-lg">
              <p className="text-sm text-primary flex items-center gap-2">
                <Target className="h-4 w-4" /> Example: Anonymous limit orders that execute without front-running risks
              </p>
            </div>
          </Card>

          <Card className="p-6 mt-4">
            <h3 className="text-lg sm:text-xl font-semibold mb-3 break-words">Confidential Lending</h3>
            <p className="text-gray-400">
              Borrow and lend assets while keeping collateral amounts, interest rates, and liquidation thresholds private.
            </p>
          </Card>

          <h2 className="text-xl sm:text-2xl font-semibold mt-8 break-words">Gaming & NFTs</h2>
          <Card className="p-6 mt-4">
            <h3 className="text-lg sm:text-xl font-semibold mb-3 break-words">Private Gaming Assets</h3>
            <p className="text-gray-400">
              On-chain games with hidden information (card games, strategy games) where player moves remain encrypted until reveal.
            </p>
          </Card>

          <h2 className="text-xl sm:text-2xl font-semibold mt-8 break-words">Enterprise Solutions</h2>
          <Card className="p-6 mt-4">
            <h3 className="text-lg sm:text-xl font-semibold mb-3 break-words">Supply Chain Privacy</h3>
            <p className="text-gray-400">
              Track goods and verify authenticity without exposing sensitive business data to competitors.
            </p>
          </Card>

          <Card className="p-6 mt-4">
            <h3 className="text-lg sm:text-xl font-semibold mb-3 break-words">Private Voting & Governance</h3>
            <p className="text-gray-400">
              DAO governance with encrypted votes, preventing vote buying and ensuring true democratic participation.
            </p>
          </Card>
        </div>
      )
    },
    {
      id: 'governance',
      title: 'Governance',
      icon: Users,
      content: (
        <div className="space-y-6">
          <h1 className="text-3xl sm:text-4xl font-bold break-words">Governance</h1>
          
          <h2 className="text-xl sm:text-2xl font-semibold mt-8 break-words">Decentralized Governance Model</h2>
          <p className="text-gray-400">
            ZKEncrypt Network is governed by its community of token holders through a transparent and inclusive DAO structure.
          </p>

          <h2 className="text-xl sm:text-2xl font-semibold mt-8 break-words">Governance Token</h2>
          <Card className="p-6 mt-4">
            <h3 className="text-lg sm:text-xl font-semibold mb-3 break-words">ZKE Token</h3>
            <p className="text-gray-400">The native governance token enables:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-400 ml-4 mt-3">
              <li>Voting on protocol upgrades and parameter changes</li>
              <li>Staking for network security</li>
              <li>Fee discounts on encryption operations</li>
              <li>Treasury allocation decisions</li>
            </ul>
          </Card>

          <h2 className="text-xl sm:text-2xl font-semibold mt-8 break-words">Proposal Process</h2>
          <div className="space-y-4 mt-4">
            <Card className="p-4">
              <h3 className="text-sm sm:text-base font-semibold mb-2 break-words">1. Discussion Phase (7 days)</h3>
              <p className="text-sm text-gray-400">Community discusses proposals in governance forum</p>
            </Card>
            <Card className="p-4">
              <h3 className="text-sm sm:text-base font-semibold mb-2 break-words">2. Voting Phase (5 days)</h3>
              <p className="text-sm text-gray-400">Token holders cast votes on-chain</p>
            </Card>
            <Card className="p-4">
              <h3 className="text-sm sm:text-base font-semibold mb-2 break-words">3. Execution (48 hours timelock)</h3>
              <p className="text-sm text-gray-400">Passed proposals are queued for execution</p>
            </Card>
          </div>

          <h2 className="text-xl sm:text-2xl font-semibold mt-8 break-words">Voting Power</h2>
          <p className="text-gray-400">
            1 ZKE token = 1 vote. Minimum 100,000 ZKE required to create proposals. Quorum requirement: 10% of total supply.
          </p>
        </div>
      )
    },
    {
      id: 'community',
      title: 'Community',
      icon: Users,
      content: (
        <div className="space-y-6">
          <h1 className="text-3xl sm:text-4xl font-bold break-words">Community</h1>
          
          <h2 className="text-xl sm:text-2xl font-semibold mt-8 break-words">Join Our Community</h2>
          <p className="text-gray-400">
            Connect with developers, researchers, and enthusiasts building the future of privacy-preserving blockchain technology.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <Card className="p-6 hover-elevate cursor-pointer" data-testid="card-telegram">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-primary/20 rounded-lg">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold break-words">Telegram</h3>
              </div>
              <p className="text-gray-400 mb-4">Join our main community channel for discussions, updates, and support.</p>
              <a href="https://t.me/ZKEncrypt_Network" target="_blank" rel="noopener noreferrer" data-testid="link-join-telegram">
                <Button variant="outline" className="w-full" data-testid="button-join-telegram">
                  Join Telegram
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </a>
            </Card>

            <Card className="p-6 hover-elevate cursor-pointer" data-testid="card-discord">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-primary/20 rounded-lg">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold break-words">Discord</h3>
              </div>
              <p className="text-gray-400 mb-4">Developer-focused community for technical discussions and collaboration.</p>
              <a href="https://discord.gg/zkencrypt" target="_blank" rel="noopener noreferrer" data-testid="link-join-discord">
                <Button variant="outline" className="w-full" data-testid="button-join-discord">
                  Join Discord
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </a>
            </Card>
          </div>

          <h2 className="text-xl sm:text-2xl font-semibold mt-8 break-words">Contributor Program</h2>
          <Card className="p-6 mt-4">
            <h3 className="text-lg sm:text-xl font-semibold mb-3 break-words">Get Rewarded</h3>
            <p className="text-gray-400">Contribute to the ecosystem and earn ZKE tokens:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-400 ml-4 mt-3">
              <li>Bug bounties for security researchers</li>
              <li>Development grants for dApp builders</li>
              <li>Educational content creation rewards</li>
              <li>Community moderation incentives</li>
            </ul>
          </Card>
        </div>
      )
    },
    {
      id: 'developer',
      title: 'Developer Guide',
      icon: Code,
      content: (
        <div className="space-y-6">
          <h1 className="text-3xl sm:text-4xl font-bold break-words">Developer Guide</h1>
          
          <h2 className="text-xl sm:text-2xl font-semibold mt-8 break-words">Quick Start</h2>
          <Card className="p-6 mt-4 bg-black/50">
            <h3 className="text-base sm:text-lg font-semibold mb-3 break-words">Installation</h3>
            <pre className="bg-black/50 p-4 rounded-lg overflow-x-auto">
              <code className="text-primary text-sm">
{`npm install @zkencrypt/sdk
# or
yarn add @zkencrypt/sdk`}
              </code>
            </pre>
          </Card>

          <Card className="p-6 mt-4 bg-black/50">
            <h3 className="text-base sm:text-lg font-semibold mb-3 break-words">Basic Usage</h3>
            <pre className="bg-black/50 p-4 rounded-lg overflow-x-auto">
              <code className="text-primary text-sm">
{`import { ZKEncrypt } from '@zkencrypt/sdk';

// Initialize client
const zke = new ZKEncrypt({
  network: 'bsc-mainnet',
  privateKey: process.env.PRIVATE_KEY
});

// Encrypt data
const encrypted = await zke.encrypt("sensitive data");

// Compute on encrypted data
const result = await zke.compute(
  encrypted,
  (data) => data.toUpperCase()
);

// Decrypt result
const decrypted = await zke.decrypt(result);`}
              </code>
            </pre>
          </Card>

          <h2 className="text-xl sm:text-2xl font-semibold mt-8 break-words">Smart Contract Integration</h2>
          <Card className="p-6 mt-4 bg-black/50">
            <h3 className="text-base sm:text-lg font-semibold mb-3 break-words">Solidity Example</h3>
            <pre className="bg-black/50 p-4 rounded-lg overflow-x-auto">
              <code className="text-primary text-sm">
{`pragma solidity ^0.8.0;

import "@zkencrypt/contracts/FHE.sol";

contract PrivateVoting {
    mapping(address => bytes) private votes;
    
    function vote(bytes memory encryptedVote) public {
        votes[msg.sender] = encryptedVote;
    }
    
    function tallyVotes() public view returns (bytes memory) {
        // FHE computation on encrypted votes
        return FHE.sum(getAllVotes());
    }
}`}
              </code>
            </pre>
          </Card>

          <h2 className="text-xl sm:text-2xl font-semibold mt-8 break-words">API Reference</h2>
          <div className="space-y-3 mt-4">
            <Card className="p-4">
              <h3 className="text-sm sm:text-base font-semibold break-words">encrypt(data: string): Promise&lt;EncryptedData&gt;</h3>
              <p className="text-sm text-gray-400 mt-2">Encrypts plaintext data using FHE</p>
            </Card>
            <Card className="p-4">
              <h3 className="text-sm sm:text-base font-semibold break-words">decrypt(encrypted: EncryptedData): Promise&lt;string&gt;</h3>
              <p className="text-sm text-gray-400 mt-2">Decrypts FHE-encrypted data</p>
            </Card>
            <Card className="p-4">
              <h3 className="text-sm sm:text-base font-semibold break-words">compute(data: EncryptedData, fn: Function): Promise&lt;EncryptedData&gt;</h3>
              <p className="text-sm text-gray-400 mt-2">Performs homomorphic computation on encrypted data</p>
            </Card>
          </div>
        </div>
      )
    },
    {
      id: 'security',
      title: 'Security & Privacy',
      icon: Lock,
      content: (
        <div className="space-y-6">
          <h1 className="text-3xl sm:text-4xl font-bold break-words">Security & Privacy</h1>
          
          <h2 className="text-xl sm:text-2xl font-semibold mt-8 break-words">Cryptographic Guarantees</h2>
          <Card className="p-6 mt-4 bg-gradient-to-br from-primary/10 to-transparent border-primary/20">
            <h3 className="text-lg sm:text-xl font-semibold mb-3 break-words">256-bit Security Level</h3>
            <p className="text-gray-400">
              Our FHE implementation provides computational security equivalent to 256-bit symmetric encryption, ensuring protection against both classical and quantum adversaries.
            </p>
          </Card>

          <h2 className="text-xl sm:text-2xl font-semibold mt-8 break-words">Security Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <Card className="p-6">
              <h3 className="text-sm sm:text-base font-semibold mb-3 flex items-center gap-2 break-words">
                <Lock className="h-4 w-4 text-primary" /> End-to-End Encryption
              </h3>
              <p className="text-sm text-gray-400">Data remains encrypted throughout its entire lifecycle, from client to blockchain to computation</p>
            </Card>
            <Card className="p-6">
              <h3 className="text-sm sm:text-base font-semibold mb-3 flex items-center gap-2 break-words">
                <Shield className="h-4 w-4 text-primary" /> Zero-Knowledge Proofs
              </h3>
              <p className="text-sm text-gray-400">Verify computation correctness without revealing underlying data</p>
            </Card>
            <Card className="p-6">
              <h3 className="text-sm sm:text-base font-semibold mb-3 flex items-center gap-2 break-words">
                <Lock className="h-4 w-4 text-primary" /> Quantum Resistance
              </h3>
              <p className="text-sm text-gray-400">Lattice-based cryptography secure against quantum computer attacks</p>
            </Card>
            <Card className="p-6">
              <h3 className="text-sm sm:text-base font-semibold mb-3 flex items-center gap-2 break-words">
                <CheckCircle className="h-4 w-4 text-primary" /> Formal Verification
              </h3>
              <p className="text-sm text-gray-400">Smart contracts mathematically proven correct</p>
            </Card>
          </div>

          <h2 className="text-xl sm:text-2xl font-semibold mt-8 break-words">Audit Reports</h2>
          <Card className="p-6 mt-4">
            <h3 className="text-lg sm:text-xl font-semibold mb-3 break-words">Independent Security Audits</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <div className="h-2 w-2 bg-primary rounded-full"></div>
                <span className="text-gray-400">CertiK - Smart Contract Audit (Q4 2024)</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="h-2 w-2 bg-primary rounded-full"></div>
                <span className="text-gray-400">Trail of Bits - Cryptography Review (Q3 2024)</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="h-2 w-2 bg-primary rounded-full"></div>
                <span className="text-gray-400">OpenZeppelin - Protocol Audit (Q2 2024)</span>
              </li>
            </ul>
          </Card>

          <h2 className="text-xl sm:text-2xl font-semibold mt-8 break-words">Bug Bounty Program</h2>
          <Card className="p-6 mt-4 bg-gradient-to-br from-primary/10 to-transparent border-primary/20">
            <h3 className="text-lg sm:text-xl font-semibold mb-3 break-words">Up to $500,000 in Rewards</h3>
            <p className="text-gray-400 mb-4">
              Help us maintain the highest security standards. Report vulnerabilities and earn rewards based on severity.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
              <div>
                <div className="text-2xl font-bold text-primary">$500k</div>
                <div className="text-xs text-gray-400">Critical</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">$100k</div>
                <div className="text-xs text-gray-400">High</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">$25k</div>
                <div className="text-xs text-gray-400">Medium</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">$5k</div>
                <div className="text-xs text-gray-400">Low</div>
              </div>
            </div>
          </Card>
        </div>
      )
    },
    {
      id: 'other',
      title: 'FAQ & Resources',
      icon: FileText,
      content: (
        <div className="space-y-6">
          <h1 className="text-3xl sm:text-4xl font-bold break-words">FAQ & Resources</h1>
          
          <h2 className="text-xl sm:text-2xl font-semibold mt-8 break-words">Frequently Asked Questions</h2>
          
          <Card className="p-6 mt-4">
            <h3 className="text-base sm:text-lg font-semibold mb-2 break-words">What makes ZKEncrypt different from other privacy solutions?</h3>
            <p className="text-gray-400">
              Unlike mixing services or simple encryption, ZKEncrypt uses Fully Homomorphic Encryption to enable computation on encrypted data. This means your data never needs to be decrypted to be useful, providing unprecedented privacy guarantees.
            </p>
          </Card>

          <Card className="p-6 mt-4">
            <h3 className="text-base sm:text-lg font-semibold mb-2 break-words">What are the performance implications of FHE?</h3>
            <p className="text-gray-400">
              Our optimized implementation achieves encryption times under 2 seconds and maintains competitive gas costs on BSC Mainnet. We continue to improve performance through ongoing research and optimization.
            </p>
          </Card>

          <Card className="p-6 mt-4">
            <h3 className="text-base sm:text-lg font-semibold mb-2 break-words">Is ZKEncrypt compatible with existing smart contracts?</h3>
            <p className="text-gray-400">
              Yes! Our SDK provides wrapper functions that make it easy to integrate FHE into existing contracts with minimal code changes. We also offer migration guides and support.
            </p>
          </Card>

          <Card className="p-6 mt-4">
            <h3 className="text-base sm:text-lg font-semibold mb-2 break-words">How can I get started building on ZKEncrypt?</h3>
            <p className="text-gray-400">
              Check out our Developer Guide section for installation instructions, code examples, and API documentation. Join our Discord for technical support and community discussions.
            </p>
          </Card>

          <h2 className="text-xl sm:text-2xl font-semibold mt-8 break-words">Additional Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <Card className="p-4 hover-elevate cursor-pointer" data-testid="card-whitepaper">
              <h3 className="text-sm sm:text-base font-semibold mb-2 flex items-center gap-2 break-words">
                <Book className="h-4 w-4 text-primary" /> Whitepaper
              </h3>
              <p className="text-sm text-gray-400">Technical specification and cryptographic details</p>
            </Card>
            <Card className="p-4 hover-elevate cursor-pointer" data-testid="card-github">
              <h3 className="text-sm sm:text-base font-semibold mb-2 flex items-center gap-2 break-words">
                <Code className="h-4 w-4 text-primary" /> GitHub
              </h3>
              <p className="text-sm text-gray-400">Open-source code repositories</p>
            </Card>
            <Card className="p-4 hover-elevate cursor-pointer" data-testid="card-tutorials">
              <h3 className="text-sm sm:text-base font-semibold mb-2 flex items-center gap-2 break-words">
                <FileText className="h-4 w-4 text-primary" /> Tutorials
              </h3>
              <p className="text-sm text-gray-400">Step-by-step guides for common use cases</p>
            </Card>
            <Card className="p-4 hover-elevate cursor-pointer" data-testid="card-forum">
              <h3 className="text-sm sm:text-base font-semibold mb-2 flex items-center gap-2 break-words">
                <Users className="h-4 w-4 text-primary" /> Forum
              </h3>
              <p className="text-sm text-gray-400">Community discussions and support</p>
            </Card>
          </div>
        </div>
      )
    }
  ];

  const currentSection = sections.find(s => s.id === activeSection);
  const currentIndex = sections.findIndex(s => s.id === activeSection);
  const previousSection = currentIndex > 0 ? sections[currentIndex - 1] : null;
  const nextSection = currentIndex < sections.length - 1 ? sections[currentIndex + 1] : null;

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-xl">
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3" data-testid="link-home">
              <img src={logoImage} alt="ZKEncrypt" className="h-8 w-8" />
              <span className="text-lg font-bold">ZKEncrypt Docs</span>
            </Link>

            <div className="flex items-center gap-2 sm:gap-4">
              <Link href="/" data-testid="link-docs-home" className="hidden sm:block">
                <Button variant="ghost" size="sm" data-testid="button-back-home">
                  <Home className="h-4 w-4 mr-2" />
                  Home
                </Button>
              </Link>
              <Link href="/" data-testid="link-docs-home-mobile" className="sm:hidden">
                <Button variant="ghost" size="icon" data-testid="button-back-home-mobile">
                  <Home className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/dapp" data-testid="link-docs-dapp" className="hidden sm:block">
                <Button size="sm" data-testid="button-enter-dapp">
                  Enter DApp
                </Button>
              </Link>
              <Link href="/dapp" data-testid="link-docs-dapp-mobile" className="sm:hidden">
                <Button size="sm" data-testid="button-enter-dapp-mobile">
                  <span className="text-xs">DApp</span>
                </Button>
              </Link>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden"
                data-testid="button-mobile-menu"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <div className="pt-20 flex">
        {/* Sidebar */}
        <aside className={`fixed lg:sticky top-20 left-0 h-[calc(100vh-5rem)] w-64 border-r border-white/10 bg-black/50 backdrop-blur-lg overflow-y-auto transition-transform duration-300 z-40 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}>
          <nav className="p-6 space-y-1">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => {
                  setActiveSection(section.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left ${
                  activeSection === section.id
                    ? 'bg-primary/20 text-primary'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`}
                data-testid={`nav-${section.id}`}
              >
                <section.icon className="h-5 w-5" />
                <span className="font-medium">{section.title}</span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Content */}
        <main className="flex-1 px-4 sm:px-6 lg:px-12 py-8 max-w-4xl">
          {currentSection?.content}
          
          {/* Navigation Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 mt-12 pt-8 border-t border-white/10">
            {previousSection ? (
              <Button
                variant="outline"
                onClick={() => setActiveSection(previousSection.id)}
                data-testid="button-previous-section"
                className="flex-1 sm:flex-initial justify-start sm:justify-center"
              >
                <ChevronRight className="h-4 w-4 mr-2 rotate-180 flex-shrink-0" />
                <span className="hidden sm:inline">Previous: </span>
                <span className="truncate">{previousSection.title}</span>
              </Button>
            ) : (
              <div className="hidden sm:block" />
            )}
            
            {nextSection && (
              <Button
                onClick={() => setActiveSection(nextSection.id)}
                data-testid="button-next-section"
                className="flex-1 sm:flex-initial justify-end sm:justify-center"
              >
                <span className="hidden sm:inline">Next: </span>
                <span className="truncate">{nextSection.title}</span>
                <ChevronRight className="h-4 w-4 ml-2 flex-shrink-0" />
              </Button>
            )}
          </div>
        </main>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </div>
  );
}
