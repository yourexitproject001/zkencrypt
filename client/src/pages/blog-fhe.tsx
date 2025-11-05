import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Lock, Cpu, Zap, Shield, Database, CheckCircle } from "lucide-react";
import { Link } from "wouter";
import logoImage from "@assets/Frame 1171274983_1762264065341.png";
import bannerImage from "@assets/Twitter post - 44_1762378682157.png";
import InteractiveDots from "@/components/InteractiveDots";

export default function BlogFHE() {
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
                alt="ZKEncrypt AI: Production FHE on Solana" 
                className="w-full h-auto object-cover"
                data-testid="img-article-banner"
              />
            </div>

            {/* Title & Meta */}
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-sm text-white/60">
                <span data-testid="text-article-date">February 2025</span>
                <span>•</span>
                <span data-testid="text-article-category">Privacy Technology</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-white break-words leading-tight" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-article-title">
                ZKEncrypt AI: The First-Mover in Production FHE on Solana
              </h1>
              <p className="text-base sm:text-lg text-primary font-bold break-words" data-testid="text-article-subtitle">
                Building the Future of Encrypted Computation
              </p>
            </div>

            {/* Intro Section */}
            <div className="prose prose-invert max-w-none space-y-6">
              <p className="text-base sm:text-lg text-white/80 leading-relaxed break-words" data-testid="text-intro-1">
                <span className="text-primary font-bold">Fully Homomorphic Encryption (FHE)</span> represents the pinnacle of modern cryptographic achievement—a technology that enables computational operations to be performed directly on encrypted data without requiring decryption at any stage. While many organizations continue to rely on traditional "encryption at rest" methodologies, this approach fundamentally misses the critical vulnerability window: the moment when data must be decrypted for processing.
              </p>
              <p className="text-base sm:text-lg text-white/80 leading-relaxed break-words" data-testid="text-intro-2">
                FHE eliminates this vulnerability entirely by maintaining encryption throughout the entire computational lifecycle. This breakthrough enables the execution of sophisticated artificial intelligence models, complex risk assessment engines, and intricate payment processing logic while operating exclusively on raw ciphertext. The final output reveals itself only at the authorized endpoint, ensuring that sensitive information remains protected from exposure at every intermediate step.
              </p>
              <p className="text-base sm:text-lg text-white/80 leading-relaxed break-words" data-testid="text-intro-3">
                <span className="text-primary font-bold">ZKEncrypt AI</span> stands as the pioneering production-ready FHE infrastructure built specifically for the Solana blockchain ecosystem. This is not a theoretical framework confined to academic research papers, nor is it a limited proof-of-concept demonstration. Instead, ZKEncrypt AI represents a comprehensive, battle-tested system currently in advanced development, designed to enable developers to build privacy-preserving applications with unprecedented security guarantees.
              </p>
              <p className="text-base sm:text-lg text-white/80 leading-relaxed break-words" data-testid="text-intro-4">
                Our platform leverages the high-performance capabilities of Solana's architecture to deliver FHE-based privacy solutions at a scale previously thought impossible in blockchain environments. By combining cutting-edge lattice-based cryptography with Solana's exceptional transaction throughput, ZKEncrypt AI enables privacy-preserving computations that can support real-world production workloads while maintaining the security guarantees that FHE promises.
              </p>
            </div>

            {/* Why FHE Changes Everything Section */}
            <div className="bg-gradient-to-br from-primary/10 to-transparent border border-primary/30 rounded-2xl p-6 sm:p-8 space-y-6">
              <h2 className="text-xl sm:text-2xl font-bold text-primary break-words" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-section-title">
                Why FHE Transforms the Privacy Landscape
              </h2>
              <p className="text-white/80 text-sm sm:text-base leading-relaxed break-words" data-testid="text-section-description">
                Traditional approaches to data privacy create significant vulnerabilities during the computation phase. FHE fundamentally redesigns how we think about secure computation by maintaining cryptographic protection throughout the entire processing pipeline.
              </p>

              {/* Comparison Table */}
              <div className="overflow-x-auto">
                <table className="w-full border-collapse" data-testid="table-fhe-comparison">
                  <thead>
                    <tr className="border-b border-primary/30">
                      <th className="text-left p-4 text-sm sm:text-base font-bold text-primary break-words" data-testid="table-header-problem">Security Challenge</th>
                      <th className="text-left p-4 text-sm sm:text-base font-bold text-white/60 break-words" data-testid="table-header-legacy">Legacy Approach</th>
                      <th className="text-left p-4 text-sm sm:text-base font-bold text-primary break-words" data-testid="table-header-zkencrypt">ZKEncrypt FHE Solution</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm sm:text-base">
                    <tr className="border-b border-primary/10 hover:bg-primary/5 transition-colors">
                      <td className="p-4 text-white font-semibold break-words" data-testid="table-cell-problem-1">
                        <div className="flex items-start gap-3">
                          <Lock className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                          <span>Data exposure during computation</span>
                        </div>
                      </td>
                      <td className="p-4 text-white/60 break-words" data-testid="table-cell-legacy-1">
                        Decrypt data → process in plaintext → re-encrypt results (vulnerable window of exposure)
                      </td>
                      <td className="p-4 text-primary/90 break-words" data-testid="table-cell-zkencrypt-1">
                        Zero decryption required — TFHE-rs lattice operations executed directly on ciphertext, maintaining encryption end-to-end
                      </td>
                    </tr>
                    <tr className="border-b border-primary/10 hover:bg-primary/5 transition-colors">
                      <td className="p-4 text-white font-semibold break-words" data-testid="table-cell-problem-2">
                        <div className="flex items-start gap-3">
                          <Database className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                          <span>Oracle trust dependencies</span>
                        </div>
                      </td>
                      <td className="p-4 text-white/60 break-words" data-testid="table-cell-legacy-2">
                        API calls transmit plaintext data to third-party services (OpenAI, Claude, Gemini)
                      </td>
                      <td className="p-4 text-primary/90 break-words" data-testid="table-cell-zkencrypt-2">
                        FHE-encrypted API endpoints ensure input data and output results remain encrypted throughout entire oracle interaction lifecycle
                      </td>
                    </tr>
                    <tr className="border-b border-primary/10 hover:bg-primary/5 transition-colors">
                      <td className="p-4 text-white font-semibold break-words" data-testid="table-cell-problem-3">
                        <div className="flex items-start gap-3">
                          <Cpu className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                          <span>Zero-knowledge performance limitations for AI</span>
                        </div>
                      </td>
                      <td className="p-4 text-white/60 break-words" data-testid="table-cell-legacy-3">
                        ZK proofs verify computational correctness but cannot execute complex computations directly
                      </td>
                      <td className="p-4 text-primary/90 break-words" data-testid="table-cell-zkencrypt-3">
                        Hybrid architecture: FHE performs encrypted computation, ZK verifies execution integrity with Groth16 proof generation under 200 milliseconds
                      </td>
                    </tr>
                    <tr className="hover:bg-primary/5 transition-colors">
                      <td className="p-4 text-white font-semibold break-words" data-testid="table-cell-problem-4">
                        <div className="flex items-start gap-3">
                          <Zap className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                          <span>Blockchain scalability constraints</span>
                        </div>
                      </td>
                      <td className="p-4 text-white/60 break-words" data-testid="table-cell-legacy-4">
                        Complete re-execution of all operations on-chain creates computational bottlenecks and prohibitive costs
                      </td>
                      <td className="p-4 text-primary/90 break-words" data-testid="table-cell-zkencrypt-4">
                        Off-chain FHE worker infrastructure handles intensive computations, Solana validates cryptographic proofs, enabling 1M+ operations daily
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Technical Architecture Section */}
            <div className="space-y-6">
              <h2 className="text-xl sm:text-2xl font-bold text-white break-words" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-architecture-title">
                Production-Grade Technical Architecture
              </h2>

              <div className="grid gap-6">
                {/* Feature 1 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-black/40 border border-primary/20 rounded-xl p-6 hover:border-primary/40 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-12 h-12 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center">
                        <Shield className="w-6 h-6 text-primary" data-testid="icon-lattice-crypto" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-bold text-primary break-words" data-testid="text-feature-lattice-title">
                        TFHE-rs Lattice Cryptography
                      </h3>
                      <p className="text-white/70 text-sm sm:text-base leading-relaxed break-words" data-testid="text-feature-lattice-description">
                        Our implementation utilizes the cutting-edge TFHE-rs library, which provides highly optimized lattice-based cryptographic operations specifically designed for homomorphic encryption schemes. This enables us to perform arbitrary depth circuits on encrypted data while maintaining 128-bit security parameters, ensuring that computational results remain indistinguishable from random noise to any unauthorized party attempting to analyze the ciphertext.
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Feature 2 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-black/40 border border-primary/20 rounded-xl p-6 hover:border-primary/40 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-12 h-12 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center">
                        <Database className="w-6 h-6 text-primary" data-testid="icon-hybrid-system" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-bold text-primary break-words" data-testid="text-feature-hybrid-title">
                        Hybrid FHE-ZK Verification System
                      </h3>
                      <p className="text-white/70 text-sm sm:text-base leading-relaxed break-words" data-testid="text-feature-hybrid-description">
                        ZKEncrypt AI combines the computational power of Fully Homomorphic Encryption with the verification efficiency of zero-knowledge proof systems. While FHE handles the actual encrypted computation workload, our Groth16-based ZK proof layer provides succinct verification that computations were executed correctly. This dual-layer approach achieves proof generation in under 200 milliseconds, enabling real-time verification of complex encrypted operations without sacrificing security guarantees.
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Feature 3 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="bg-black/40 border border-primary/20 rounded-xl p-6 hover:border-primary/40 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-12 h-12 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center">
                        <Zap className="w-6 h-6 text-primary" data-testid="icon-solana-integration" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-bold text-primary break-words" data-testid="text-feature-solana-title">
                        Solana-Native Integration
                      </h3>
                      <p className="text-white/70 text-sm sm:text-base leading-relaxed break-words" data-testid="text-feature-solana-description">
                        By leveraging Solana's exceptional throughput capabilities and low-latency finality, ZKEncrypt AI achieves production-scale encrypted computation that can support over one million daily operations. Our architecture utilizes off-chain FHE worker nodes for computationally intensive homomorphic operations, while Solana's on-chain programs validate cryptographic proofs and coordinate the decentralized worker network. This separation of concerns ensures that the blockchain layer remains efficient while enabling arbitrarily complex encrypted computations.
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Feature 4 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="bg-black/40 border border-primary/20 rounded-xl p-6 hover:border-primary/40 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-12 h-12 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center">
                        <Cpu className="w-6 h-6 text-primary" data-testid="icon-ai-oracles" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-bold text-primary break-words" data-testid="text-feature-ai-title">
                        Encrypted AI Oracle Infrastructure
                      </h3>
                      <p className="text-white/70 text-sm sm:text-base leading-relaxed break-words" data-testid="text-feature-ai-description">
                        Our platform provides seamless integration with leading artificial intelligence service providers including OpenAI, Anthropic's Claude, and Google's Gemini through FHE-encrypted API endpoints. This means developers can leverage state-of-the-art language models and AI capabilities without ever exposing their users' sensitive input data to the model providers. The entire request-response cycle remains encrypted, with only the authorized end user possessing the decryption keys necessary to reveal the AI-generated output.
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
              transition={{ delay: 0.6 }}
              className="bg-gradient-to-r from-primary/20 via-primary/10 to-transparent border border-primary/30 rounded-2xl p-8 sm:p-12 text-center space-y-6"
            >
              <div className="inline-block px-6 py-2 bg-primary/20 border border-primary/40 rounded-full mb-4">
                <span className="text-primary font-bold text-sm tracking-wider" data-testid="text-coming-soon-badge">COMING SOON</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white break-words" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-cta-title">
                Production FHE Launch Timeline
              </h2>
              <p className="text-white/70 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed break-words" data-testid="text-cta-description">
                ZKEncrypt AI's production-ready FHE infrastructure is currently in advanced development and rigorous testing phases. Our team is working to deliver a robust, secure, and scalable system that will revolutionize privacy-preserving computation on Solana. Stay connected with our community for the latest updates on mainnet launch, early access programs, and developer previews.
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
    </div>
  );
}
