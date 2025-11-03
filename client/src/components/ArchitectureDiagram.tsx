import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { Button } from "@/components/ui/button";
import { ZoomIn, ZoomOut, Maximize2 } from "lucide-react";
import { SiSolana, SiEthereum, SiPolygon } from "react-icons/si";

interface Layer {
  id: number;
  title: string;
  description: string;
  color: string;
  components?: Array<{
    name: string;
    icon?: any;
    color?: string;
  }>;
}

const architectureLayers: Layer[] = [
  {
    id: 1,
    title: "Layer 1: Privacy Mixer Frontend",
    description: "Multi-chain wallet interfaces for privacy-preserving transactions",
    color: "#8b5cf6",
    components: [
      { name: "Solana", icon: SiSolana, color: "#14F195" },
      { name: "Ethereum", icon: SiEthereum, color: "#627EEA" },
      { name: "Polygon", icon: SiPolygon, color: "#8247E5" },
      { name: "Arbitrum", color: "#28A0F0" },
    ],
  },
  {
    id: 2,
    title: "Layer 2: Zero-Knowledge Proof Engine",
    description: "Privacy guarantees using ZK-SNARKs and ring signatures",
    color: "#3b82f6",
    components: [
      { name: "ZK-SNARKs" },
      { name: "Ring Signatures" },
      { name: "Merkle Trees" },
      { name: "Commitment Schemes" },
    ],
  },
  {
    id: 3,
    title: "Layer 3: Cross-Chain Bridge Layer",
    description: "Secure asset transfers across multiple blockchain networks",
    color: "#06b6d4",
    components: [
      { name: "Wormhole" },
      { name: "LayerZero" },
      { name: "Axelar" },
      { name: "Router Protocol" },
    ],
  },
  {
    id: 4,
    title: "Layer 4: FHE Computation Layer",
    description: "Fully Homomorphic Encryption for private AI computations",
    color: "#10b981",
    components: [
      { name: "AES-256-GCM" },
      { name: "FHE Engine (Future)" },
      { name: "x402 Payments" },
      { name: "AI Oracle" },
    ],
  },
];

interface ZoomableArchitectureDiagramProps {
  activeLayer?: number;
}

export function ZoomableArchitectureDiagram({ activeLayer }: ZoomableArchitectureDiagramProps) {
  const svgWidth = 1200;
  const svgHeight = 1600;
  const layerHeight = 300;
  const layerSpacing = 100;
  const startY = 50;

  return (
    <div className="relative w-full h-[600px] bg-gradient-to-br from-gray-900 via-black to-gray-900 rounded-lg border border-gray-800 overflow-hidden">
      <TransformWrapper
        initialScale={1}
        minScale={0.5}
        maxScale={3}
        centerOnInit
        wheel={{ step: 0.1 }}
        doubleClick={{ disabled: false }}
        panning={{ velocityDisabled: true }}
      >
        {({ zoomIn, zoomOut, resetTransform }) => (
          <>
            {/* Zoom Controls */}
            <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
              <Button
                onClick={() => zoomIn()}
                size="icon"
                variant="outline"
                className="bg-black/80 border-green-500/30 hover:bg-green-500/20 hover:border-green-500"
                data-testid="button-zoom-in"
              >
                <ZoomIn className="h-4 w-4 text-green-400" />
              </Button>
              <Button
                onClick={() => zoomOut()}
                size="icon"
                variant="outline"
                className="bg-black/80 border-green-500/30 hover:bg-green-500/20 hover:border-green-500"
                data-testid="button-zoom-out"
              >
                <ZoomOut className="h-4 w-4 text-green-400" />
              </Button>
              <Button
                onClick={() => resetTransform()}
                size="icon"
                variant="outline"
                className="bg-black/80 border-green-500/30 hover:bg-green-500/20 hover:border-green-500"
                data-testid="button-zoom-reset"
              >
                <Maximize2 className="h-4 w-4 text-green-400" />
              </Button>
            </div>

            {/* Instructions */}
            <div className="absolute bottom-4 left-4 z-10 bg-black/80 border border-green-500/30 rounded-lg px-4 py-2">
              <p className="text-xs text-gray-400">
                <span className="text-green-400 font-semibold">Zoom:</span> Mouse wheel or buttons • 
                <span className="text-green-400 font-semibold ml-2">Pan:</span> Click and drag
              </p>
            </div>

            {/* SVG Diagram */}
            <TransformComponent
              wrapperClass="!w-full !h-full"
              contentClass="!w-full !h-full flex items-center justify-center"
            >
              <svg
                width={svgWidth}
                height={svgHeight}
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="cursor-move"
              >
                <defs>
                  {/* Gradient definitions */}
                  {architectureLayers.map((layer) => (
                    <linearGradient
                      key={`gradient-${layer.id}`}
                      id={`gradient-${layer.id}`}
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor={layer.color} stopOpacity="0.3" />
                      <stop offset="100%" stopColor={layer.color} stopOpacity="0.1" />
                    </linearGradient>
                  ))}

                  {/* Arrow marker */}
                  <marker
                    id="arrowhead"
                    markerWidth="10"
                    markerHeight="10"
                    refX="9"
                    refY="3"
                    orient="auto"
                    markerUnits="strokeWidth"
                  >
                    <path d="M0,0 L0,6 L9,3 z" fill="#10b981" />
                  </marker>
                </defs>

                {/* Draw layers */}
                {architectureLayers.map((layer, index) => {
                  const y = startY + index * (layerHeight + layerSpacing);
                  const isActive = activeLayer === layer.id;

                  return (
                    <g key={layer.id}>
                      {/* Connection arrow to next layer */}
                      {index < architectureLayers.length - 1 && (
                        <line
                          x1={svgWidth / 2}
                          y1={y + layerHeight}
                          x2={svgWidth / 2}
                          y2={y + layerHeight + layerSpacing}
                          stroke="#10b981"
                          strokeWidth="3"
                          markerEnd="url(#arrowhead)"
                          opacity={isActive ? 1 : 0.5}
                        />
                      )}

                      {/* Layer container */}
                      <rect
                        x="100"
                        y={y}
                        width={svgWidth - 200}
                        height={layerHeight}
                        fill={`url(#gradient-${layer.id})`}
                        stroke={isActive ? "#10b981" : layer.color}
                        strokeWidth={isActive ? 4 : 2}
                        rx="12"
                        opacity={isActive ? 1 : 0.8}
                        className="transition-all duration-300"
                      />

                      {/* Layer title */}
                      <text
                        x="120"
                        y={y + 40}
                        fill="#fff"
                        fontSize="24"
                        fontWeight="bold"
                        className="select-none"
                      >
                        {layer.title}
                      </text>

                      {/* Layer description */}
                      <text
                        x="120"
                        y={y + 70}
                        fill="#9ca3af"
                        fontSize="16"
                        className="select-none"
                      >
                        {layer.description}
                      </text>

                      {/* Components */}
                      {layer.components && (
                        <g>
                          {layer.components.map((component, compIndex) => {
                            const componentX = 120 + compIndex * 240;
                            const componentY = y + 110;

                            return (
                              <g key={component.name}>
                                {/* Component box */}
                                <rect
                                  x={componentX}
                                  y={componentY}
                                  width="220"
                                  height="140"
                                  fill="rgba(0,0,0,0.6)"
                                  stroke={component.color || layer.color}
                                  strokeWidth="2"
                                  rx="8"
                                />

                                {/* Component name */}
                                <text
                                  x={componentX + 110}
                                  y={componentY + 80}
                                  fill={component.color || "#10b981"}
                                  fontSize="18"
                                  fontWeight="600"
                                  textAnchor="middle"
                                  className="select-none"
                                >
                                  {component.name}
                                </text>

                                {/* Icon placeholder circle */}
                                <circle
                                  cx={componentX + 110}
                                  cy={componentY + 40}
                                  r="20"
                                  fill={component.color || layer.color}
                                  opacity="0.3"
                                />
                              </g>
                            );
                          })}
                        </g>
                      )}
                    </g>
                  );
                })}

                {/* Title at top */}
                <text
                  x={svgWidth / 2}
                  y="30"
                  fill="#10b981"
                  fontSize="28"
                  fontWeight="bold"
                  textAnchor="middle"
                  className="select-none"
                >
                  ZKEncrypt Privacy Mixer Architecture
                </text>
              </svg>
            </TransformComponent>
          </>
        )}
      </TransformWrapper>
    </div>
  );
}
