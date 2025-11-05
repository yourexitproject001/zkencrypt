import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Shield, Zap, Lock, TrendingUp, Globe, CheckCircle } from "lucide-react";
import { Link } from "wouter";
import logoImage from "@assets/Frame 1171274983_1762264065341.png";
import bannerImage from "@assets/Twitter post - 38_1762295098752.png";
import InteractiveDots from "@/components/InteractiveDots";

export default function Blog() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden" style={{ fontFamily: 'Share Tech Mono, monospace' }}>
      {/* Interactive Dot Pattern Background */}
      <InteractiveDots />
      
      {/* Grid Pattern Background */}
      <div className="fixed inset-0 grid-pattern opacity-20 pointer-events-none" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-primary/20 bg-black/80 backdrop-blur-lg">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex h-14 items-center justify-between text-xs">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 cursor-pointer" data-testid="link-home-logo">
              <img src={logoImage} alt="ZKEncrypt AI" className="w-8 h-8 sm:w-10 sm:h-10" data-testid="img-logo-nav" />
              <span className="text-sm sm:text-lg font-bold text-primary" style={{ fontFamily: 'Orbitron, monospace' }}>ZKEncrypt AI</span>
            </Link>

            {/* Left Menu */}
            <div className="hidden lg:flex items-center gap-6 text-white/60">
              <Link href="/" className="hover:text-primary cursor-pointer transition-colors" data-testid="link-home">
                Home
              </Link>
              <Link href="/blog" className="hover:text-primary cursor-pointer transition-colors text-primary" data-testid="link-blog">
                Blog
              </Link>
            </div>

            {/* Right Menu */}
            <div className="hidden lg:flex items-center gap-6 text-white/60">
              <a href="https://zkencrypt-ai.gitbook.io/zkencrypt-ai" target="_blank" rel="noopener noreferrer" className="hover:text-primary cursor-pointer transition-colors" data-testid="link-docs">Documentation</a>
              <a href="https://github.com/ZKEncrypt-AI" target="_blank" rel="noopener noreferrer" className="hover:text-primary cursor-pointer transition-colors" data-testid="link-github-nav">GitHub</a>
            </div>

            {/* CTA Button */}
            <a href="mailto:support@zk-labs.network" data-testid="link-contact-email">
              <Button className="bg-primary text-black hover:bg-primary/90 text-xs font-bold px-4 sm:px-6" data-testid="button-contact">
                <span className="hidden sm:inline">Contact Us</span>
                <span className="sm:hidden">Contact</span>
              </Button>
            </a>
          </div>
        </div>
      </nav>

      {/* Blog Content */}
      <main className="relative pt-20 pb-16 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <Link href="/blog" className="inline-flex items-center gap-2 text-white/60 hover:text-primary transition-colors mb-8" data-testid="link-back-blog">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Back to Blog</span>
          </Link>

          {/* Article Header */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Banner Image */}
            <div className="rounded-2xl overflow-hidden border border-primary/20 shadow-2xl shadow-primary/10">
              <img 
                src={bannerImage} 
                alt="Introducing ZKPaySphere" 
                className="w-full h-auto"
                data-testid="img-blog-banner"
              />
            </div>

            {/* Title */}
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight break-words" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-blog-title">
                Introducing ZKPaySphere: The Autonomous Payment Intelligence Platform
              </h1>
              <p className="text-base sm:text-lg text-white/60 break-words" data-testid="text-blog-date">
                Building the Future of Autonomous Agent Payments
              </p>
            </div>

            {/* Intro Section */}
            <div className="prose prose-invert max-w-none space-y-6">
              <p className="text-base sm:text-lg text-white/80 leading-relaxed break-words" data-testid="text-blog-intro">
                <span className="text-primary font-bold">ZKPaySphere</span> represents a groundbreaking advancement in blockchain payment infrastructure, specifically engineered as an <span className="text-primary">Autonomous Payment Intelligence Platform</span> built upon the ZKEncrypt AI foundation. This sophisticated system introduces a new paradigm where artificial intelligence agents can independently manage, process, and optimize payment transactions across decentralized networks without human intervention.
              </p>
              <p className="text-base sm:text-lg text-white/80 leading-relaxed break-words" data-testid="text-blog-intro-2">
                At its core, ZKPaySphere functions as an intelligent intermediary layer that enables seamless financial interactions between AI agents operating within the ZKEncrypt ecosystem and external autonomous systems across various blockchain networks. The platform leverages advanced machine learning algorithms to continuously analyze transaction patterns, optimize routing strategies, and adapt to evolving network conditions in real-time.
              </p>
              <p className="text-base sm:text-lg text-white/80 leading-relaxed break-words" data-testid="text-blog-intro-3">
                What distinguishes ZKPaySphere from traditional payment gateways is its self-evolving architecture. The system employs sophisticated learning mechanisms that allow it to improve decision-making capabilities with each processed transaction. By maintaining a comprehensive understanding of historical payment data while preserving cryptographic privacy through Fully Homomorphic Encryption, ZKPaySphere creates an increasingly efficient payment network that benefits all participants without compromising sensitive financial information.
              </p>
              <p className="text-base sm:text-lg text-white/80 leading-relaxed break-words" data-testid="text-blog-intro-4">
                This intelligent payment infrastructure is designed to support the emerging economy of autonomous agents—where AI systems can independently conduct business, negotiate terms, and settle transactions with unprecedented speed and security. ZKPaySphere bridges the gap between cutting-edge cryptographic privacy and practical financial automation, creating new possibilities for decentralized AI-driven commerce.
              </p>
            </div>

            {/* SDK Integration Section */}
            <div className="bg-gradient-to-br from-primary/10 to-transparent border border-primary/30 rounded-2xl p-6 sm:p-8 space-y-6">
              <h2 className="text-xl sm:text-2xl font-bold text-primary break-words" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-sdk-title">
                Developer-Friendly SDK Architecture
              </h2>
              <p className="text-white/80 text-sm sm:text-base leading-relaxed break-words" data-testid="text-sdk-description">
                Our comprehensive software development kit provides developers with powerful tools to build sophisticated AI-driven payment systems. Through the ZKPaySphere SDK, development teams can create autonomous agents capable of:
              </p>

              {/* Features Grid */}
              <div className="grid gap-6 sm:gap-8">
                {/* Feature 1 */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center">
                      <Zap className="w-6 h-6 text-primary" data-testid="icon-autonomous-negotiate" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg sm:text-xl font-bold text-white break-words" data-testid="text-feature-negotiate-title">
                      Intelligent Cost Optimization
                    </h3>
                    <p className="text-white/70 text-sm sm:text-base leading-relaxed break-words" data-testid="text-feature-negotiate-description">
                      Deploy AI agents that dynamically evaluate and select the most cost-efficient payment routes across multiple blockchain networks including Solana and cross-chain protocols like Wormhole and LayerZero. These agents utilize encrypted decision-making models powered by Fully Homomorphic Encryption to maintain strategic advantage while optimizing transaction costs in real-time.
                    </p>
                  </div>
                </motion.div>

                {/* Feature 2 */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-primary" data-testid="icon-micropayments" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg sm:text-xl font-bold text-white break-words" data-testid="text-feature-micropayments-title">
                      Lightning-Fast Transaction Processing
                    </h3>
                    <p className="text-white/70 text-sm sm:text-base leading-relaxed break-words" data-testid="text-feature-micropayments-description">
                      Enable high-frequency microtransaction capabilities through the x402 protocol, achieving settlement finality in under <span className="text-primary font-bold">400 milliseconds</span> per transaction. Each payment is cryptographically validated using zero-knowledge proof systems, ensuring complete transaction integrity without requiring custodial services or centralized intermediaries.
                    </p>
                  </div>
                </motion.div>

                {/* Feature 3 */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center">
                      <Shield className="w-6 h-6 text-primary" data-testid="icon-risk-management" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg sm:text-xl font-bold text-white break-words" data-testid="text-feature-risk-title">
                      Privacy-Preserving Risk Assessment
                    </h3>
                    <p className="text-white/70 text-sm sm:text-base leading-relaxed break-words" data-testid="text-feature-risk-description">
                      Implement real-time compliance monitoring and risk evaluation using FHE-encrypted analytical frameworks. The system performs comprehensive counterparty assessments and regulatory compliance checks while maintaining absolute data confidentiality, ensuring that sensitive financial information remains encrypted throughout the entire evaluation process.
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Key Features Section */}
            <div className="space-y-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-white break-words" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-key-features-title">
                Key Features
              </h2>

              {/* Features List */}
              <div className="space-y-6">
                {/* Privacy-First Routing */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="bg-black/40 border border-primary/20 rounded-xl p-6 hover:border-primary/40 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-1">
                      <Lock className="w-6 h-6 text-primary" data-testid="icon-privacy-routing" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-bold text-primary break-words" data-testid="text-privacy-routing-title">
                        Encrypted Payment Pathfinding
                      </h3>
                      <p className="text-white/70 text-sm sm:text-base leading-relaxed break-words" data-testid="text-privacy-routing-description">
                        ZKPaySphere employs advanced homomorphic computation to determine optimal payment routes while operating entirely on encrypted data. This groundbreaking approach ensures that routing algorithms can analyze network conditions, evaluate costs, and select transaction paths without any intermediary nodes gaining access to transaction details, amounts, or participant identities.
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Cross-Chain Interoperability */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="bg-black/40 border border-primary/20 rounded-xl p-6 hover:border-primary/40 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-1">
                      <Globe className="w-6 h-6 text-primary" data-testid="icon-cross-chain" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-bold text-primary break-words" data-testid="text-cross-chain-title">
                        Multi-Chain Compatibility
                      </h3>
                      <p className="text-white/70 text-sm sm:text-base leading-relaxed break-words" data-testid="text-cross-chain-description">
                        Built with native support for heterogeneous blockchain environments, ZKPaySphere enables AI agents to seamlessly execute transactions across different network architectures. The platform intelligently manages liquidity pools, bridges, and protocol differences, allowing autonomous systems to operate efficiently whether conducting payments on Solana, Ethereum Virtual Machine compatible chains, or emerging Layer 2 solutions.
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Verifiable Settlement */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="bg-black/40 border border-primary/20 rounded-xl p-6 hover:border-primary/40 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-1">
                      <CheckCircle className="w-6 h-6 text-primary" data-testid="icon-verifiable-settlement" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-bold text-primary break-words" data-testid="text-verifiable-settlement-title">
                        Transparent Transaction Verification
                      </h3>
                      <p className="text-white/70 text-sm sm:text-base leading-relaxed break-words" data-testid="text-verifiable-settlement-description">
                        Every transaction processed through ZKPaySphere maintains a complete cryptographic audit trail accessible via <a href="https://x402scan.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline" data-testid="link-x402scan">x402scan.com</a>, our dedicated blockchain explorer. This comprehensive logging system enables stakeholders to independently verify payment execution, validate zero-knowledge proofs, and confirm settlement finality while preserving the confidentiality of sensitive transaction parameters through selective disclosure mechanisms.
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Call to Action */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="bg-gradient-to-r from-primary/20 via-primary/10 to-transparent border border-primary/30 rounded-2xl p-8 sm:p-12 text-center space-y-6"
            >
              <div className="inline-block px-6 py-2 bg-primary/20 border border-primary/40 rounded-full mb-4">
                <span className="text-primary font-bold text-sm tracking-wider" data-testid="text-coming-soon-badge">COMING SOON</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white break-words" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-cta-title">
                ZKPaySphere Launch Timeline
              </h2>
              <p className="text-white/70 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed break-words" data-testid="text-cta-description">
                The ZKPaySphere platform is currently in advanced development and testing phases. Our team is working diligently to deliver a production-ready system that meets the highest standards of security, performance, and reliability. Stay connected with our community for the latest updates on the official launch date, early access programs, and developer previews.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a href="https://x.com/ZKEncrypt_AI" target="_blank" rel="noopener noreferrer" data-testid="link-cta-twitter">
                  <Button className="bg-primary text-black hover:bg-primary/90 px-6 sm:px-8 py-4 sm:py-6 text-sm font-bold w-full sm:w-auto" data-testid="button-follow-twitter">
                    Follow Development Updates
                  </Button>
                </a>
                <a href="https://x.com/i/communities/1984974913162432927" target="_blank" rel="noopener noreferrer" data-testid="link-cta-community">
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 px-6 sm:px-8 py-4 sm:py-6 text-sm w-full sm:w-auto" data-testid="button-join-community">
                    Join Our Community
                  </Button>
                </a>
              </div>
            </motion.div>
          </motion.article>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative border-t border-primary/20 py-8 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-white/60 text-xs sm:text-sm break-words" data-testid="text-footer-copyright">
            © 2025 ZKEncrypt AI. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
