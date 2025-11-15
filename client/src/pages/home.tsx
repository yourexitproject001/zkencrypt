import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Shield, Zap, Lock, Network, Bot, Coins, Shuffle, Send, Database, CheckCircle, FileText } from "lucide-react";
import puzzleImage1 from "@assets/download (100)_1762262224326.png";
import puzzleImage2 from "@assets/download (99)_1762262224327.png";
import logoImage from "@assets/Frame 1171274983_1762264065341.png";
import InteractiveDots from "@/components/InteractiveDots";

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const { scrollYProgress } = useScroll();
  const featuresRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Calculate rotation based on scroll position for features section
  const getCardRotation = (index: number) => {
    const startScroll = 1000; // Start rotating after scrolling 1000px
    const endScroll = 2000;   // Stop at 2000px
    const maxRotation = 15;   // Max 15 degrees rotation
    
    if (scrollY < startScroll) return 0;
    if (scrollY > endScroll) return index % 2 === 0 ? maxRotation : -maxRotation;
    
    const progress = (scrollY - startScroll) / (endScroll - startScroll);
    const rotation = progress * maxRotation;
    return index % 2 === 0 ? rotation : -rotation;
  };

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
            <div className="flex items-center gap-3">
              <img src={logoImage} alt="ZKEncrypt AI" className="w-8 h-8 sm:w-10 sm:h-10" data-testid="img-logo-nav" />
              <span className="text-sm sm:text-lg font-bold text-primary" style={{ fontFamily: 'Orbitron, monospace' }}>ZKEncrypt AI</span>
            </div>

            {/* Left Menu */}
            <div className="hidden lg:flex items-center gap-6 text-white/60">
              <a href="#about" className="hover:text-primary cursor-pointer transition-colors" data-testid="link-about">About</a>
              <a href="#technology" className="hover:text-primary cursor-pointer transition-colors" data-testid="link-technology">Technology</a>
              <a href="#features" className="hover:text-primary cursor-pointer transition-colors" data-testid="link-features">Features</a>
            </div>

            {/* Right Menu */}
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

            {/* CTA Button */}
            <a href="mailto:support@zk-labs.network">
              <Button className="bg-primary text-black hover:bg-primary/90 text-xs font-bold px-4 sm:px-6" data-testid="button-contact">
                <span className="hidden sm:inline">Contact Us</span>
                <span className="sm:hidden">Contact</span>
              </Button>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 pb-16 sm:pb-32 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl sm:text-6xl lg:text-8xl font-bold mb-6 leading-tight break-words" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-hero-main">
              Privacy-Preserving
              <br />
              <span className="text-primary">AI Infrastructure</span>
              <br />
              <span className="text-white/60">on Solana</span>
            </h1>
            
            <p className="text-base sm:text-lg text-white/70 max-w-3xl mx-auto mb-8 sm:mb-12 break-words" data-testid="text-hero-subtitle">
              ZKEncrypt AI brings Fully Homomorphic Encryption (FHE) to AI agents, enabling encrypted computation 
              with x402 micropayments for truly private, verifiable AI on the blockchain.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a href="https://zkencrypt-ai.gitbook.io/zkencrypt-ai" target="_blank" rel="noopener noreferrer">
                <Button className="bg-primary text-black hover:bg-primary/90 px-6 sm:px-8 py-4 sm:py-6 text-sm font-bold w-full sm:w-auto" data-testid="button-learn-more">
                  Learn More
                </Button>
              </a>
              <a href="https://github.com/ZKEncrypt-AI" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 px-6 sm:px-8 py-4 sm:py-6 text-sm w-full sm:w-auto" data-testid="button-github-hero">
                  View on GitHub
                </Button>
              </a>
            </div>
          </motion.div>

          {/* Animated Puzzle Graphics */}
          <motion.div 
            className="mt-12 sm:mt-16 flex flex-col sm:flex-row gap-8 justify-center items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            <img 
              src={puzzleImage1} 
              alt="Encryption Network" 
              className="w-48 sm:w-64 h-auto opacity-80 hover:opacity-100 transition-opacity"
              data-testid="img-puzzle-1"
            />
            <img 
              src={puzzleImage2} 
              alt="Decentralized Connections" 
              className="w-48 sm:w-64 h-auto opacity-80 hover:opacity-100 transition-opacity"
              data-testid="img-puzzle-2"
            />
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs text-white/40">
          Scroll to explore
        </div>
      </section>

      {/* What is ZKEncrypt Section */}
      <section id="about" className="relative py-16 sm:py-32 px-4 sm:px-8 border-t border-primary/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 sm:gap-16 items-center">
            <div>
              <div className="inline-block bg-primary/20 border border-primary px-3 py-1 text-xs font-bold mb-4 sm:mb-6" data-testid="tag-protocol">
                Protocol for Private Data
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-4 sm:mb-6 break-words" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-what-heading">
                What is ZKEncrypt AI?
              </h2>
              <p className="text-sm sm:text-base text-white/70 leading-relaxed break-words" data-testid="text-what-desc">
                ZKEncrypt AI is a cutting-edge platform that combines Fully Homomorphic Encryption (FHE) 
                with blockchain technology to enable AI agents to perform encrypted computations while 
                maintaining complete privacy. Our x402 micropayment system allows for efficient, 
                privacy-preserving transactions under $0.01 on Solana's high-throughput network.
              </p>
            </div>
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-primary/10 border border-primary p-4 sm:p-6 hover:bg-primary/20 transition-all" data-testid="card-stat-1">
                  <div className="text-2xl sm:text-4xl font-bold text-primary" style={{ fontFamily: 'Orbitron, monospace' }}>50k+</div>
                  <div className="text-xs sm:text-sm text-white/60 mt-2">TPS on Solana</div>
                </div>
                <div className="bg-primary/10 border border-primary p-4 sm:p-6 hover:bg-primary/20 transition-all" data-testid="card-stat-2">
                  <div className="text-2xl sm:text-4xl font-bold text-primary" style={{ fontFamily: 'Orbitron, monospace' }}>$0.01</div>
                  <div className="text-xs sm:text-sm text-white/60 mt-2">Micropayments</div>
                </div>
                <div className="bg-primary/10 border border-primary p-4 sm:p-6 hover:bg-primary/20 transition-all" data-testid="card-stat-3">
                  <div className="text-2xl sm:text-4xl font-bold text-primary" style={{ fontFamily: 'Orbitron, monospace' }}>100%</div>
                  <div className="text-xs sm:text-sm text-white/60 mt-2">Private</div>
                </div>
                <div className="bg-primary/10 border border-primary p-4 sm:p-6 hover:bg-primary/20 transition-all" data-testid="card-stat-4">
                  <div className="text-2xl sm:text-4xl font-bold text-primary" style={{ fontFamily: 'Orbitron, monospace' }}>FHE</div>
                  <div className="text-xs sm:text-sm text-white/60 mt-2">Encryption</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Technologies Section */}
      <section id="technology" className="relative py-16 sm:py-32 px-4 sm:px-8 border-t border-primary/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 break-words" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-tech-heading">
              Core Technologies
            </h2>
            <p className="text-sm sm:text-base text-white/60 max-w-2xl mx-auto break-words" data-testid="text-tech-subtitle">
              Built on three foundational pillars of privacy and verification
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                icon: <Lock className="w-8 h-8 sm:w-12 sm:h-12" />,
                title: "Fully Homomorphic Encryption",
                desc: "Perform computations on encrypted data without ever decrypting it, ensuring complete privacy throughout the entire process."
              },
              {
                icon: <Shield className="w-8 h-8 sm:w-12 sm:h-12" />,
                title: "Zero-Knowledge Proofs",
                desc: "Verify authenticity and integrity of data without revealing the underlying information, providing verifiable privacy."
              },
              {
                icon: <Bot className="w-8 h-8 sm:w-12 sm:h-12" />,
                title: "Verifiable AI",
                desc: "Enable AI agents to prove their computations are correct while keeping the data encrypted and private."
              }
            ].map((tech, idx) => (
              <motion.div 
                key={idx}
                className="border border-primary/20 p-6 sm:p-8 hover:border-primary/60 transition-all group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                data-testid={`card-tech-${idx + 1}`}
              >
                <div 
                  className="text-primary mb-4 transition-all duration-500"
                  style={{
                    transform: 'rotate(0deg)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = `rotate(${idx % 2 === 0 ? '360' : '-360'}deg)`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'rotate(0deg)';
                  }}
                >
                  {tech.icon}
                </div>
                <h3 className="text-lg sm:text-xl font-bold mb-3 break-words" style={{ fontFamily: 'Orbitron, monospace' }} data-testid={`text-tech-title-${idx + 1}`}>
                  {tech.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/60 leading-relaxed break-words" data-testid={`text-tech-desc-${idx + 1}`}>
                  {tech.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy Mixer Section */}
      <section className="relative py-16 sm:py-32 px-4 sm:px-8 border-t border-primary/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 sm:gap-16 items-center">
            <div>
              <div className="inline-block bg-primary/20 border border-primary px-3 py-1 text-xs font-bold mb-4 sm:mb-6" data-testid="tag-mixer">
                Privacy Solution
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-4 sm:mb-6 break-words" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-mixer-heading">
                ZKEncrypt
                <br />
                <span className="text-primary">Privacy Mixer</span>
              </h2>
              <p className="text-sm sm:text-base text-white/70 leading-relaxed break-words mb-6" data-testid="text-mixer-desc">
                Our privacy mixer provides complete transaction anonymity by breaking the link between 
                sender and receiver addresses. Using advanced cryptographic techniques, the mixer ensures 
                your transactions remain completely private and untraceable on the blockchain.
              </p>
              <ul className="text-xs sm:text-sm text-white/60 space-y-3">
                <li className="flex items-start gap-2">
                  <Shield className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Complete transaction anonymity with FHE</span>
                </li>
                <li className="flex items-start gap-2">
                  <Shuffle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Break on-chain transaction links</span>
                </li>
                <li className="flex items-start gap-2">
                  <Lock className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Zero-knowledge proof verification</span>
                </li>
              </ul>
            </div>
            <div className="relative">
              <div className="bg-primary/10 border border-primary p-8 sm:p-12">
                <div className="flex items-center justify-center gap-4 mb-8">
                  <Shuffle className="w-16 h-16 sm:w-24 sm:h-24 text-primary animate-pulse" />
                </div>
                <div className="text-center">
                  <h3 className="text-xl sm:text-2xl font-bold text-primary mb-4" style={{ fontFamily: 'Orbitron, monospace' }}>
                    Private Mixing Service
                  </h3>
                  <p className="text-xs sm:text-sm text-white/60">
                    Enhanced privacy for your blockchain transactions
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rotating Features Section with Scroll */}
      <section id="features" ref={featuresRef} className="relative py-16 sm:py-32 px-4 sm:px-8 border-t border-primary/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 break-words" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-features-heading">
              Key Features
            </h2>
            <p className="text-sm sm:text-base text-white/60 max-w-2xl mx-auto break-words" data-testid="text-features-subtitle">
              Powerful capabilities for privacy-preserving AI applications
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                icon: <Lock className="w-6 h-6 sm:w-8 sm:h-8" />,
                title: "FHE Encryption",
                desc: "Encrypt and decrypt data using fully homomorphic encryption while maintaining computational capabilities."
              },
              {
                icon: <Coins className="w-6 h-6 sm:w-8 sm:h-8" />,
                title: "x402 Micropayments",
                desc: "Execute privacy-preserving micropayments with ZK-proof verification on Solana's fast network."
              },
              {
                icon: <Bot className="w-6 h-6 sm:w-8 sm:h-8" />,
                title: "AI Oracle",
                desc: "Query encrypted AI oracles that process data without ever accessing the unencrypted information."
              },
              {
                icon: <Zap className="w-6 h-6 sm:w-8 sm:h-8" />,
                title: "Private Swaps",
                desc: "Execute shielded DeFi swaps with encrypted amounts for complete transaction privacy."
              },
              {
                icon: <Network className="w-6 h-6 sm:w-8 sm:h-8" />,
                title: "Encrypted Economies",
                desc: "Build AI agent economies where payments for FHE-secured oracles and ML models remain private."
              },
              {
                icon: <Shield className="w-6 h-6 sm:w-8 sm:h-8" />,
                title: "Hybrid Privacy Rails",
                desc: "Combine x402 with ZK-SNARKs for verifiable yet blinded transaction receipts."
              }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                className="border border-primary/20 p-6 sm:p-8 hover:bg-primary/5 transition-all group relative overflow-hidden"
                style={{
                  transform: `perspective(1000px) rotateY(${getCardRotation(idx)}deg)`,
                  transformStyle: "preserve-3d",
                }}
                data-testid={`card-feature-${idx + 1}`}
              >
                <div className="text-primary mb-4 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-base sm:text-lg font-bold mb-3 break-words" style={{ fontFamily: 'Orbitron, monospace' }} data-testid={`text-feature-title-${idx + 1}`}>
                  {feature.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/60 leading-relaxed break-words" data-testid={`text-feature-desc-${idx + 1}`}>
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="relative py-16 sm:py-32 px-4 sm:px-8 border-t border-primary/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 break-words" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-usecases-heading">
              Use Cases
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            <div className="border border-primary/20 p-6 sm:p-8 hover:border-primary/60 transition-all" data-testid="card-usecase-1">
              <h3 className="text-xl sm:text-2xl font-bold mb-4 break-words" style={{ fontFamily: 'Orbitron, monospace' }}>
                Privacy-Preserving AI Agents
              </h3>
              <p className="text-xs sm:text-sm text-white/60 leading-relaxed mb-4 break-words">
                AI agents can perform complex computations on encrypted data, enabling privacy-preserving 
                machine learning inference, encrypted model training, and secure data analysis without 
                exposing sensitive information.
              </p>
              <ul className="text-xs sm:text-sm text-white/50 space-y-2">
                <li>• Encrypted ML model inference</li>
                <li>• Private training data processing</li>
                <li>• Secure multi-party computation</li>
              </ul>
            </div>

            <div className="border border-primary/20 p-6 sm:p-8 hover:border-primary/60 transition-all" data-testid="card-usecase-2">
              <h3 className="text-xl sm:text-2xl font-bold mb-4 break-words" style={{ fontFamily: 'Orbitron, monospace' }}>
                Encrypted Agent Economies
              </h3>
              <p className="text-xs sm:text-sm text-white/60 leading-relaxed mb-4 break-words">
                Build autonomous agent economies where AI agents pay for FHE-secured oracles, 
                ML models, and data services using x402 micropayments while maintaining complete 
                transaction privacy.
              </p>
              <ul className="text-xs sm:text-sm text-white/50 space-y-2">
                <li>• Pay-per-inference models</li>
                <li>• Private oracle queries</li>
                <li>• Encrypted data marketplaces</li>
              </ul>
            </div>

            <div className="border border-primary/20 p-6 sm:p-8 hover:border-primary/60 transition-all" data-testid="card-usecase-3">
              <h3 className="text-xl sm:text-2xl font-bold mb-4 break-words" style={{ fontFamily: 'Orbitron, monospace' }}>
                Shielded DeFi Applications
              </h3>
              <p className="text-xs sm:text-sm text-white/60 leading-relaxed mb-4 break-words">
                DeFi protocols can use x402 for private swaps with encrypted amounts, enabling 
                confidential transactions while maintaining verifiability through ZK-SNARKs.
              </p>
              <ul className="text-xs sm:text-sm text-white/50 space-y-2">
                <li>• Private token swaps</li>
                <li>• Encrypted liquidity pools</li>
                <li>• Confidential yield farming</li>
              </ul>
            </div>

            <div className="border border-primary/20 p-6 sm:p-8 hover:border-primary/60 transition-all" data-testid="card-usecase-4">
              <h3 className="text-xl sm:text-2xl font-bold mb-4 break-words" style={{ fontFamily: 'Orbitron, monospace' }}>
                Open-Source Monetization
              </h3>
              <p className="text-xs sm:text-sm text-white/60 leading-relaxed mb-4 break-words">
                Enable new revenue models for open-source projects through pay-per-use micropayments 
                while protecting user privacy and transaction details.
              </p>
              <ul className="text-xs sm:text-sm text-white/50 space-y-2">
                <li>• API usage monetization</li>
                <li>• Private subscription models</li>
                <li>• Encrypted access control</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="relative py-16 sm:py-32 px-4 sm:px-8 border-t border-primary/20 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 break-words" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-how-heading">
              How It Works
            </h2>
            <p className="text-sm sm:text-base text-white/60 max-w-2xl mx-auto break-words">
              Privacy-preserving AI computation with fully homomorphic encryption
            </p>
          </div>

          {/* Flow Diagram */}
          <div className="relative">
            {/* Desktop/Tablet View: Horizontal Flow */}
            <div className="hidden md:block">
              <div className="flex items-start justify-between relative gap-4">
                {/* Connecting Lines */}
                <svg className="absolute top-12 left-0 w-full h-24 pointer-events-none" viewBox="0 0 100 40" preserveAspectRatio="none" style={{ zIndex: 0 }}>
                  <defs>
                    {/* Neon Green Gradient */}
                    <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#D2FD84" stopOpacity="0.5" />
                      <stop offset="50%" stopColor="#D2FD84" stopOpacity="0.7" />
                      <stop offset="100%" stopColor="#D2FD84" stopOpacity="0.5" />
                    </linearGradient>
                  </defs>
                  {/* Line 1-2 */}
                  <motion.path
                    d="M 16 20 L 28 20"
                    stroke="url(#flowGradient)"
                    strokeWidth="0.3"
                    strokeDasharray="1.5 1.5"
                    fill="none"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3 }}
                  />
                  {/* Line 2-3 */}
                  <motion.path
                    d="M 36 20 L 48 20"
                    stroke="url(#flowGradient)"
                    strokeWidth="0.3"
                    strokeDasharray="1.5 1.5"
                    fill="none"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.6 }}
                  />
                  {/* Line 3-4 */}
                  <motion.path
                    d="M 56 20 L 68 20"
                    stroke="url(#flowGradient)"
                    strokeWidth="0.3"
                    strokeDasharray="1.5 1.5"
                    fill="none"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.9 }}
                  />
                  {/* Line 4-5 */}
                  <motion.path
                    d="M 76 20 L 88 20"
                    stroke="url(#flowGradient)"
                    strokeWidth="0.3"
                    strokeDasharray="1.5 1.5"
                    fill="none"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 1.2 }}
                  />
                </svg>

                {/* Step Cards */}
                {[
                  { icon: <Lock className="w-6 h-6" />, title: "Data Encryption", subtitle: "Client-side FHE", color: "#D2FD84" },
                  { icon: <Send className="w-6 h-6" />, title: "Encrypted Transmission", subtitle: "Secure Channel", color: "#D2FD84" },
                  { icon: <Bot className="w-6 h-6" />, title: "AI Computation", subtitle: "On Encrypted Data", color: "#D2FD84" },
                  { icon: <Shield className="w-6 h-6" />, title: "ZK Proof Generation", subtitle: "Verifiable Output", color: "#D2FD84" },
                  { icon: <CheckCircle className="w-6 h-6" />, title: "Result Decryption", subtitle: "Privacy Preserved", color: "#D2FD84" }
                ].map((step, idx) => (
                  <motion.div
                    key={idx}
                    className="relative flex-1 max-w-[180px]"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.2 }}
                    data-testid={`card-step-${idx + 1}`}
                  >
                    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-6 hover:border-primary/40 transition-all">
                      <div 
                        className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 mx-auto"
                        style={{ backgroundColor: `${step.color}20`, border: `1px solid ${step.color}` }}
                      >
                        <div style={{ color: step.color }}>
                          {step.icon}
                        </div>
                      </div>
                      <h3 className="text-sm font-bold mb-1 text-center break-words" style={{ fontFamily: 'Orbitron, monospace' }}>
                        {step.title}
                      </h3>
                      <p className="text-xs text-white/50 text-center break-words">
                        {step.subtitle}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Mobile View: Vertical Flow */}
            <div className="md:hidden space-y-6">
              {[
                { icon: <Lock className="w-6 h-6" />, title: "Data Encryption", subtitle: "Client-side FHE", color: "#D2FD84" },
                { icon: <Send className="w-6 h-6" />, title: "Encrypted Transmission", subtitle: "Secure Channel", color: "#D2FD84" },
                { icon: <Bot className="w-6 h-6" />, title: "AI Computation", subtitle: "On Encrypted Data", color: "#D2FD84" },
                { icon: <Shield className="w-6 h-6" />, title: "ZK Proof Generation", subtitle: "Verifiable Output", color: "#D2FD84" },
                { icon: <CheckCircle className="w-6 h-6" />, title: "Result Decryption", subtitle: "Privacy Preserved", color: "#D2FD84" }
              ].map((step, idx) => (
                <div key={idx} className="relative" data-testid={`card-step-mobile-${idx + 1}`}>
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.15 }}
                  >
                    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-6 hover:border-primary/40 transition-all">
                      <div className="flex items-center gap-4">
                        <div 
                          className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: `${step.color}20`, border: `1px solid ${step.color}` }}
                        >
                          <div style={{ color: step.color }}>
                            {step.icon}
                          </div>
                        </div>
                        <div>
                          <h3 className="text-sm font-bold mb-1 break-words" style={{ fontFamily: 'Orbitron, monospace' }}>
                            {step.title}
                          </h3>
                          <p className="text-xs text-white/50 break-words">
                            {step.subtitle}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                  {/* Arrow for mobile */}
                  {idx < 4 && (
                    <div className="flex justify-center py-2">
                      <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 0.4 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.15 + 0.1 }}
                      >
                        <div 
                          className="w-0.5 h-6"
                          style={{ 
                            backgroundColor: step.color,
                            backgroundImage: `repeating-linear-gradient(0deg, ${step.color}, ${step.color} 4px, transparent 4px, transparent 8px)`
                          }}
                        />
                      </motion.div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 sm:py-32 px-4 sm:px-8 border-t border-primary/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-6 sm:mb-8 break-words" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-cta-heading">
            Ready to Build with
            <br />
            <span className="text-primary">Privacy-Preserving AI?</span>
          </h2>
          <p className="text-sm sm:text-base text-white/70 mb-8 sm:mb-12 max-w-2xl mx-auto break-words" data-testid="text-cta-desc">
            Start building encrypted AI applications today with our comprehensive SDK and developer tools.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://zkencrypt-ai.gitbook.io/zkencrypt-ai" target="_blank" rel="noopener noreferrer">
              <Button className="bg-primary text-black hover:bg-primary/90 px-6 sm:px-8 py-4 sm:py-6 text-sm font-bold w-full sm:w-auto" data-testid="button-docs-cta">
                Read Documentation
              </Button>
            </a>
            <a href="https://github.com/ZKEncrypt-AI" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 px-6 sm:px-8 py-4 sm:py-6 text-sm w-full sm:w-auto" data-testid="button-github-cta">
                View on GitHub
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 sm:py-20 px-4 sm:px-8 border-t border-primary/20">
        <div className="max-w-7xl mx-auto">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-8">
            <img src={logoImage} alt="ZKEncrypt AI" className="w-12 h-12 sm:w-16 sm:h-16" data-testid="img-logo-footer" />
            <span className="text-xl sm:text-2xl font-bold text-primary" style={{ fontFamily: 'Orbitron, monospace' }}>ZKEncrypt AI</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-8 sm:gap-12 mb-12">
            <div>
              <Link href="/blog" className="text-white/80 hover:text-primary transition-colors text-sm sm:text-base font-bold block mb-2" data-testid="link-footer-blog">
                Blog
              </Link>
            </div>

            <div>
              <Link href="/brand" className="text-white/80 hover:text-primary transition-colors text-sm sm:text-base font-bold block mb-2" data-testid="link-footer-brand-assets">
                Brand Assets
              </Link>
            </div>

            <div>
              <a href="https://zkencrypt-ai.gitbook.io/zkencrypt-ai" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-primary transition-colors text-sm sm:text-base font-bold block mb-2" data-testid="link-footer-docs">
                Docs
              </a>
            </div>

            <div>
              <a href="https://github.com/ZKEncrypt-AI" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-primary transition-colors text-sm sm:text-base font-bold block mb-2" data-testid="link-footer-github">
                GitHub
              </a>
            </div>

            <div>
              <a href="mailto:support@zk-labs.network" className="text-white/80 hover:text-primary transition-colors text-sm sm:text-base font-bold block mb-2" data-testid="link-footer-contact">
                Contact
              </a>
            </div>

            <div>
              <a href="https://x.com/ZKEncrypt_AI" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-primary transition-colors text-sm sm:text-base font-bold block mb-2" data-testid="link-footer-twitter">
                Twitter
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 border-t border-primary/10">
            <div className="text-xs sm:text-sm text-white/40" data-testid="text-copyright">
              © 2025 ZKEncrypt AI. All rights reserved.
            </div>
            <div className="text-xs sm:text-sm text-primary font-bold" style={{ fontFamily: 'Orbitron, monospace' }}>
              Built on Solana
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
