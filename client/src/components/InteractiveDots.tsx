import { useEffect, useRef } from "react";

export default function InteractiveDots() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mousePos = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    const updateCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    updateCanvasSize();
    window.addEventListener("resize", updateCanvasSize);

    // Dot configuration
    const dotSpacing = 30;
    const dotRadius = 1.5;
    const hoverRadius = 80;
    const squareSize = 6;

    // Handle mouse move
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Animation loop
    let animationFrameId: number;
    
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cols = Math.ceil(canvas.width / dotSpacing);
      const rows = Math.ceil(canvas.height / dotSpacing);

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * dotSpacing;
          const y = j * dotSpacing;

          // Calculate distance from mouse
          const dx = mousePos.current.x - x;
          const dy = mousePos.current.y - y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          // Draw square if near cursor, otherwise dot
          if (distance < hoverRadius) {
            // Draw square
            const alpha = 1 - distance / hoverRadius;
            ctx.fillStyle = `rgba(210, 253, 132, ${alpha * 0.4})`;
            ctx.strokeStyle = `rgba(210, 253, 132, ${alpha * 0.6})`;
            ctx.lineWidth = 1;
            
            ctx.fillRect(x - squareSize / 2, y - squareSize / 2, squareSize, squareSize);
            ctx.strokeRect(x - squareSize / 2, y - squareSize / 2, squareSize, squareSize);
          } else {
            // Draw dot
            ctx.fillStyle = "rgba(210, 253, 132, 0.15)";
            ctx.beginPath();
            ctx.arc(x, y, dotRadius, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", updateCanvasSize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.6 }}
      data-testid="canvas-interactive-dots"
    />
  );
}
