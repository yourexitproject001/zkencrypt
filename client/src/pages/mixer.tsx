import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { ZoomableArchitectureDiagram } from '@/components/ArchitectureDiagram';


export default function PrivacyMixer() {
  const [activeBox, setActiveBox] = useState<number | null>(null);
  const [animating, setAnimating] = useState(false);

  const simulateFlow = async () => {
    setAnimating(true);
    // Simulate complete transaction flow through all components
    const flowSequence = [1, 4, 8, 11, 5, 6, 9, 10, 12, 13, 7, 14];
    for (const boxId of flowSequence) {
      setActiveBox(boxId);
      await new Promise(resolve => setTimeout(resolve, 800));
    }
    setActiveBox(null);
    setAnimating(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-black text-white relative overflow-hidden">
      {/* Cyberpunk background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
      <div className="container mx-auto px-4 py-8 max-w-7xl relative z-10">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-[#D2FD84] via-green-400 to-emerald-500 bg-clip-text text-transparent">
            Privacy Mixer Architecture
          </h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-6">
            Multi-chain privacy solution combining Zero-Knowledge Proofs, Fully Homomorphic Encryption, 
            and cross-chain bridges for complete transaction privacy
          </p>
          <Button
            onClick={simulateFlow}
            disabled={animating}
            className="bg-gradient-to-r from-[#D2FD84] to-green-500 text-black font-semibold hover:opacity-90 shadow-lg shadow-green-500/20"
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

        {/* Zoomable Architecture Diagram */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <ZoomableArchitectureDiagram activeBox={activeBox ?? undefined} />
        </motion.div>

        {/* Stats Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8"
        >
          <Card className="bg-zinc-900/80 backdrop-blur-sm border-green-500/30 shadow-lg shadow-green-500/5">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
                <div className="border-l-2 border-green-400 pl-4">
                  <div className="text-3xl font-bold text-[#D2FD84] mb-1">&lt;5s</div>
                  <div className="text-sm text-gray-400">Zero-Knowledge Proof Generation</div>
                </div>
                <div className="border-l-2 border-green-400 pl-4">
                  <div className="text-3xl font-bold text-[#D2FD84] mb-1">&lt;10m</div>
                  <div className="text-sm text-gray-400">Cross-Chain Transfer Time</div>
                </div>
                <div className="border-l-2 border-green-400 pl-4">
                  <div className="text-3xl font-bold text-[#D2FD84] mb-1">99%+</div>
                  <div className="text-sm text-gray-400">Transaction Success Rate</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Component Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8"
        >
          <Card className="bg-zinc-900/80 backdrop-blur-sm border-green-500/30 shadow-lg shadow-green-500/5">
            <CardContent className="p-6">
              <h3 className="text-sm font-semibold text-[#D2FD84] mb-4 uppercase tracking-wider">Key Components</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { name: 'Multi-Chain Wallets', desc: 'Solana, Ethereum, Polygon, Arbitrum' },
                  { name: 'ZK-SNARKs', desc: 'Zero-knowledge privacy proofs' },
                  { name: 'Cross-Chain Bridges', desc: 'Wormhole, LayerZero, Axelar' },
                  { name: 'FHE Computation', desc: 'Homomorphic encryption engine' },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-lg bg-black/60 border border-green-500/20 hover:border-green-500/50 transition-colors"
                  >
                    <div className="text-sm font-semibold text-green-400 mb-1">{item.name}</div>
                    <div className="text-xs text-gray-400">{item.desc}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
