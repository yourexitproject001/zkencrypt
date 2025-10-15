import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  Shield, 
  Lock, 
  Zap, 
  Network, 
  Database, 
  ShieldCheck, 
  Key,
  Cloud,
  ArrowRight,
  Menu,
  X,
  ChevronRight,
  CheckCircle,
  Code,
  Coins,
  Bot,
  Cpu,
  Gamepad2,
  Github,
  Twitter,
  Send
} from "lucide-react";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-lg">
        <nav className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <Shield className="h-8 w-8 text-primary" data-testid="icon-logo" />
              <span className="text-xl font-bold" data-testid="text-logo">ZKEncrypt Network</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm text-gray-400 hover:text-primary transition-colors" data-testid="link-features">Features</a>
              <a href="#technology" className="text-sm text-gray-400 hover:text-primary transition-colors" data-testid="link-technology">Technology</a>
              <a href="#use-cases" className="text-sm text-gray-400 hover:text-primary transition-colors" data-testid="link-use-cases">Use Cases</a>
              <a href="#about" className="text-sm text-gray-400 hover:text-primary transition-colors" data-testid="link-about">About</a>
            </div>

            {/* CTA Button */}
            <div className="hidden md:block">
              <Button variant="default" className="gap-2" data-testid="button-enter-network">
                Enter Network
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-white/10 py-4" data-testid="menu-mobile">
              <div className="flex flex-col gap-4">
                <a href="#features" className="text-sm text-gray-400 hover:text-primary transition-colors" onClick={() => setMobileMenuOpen(false)} data-testid="link-mobile-features">Features</a>
                <a href="#technology" className="text-sm text-gray-400 hover:text-primary transition-colors" onClick={() => setMobileMenuOpen(false)} data-testid="link-mobile-technology">Technology</a>
                <a href="#use-cases" className="text-sm text-gray-400 hover:text-primary transition-colors" onClick={() => setMobileMenuOpen(false)} data-testid="link-mobile-use-cases">Use Cases</a>
                <a href="#about" className="text-sm text-gray-400 hover:text-primary transition-colors" onClick={() => setMobileMenuOpen(false)} data-testid="link-mobile-about">About</a>
                <Button variant="default" className="w-full gap-2" data-testid="button-mobile-enter-network">
                  Enter Network
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        {/* Animated Gradient Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-radial from-primary/20 via-transparent to-transparent blur-3xl animate-pulse-slow"></div>
          <div className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-gradient-radial from-blue-500/10 via-transparent to-transparent blur-3xl"></div>
          {/* Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        </div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div 
            className="mx-auto max-w-4xl text-center"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.h1 
              className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl mb-6" 
              data-testid="text-hero-title"
              variants={fadeInUp}
            >
              The Future of{" "}
              <span className="text-primary">Encrypted Computing</span>
            </motion.h1>
            <motion.p 
              className="text-lg lg:text-xl text-gray-400 mb-8 leading-relaxed" 
              data-testid="text-hero-subtitle"
              variants={fadeInUp}
            >
              ZKEncrypt Network is revolutionizing Web3 and AI security with the first FHE (Fully Homomorphic Encryption) infrastructure, enabling true end-to-end encryption without compromise.
            </motion.p>
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              variants={fadeInUp}
            >
              <Button size="lg" variant="default" className="gap-2 text-lg" data-testid="button-get-started">
                Get Started
                <ArrowRight className="h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="gap-2 text-lg border-primary text-primary" data-testid="button-read-docs">
                Read Documentation
                <ChevronRight className="h-5 w-5" />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Statistics Showcase */}
      <section className="py-16 lg:py-24 border-y border-white/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.div variants={scaleIn}>
              <Card className="p-8 text-center hover-elevate" data-testid="card-stat-1">
                <div className="text-5xl lg:text-6xl font-bold text-primary mb-4" data-testid="text-stat-security">23%</div>
                <div className="text-sm text-gray-400">Security Improvement</div>
              </Card>
            </motion.div>
            <motion.div variants={scaleIn}>
              <Card className="p-8 text-center hover-elevate" data-testid="card-stat-2">
                <div className="text-5xl lg:text-6xl font-bold text-primary mb-4" data-testid="text-stat-cost">$0.01</div>
                <div className="text-sm text-gray-400">Transaction Cost</div>
              </Card>
            </motion.div>
            <motion.div variants={scaleIn}>
              <Card className="p-8 text-center hover-elevate" data-testid="card-stat-3">
                <div className="text-5xl lg:text-6xl font-bold text-primary mb-4" data-testid="text-stat-speed">7 sec</div>
                <div className="text-sm text-gray-400">Processing Time</div>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="text-features-title">
              Revolutionary <span className="text-primary">Technology</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Unlike conventional encryption, FHE allows computations on encrypted data without decryption
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp}>
              <Card className="p-8 hover-elevate h-full" data-testid="card-feature-httpz">
                <Shield className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-3">HTTPZ Protocol</h3>
                <p className="text-gray-400">Quantum-resistant, fully encrypted internet protocol that keeps data encrypted during storage, transfer, and computation.</p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="p-8 hover-elevate h-full" data-testid="card-feature-fhe">
                <Lock className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-3">FHE Infrastructure</h3>
                <p className="text-gray-400">First productized Fully Homomorphic Encryption infrastructure for Web3, enabling secure computations on encrypted data.</p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="p-8 hover-elevate h-full" data-testid="card-feature-zero-trust">
                <ShieldCheck className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-3">Zero-Trust Ecosystem</h3>
                <p className="text-gray-400">Create a digital ecosystem where data remains encrypted throughout transmission and computation.</p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="p-8 hover-elevate h-full" data-testid="card-feature-ai">
                <Zap className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-3">Secure AI Computing</h3>
                <p className="text-gray-400">Enable secure AI computations on encrypted data using FHE, protecting sensitive information in decentralized environments.</p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="p-8 hover-elevate h-full" data-testid="card-feature-integration">
                <Network className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-3">Seamless Integration</h3>
                <p className="text-gray-400">Integrates with Zero-Knowledge Proofs (ZK), Multi-Party Computation (MPC), and Trusted Execution Environments (TEE).</p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="p-8 hover-elevate h-full" data-testid="card-feature-cross-chain">
                <Database className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-3">Cross-Chain Security</h3>
                <p className="text-gray-400">Leading advancements in cross-chain security, fair consensus, and privacy-preserving AI for the future of Web3.</p>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Technology Comparison */}
      <section id="technology" className="py-20 lg:py-32 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="text-comparison-title">
              Evolution of <span className="text-primary">Security</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-3xl mx-auto">
              From vulnerable Web2 infrastructure to the fully encrypted future with ZKEncrypt
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="p-8" data-testid="card-web2">
              <div className="text-red-400 mb-4">
                <Key className="h-10 w-10" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Web2 Security Gap</h3>
              <p className="text-gray-400 mb-4">HTTPS encrypts data in transit but exposes it upon reaching servers. User data remains accessible to banks, tech giants, and cloud providers.</p>
              <div className="flex items-center gap-2 text-sm text-red-400">
                <X className="h-4 w-4" />
                <span>Vulnerable to breaches</span>
              </div>
            </Card>

            <Card className="p-8" data-testid="card-web3">
              <div className="text-yellow-400 mb-4">
                <Network className="h-10 w-10" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Web3 Challenge</h3>
              <p className="text-gray-400 mb-4">Decentralization eliminates trusted intermediaries but introduces new security risks requiring paradigm shift in encryption.</p>
              <div className="flex items-center gap-2 text-sm text-yellow-400">
                <ShieldCheck className="h-4 w-4" />
                <span>Partial protection</span>
              </div>
            </Card>

            <Card className="p-8 border-primary" data-testid="card-zkencrypt">
              <div className="text-primary mb-4">
                <Shield className="h-10 w-10" />
              </div>
              <h3 className="text-xl font-semibold mb-3">ZKEncrypt Solution</h3>
              <p className="text-gray-400 mb-4">HTTPZ protocol keeps data encrypted during storage, transfer, and computation—eliminating reliance on centralized entities.</p>
              <div className="flex items-center gap-2 text-sm text-primary">
                <CheckCircle className="h-4 w-4" />
                <span>Complete encryption</span>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Partnership & Funding */}
      <section id="about" className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="text-5xl lg:text-6xl font-bold text-primary mb-4" data-testid="text-funding">$12.5M</div>
            <h2 className="text-2xl lg:text-3xl font-semibold mb-4">Raised in Funding</h2>
            <p className="text-gray-400">Backed by industry-leading investors and research grants</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {["Binance Labs", "Cogitent", "Hashkey", "Animoca Brands", "Chainlink", "Ethereum Foundation"].map((investor) => (
              <div 
                key={investor} 
                className="p-6 text-center text-gray-500 hover:text-primary transition-colors font-semibold"
                data-testid={`text-investor-${investor.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {investor}
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <p className="text-gray-400 max-w-3xl mx-auto">
              Partnering with industry leaders such as Zama, ZKEncrypt Network is accelerating the adoption of FHE technology. 
              First to implement TFHE-rs v1.0.0 in real-world applications with multiple open-source FHE-Rust codebases.
            </p>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section id="use-cases" className="py-20 lg:py-32 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="text-use-cases-title">
              Powering the <span className="text-primary">Future</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Enhancing security across AI, DeFi, DePin, RWA, gaming, and beyond
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="p-8 hover-elevate group" data-testid="card-use-case-defi">
              <Coins className="h-12 w-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-semibold mb-3">DeFi</h3>
              <p className="text-gray-400">Secure financial transactions with end-to-end encryption, protecting sensitive trading data and user privacy.</p>
            </Card>

            <Card className="p-8 hover-elevate group" data-testid="card-use-case-ai">
              <Bot className="h-12 w-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-semibold mb-3">Decentralized AI</h3>
              <p className="text-gray-400">Enable secure AI computations across distributed nodes while keeping data encrypted and protected from manipulation.</p>
            </Card>

            <Card className="p-8 hover-elevate group" data-testid="card-use-case-depin">
              <Cpu className="h-12 w-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-semibold mb-3">DePin</h3>
              <p className="text-gray-400">Decentralized physical infrastructure networks with quantum-resistant security and privacy-preserving protocols.</p>
            </Card>

            <Card className="p-8 hover-elevate group" data-testid="card-use-case-rwa">
              <Database className="h-12 w-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-semibold mb-3">Real World Assets</h3>
              <p className="text-gray-400">Tokenize and manage real-world assets with enterprise-grade encryption and compliance-ready security.</p>
            </Card>

            <Card className="p-8 hover-elevate group" data-testid="card-use-case-gaming">
              <Gamepad2 className="h-12 w-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-semibold mb-3">Gaming</h3>
              <p className="text-gray-400">Protect in-game assets and player data with cutting-edge encryption for next-generation blockchain gaming.</p>
            </Card>

            <Card className="p-8 hover-elevate group" data-testid="card-use-case-voting">
              <CheckCircle className="h-12 w-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-semibold mb-3">Secure Voting</h3>
              <p className="text-gray-400">Enable transparent, tamper-proof voting systems with complete privacy and verifiable results.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section 1 */}
      <section className="py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-blue-500/10 to-primary/10"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        
        <div className="relative mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6" data-testid="text-cta-enter-title">
            Enter the <span className="text-primary">Network</span>
          </h2>
          <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
            Join the revolution in encrypted computing. Experience the future of Web3 and AI security with ZKEncrypt Network.
          </p>
          <Button size="lg" variant="default" className="gap-2 text-lg" data-testid="button-join-network">
            Join the Network
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* CTA Section 2 - Developers */}
      <section className="py-20 lg:py-32 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6" data-testid="text-developers-title">
                Build On <span className="text-primary">ZKEncrypt</span>
              </h2>
              <p className="text-lg text-gray-400 mb-8">
                Access our comprehensive developer tools, documentation, and SDKs to integrate FHE encryption into your applications. 
                Build the next generation of secure, privacy-preserving applications.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" variant="default" className="gap-2" data-testid="button-view-docs">
                  <Code className="h-5 w-5" />
                  View Documentation
                </Button>
                <Button size="lg" variant="outline" className="gap-2 border-primary text-primary" data-testid="button-github">
                  <Github className="h-5 w-5" />
                  GitHub
                </Button>
              </div>
            </div>

            <Card className="p-8 bg-gradient-to-br from-white/[0.05] to-transparent">
              <div className="font-mono text-sm text-primary mb-4">// Quick Start</div>
              <pre className="text-sm text-gray-300 overflow-x-auto">
                <code>{`import { ZKEncrypt } from '@zkencrypt/sdk';

const client = new ZKEncrypt({
  apiKey: process.env.ZKENCRYPT_KEY
});

// Encrypt data with FHE
const encrypted = await client.encrypt(
  sensitiveData
);

// Compute on encrypted data
const result = await client.compute(
  encrypted,
  operation
);`}</code>
              </pre>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Company */}
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-about">About</a></li>
                <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-team">Team</a></li>
                <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-careers">Careers</a></li>
                <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-blog">Blog</a></li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-documentation">Documentation</a></li>
                <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-whitepaper">Whitepaper</a></li>
                <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-research">Research</a></li>
                <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-github-footer">GitHub</a></li>
              </ul>
            </div>

            {/* Community */}
            <div>
              <h3 className="font-semibold mb-4">Community</h3>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-discord">Discord</a></li>
                <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-twitter-footer">Twitter</a></li>
                <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-telegram">Telegram</a></li>
                <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-forum">Forum</a></li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="font-semibold mb-4">Stay Updated</h3>
              <p className="text-gray-400 mb-4 text-sm">Subscribe to our newsletter for the latest updates</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                  data-testid="input-newsletter"
                />
                <Button size="icon" variant="default" data-testid="button-subscribe">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Shield className="h-6 w-6 text-primary" />
              <span className="text-sm text-gray-400">© 2024 ZKEncrypt Network. All rights reserved.</span>
            </div>

            <div className="flex gap-6">
              <a href="#" className="text-gray-400 hover:text-primary transition-colors" data-testid="link-twitter-social">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors" data-testid="link-github-social">
                <Github className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors" data-testid="link-telegram-social">
                <Send className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
