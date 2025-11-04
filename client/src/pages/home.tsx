import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import logoImage from "@assets/Frame 1171274976_1760487531895.png";

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const { scrollYProgress } = useScroll();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const heroWords = [
    { text: "WELCOME", range: [0, 300] },
    { text: "PRIVACY", range: [300, 600] },
    { text: "ZKPROOF", range: [600, 900] },
    { text: "ENCRYPTED", range: [900, 1200] },
  ];

  const subWords = [
    { text: "TO THE VERIFIABLE", range: [0, 300] },
    { text: "PRESERVING AI", range: [300, 600] },
    { text: "OF EVERYTHING", range: [600, 900] },
    { text: "INFRASTRUCTURE", range: [900, 1200] },
  ];

  const lastWords = [
    { text: "INTERNET", range: [0, 300] },
    { text: "NETWORK", range: [300, 600] },
    { text: "PASS TO ANYWHERE", range: [600, 900] },
    { text: "ON SOLANA", range: [900, 1200] },
  ];

  const getCurrentWord = (words: typeof heroWords) => {
    for (const word of words) {
      if (scrollY >= word.range[0] && scrollY < word.range[1]) {
        return word.text;
      }
    }
    return words[words.length - 1].text;
  };

  const currentHero = getCurrentWord(heroWords);
  const currentSub = getCurrentWord(subWords);
  const currentLast = getCurrentWord(lastWords);

  return (
    <div ref={containerRef} className="min-h-screen bg-black text-white overflow-x-hidden" style={{ fontFamily: 'Share Tech Mono, monospace' }}>
      {/* Grid Pattern Background */}
      <div className="fixed inset-0 grid-pattern opacity-30 pointer-events-none" />

      {/* Circuit Lines Background */}
      <svg className="fixed inset-0 w-full h-full pointer-events-none opacity-20" style={{ zIndex: 0 }}>
        <g stroke="#D2FD84" strokeWidth="1" fill="none">
          <path d="M 50 50 L 200 50 L 200 200 M 500 100 L 700 100 L 700 300" className="opacity-30" />
          <path d="M 800 150 L 950 150 L 950 400 M 100 500 L 300 500" className="opacity-20" />
          <circle cx="200" cy="50" r="4" fill="#D2FD84" className="animate-pulse" />
          <circle cx="700" cy="100" r="4" fill="#D2FD84" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
          <circle cx="950" cy="150" r="4" fill="#D2FD84" className="animate-pulse" style={{ animationDelay: '1s' }} />
        </g>
      </svg>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-primary/20 bg-black/80 backdrop-blur-lg">
        <div className="mx-auto max-w-full px-8">
          <div className="flex h-14 items-center justify-between text-xs uppercase tracking-wider">
            {/* Left Menu */}
            <div className="flex items-center gap-8">
              <span className="text-white/60 hover:text-primary cursor-pointer transition-colors" data-testid="link-zkpass">ZKPASS</span>
              <span className="text-white/60 hover:text-primary cursor-pointer transition-colors" data-testid="link-technologies">TECHNOLOGIES</span>
              <span className="text-white/60 hover:text-primary cursor-pointer transition-colors" data-testid="link-solutions">SOLUTIONS</span>
              <span className="text-white/60 hover:text-primary cursor-pointer transition-colors" data-testid="link-features">FEATURES</span>
            </div>

            {/* Center Menu */}
            <div className="flex items-center gap-8">
              <span className="text-white/60 hover:text-primary cursor-pointer transition-colors" data-testid="link-hybrid">HYBRID ZK</span>
              <span className="text-white/60 hover:text-primary cursor-pointer transition-colors" data-testid="link-use-cases">USE CASES</span>
              <span className="text-white/60 hover:text-primary cursor-pointer transition-colors" data-testid="link-resources">RESOURCES</span>
              <span className="text-white/60 hover:text-primary cursor-pointer transition-colors" data-testid="link-ecosystem">ECOSYSTEM</span>
            </div>

            {/* Right CTA */}
            <Link href="/dapp">
              <Button className="bg-primary text-black hover:bg-primary/90 text-xs uppercase font-bold px-6" data-testid="button-launch-portal">
                LAUNCH PORTAL
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section with Morphing Text */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 pb-32">
        <div className="max-w-7xl mx-auto px-8 text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentHero + currentSub + currentLast}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-hero-main">
                {currentHero} <span className="text-white/40">TO THE</span>
                <br />
                <span className="text-white/60">{currentSub}</span>
                <br />
                {currentLast}
              </h1>
            </motion.div>
          </AnimatePresence>

          {/* Geometric Circuit Icon */}
          <svg className="mx-auto mt-16" width="300" height="300" viewBox="0 0 300 300">
            <g stroke="#D2FD84" strokeWidth="2" fill="none">
              <rect x="80" y="80" width="60" height="60" rx="8" className="opacity-60" />
              <rect x="160" y="80" width="60" height="60" rx="8" className="opacity-60" />
              <rect x="80" y="160" width="60" height="60" rx="8" className="opacity-60" />
              <rect x="160" y="160" width="60" height="60" rx="8" className="opacity-60" />
              <line x1="140" y1="110" x2="160" y2="110" className="opacity-40" />
              <line x1="110" y1="140" x2="110" y2="160" className="opacity-40" />
              <line x1="190" y1="140" x2="190" y2="160" className="opacity-40" />
              <circle cx="110" cy="110" r="5" fill="#D2FD84" className="animate-pulse" />
              <circle cx="190" cy="190" r="5" fill="#D2FD84" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
            </g>
          </svg>

          {/* CTA Button */}
          <div className="mt-16">
            <Button className="bg-primary text-black hover:bg-primary/90 uppercase tracking-wider px-8 py-6 text-sm font-bold" data-testid="button-zkp-checker">
              $ZKP CHECKER
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs text-white/40 uppercase tracking-wider">
          SCROLL TO EXPLORE
        </div>
      </section>

      {/* Protocol Section */}
      <section className="relative py-32 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block bg-primary text-black px-4 py-1 text-xs font-bold uppercase mb-6" data-testid="tag-protocol">
                PROTOCOL FOR PRIVATE DATA
              </div>
              <h2 className="text-4xl md:text-6xl font-bold mb-4" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-protocol-heading">
                VERIFY YOUR REAL-WORLD PRIVATE DATA WITHOUT REVEALING YOUR PRIVATE DETAILS
              </h2>
            </div>
            <div>
              {/* Pixelated Logo */}
              <svg width="400" height="200" viewBox="0 0 400 200">
                <g fill="#D2FD84">
                  <rect x="50" y="40" width="40" height="40" />
                  <rect x="100" y="40" width="40" height="40" />
                  <rect x="150" y="40" width="40" height="40" />
                  <rect x="250" y="40" width="40" height="40" />
                  <rect x="300" y="40" width="40" height="40" />
                  
                  <rect x="50" y="90" width="40" height="40" />
                  <rect x="150" y="90" width="40" height="40" />
                  <rect x="200" y="90" width="40" height="40" />
                  <rect x="250" y="90" width="40" height="40" />
                  <rect x="300" y="90" width="40" height="40" />
                  
                  <rect x="100" y="140" width="40" height="40" />
                  <rect x="150" y="140" width="40" height="40" />
                  <rect x="200" y="140" width="40" height="40" />
                </g>
                <g fill="#000">
                  <rect x="200" y="40" width="40" height="40" />
                </g>
              </svg>
            </div>
          </div>

          <div className="mt-16 text-right">
            <p className="text-sm text-white/60 uppercase tracking-wider" data-testid="text-optimistic">
              OPTIMISTIC AIRDROP IS COMING SOON
            </p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="relative py-32 px-8 border-t border-primary/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-xs uppercase tracking-wider mb-16 text-white/60" data-testid="text-how-works">
            HOW DOES IT WORK?
          </div>

          <div className="grid md:grid-cols-2 gap-32">
            {/* TLS Section */}
            <div>
              <div className="flex items-start gap-4 mb-6">
                <div className="flex flex-col gap-2">
                  <div className="w-3 h-3 bg-primary rounded-full" />
                  <div className="w-3 h-3 bg-primary/40 rounded-full" />
                  <div className="w-3 h-3 bg-primary/20 rounded-full" />
                </div>
                <div className="flex-1">
                  <h3 className="text-5xl font-bold mb-4" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-tls">TLS</h3>
                  <div className="inline-block bg-primary/20 border border-primary px-3 py-1 text-xs font-bold uppercase mb-4" data-testid="tag-transport">
                    TRANSPORT LAYER SECURITY
                  </div>
                  <p className="text-sm text-white/60 leading-relaxed" data-testid="text-tls-desc">
                    ZKENCRYPT INTEGRATES DECENTRALIZED MPC NODES INTO A 3-PARTY HANDSHAKE PROCESS, IMPROVING THE STANDARD TLS PROTOCOL. IT ALLOWS USERS TO PICK IN SECURELY AND GENERATE TAPS USING A THIRD-PARTY WITHOUT SOURCE AUTHORIZATION.
                  </p>
                  <div className="mt-4 text-xs text-white/40">01</div>
                </div>
              </div>

              <div className="mt-16">
                <svg width="200" height="200" viewBox="0 0 200 200">
                  <g fill="#D2FD84">
                    <rect x="40" y="40" width="35" height="35" rx="4" />
                    <rect x="85" y="40" width="35" height="35" rx="4" />
                    <circle cx="145" cy="57" r="6" />
                    <circle cx="170" cy="57" r="6" />
                  </g>
                </svg>
              </div>
            </div>

            {/* ZKP Section */}
            <div>
              <div className="flex items-start gap-4 mb-6">
                <div className="flex flex-col gap-2">
                  <div className="w-3 h-3 bg-primary rounded-full" />
                  <div className="w-3 h-3 bg-primary/40 rounded-full" />
                  <div className="w-3 h-3 bg-primary/20 rounded-full" />
                </div>
                <div className="flex-1">
                  <h3 className="text-5xl font-bold mb-4" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-zkp">ZKP</h3>
                  <div className="inline-block bg-primary/20 border border-primary px-3 py-1 text-xs font-bold uppercase mb-4" data-testid="tag-zkp">
                    ZERO-KNOWLEDGE PROOFS
                  </div>
                  <p className="text-sm text-white/60 leading-relaxed" data-testid="text-zkp-desc">
                    USERS GENERATE A ZERO-KNOWLEDGE PROOF (ZKP) LOCALLY USING THE RESPONSE FROM A TLS-BASED REQUEST. USER-SPECIFIC DATA IS HASHED ON-CHAIN AS A UNIQUE SOUL-ZASH OR SHARE IT EASILY WITH A SPECIFIED ADDRESS, PROVIDING SELECTIVE DISCLOSURE.
                  </p>
                  <div className="mt-4 text-xs text-white/40">02</div>
                </div>
              </div>

              <div className="mt-16">
                <svg width="200" height="200" viewBox="0 0 200 200">
                  <g fill="#D2FD84">
                    <rect x="40" y="40" width="35" height="35" rx="4" />
                    <rect x="85" y="40" width="35" height="35" rx="4" />
                    <rect x="40" y="85" width="35" height="35" rx="4" />
                    <rect x="85" y="85" width="35" height="35" rx="4" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="relative py-32 px-8 border-t border-primary/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-xs uppercase tracking-wider mb-16 text-white/60" data-testid="text-approach">
            APPROACH
          </div>

          <div className="relative">
            <div className="bg-primary/10 border-y border-primary py-8 overflow-hidden">
              <motion.div 
                className="flex gap-12 items-center"
                animate={{ x: [0, -1000] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <span className="text-6xl font-bold whitespace-nowrap" style={{ fontFamily: 'Orbitron, monospace' }}>TRANSGATE</span>
                <span className="text-4xl text-white/40">•</span>
                <span className="text-6xl font-bold whitespace-nowrap" style={{ fontFamily: 'Orbitron, monospace' }}>TRANSGATE</span>
                <span className="text-4xl text-white/40">•</span>
                <span className="text-6xl font-bold whitespace-nowrap" style={{ fontFamily: 'Orbitron, monospace' }}>TRANSGATE</span>
              </motion.div>
            </div>

            <div className="mt-12 grid md:grid-cols-3 gap-8 text-sm">
              <div>
                <h4 className="text-2xl font-bold mb-2 text-white/60" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-sdk">TRANSGATE SDK</h4>
                <p className="text-xs text-white/40 uppercase mb-2">COMING SOON</p>
              </div>
              <div>
                <h4 className="text-2xl font-bold mb-2 text-white/60" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-schema">SCHEMA</h4>
                <p className="text-xs text-white/40 uppercase mb-2">COMING SOON</p>
              </div>
              <div>
                <p className="text-xs text-white/60 leading-relaxed" data-testid="text-foundation-desc">
                  ZKENCRYPT IS A FOUNDATION PRODUCT THAT INCORPORATES THREE KEY TECHNOLOGIES: ZKPASS, FHE, AND VERIFIABLE AI. THE TRANSGATE ENABLES THE SEAMLESS TRANSFER OF PRIVATE DATA XDKO32B (Y2K YMKÄ XD EVAG PP ÄVN
                </p>
                <p className="text-xs text-primary mt-2">1NS</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-32 px-8 border-t border-primary/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-xs uppercase tracking-wider mb-16 text-white/60" data-testid="text-features-label">
            FEATURES
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                num: "01", 
                title: "PRIVACY-PRESERVING", 
                desc: "USERS CAN PROVE EVERYTHING WITHOUT UPLOADING ANY DOCUMENTS VIA ZKPASS.",
                icon: true
              },
              { 
                num: "02", 
                title: "COMPATIBILITY", 
                desc: "SEAMLESS COMPATIBLE WITH ALL HTTPS-BASED WEB SESSIONS WITHOUT APIS.",
                icon: true
              },
              { 
                num: "03", 
                title: "VERIFIABILITY", 
                desc: "VERIFY THE PROVENANCE, AUTHENTICITY, INTEGRITY AND VALIDITY OF PRIVATE DATA.",
                icon: true
              },
            ].map((feature) => (
              <div key={feature.num} className="border border-primary/20 p-8 hover:bg-primary/5 transition-colors group" data-testid={`card-feature-${feature.num}`}>
                <div className="flex justify-between items-start mb-6">
                  <div className="text-xs text-white/40">{feature.num}</div>
                  {feature.icon && (
                    <svg width="40" height="40" viewBox="0 0 40 40">
                      <g stroke="#D2FD84" strokeWidth="2" fill="none" className="group-hover:fill-primary/20 transition-all">
                        <line x1="5" y1="20" x2="15" y2="10" />
                        <line x1="15" y1="10" x2="25" y2="20" />
                        <line x1="25" y1="20" x2="35" y2="10" />
                      </g>
                    </svg>
                  )}
                </div>
                <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'Orbitron, monospace' }} data-testid={`text-feature-title-${feature.num}`}>
                  {feature.title}
                </h3>
                <p className="text-xs text-white/60 leading-relaxed" data-testid={`text-feature-desc-${feature.num}`}>
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Large Text Section */}
      <section className="relative py-32 px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-bold leading-tight" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-efficient-heading">
            THE MOST <span className="text-white/40">EFFICIENT</span><br />
            <span className="text-white/40">AND</span> AFFORDABLE<br />
            ZERO-KNOWLEDGE
          </h2>

          <div className="mt-16 grid md:grid-cols-2 gap-16 items-end">
            <div>
              <div className="inline-block bg-primary/20 border border-primary px-3 py-1 text-xs font-bold uppercase mb-6" data-testid="tag-hybrid-zk">
                HYBRID ZK
              </div>
              <p className="text-sm text-white/60 leading-relaxed max-w-md" data-testid="text-hybrid-desc">
                WE HAVE DEVELOPED AND OPTIMIZED THE MEMORY-EFFICIENT HYBRID ZK PROOF METHODOLOGY FOR PROVING TLS-BASED SNARKS ALGORITHM, WHICH ALLOWS USERS TO GENERATE ZERO-KNOWLEDGE IN LESS THAN 2 SECONDS IN THE BROWSER ENVIRONMENT OF A PC. PROCESS TENS OF MILLIONS OF GATES PER SECOND, AND GENERATE ZKPASS PROOF IN SECONDS OF DATES WHILE REQUIRING LESS THAN 300M OF MEMORY.
              </p>
            </div>
            <div>
              {/* Decorative circuit lines */}
              <svg width="400" height="200" viewBox="0 0 400 200" className="ml-auto">
                <g stroke="#D2FD84" strokeWidth="1" fill="none" className="opacity-20">
                  <path d="M 50 50 L 350 50 L 350 150 L 50 150 Z" />
                  <line x1="100" y1="50" x2="100" y2="150" />
                  <line x1="200" y1="50" x2="200" y2="150" />
                  <line x1="300" y1="50" x2="300" y2="150" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Hardware Section */}
      <section className="relative py-32 px-8 border-t border-primary/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-xs uppercase tracking-wider mb-8 text-white/60" data-testid="text-hardware-label">
            HARDWARE SETUP
          </div>

          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <div className="inline-block bg-primary text-black px-3 py-1 text-xs font-bold uppercase mb-4" data-testid="tag-prover">
                PROVER
              </div>
              <div className="text-sm font-mono text-white/80 space-y-1" data-testid="text-prover-specs">
                <p>MACBOOK PRO 15-INCH MID 2015</p>
                <p>16GB DDR3 MEMORY</p>
                <p>2.5GHZ INTEL CORE I7 PROCESSOR</p>
              </div>
            </div>

            <div>
              <div className="inline-block bg-primary text-black px-3 py-1 text-xs font-bold uppercase mb-4" data-testid="tag-verifier">
                VERIFIER
              </div>
              <div className="text-sm font-mono text-white/80 space-y-1" data-testid="text-verifier-specs">
                <p>AWS C6A.2XLARGE INSTANCE</p>
                <p>8 VIRTUAL CPUS</p>
                <p>16GB MEMORY (GIB)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-20 px-8 border-t border-primary/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12">
            {/* Large Logo */}
            <div className="md:col-span-1">
              <svg width="200" height="300" viewBox="0 0 200 300">
                <g fill="#D2FD84">
                  <rect x="0" y="0" width="200" height="80" />
                  <rect x="0" y="90" width="90" height="80" />
                  <rect x="0" y="180" width="200" height="80" />
                </g>
                <g fill="#000">
                  <rect x="20" y="110" width="50" height="40" />
                </g>
              </svg>
            </div>

            {/* Links */}
            <div>
              <h4 className="text-xs uppercase tracking-wider mb-4 text-white/40" data-testid="text-footer-about">ABOUT</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-white/60 hover:text-primary transition-colors" data-testid="link-our-story">OUR STORY</a></li>
                <li><a href="#" className="text-white/60 hover:text-primary transition-colors" data-testid="link-careers">CAREERS</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs uppercase tracking-wider mb-4 text-white/40" data-testid="text-footer-support">SUPPORT</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-white/60 hover:text-primary transition-colors" data-testid="link-brand-assets">BRAND ASSETS</a></li>
                <li><a href="#" className="text-white/60 hover:text-primary transition-colors" data-testid="link-contact">CONTACT</a></li>
                <li><a href="#" className="text-white/60 hover:text-primary transition-colors" data-testid="link-terms">TERMS & CONDITIONS</a></li>
                <li><a href="#" className="text-white/60 hover:text-primary transition-colors" data-testid="link-privacy">PRIVACY POLICY</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs uppercase tracking-wider mb-4 text-white/40" data-testid="text-footer-connect">CONNECT</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="https://x.com/ZKEncrypt_AI" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-primary transition-colors" data-testid="link-twitter">TWITTER</a></li>
                <li><a href="#" className="text-white/60 hover:text-primary transition-colors" data-testid="link-discord">DISCORD</a></li>
                <li><a href="#" className="text-white/60 hover:text-primary transition-colors" data-testid="link-medium">MEDIUM</a></li>
                <li><a href="https://github.com/ZKEncrypt-AI" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-primary transition-colors" data-testid="link-github">GITHUB</a></li>
              </ul>
            </div>
          </div>

          <div className="mt-20 flex justify-between items-center text-xs">
            <div className="bg-primary text-black px-3 py-1 font-bold uppercase" data-testid="button-back-to-top">
              BACK TO TOP
            </div>
            <div className="text-white/40" data-testid="text-copyright">
              © 2025 ZKENCRYPT
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
