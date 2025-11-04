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
          <Link href="/" className="inline-flex items-center gap-2 text-white/60 hover:text-primary transition-colors mb-8" data-testid="link-back-home">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Back to Home</span>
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
            <div className="prose prose-invert max-w-none">
              <p className="text-base sm:text-lg text-white/80 leading-relaxed break-words" data-testid="text-blog-intro">
                We are excited to announce <span className="text-primary font-bold">ZKPaySphere</span>, a specialized platform built on ZKEncrypt AI to power <span className="text-primary">Autonomous Payment Intelligence</span>. ZKPaySphere is designed to learn about transactions and handle autonomous payments between ZKEncrypt and other agents outside the ZKEncrypt network. ZKPaySphere will grow and learn from every interaction starting with us.
              </p>
            </div>

            {/* SDK Integration Section */}
            <div className="bg-gradient-to-br from-primary/10 to-transparent border border-primary/30 rounded-2xl p-6 sm:p-8 space-y-6">
              <h2 className="text-xl sm:text-2xl font-bold text-primary break-words" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-sdk-title">
                Seamless SDK Integration
              </h2>
              <p className="text-white/80 text-sm sm:text-base leading-relaxed break-words" data-testid="text-sdk-description">
                ZKPaySphere integrates seamlessly with our SDK, enabling developers to deploy AI agents that:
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
                      Autonomously Negotiate Payments
                    </h3>
                    <p className="text-white/70 text-sm sm:text-base leading-relaxed break-words" data-testid="text-feature-negotiate-description">
                      Agents optimize costs across Solana and multichain bridges (e.g., Wormhole, LayerZero) using FHE-encrypted decision models.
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
                      Execute Micropayments
                    </h3>
                    <p className="text-white/70 text-sm sm:text-base leading-relaxed break-words" data-testid="text-feature-micropayments-description">
                      x402 triggers per-query settlements in <span className="text-primary font-bold">&lt;400 ms</span>, verified via ZK proofs—non-custodial and tamper-proof.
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
                      Manage Risk in Real-Time
                    </h3>
                    <p className="text-white/70 text-sm sm:text-base leading-relaxed break-words" data-testid="text-feature-risk-description">
                      FHE-wrapped analytics assess counterparty compliance without revealing data, ensuring regulatory alignment.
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
                        Privacy-First Routing
                      </h3>
                      <p className="text-white/70 text-sm sm:text-base leading-relaxed break-words" data-testid="text-privacy-routing-description">
                        Compute payment paths on ciphertexts, reveal nothing to intermediaries.
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Scalable Throughput */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="bg-black/40 border border-primary/20 rounded-xl p-6 hover:border-primary/40 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-1">
                      <Globe className="w-6 h-6 text-primary" data-testid="icon-scalable-throughput" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-bold text-primary break-words" data-testid="text-scalable-throughput-title">
                        Scalable Throughput
                      </h3>
                      <p className="text-white/70 text-sm sm:text-base leading-relaxed break-words" data-testid="text-scalable-throughput-description">
                        Off-chain workers handle <span className="text-primary font-bold">1M+ transactions/day</span> at <span className="text-primary font-bold">128-bit security</span>.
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
                        Verifiable Settlement
                      </h3>
                      <p className="text-white/70 text-sm sm:text-base leading-relaxed break-words" data-testid="text-verifiable-settlement-description">
                        Audit trails on <a href="https://x402scan.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline" data-testid="link-x402scan">x402scan.com</a> for every agentic transaction.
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
              <h2 className="text-2xl sm:text-3xl font-bold text-white break-words" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-cta-title">
                Ready to Build with ZKPaySphere?
              </h2>
              <p className="text-white/70 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed break-words" data-testid="text-cta-description">
                Join the future of autonomous payment intelligence. Integrate ZKPaySphere into your AI agents and unlock privacy-preserving, scalable payment solutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a href="https://zkencrypt-ai.gitbook.io/zkencrypt-ai" target="_blank" rel="noopener noreferrer" data-testid="link-cta-docs">
                  <Button className="bg-primary text-black hover:bg-primary/90 px-6 sm:px-8 py-4 sm:py-6 text-sm font-bold w-full sm:w-auto" data-testid="button-read-docs">
                    Read Documentation
                  </Button>
                </a>
                <a href="https://github.com/ZKEncrypt-AI" target="_blank" rel="noopener noreferrer" data-testid="link-cta-github">
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 px-6 sm:px-8 py-4 sm:py-6 text-sm w-full sm:w-auto" data-testid="button-github-blog">
                    View on GitHub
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
