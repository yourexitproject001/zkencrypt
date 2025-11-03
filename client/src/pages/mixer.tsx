import { useState, useRef, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Text, RoundedBox, Line } from '@react-three/drei';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Zap,
  Maximize2
} from 'lucide-react';
import { motion } from 'framer-motion';
import * as THREE from 'three';

// WebGL detection
function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch (e) {
    return false;
  }
}

// Data structures
const wallets = [
  { name: 'Solana', icon: '◎', color: '#9945FF', position: [-6, 2, 0] },
  { name: 'Ethereum', icon: 'Ξ', color: '#627EEA', position: [-2, 2, 0] },
  { name: 'Polygon', icon: '⬡', color: '#8247E5', position: [2, 2, 0] },
  { name: 'Arbitrum', icon: '◆', color: '#28A0F0', position: [6, 2, 0] },
];

const orchestration = [
  { name: 'ZK Circuit', subtitle: 'Amount Proof', color: '#10B981', position: [-4, 0, -4] },
  { name: 'FHE Service', subtitle: 'Data Encrypt', color: '#F97316', position: [0, 0, -4] },
  { name: 'x402', subtitle: 'Payments', color: '#EAB308', position: [4, 0, -4] },
];

const bridges = [
  { name: 'Wormhole', color: '#6366F1', position: [-4.5, -2, -8] },
  { name: 'LayerZero', color: '#06B6D4', position: [-1.5, -2, -8] },
  { name: 'Axelar', color: '#EC4899', position: [1.5, -2, -8] },
  { name: 'Chainlink', color: '#2563EB', position: [4.5, -2, -8] },
];

const destinations = [
  { name: 'Solana', position: [-7, -4, -12] },
  { name: 'Ethereum', position: [-5, -4, -12] },
  { name: 'Polygon', position: [-3, -4, -12] },
  { name: 'Arbitrum', position: [-1, -4, -12] },
  { name: 'Optimism', position: [1, -4, -12] },
  { name: 'Base', position: [3, -4, -12] },
  { name: 'BNB Chain', position: [5, -4, -12] },
  { name: 'Avalanche', position: [7, -4, -12] },
];

interface LayerCardProps {
  name: string;
  subtitle?: string;
  icon?: string;
  color: string;
  position: [number, number, number];
  active: boolean;
  size?: [number, number];
}

function LayerCard({ name, subtitle, icon, color, position, active, size = [2.5, 1.5] }: LayerCardProps) {
  const [hovered, setHovered] = useState(false);
  const scale = hovered ? 1.1 : active ? 1.05 : 1;

  return (
    <group position={position}>
      {/* Card background */}
      <RoundedBox
        args={[size[0], size[1], 0.2]}
        radius={0.1}
        smoothness={4}
        scale={scale}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <meshStandardMaterial 
          color={color} 
          emissive={color}
          emissiveIntensity={active ? 0.5 : hovered ? 0.3 : 0.1}
          transparent
          opacity={0.9}
        />
      </RoundedBox>
      
      {/* Icon/Text */}
      {icon && (
        <Text
          position={[0, 0.3, 0.15]}
          fontSize={0.6}
          color="white"
          anchorX="center"
          anchorY="middle"
        >
          {icon}
        </Text>
      )}
      
      {/* Name */}
      <Text
        position={[0, subtitle ? -0.1 : 0, 0.15]}
        fontSize={0.25}
        color="white"
        anchorX="center"
        anchorY="middle"
        maxWidth={size[0] - 0.4}
      >
        {name}
      </Text>
      
      {/* Subtitle */}
      {subtitle && (
        <Text
          position={[0, -0.4, 0.15]}
          fontSize={0.15}
          color="rgba(255,255,255,0.7)"
          anchorX="center"
          anchorY="middle"
        >
          ({subtitle})
        </Text>
      )}
    </group>
  );
}

interface ConnectorLineProps {
  start: [number, number, number];
  end: [number, number, number];
  active: boolean;
}

function ConnectorLine({ start, end, active }: ConnectorLineProps) {
  const points = [
    new THREE.Vector3(...start),
    new THREE.Vector3(start[0], (start[1] + end[1]) / 2, (start[2] + end[2]) / 2),
    new THREE.Vector3(...end)
  ];

  return (
    <Line
      points={points}
      color={active ? "#D2FD84" : "#444444"}
      lineWidth={active ? 3 : 1}
      dashed={!active}
      dashScale={20}
      dashSize={0.1}
      gapSize={0.1}
    />
  );
}

// Fallback 2D View (for environments without WebGL)
interface Fallback2DViewProps {
  activeLayer: number | null;
  setActiveLayer: (layer: number | null) => void;
  animating: boolean;
  simulateFlow: () => void;
}

function Fallback2DView({ activeLayer, setActiveLayer, animating, simulateFlow }: Fallback2DViewProps) {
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

        {/* 2D Architecture Diagram (same as original mixer.tsx) */}
        <div className="space-y-8">
          {/* Layer 1 */}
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
                  <div className="w-5 h-5 text-[#D2FD84]">📱</div>
                  <h3 className="text-xl font-semibold">Layer 1: Privacy Mixer Frontend</h3>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {wallets.map((wallet) => (
                    <motion.div
                      key={wallet.name}
                      whileHover={{ scale: 1.05 }}
                      className="p-4 rounded-lg text-center cursor-pointer"
                      style={{ background: `linear-gradient(135deg, ${wallet.color}, ${wallet.color}88)` }}
                      data-testid={`wallet-${wallet.name.toLowerCase()}`}
                    >
                      <div className="text-3xl mb-2">{wallet.icon}</div>
                      <div className="font-semibold text-sm text-white">{wallet.name}</div>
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
              <div className={`w-8 h-8 ${activeLayer === 0 ? 'text-[#D2FD84]' : 'text-gray-600'}`}>↓</div>
            </motion.div>
          </div>

          {/* Similar structure for other layers... */}
          <div className="text-center text-gray-500 text-sm mt-8">
            <p>3D visualization requires WebGL support. Showing 2D fallback view.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

interface MixerSceneProps {
  activeLayer: number | null;
  onLayerClick: (layer: number) => void;
}

function MixerScene({ activeLayer }: MixerSceneProps) {
  return (
    <>
      {/* Ambient lighting */}
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={0.8} />
      <pointLight position={[-10, -10, 5]} intensity={0.5} color="#D2FD84" />

      {/* Layer 1: Wallets */}
      <group>
        {wallets.map((wallet, idx) => (
          <LayerCard
            key={wallet.name}
            name={wallet.name}
            icon={wallet.icon}
            color={wallet.color}
            position={wallet.position as [number, number, number]}
            active={activeLayer === 0}
          />
        ))}
        {/* Connection lines from wallets to orchestration */}
        {activeLayer !== null && activeLayer >= 0 && wallets.map((wallet, idx) => (
          <ConnectorLine
            key={`wallet-line-${idx}`}
            start={[wallet.position[0], wallet.position[1] - 0.75, wallet.position[2]] as [number, number, number]}
            end={[orchestration[idx % 3].position[0], orchestration[idx % 3].position[1] + 0.75, orchestration[idx % 3].position[2]] as [number, number, number]}
            active={activeLayer >= 1}
          />
        ))}
      </group>

      {/* Layer 2: Orchestration */}
      <group>
        {orchestration.map((service) => (
          <LayerCard
            key={service.name}
            name={service.name}
            subtitle={service.subtitle}
            color={service.color}
            position={service.position as [number, number, number]}
            active={activeLayer === 1}
            size={[3, 2]}
          />
        ))}
        {/* Connection lines from orchestration to bridges */}
        {activeLayer !== null && activeLayer >= 1 && orchestration.map((service, idx) => {
          const bridgeIdx = idx < 2 ? idx : idx + 1;
          return (
            <ConnectorLine
              key={`orch-line-${idx}`}
              start={[service.position[0], service.position[1] - 1, service.position[2]] as [number, number, number]}
              end={[bridges[bridgeIdx]?.position[0] || 0, bridges[bridgeIdx]?.position[1] + 0.5 || 0, bridges[bridgeIdx]?.position[2] || 0] as [number, number, number]}
              active={activeLayer >= 2}
            />
          );
        })}
      </group>

      {/* Layer 3: Bridges */}
      <group>
        {bridges.map((bridge) => (
          <LayerCard
            key={bridge.name}
            name={bridge.name}
            color={bridge.color}
            position={bridge.position as [number, number, number]}
            active={activeLayer === 2}
          />
        ))}
        {/* Connection lines from bridges to destinations */}
        {activeLayer !== null && activeLayer >= 2 && bridges.map((bridge, idx) => (
          <ConnectorLine
            key={`bridge-line-${idx}`}
            start={[bridge.position[0], bridge.position[1] - 0.5, bridge.position[2]] as [number, number, number]}
            end={[destinations[idx * 2].position[0], destinations[idx * 2].position[1] + 0.3, destinations[idx * 2].position[2]] as [number, number, number]}
            active={activeLayer >= 3}
          />
        ))}
      </group>

      {/* Layer 4: Destinations */}
      <group>
        {destinations.map((dest) => (
          <LayerCard
            key={dest.name}
            name={dest.name}
            color="#374151"
            position={dest.position as [number, number, number]}
            active={activeLayer === 3}
            size={[1.8, 0.8]}
          />
        ))}
      </group>

      {/* Grid floor for reference */}
      <gridHelper args={[30, 30, "#333333", "#1a1a1a"]} position={[0, -5, -6]} />
    </>
  );
}

export default function PrivacyMixer() {
  const [activeLayer, setActiveLayer] = useState<number | null>(null);
  const [animating, setAnimating] = useState(false);
  const [webGLSupported, setWebGLSupported] = useState(true);
  const [canvasError, setCanvasError] = useState(false);
  const controlsRef = useRef<any>(null);

  useEffect(() => {
    setWebGLSupported(isWebGLAvailable());
  }, []);

  const simulateFlow = async () => {
    setAnimating(true);
    for (let i = 0; i <= 3; i++) {
      setActiveLayer(i);
      await new Promise(resolve => setTimeout(resolve, 1500));
    }
    setActiveLayer(null);
    setAnimating(false);
  };

  const handleZoomIn = () => {
    if (controlsRef.current) {
      const camera = controlsRef.current.object;
      camera.position.multiplyScalar(0.8);
      controlsRef.current.update();
    }
  };

  const handleZoomOut = () => {
    if (controlsRef.current) {
      const camera = controlsRef.current.object;
      camera.position.multiplyScalar(1.2);
      controlsRef.current.update();
    }
  };

  const handleReset = () => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  };

  // If WebGL not supported or Canvas errored, show fallback
  if (!webGLSupported || canvasError) {
    return <Fallback2DView 
      activeLayer={activeLayer} 
      setActiveLayer={setActiveLayer}
      animating={animating}
      simulateFlow={simulateFlow}
    />;
  }

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* 3D Canvas */}
      <div className="absolute inset-0">
        <Canvas
          onCreated={(state) => {
            console.log('Canvas created successfully');
          }}
          onError={(error) => {
            console.error('Canvas error:', error);
            setCanvasError(true);
          }}
        >
          <PerspectiveCamera makeDefault position={[0, 2, 18]} fov={50} />
          <OrbitControls
            ref={controlsRef}
            enableZoom={true}
            enablePan={true}
            enableRotate={true}
            minDistance={10}
            maxDistance={40}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 6}
          />
          <MixerScene activeLayer={activeLayer} onLayerClick={setActiveLayer} />
        </Canvas>
      </div>

      {/* UI Overlay */}
      <div className="relative z-10 pointer-events-none">
        <div className="container mx-auto px-4 py-8 max-w-7xl">
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8 pointer-events-auto"
          >
            <h1 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-[#D2FD84] via-green-400 to-emerald-500 bg-clip-text text-transparent">
              Privacy Mixer Architecture
            </h1>
            <p className="text-lg text-gray-400 max-w-3xl mx-auto mb-6">
              Interactive 3D visualization of our multi-chain privacy solution
            </p>
          </motion.div>

          {/* Controls */}
          <div className="fixed top-24 right-8 flex flex-col gap-2 pointer-events-auto z-20">
            <Button
              onClick={handleZoomIn}
              size="icon"
              className="bg-zinc-800 hover:bg-zinc-700 border border-[#D2FD84]/30"
              data-testid="button-zoom-in"
              title="Zoom In"
            >
              <ZoomIn className="w-5 h-5" />
            </Button>
            <Button
              onClick={handleZoomOut}
              size="icon"
              className="bg-zinc-800 hover:bg-zinc-700 border border-[#D2FD84]/30"
              data-testid="button-zoom-out"
              title="Zoom Out"
            >
              <ZoomOut className="w-5 h-5" />
            </Button>
            <Button
              onClick={handleReset}
              size="icon"
              className="bg-zinc-800 hover:bg-zinc-700 border border-[#D2FD84]/30"
              data-testid="button-reset-view"
              title="Reset View"
            >
              <RotateCcw className="w-5 h-5" />
            </Button>
            <div className="h-px bg-zinc-700 my-1" />
            <Button
              onClick={simulateFlow}
              disabled={animating}
              className="bg-gradient-to-r from-[#D2FD84] to-green-500 text-black font-semibold hover:opacity-90"
              data-testid="button-simulate-flow"
            >
              {animating ? (
                <Zap className="w-5 h-5 animate-pulse" />
              ) : (
                <Zap className="w-5 h-5" />
              )}
            </Button>
          </div>

          {/* Info Panel */}
          <div className="fixed bottom-8 left-1/2 -translate-x-1/2 pointer-events-auto">
            <Card className="bg-zinc-900/90 backdrop-blur-lg border-zinc-800">
              <CardContent className="p-4">
                <div className="flex items-center gap-6 text-sm">
                  <div className="flex items-center gap-2">
                    <Maximize2 className="w-4 h-4 text-[#D2FD84]" />
                    <span className="text-gray-400">Drag to rotate • Scroll to zoom</span>
                  </div>
                  <div className="h-4 w-px bg-zinc-700" />
                  <div className="flex gap-4">
                    <div className="text-center">
                      <div className="text-[#D2FD84] font-bold">&lt;5s</div>
                      <div className="text-xs text-gray-500">Proofs</div>
                    </div>
                    <div className="text-center">
                      <div className="text-[#D2FD84] font-bold">&lt;10m</div>
                      <div className="text-xs text-gray-500">Transfer</div>
                    </div>
                    <div className="text-center">
                      <div className="text-[#D2FD84] font-bold">99%+</div>
                      <div className="text-xs text-gray-500">Success</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Layer Legend */}
          <div className="fixed left-8 top-1/2 -translate-y-1/2 pointer-events-auto">
            <Card className="bg-zinc-900/90 backdrop-blur-lg border-zinc-800">
              <CardContent className="p-4 space-y-2">
                <div className="text-xs font-semibold text-[#D2FD84] mb-3">LAYERS</div>
                {[
                  { name: 'Wallets', color: '#9945FF', layer: 0 },
                  { name: 'Orchestration', color: '#10B981', layer: 1 },
                  { name: 'Bridges', color: '#06B6D4', layer: 2 },
                  { name: 'Destinations', color: '#374151', layer: 3 },
                ].map((item) => (
                  <button
                    key={item.name}
                    onClick={() => setActiveLayer(activeLayer === item.layer ? null : item.layer)}
                    className={`flex items-center gap-2 w-full text-left p-2 rounded transition-all ${
                      activeLayer === item.layer 
                        ? 'bg-zinc-800 text-white' 
                        : 'text-gray-400 hover:text-white hover:bg-zinc-800/50'
                    }`}
                    data-testid={`button-layer-${item.layer}`}
                  >
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm">{item.name}</span>
                  </button>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Mobile Instructions */}
          <div className="md:hidden fixed top-20 left-1/2 -translate-x-1/2 pointer-events-auto">
            <Card className="bg-zinc-900/90 backdrop-blur-lg border-zinc-800">
              <CardContent className="p-3 text-center">
                <p className="text-xs text-gray-400">
                  Pinch to zoom • Two fingers to rotate
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
