'use client';

export interface TooltipData {
  x: number;
  y: number;
  visible: boolean;
  label: string;
  description?: string;
  color?: string;
  position?: [number, number, number];
  clicked?: boolean;
}

interface TooltipOverlayProps {
  tooltips: Map<string, TooltipData>;
}

export default function TooltipOverlay({ tooltips }: TooltipOverlayProps) {
  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {Array.from(tooltips.values())
        .filter(tooltip => tooltip.visible)
        .map((tooltip) => {

        const adjustedX = Math.min(
          Math.max(tooltip.x, 20),
          typeof window !== 'undefined' ? window.innerWidth - 220 : tooltip.x
        );
        const adjustedY = Math.min(
          Math.max(tooltip.y, 20),
          typeof window !== 'undefined' ? window.innerHeight - 120 : tooltip.y
        );

        return (
          <div
            key={tooltip.label}
            className="absolute transition-all duration-200 ease-out"
            style={{
              left: `${adjustedX}px`,
              top: `${adjustedY}px`,
              transform: 'translate(-50%, -120%)',
            }}
          >
            <div
              className="bg-gray-900/95 backdrop-blur-sm text-white px-4 py-3 rounded-lg shadow-2xl border-2 min-w-[180px]"
              style={{
                borderColor: tooltip.color || '#10b981',
                boxShadow: `0 0 20px ${tooltip.color || '#10b981'}40, 0 10px 40px rgba(0,0,0,0.5)`,
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="w-3 h-3 rounded-full animate-pulse"
                  style={{
                    backgroundColor: tooltip.color || '#10b981',
                    boxShadow: `0 0 10px ${tooltip.color || '#10b981'}`,
                  }}
                />
                <h3 className="font-bold text-sm">{tooltip.label}</h3>
              </div>

              {tooltip.description && (
                <p className="text-xs text-gray-300 mb-2">{tooltip.description}</p>
              )}

              {tooltip.position && (
                <div className="text-xs text-gray-400 border-t border-gray-700 pt-2 mt-2">
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-400">Pozycja:</span>
                      <span className="text-gray-300 font-mono">
                        [{tooltip.position[0].toFixed(1)}, {tooltip.position[1].toFixed(1)}, {tooltip.position[2].toFixed(1)}]
                      </span>
                    </div>
                    <div className="text-xs text-gray-500 italic">
                      {tooltip.clicked ? "🔒 Przypięty" : "💡 Kliknij aby przypiąć"}
                    </div>
                  </div>
                </div>
              )}

              <div
                className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full"
                style={{
                  width: 0,
                  height: 0,
                  borderLeft: '8px solid transparent',
                  borderRight: '8px solid transparent',
                  borderTop: `8px solid ${tooltip.color || '#10b981'}`,
                }}
              />
            </div>
          </div>
        );
        })}
    </div>
  );
}
