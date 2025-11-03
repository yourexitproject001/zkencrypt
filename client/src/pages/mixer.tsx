import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  ArrowDown, 
  Wallet, 
  Shield, 
  Zap, 
  DollarSign,
  Network,
  Lock,
  CheckCircle2
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function PrivacyMixer() {
  const [activeLayer, setActiveLayer] = useState<number | null>(null);
  const [animating, setAnimating] = useState(false);

  const wallets = [
    { name: 'Solana', icon: '◎', color: 'from-purple-500 to-pink-500' },
    { name: 'Ethereum', icon: 'Ξ', color: 'from-blue-500 to-cyan-500' },
    { name: 'Polygon', icon: '⬡', color: 'from-purple-600 to-violet-500' },
    { name: 'Arbitrum', icon: '◆', color: 'from-blue-600 to-blue-400' },
  ];

  const orchestration = [
    { 
      name: 'ZK Circuit', 
      subtitle: 'Amount Proof',
      icon: Shield,
      color: 'from-green-500 to-emerald-500',
      desc: 'Zero-Knowledge proofs for private amounts'
    },
    { 
      name: 'FHE Service', 
      subtitle: 'Data Encrypt',
      icon: Lock,
      color: 'from-orange-500 to-red-500',
      desc: 'Homomorphic encryption for secure computation'
    },
    { 
      name: 'x402', 
      subtitle: 'Payments',
      icon: DollarSign,
      color: 'from-yellow-500 to-amber-500',
      desc: 'Micropayment protocol on Solana'
    },
  ];

  const bridges = [
    { name: 'Wormhole', color: 'from-indigo-500 to-purple-500' },
    { name: 'LayerZero', color: 'from-cyan-500 to-blue-500' },
    { name: 'Axelar', color: 'from-pink-500 to-rose-500' },
    { name: 'Chainlink CCIP', color: 'from-blue-600 to-indigo-600' },
  ];

  const destinations = [
    'Solana', 'Ethereum', 'Polygon', 'Arbitrum', 
    'Optimism', 'Base', 'BNB Chain', 'Avalanche'
  ];

  const simulateFlow = async () => {
    setAnimating(true);
    for (let i = 0; i <= 3; i++) {
      setActiveLayer(i);
      await new Promise(resolve => setTimeout(resolve, 1500));
    }
    setActiveLayer(null);
    setAnimating(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black text-white">
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-[#D2FD84] via-green-400 to-emerald-500 bg-clip-text text-transparent">
            Privacy Mixer Architecture
          </h1>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto mb-6">
            Multi-chain privacy solution combining Zero-Knowledge Proofs, Fully Homomorphic Encryption, 
            and cross-chain bridges for complete transaction privacy
          </p>
          <Button
            onClick={simulateFlow}
            disabled={animating}
            className="bg-gradient-to-r from-[#D2FD84] to-green-500 text-black font-semibold hover:opacity-90"
            data-testid="button-simulate-flow"
          >
            {animating ? (
              <>
                <Zap className="w-4 h-4 mr-2 animate-pulse" />
                Flow In Progress...
              </>
            ) : (
              <>
                <Zap className="w-4 h-4 mr-2" />
                Simulate Transaction Flow
              </>
            )}
          </Button>
        </motion.div>

        {/* Architecture Diagram */}
        <div className="space-y-8">
          {/* Layer 1: Frontend Wallets */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <Card 
              className={`bg-zinc-900 border-2 transition-all duration-500 ${
                activeLayer === 0 
                  ? 'border-[#D2FD84] shadow-lg shadow-[#D2FD84]/20' 
                  : 'border-zinc-800'
              }`}
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Wallet className="w-5 h-5 text-[#D2FD84]" />
                  <h3 className="text-xl font-semibold">Layer 1: Privacy Mixer Frontend</h3>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {wallets.map((wallet, idx) => (
                    <motion.div
                      key={wallet.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + idx * 0.1 }}
                      whileHover={{ scale: 1.05 }}
                      className={`bg-gradient-to-br ${wallet.color} p-4 rounded-lg text-center cursor-pointer`}
                      data-testid={`wallet-${wallet.name.toLowerCase()}`}
                    >
                      <div className="text-3xl mb-2">{wallet.icon}</div>
                      <div className="font-semibold text-sm text-white">{wallet.name}</div>
                      <div className="text-xs text-white/80 mt-1">Wallet</div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Arrow */}
          <div className="flex justify-center">
            <motion.div
              animate={activeLayer === 0 ? { y: [0, 10, 0] } : {}}
              transition={{ repeat: activeLayer === 0 ? Infinity : 0, duration: 1 }}
            >
              <ArrowDown className={`w-8 h-8 ${activeLayer === 0 ? 'text-[#D2FD84]' : 'text-gray-600'}`} />
            </motion.div>
          </div>

          {/* Layer 2: Orchestration Layer */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Card 
              className={`bg-zinc-900 border-2 transition-all duration-500 ${
                activeLayer === 1 
                  ? 'border-[#D2FD84] shadow-lg shadow-[#D2FD84]/20' 
                  : 'border-zinc-800'
              }`}
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Network className="w-5 h-5 text-[#D2FD84]" />
                  <h3 className="text-xl font-semibold">Layer 2: Privacy Mixer Orchestration Layer</h3>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {orchestration.map((service, idx) => {
                    const Icon = service.icon;
                    return (
                      <motion.div
                        key={service.name}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + idx * 0.1 }}
                        whileHover={{ scale: 1.05 }}
                        className={`bg-gradient-to-br ${service.color} p-6 rounded-lg cursor-pointer`}
                        data-testid={`service-${service.name.toLowerCase().replace(/\s/g, '-')}`}
                      >
                        <Icon className="w-8 h-8 mb-3 text-white" />
                        <div className="font-semibold text-white mb-1">{service.name}</div>
                        <div className="text-sm text-white/80 mb-2">({service.subtitle})</div>
                        <div className="text-xs text-white/70">{service.desc}</div>
                      </motion.div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Arrow */}
          <div className="flex justify-center">
            <motion.div
              animate={activeLayer === 1 ? { y: [0, 10, 0] } : {}}
              transition={{ repeat: activeLayer === 1 ? Infinity : 0, duration: 1 }}
            >
              <ArrowDown className={`w-8 h-8 ${activeLayer === 1 ? 'text-[#D2FD84]' : 'text-gray-600'}`} />
            </motion.div>
          </div>

          {/* Layer 3: Cross-Chain Bridge Layer */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Card 
              className={`bg-zinc-900 border-2 transition-all duration-500 ${
                activeLayer === 2 
                  ? 'border-[#D2FD84] shadow-lg shadow-[#D2FD84]/20' 
                  : 'border-zinc-800'
              }`}
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Network className="w-5 h-5 text-[#D2FD84]" />
                  <h3 className="text-xl font-semibold">Layer 3: Cross-Chain Bridge Layer</h3>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {bridges.map((bridge, idx) => (
                    <motion.div
                      key={bridge.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + idx * 0.1 }}
                      whileHover={{ scale: 1.05 }}
                      className={`bg-gradient-to-br ${bridge.color} p-4 rounded-lg text-center cursor-pointer`}
                      data-testid={`bridge-${bridge.name.toLowerCase().replace(/\s/g, '-')}`}
                    >
                      <Network className="w-6 h-6 mx-auto mb-2 text-white" />
                      <div className="font-semibold text-sm text-white">{bridge.name}</div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Arrow */}
          <div className="flex justify-center">
            <motion.div
              animate={activeLayer === 2 ? { y: [0, 10, 0] } : {}}
              transition={{ repeat: activeLayer === 2 ? Infinity : 0, duration: 1 }}
            >
              <ArrowDown className={`w-8 h-8 ${activeLayer === 2 ? 'text-[#D2FD84]' : 'text-gray-600'}`} />
            </motion.div>
          </div>

          {/* Layer 4: Destination Chains */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Card 
              className={`bg-zinc-900 border-2 transition-all duration-500 ${
                activeLayer === 3 
                  ? 'border-[#D2FD84] shadow-lg shadow-[#D2FD84]/20' 
                  : 'border-zinc-800'
              }`}
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle2 className="w-5 h-5 text-[#D2FD84]" />
                  <h3 className="text-xl font-semibold">Layer 4: Destination Chains</h3>
                </div>
                
                <div className="flex flex-wrap gap-3 justify-center">
                  {destinations.map((chain, idx) => (
                    <motion.div
                      key={chain}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + idx * 0.05 }}
                      whileHover={{ scale: 1.1 }}
                      className="bg-gradient-to-br from-zinc-800 to-zinc-700 px-4 py-2 rounded-full border border-[#D2FD84]/30 hover:border-[#D2FD84] transition-all"
                      data-testid={`destination-${chain.toLowerCase().replace(/\s/g, '-')}`}
                    >
                      <span className="text-sm font-medium text-white">{chain}</span>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Technical Specs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6"
        >
          <Card className="bg-zinc-900 border-zinc-800">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-[#D2FD84] mb-2">&lt;5s</div>
              <div className="text-sm text-gray-400">Proof Generation</div>
            </CardContent>
          </Card>
          
          <Card className="bg-zinc-900 border-zinc-800">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-[#D2FD84] mb-2">&lt;10m</div>
              <div className="text-sm text-gray-400">Cross-Chain Transfer</div>
            </CardContent>
          </Card>
          
          <Card className="bg-zinc-900 border-zinc-800">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-[#D2FD84] mb-2">99%+</div>
              <div className="text-sm text-gray-400">Success Rate</div>
            </CardContent>
          </Card>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-400 mb-4">
            Privacy Mixer launches Q2 2026 with full security audit by Trail of Bits
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button 
              variant="outline" 
              className="border-[#D2FD84] text-[#D2FD84] hover:bg-[#D2FD84] hover:text-black"
              data-testid="button-read-docs"
            >
              Read Documentation
            </Button>
            <Button 
              className="bg-gradient-to-r from-[#D2FD84] to-green-500 text-black font-semibold hover:opacity-90"
              data-testid="button-join-waitlist"
            >
              Join Beta Waitlist
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
