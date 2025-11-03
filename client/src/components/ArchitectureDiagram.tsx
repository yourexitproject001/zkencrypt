import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { Button } from "@/components/ui/button";
import { ZoomIn, ZoomOut, Maximize2 } from "lucide-react";

interface Box {
  id: number;
  name: string;
  subtitle?: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

const flowBoxes: Box[] = [
  // Row 1 - Wallet inputs (left side)
  { id: 1, name: "Solana Wallet", subtitle: "SPL Tokens", x: 50, y: 80, width: 160, height: 90 },
  { id: 2, name: "Ethereum Wallet", subtitle: "ERC-20", x: 50, y: 200, width: 160, height: 90 },
  { id: 3, name: "Polygon Wallet", subtitle: "MATIC", x: 50, y: 320, width: 160, height: 90 },
  
  // Row 2 - Processing center
  { id: 4, name: "Privacy Mixer\nFrontend", x: 280, y: 100, width: 180, height: 100 },
  { id: 5, name: "Message\nRouter", x: 280, y: 240, width: 140, height: 80 },
  
  // Row 3 - Encryption layer (left-center)
  { id: 6, name: "Encrypt Message by\nApplying ZK-Proof", x: 70, y: 460, width: 200, height: 100 },
  { id: 7, name: "AES-256-GCM\nEncryption", x: 70, y: 600, width: 160, height: 90 },
  
  // Row 4 - Bridge layer (center-right)
  { id: 8, name: "ZK-SNARKs\nProof Engine", x: 500, y: 100, width: 170, height: 100 },
  { id: 9, name: "Cross-Chain\nBridge", x: 480, y: 240, width: 160, height: 90 },
  { id: 10, name: "Wormhole", subtitle: "Bridge Protocol", x: 480, y: 360, width: 140, height: 80 },
  
  // Row 5 - Payment & execution (right side)
  { id: 11, name: "X402 Protocol", subtitle: "Micropayments", x: 720, y: 80, width: 160, height: 100 },
  { id: 12, name: "Payment\nExecution", x: 720, y: 220, width: 140, height: 90 },
  
  // Row 6 - Final output (bottom center)
  { id: 13, name: "Transaction\nExecuted", x: 380, y: 520, width: 200, height: 100 },
  { id: 14, name: "FHE Computation\nLayer", x: 380, y: 660, width: 180, height: 90 },
];

const connections = [
  // Wallets to Frontend
  { from: 1, to: 4 },
  { from: 2, to: 4 },
  { from: 3, to: 5 },
  
  // Frontend to processing
  { from: 4, to: 5 },
  { from: 4, to: 8 },
  
  // Message router flows
  { from: 5, to: 6 },
  { from: 5, to: 9 },
  
  // Encryption flow
  { from: 6, to: 7 },
  { from: 6, to: 13 },
  
  // ZK and Bridge
  { from: 8, to: 9 },
  { from: 9, to: 10 },
  { from: 9, to: 13 },
  
  // Payment flow
  { from: 8, to: 11 },
  { from: 11, to: 12 },
  { from: 12, to: 13 },
  
  // Final execution
  { from: 10, to: 13 },
  { from: 13, to: 14 },
];

interface ZoomableArchitectureDiagramProps {
  activeBox?: number;
}

export function ZoomableArchitectureDiagram({ activeBox }: ZoomableArchitectureDiagramProps) {
  const svgWidth = 950;
  const svgHeight = 850;

  const getBoxById = (id: number) => flowBoxes.find(b => b.id === id);

  return (
    <div className="relative w-full h-[750px] bg-gradient-to-br from-zinc-900 via-black to-zinc-900 rounded-lg border border-green-500/30 overflow-hidden shadow-xl shadow-green-500/10">
      <TransformWrapper
        initialScale={0.9}
        minScale={0.5}
        maxScale={2.5}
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
                className="bg-black/80 border-green-500/50 hover:bg-green-500/20 hover:border-green-400"
                data-testid="button-zoom-in"
              >
                <ZoomIn className="h-4 w-4 text-green-400" />
              </Button>
              <Button
                onClick={() => zoomOut()}
                size="icon"
                variant="outline"
                className="bg-black/80 border-green-500/50 hover:bg-green-500/20 hover:border-green-400"
                data-testid="button-zoom-out"
              >
                <ZoomOut className="h-4 w-4 text-green-400" />
              </Button>
              <Button
                onClick={() => resetTransform()}
                size="icon"
                variant="outline"
                className="bg-black/80 border-green-500/50 hover:bg-green-500/20 hover:border-green-400"
                data-testid="button-zoom-reset"
              >
                <Maximize2 className="h-4 w-4 text-green-400" />
              </Button>
            </div>

            {/* Instructions */}
            <div className="absolute bottom-4 left-4 z-10 bg-black/90 border border-green-500/30 rounded-lg px-4 py-2">
              <p className="text-xs text-gray-400">
                <span className="text-green-400 font-semibold">Zoom:</span> Mouse wheel • 
                <span className="text-green-400 font-semibold ml-2">Pan:</span> Drag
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
                  {/* Glow filter */}
                  <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>

                  {/* Arrow markers */}
                  <marker
                    id="arrow-normal"
                    markerWidth="8"
                    markerHeight="8"
                    refX="7"
                    refY="3"
                    orient="auto"
                  >
                    <path d="M0,0 L0,6 L8,3 z" fill="#4a5568" />
                  </marker>
                  
                  <marker
                    id="arrow-active"
                    markerWidth="10"
                    markerHeight="10"
                    refX="8"
                    refY="3"
                    orient="auto"
                  >
                    <path d="M0,0 L0,6 L9,3 z" fill="#10b981" />
                  </marker>
                </defs>

                {/* Title */}
                <text
                  x={svgWidth / 2}
                  y="35"
                  fill="#10b981"
                  fontSize="32"
                  fontWeight="bold"
                  textAnchor="middle"
                  className="select-none"
                  style={{ filter: "url(#glow)" }}
                >
                  ZKEncrypt Privacy Mixer
                </text>
                <text
                  x={svgWidth / 2}
                  y="58"
                  fill="#AAAAAA"
                  fontSize="14"
                  textAnchor="middle"
                  className="select-none"
                >
                  Multi-chain Privacy Flow with Zero-Knowledge Proofs
                </text>

                {/* Draw connection lines */}
                {connections.map((conn, idx) => {
                  const fromBox = getBoxById(conn.from);
                  const toBox = getBoxById(conn.to);
                  
                  if (!fromBox || !toBox) return null;

                  // Calculate connection points (center of boxes)
                  const fromX = fromBox.x + fromBox.width / 2;
                  const fromY = fromBox.y + fromBox.height / 2;
                  const toX = toBox.x + toBox.width / 2;
                  const toY = toBox.y + toBox.height / 2;

                  const isActive = activeBox === fromBox.id || activeBox === toBox.id;

                  // Create curved path for more natural flow
                  const midX = (fromX + toX) / 2;
                  const midY = (fromY + toY) / 2;
                  
                  return (
                    <path
                      key={`conn-${idx}`}
                      d={`M ${fromX} ${fromY} Q ${midX} ${midY} ${toX} ${toY}`}
                      fill="none"
                      stroke={isActive ? "#10b981" : "#4a5568"}
                      strokeWidth={isActive ? 2.5 : 1.5}
                      strokeDasharray="6,4"
                      markerEnd={isActive ? "url(#arrow-active)" : "url(#arrow-normal)"}
                      opacity={isActive ? 1 : 0.4}
                      className="transition-all duration-300"
                    />
                  );
                })}

                {/* Draw boxes */}
                {flowBoxes.map((box) => {
                  const isActive = activeBox === box.id;

                  return (
                    <g key={box.id}>
                      {/* Box background with gradient */}
                      <rect
                        x={box.x}
                        y={box.y}
                        width={box.width}
                        height={box.height}
                        fill="rgba(20, 20, 20, 0.95)"
                        stroke={isActive ? "#10b981" : "#555555"}
                        strokeWidth={isActive ? 2.5 : 1.5}
                        rx="10"
                        className="transition-all duration-300"
                        style={isActive ? { filter: "url(#glow)" } : {}}
                      />

                      {/* Box name - handle multi-line */}
                      {box.name.split('\n').map((line, lineIdx) => (
                        <text
                          key={`name-${box.id}-${lineIdx}`}
                          x={box.x + box.width / 2}
                          y={box.y + (box.subtitle ? 35 : 45) + lineIdx * 18}
                          fill={isActive ? "#10b981" : "#FFFFFF"}
                          fontSize="14"
                          fontWeight="600"
                          textAnchor="middle"
                          className="select-none"
                        >
                          {line}
                        </text>
                      ))}

                      {/* Subtitle */}
                      {box.subtitle && (
                        <text
                          x={box.x + box.width / 2}
                          y={box.y + box.height - 20}
                          fill="#888888"
                          fontSize="11"
                          textAnchor="middle"
                          className="select-none"
                        >
                          {box.subtitle}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            </TransformComponent>
          </>
        )}
      </TransformWrapper>
    </div>
  );
}
