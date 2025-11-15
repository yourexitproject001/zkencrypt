import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, Clock, CheckCircle2, Zap, Shield, Lock } from "lucide-react";
import bannerImage from "@assets/Twitter post - 51_1763222946840.png";
import logoImage from "@assets/Frame 1171274983_1762264065341.png";
import InteractiveDots from "@/components/InteractiveDots";

export default function BlogZKEncryptZama() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden" style={{ fontFamily: 'Share Tech Mono, monospace' }}>
      <InteractiveDots />
      <div className="fixed inset-0 grid-pattern opacity-20 pointer-events-none" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-primary/20 bg-black/80 backdrop-blur-lg">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex h-14 items-center justify-between text-xs">
            <Link href="/">
              <div className="flex items-center gap-3 cursor-pointer" data-testid="link-home">
                <img src={logoImage} alt="ZKEncrypt AI" className="w-8 h-8 sm:w-10 sm:h-10" data-testid="img-logo-nav" />
                <span className="text-sm sm:text-lg font-bold text-primary" style={{ fontFamily: 'Orbitron, monospace' }}>ZKEncrypt AI</span>
              </div>
            </Link>

            <div className="hidden lg:flex items-center gap-6 text-white/60">
              <Link href="/app" className="hover:text-primary cursor-pointer transition-colors" data-testid="link-app">
                Dashboard
              </Link>
              <Link href="/iq" className="hover:text-primary cursor-pointer transition-colors" data-testid="link-iq">
                IQ
              </Link>
              <Link href="/blog" className="hover:text-primary cursor-pointer transition-colors" data-testid="link-blog">
                Blog
              </Link>
              <a href="https://zkencrypt-ai.gitbook.io/zkencrypt-ai" target="_blank" rel="noopener noreferrer" className="hover:text-primary cursor-pointer transition-colors" data-testid="link-docs">Documentation</a>
              <a href="https://github.com/ZKEncrypt-AI" target="_blank" rel="noopener noreferrer" className="hover:text-primary cursor-pointer transition-colors" data-testid="link-github-nav">GitHub</a>
            </div>

            <Link href="/blog">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 text-xs font-bold px-4 sm:px-6" data-testid="button-back-blog">
                Back to Blog
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Article Content */}
      <article className="relative pt-20 pb-16 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <Link href="/blog">
            <button className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8" data-testid="button-back">
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Blog</span>
            </button>
          </Link>

          {/* Banner Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <img 
              src={bannerImage} 
              alt="ZKEncrypt AI vs Zama" 
              className="w-full rounded-2xl border-2 border-primary/30"
              data-testid="img-banner"
            />
          </motion.div>

          {/* Article Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h1 className="text-3xl sm:text-5xl font-bold mb-6 leading-tight" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-title">
              ZKEncrypt AI vs Zama: Building the Infrastructure Layer for Encrypted AI on Solana
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-white/60 mb-8 text-sm">
              <div className="flex items-center gap-2" data-testid="container-date">
                <Calendar className="w-4 h-4 text-primary" />
                <span>November 15, 2025</span>
              </div>
              <div className="flex items-center gap-2" data-testid="container-read-time">
                <Clock className="w-4 h-4 text-primary" />
                <span>8 min read</span>
              </div>
            </div>

            <p className="text-lg text-white/80 mb-8 leading-relaxed" data-testid="text-intro">
              Understanding the distinction between cryptographic primitives and production infrastructure is crucial in the FHE ecosystem. While Zama provides the foundational mathematics that powers Fully Homomorphic Encryption, ZKEncrypt AI builds the complete infrastructure layer that makes encrypted AI agents deployable, scalable, and economically viable on Solana.
            </p>
          </motion.div>

          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="prose prose-invert max-w-none"
          >
            {/* Section 1: Understanding Zama */}
            <section className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-primary" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-section-zama">
                Zama: The Foundation of FHE Technology
              </h2>
              
              <div className="bg-black/40 border border-primary/20 rounded-xl p-6 mb-6">
                <p className="text-white/90 leading-relaxed mb-4">
                  Zama has established itself as the leading cryptography company in the FHE space, recently securing a $1 billion valuation in their Series B funding round. Their core contribution to the ecosystem is <strong className="text-primary">TFHE-rs</strong> (Threshold Fully Homomorphic Encryption in Rust), a production-grade implementation of FHE that enables computations on encrypted data.
                </p>
                
                <h3 className="text-xl font-bold text-white mb-4 mt-6" style={{ fontFamily: 'Orbitron, monospace' }}>What Zama Provides:</h3>
                
                <ul className="space-y-3 mb-0">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-white/80"><strong className="text-white">High-Performance Cryptographic Operations:</strong> Boolean and integer operations directly on ciphertext without decryption, maintaining post-quantum security guarantees</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-white/80"><strong className="text-white">Multi-Language Support:</strong> Comprehensive APIs in Rust, C, and WebAssembly, enabling developers to integrate FHE into diverse technology stacks</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-white/80"><strong className="text-white">Enterprise-Grade Licensing:</strong> BSD 3-Clause Clear License with commercial patent protection, ensuring legal clarity for production deployments</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-white/80"><strong className="text-white">Audited Security:</strong> Rigorous cryptographic audits and peer-reviewed implementations that have become industry standard for privacy-preserving machine learning</span>
                  </li>
                </ul>
              </div>

              <p className="text-white/80 leading-relaxed">
                Zama excels at what they do best: providing the <strong className="text-primary">mathematical foundation</strong> and cryptographic primitives. Their TFHE implementation is the engine that powers encrypted computation, but it requires significant infrastructure work to deploy in real-world blockchain applications.
              </p>
            </section>

            {/* Section 2: ZKEncrypt AI's Infrastructure */}
            <section className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-primary" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-section-zkencrypt">
                ZKEncrypt AI: The Solana-Native Infrastructure Layer
              </h2>
              
              <p className="text-white/90 leading-relaxed mb-6">
                ZKEncrypt AI addresses the critical gap between cryptographic primitives and production-ready applications. We've built a complete infrastructure stack that extends Zama's TFHE-rs with Solana-specific optimizations, enabling developers to deploy encrypted AI agents that compute, transact, and govern without ever exposing plaintext data.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-black/40 border border-primary/20 rounded-xl p-6 hover:border-primary/60 transition-all">
                  <Shield className="w-10 h-10 text-primary mb-4" />
                  <h3 className="text-lg font-bold text-white mb-3" style={{ fontFamily: 'Orbitron, monospace' }}>SVM-Optimized Batching</h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    Process 256 encrypted values per ciphertext in under 120ms, with intelligent noise budget tracking that fits within Solana's 1.4M compute unit transaction limit
                  </p>
                </div>

                <div className="bg-black/40 border border-primary/20 rounded-xl p-6 hover:border-primary/60 transition-all">
                  <Zap className="w-10 h-10 text-primary mb-4" />
                  <h3 className="text-lg font-bold text-white mb-3" style={{ fontFamily: 'Orbitron, monospace' }}>zk-STARK Verification</h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    Compact proof wrappers that verify TFHE computation outputs directly in SVM programs under 250ms, ensuring mathematical correctness without trusted setup
                  </p>
                </div>

                <div className="bg-black/40 border border-primary/20 rounded-xl p-6 hover:border-primary/60 transition-all">
                  <Lock className="w-10 h-10 text-primary mb-4" />
                  <h3 className="text-lg font-bold text-white mb-3" style={{ fontFamily: 'Orbitron, monospace' }}>x402 Micropayments</h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    Autonomous payment routing for AI agents using encrypted spending patterns, enabling non-custodial commerce without revealing transaction details
                  </p>
                </div>

                <div className="bg-black/40 border border-primary/20 rounded-xl p-6 hover:border-primary/60 transition-all">
                  <CheckCircle2 className="w-10 h-10 text-primary mb-4" />
                  <h3 className="text-lg font-bold text-white mb-3" style={{ fontFamily: 'Orbitron, monospace' }}>Train-to-Earn Protocol</h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    Submit encrypted training data, receive zk-STARK proofs, earn $ZKE rewards, with Crust IPFS pinning for immutable, decentralized storage
                  </p>
                </div>
              </div>
            </section>

            {/* Section 3: Technical Architecture */}
            <section className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-primary" style={{ fontFamily: 'Orbitron, monospace' }}>
                Technical Architecture: From Primitives to Protocol
              </h2>

              <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/30 rounded-xl p-6 mb-6">
                <h3 className="text-xl font-bold text-white mb-4" style={{ fontFamily: 'Orbitron, monospace' }}>ZKPaySphere: Autonomous AI Agent System</h3>
                <p className="text-white/80 leading-relaxed mb-4">
                  Our flagship implementation demonstrates the power of combining Zama's cryptography with production infrastructure. ZKPaySphere learns spending patterns and routing strategies entirely from ciphertext, without ever decrypting sensitive financial data.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-white/70">Pattern recognition on encrypted transaction histories</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-white/70">Autonomous routing optimization using FHE-based machine learning</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-white/70">Real-time performance metrics: +320% routing accuracy, +78% context retention</span>
                  </li>
                </ul>
              </div>

              <div className="bg-black/40 border border-primary/20 rounded-xl p-6 mb-6">
                <h3 className="text-xl font-bold text-white mb-4" style={{ fontFamily: 'Orbitron, monospace' }}>FHE Privacy Mixer: Cross-Chain Encrypted Swaps</h3>
                <p className="text-white/80 leading-relaxed mb-4">
                  The privacy mixer extends FHE capabilities across 50+ blockchains, supporting 1,600+ assets with end-to-end encryption throughout the entire swap lifecycle.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-black/60 rounded-lg p-4 border border-primary/10">
                    <p className="text-sm text-white/60 mb-1">Amount Encryption</p>
                    <p className="font-mono text-xs text-primary">Groth16 zkSNARK Proofs</p>
                  </div>
                  <div className="bg-black/60 rounded-lg p-4 border border-primary/10">
                    <p className="text-sm text-white/60 mb-1">Address Shielding</p>
                    <p className="font-mono text-xs text-primary">TFHE Address Encryption</p>
                  </div>
                  <div className="bg-black/60 rounded-lg p-4 border border-primary/10">
                    <p className="text-sm text-white/60 mb-1">Routing Protocol</p>
                    <p className="font-mono text-xs text-primary">Wormhole + LayerZero</p>
                  </div>
                  <div className="bg-black/60 rounded-lg p-4 border border-primary/10">
                    <p className="text-sm text-white/60 mb-1">Obfuscation Layer</p>
                    <p className="font-mono text-xs text-primary">AI Entropy Injection</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 4: Comparison Table */}
            <section className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-primary" style={{ fontFamily: 'Orbitron, monospace' }}>
                Comprehensive Comparison: Primitives vs Protocol
              </h2>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse bg-black/40 rounded-xl overflow-hidden">
                  <thead>
                    <tr className="border-b border-primary/30">
                      <th className="text-left p-4 text-primary font-bold">Aspect</th>
                      <th className="text-left p-4 text-white font-bold">Zama (Primitives)</th>
                      <th className="text-left p-4 text-white font-bold">ZKEncrypt AI (Protocol)</th>
                    </tr>
                  </thead>
                  <tbody className="text-white/80 text-sm">
                    <tr className="border-b border-primary/10">
                      <td className="p-4 font-semibold text-white">Core Focus</td>
                      <td className="p-4">TFHE cryptography & primitives</td>
                      <td className="p-4 text-primary">Encrypted AI agent deployment on Solana</td>
                    </tr>
                    <tr className="border-b border-primary/10">
                      <td className="p-4 font-semibold text-white">On-Chain Settlement</td>
                      <td className="p-4">Off-chain computation only</td>
                      <td className="p-4 text-primary">zk-STARKs verify TFHE in &lt;250ms on SVM</td>
                    </tr>
                    <tr className="border-b border-primary/10">
                      <td className="p-4 font-semibold text-white">Payment Infrastructure</td>
                      <td className="p-4">Not provided</td>
                      <td className="p-4 text-primary">x402 micropayments + autonomous routing</td>
                    </tr>
                    <tr className="border-b border-primary/10">
                      <td className="p-4 font-semibold text-white">Data Ownership</td>
                      <td className="p-4">Not addressed</td>
                      <td className="p-4 text-primary">Train-to-Earn + Crust IPFS pinning</td>
                    </tr>
                    <tr className="border-b border-primary/10">
                      <td className="p-4 font-semibold text-white">Cross-Chain Support</td>
                      <td className="p-4">Not provided</td>
                      <td className="p-4 text-primary">50+ chains, 1,600+ assets with FHE shielding</td>
                    </tr>
                    <tr className="border-b border-primary/10">
                      <td className="p-4 font-semibold text-white">Developer Experience</td>
                      <td className="p-4">SDK integration required</td>
                      <td className="p-4 text-primary">Drag-and-drop canvas, deploy in minutes</td>
                    </tr>
                    <tr className="border-b border-primary/10">
                      <td className="p-4 font-semibold text-white">Governance Model</td>
                      <td className="p-4">Corporate structure</td>
                      <td className="p-4 text-primary">$ZKE DAO staking + on-chain execution</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-white">AI Oracle Integration</td>
                      <td className="p-4">Not provided</td>
                      <td className="p-4 text-primary">FHE-wrapped OpenAI/Claude/Gemini APIs</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 5: Market Positioning */}
            <section className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-primary" style={{ fontFamily: 'Orbitron, monospace' }}>
                Market Positioning & Value Proposition
              </h2>

              <div className="bg-gradient-to-br from-primary/20 to-primary/5 border-2 border-primary/40 rounded-xl p-8 mb-6">
                <h3 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Orbitron, monospace' }}>Why This Matters</h3>
                <p className="text-white/90 leading-relaxed mb-4">
                  Zama's $1 billion valuation reflects their market leadership in FHE cryptographic primitives—the fundamental mathematics that makes privacy-preserving computation possible. Their technology is essential, battle-tested, and widely adopted.
                </p>
                <p className="text-white/90 leading-relaxed mb-4">
                  ZKEncrypt AI captures a different but complementary market: the <strong className="text-primary">application infrastructure layer</strong>. We transform encrypted computation from a cryptographic research topic into revenue-generating business models through:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <Zap className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-white/80"><strong className="text-white">Micropayment Economics:</strong> x402 protocol enables AI agents to autonomously transact, creating new business models impossible with traditional payment rails</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Zap className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-white/80"><strong className="text-white">Data Marketplaces:</strong> Train-to-Earn incentivizes encrypted data contribution while maintaining zero-knowledge privacy guarantees</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Zap className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-white/80"><strong className="text-white">Privacy-Preserving DeFi:</strong> FHE mixer enables compliant cross-chain swaps without sacrificing user privacy or regulatory compatibility</span>
                  </li>
                </ul>
              </div>

              <p className="text-white/80 leading-relaxed">
                We don't compete with Zama—we extend their technology into production environments. By solving enterprise adoption challenges (deployment complexity, blockchain integration, economic incentives), ZKEncrypt AI makes FHE accessible to developers who need encrypted AI capabilities without cryptography expertise.
              </p>
            </section>

            {/* Section 6: Live Implementation */}
            <section className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-primary" style={{ fontFamily: 'Orbitron, monospace' }}>
                Live Implementation & Proof of Work
              </h2>

              <div className="bg-black/60 border border-primary/30 rounded-xl p-6 mb-6">
                <p className="text-white/90 leading-relaxed mb-6">
                  Unlike vaporware projects, ZKEncrypt AI delivers production-ready infrastructure today. Our implementation is fully open-source, verifiable on-chain, and launching with a comprehensive dashboard.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
                    <h4 className="font-bold text-white mb-2">TFHE-rs Extensions</h4>
                    <a href="https://github.com/ZKEncrypt-AI/zkencrypt-fhe" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 text-sm font-mono break-all">
                      github.com/ZKEncrypt-AI/zkencrypt-fhe
                    </a>
                  </div>
                  <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
                    <h4 className="font-bold text-white mb-2">Full SDK & CLI Tools</h4>
                    <a href="https://github.com/ZKEncrypt-AI" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 text-sm font-mono break-all">
                      github.com/ZKEncrypt-AI
                    </a>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-primary/20 to-transparent border-l-4 border-primary p-4 rounded">
                  <p className="text-white/90 mb-2">
                    <strong className="text-primary">Dashboard Launch:</strong> Monday, November 17, 2025 at 15:00 UTC
                  </p>
                  <Link href="/app">
                    <span className="text-primary hover:text-primary/80 text-sm font-mono cursor-pointer">
                      → View Live Countdown
                    </span>
                  </Link>
                </div>
              </div>
            </section>

            {/* Section 7: Ecosystem Benefits */}
            <section className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-primary" style={{ fontFamily: 'Orbitron, monospace' }}>
                Benefits for the Broader Ecosystem
              </h2>

              <p className="text-white/90 leading-relaxed mb-6">
                The relationship between Zama and ZKEncrypt AI demonstrates the healthy maturation of the FHE ecosystem. Specialized companies focus on what they do best:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-black/40 border border-yellow-500/30 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-yellow-500 mb-4" style={{ fontFamily: 'Orbitron, monospace' }}>Zama's Contribution</h3>
                  <ul className="space-y-3 text-white/70 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-500 mt-1">▸</span>
                      <span>Cryptographic research & peer review</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-500 mt-1">▸</span>
                      <span>Security audits & compliance</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-500 mt-1">▸</span>
                      <span>Performance optimization at math layer</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-500 mt-1">▸</span>
                      <span>Multi-language SDK development</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-black/40 border border-primary/30 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-primary mb-4" style={{ fontFamily: 'Orbitron, monospace' }}>ZKEncrypt AI's Contribution</h3>
                  <ul className="space-y-3 text-white/70 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">▸</span>
                      <span>Blockchain-native integration (Solana SVM)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">▸</span>
                      <span>Economic incentive design (x402, Train-to-Earn)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">▸</span>
                      <span>Developer tooling & no-code deployment</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">▸</span>
                      <span>AI agent orchestration & automation</span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Conclusion */}
            <section className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-primary" style={{ fontFamily: 'Orbitron, monospace' }}>
                The Path Forward
              </h2>

              <div className="bg-gradient-to-br from-primary/10 via-black/40 to-black/60 border-2 border-primary/30 rounded-xl p-8">
                <p className="text-white/90 leading-relaxed mb-4 text-lg">
                  The future of encrypted AI requires both world-class cryptography and production-ready infrastructure. Zama provides the former; ZKEncrypt AI delivers the latter.
                </p>
                <p className="text-white/90 leading-relaxed mb-4">
                  As FHE technology matures from academic research into commercial deployment, the ecosystem needs specialized infrastructure that handles blockchain integration, economic incentives, and developer experience. That's precisely what we've built.
                </p>
                <p className="text-white/90 leading-relaxed mb-6">
                  Our vision: <strong className="text-primary">Deploy encrypted AI agents in minutes. Compute on ciphertext. Verify with zero-knowledge proofs. Trust nothing but mathematics.</strong>
                </p>

                <div className="border-t border-primary/30 pt-6">
                  <p className="text-white/70 text-sm mb-4">Ready to build with production FHE on Solana?</p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/app">
                      <Button className="bg-primary text-black hover:bg-primary/90 px-6 py-3 text-sm font-bold" data-testid="button-dashboard">
                        View Dashboard Countdown
                      </Button>
                    </Link>
                    <a href="https://github.com/ZKEncrypt-AI" target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 px-6 py-3 text-sm" data-testid="button-github">
                        Explore GitHub
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </motion.div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-16 border-t border-primary/20 pt-12"
          >
            <h3 className="text-2xl font-bold mb-6 text-center" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-cta-title">
              Join the Encrypted AI Revolution
            </h3>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a href="https://x.com/ZKEncrypt_AI" target="_blank" rel="noopener noreferrer" data-testid="link-cta-twitter">
                <Button className="bg-primary text-black hover:bg-primary/90 px-6 sm:px-8 py-4 sm:py-6 text-sm font-bold w-full sm:w-auto" data-testid="button-follow-twitter">
                  Follow on Twitter
                </Button>
              </a>
              <a href="https://x.com/i/communities/1984974913162432927" target="_blank" rel="noopener noreferrer" data-testid="link-cta-community">
                <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 px-6 sm:px-8 py-4 sm:py-6 text-sm w-full sm:w-auto" data-testid="button-join-community">
                  Join Community
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </article>
    </div>
  );
}
