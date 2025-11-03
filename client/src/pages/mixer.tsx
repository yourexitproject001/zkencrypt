import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { ZoomableArchitectureDiagram } from '@/components/ArchitectureDiagram';


export default function PrivacyMixer() {
  const [activeLayer, setActiveLayer] = useState<number | null>(null);
  const [animating, setAnimating] = useState(false);

  const simulateFlow = async () => {
    setAnimating(true);
    for (let i = 1; i <= 4; i++) {
      setActiveLayer(i);
      await new Promise(resolve => setTimeout(resolve, 1500));
    }
    setActiveLayer(null);
    setAnimating(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black text-white">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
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

        {/* Zoomable Architecture Diagram */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <ZoomableArchitectureDiagram activeLayer={activeLayer ?? undefined} />
        </motion.div>

        {/* Stats Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8"
        >
          <Card className="bg-zinc-900/90 backdrop-blur-lg border-zinc-800">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-[#D2FD84] mb-1">&lt;5s</div>
                  <div className="text-sm text-gray-400">Zero-Knowledge Proof Generation</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#D2FD84] mb-1">&lt;10m</div>
                  <div className="text-sm text-gray-400">Cross-Chain Transfer Time</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#D2FD84] mb-1">99%+</div>
                  <div className="text-sm text-gray-400">Success Rate</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Layer Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8"
        >
          <Card className="bg-zinc-900/90 backdrop-blur-lg border-zinc-800">
            <CardContent className="p-6">
              <h3 className="text-sm font-semibold text-[#D2FD84] mb-4">ARCHITECTURE LAYERS</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { name: 'Frontend', color: '#8b5cf6', layer: 1 },
                  { name: 'ZK Proofs', color: '#3b82f6', layer: 2 },
                  { name: 'Bridges', color: '#06b6d4', layer: 3 },
                  { name: 'FHE Layer', color: '#10b981', layer: 4 },
                ].map((item) => (
                  <button
                    key={item.name}
                    onClick={() => setActiveLayer(activeLayer === item.layer ? null : item.layer)}
                    className={`flex items-center gap-2 p-3 rounded-lg transition-all ${
                      activeLayer === item.layer 
                        ? 'bg-zinc-800 ring-2 ring-[#D2FD84]' 
                        : 'bg-zinc-800/50 hover:bg-zinc-800'
                    }`}
                    data-testid={`button-layer-${item.layer}`}
                  >
                    <div 
                      className="w-4 h-4 rounded-full flex-shrink-0" 
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm font-medium">{item.name}</span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
