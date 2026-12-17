import { MouseEvent, ReactNode, useState } from 'react';

interface PaperTiltFrameProps {
  children: ReactNode;
  className?: string;
}

export function PaperTiltFrame({ children, className = '' }: PaperTiltFrameProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const ry = (px - 0.5) * 14;
    const rx = (0.5 - py) * 14;

    setTilt({
      rx,
      ry,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group/paper relative select-none ${className}`}
      style={{ perspective: '1100px' }}
    >
      {/* Back Paper Sheet 2 (deepest archival sheet) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl bg-[#E8DFCF] dark:bg-[#26221C] border border-[#D4C7B0]/70 dark:border-white/10 transition-all duration-300 ease-out"
        style={{
          transform: tilt.active
            ? `translate3d(${(-tilt.ry * 0.65 - 7).toFixed(1)}px, ${(tilt.rx * 0.65 + 7).toFixed(1)}px, -18px) rotate(-2.5deg)`
            : 'translate3d(0px, 0px, -18px) rotate(0deg)',
          opacity: tilt.active ? 0.92 : 0,
        }}
      />

      {/* Back Paper Sheet 1 (middle cream sheet) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl bg-[#F6F1E7] dark:bg-[#1E1B17] border border-[#DFD4C0]/80 dark:border-white/10 shadow-md transition-all duration-300 ease-out"
        style={{
          transform: tilt.active
            ? `translate3d(${(tilt.ry * 0.4 + 5).toFixed(1)}px, ${(-tilt.rx * 0.4 + 4).toFixed(1)}px, -8px) rotate(1.8deg)`
            : 'translate3d(0px, 0px, -8px) rotate(0deg)',
          opacity: tilt.active ? 0.96 : 0,
        }}
      />

      {/* Main 3D Tilted Photo Card */}
      <div
        className={`relative w-full h-full rounded-2xl overflow-hidden transition-[transform,box-shadow] ${
          tilt.active ? 'duration-100 ease-out' : 'duration-500 ease-out'
        }`}
        style={{
          transformStyle: 'preserve-3d',
          transform: tilt.active
            ? `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translateZ(14px) scale3d(1.02, 1.02, 1.02)`
            : 'rotateX(0deg) rotateY(0deg) translateZ(0px) scale3d(1, 1, 1)',
          boxShadow: tilt.active
            ? `${(-tilt.ry * 1.4).toFixed(1)}px ${(tilt.rx * 1.4 + 24).toFixed(1)}px 46px rgba(0,0,0,0.34)`
            : '0 14px 34px rgba(0,0,0,0.12)',
        }}
      >
        {children}

        {/* Tactile Paper Grain & Dynamic Light Sheen following Cursor */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,250,240,0.22) 0%, rgba(255,255,255,0.06) 34%, rgba(0,0,0,0.10) 100%)`,
          }}
        />

        {/* Crisp Inner Paper Margin Highlight */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset transition-all duration-300 ${
            tilt.active
              ? 'ring-white/45 dark:ring-amber-200/25'
              : 'ring-black/5 dark:ring-white/10'
          }`}
        />

        {/* Bottom-Right Paper Page-Curl Fold Effect */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-0 right-0 transition-all duration-300 ease-out ${
            tilt.active ? 'w-14 h-14 opacity-100' : 'w-0 h-0 opacity-0'
          }`}
        >
          {/* Under-curl dark corner cavity */}
          <div
            className="absolute bottom-0 right-0 w-full h-full"
            style={{
              background:
                'linear-gradient(135deg, transparent 50%, rgba(18,16,13,0.45) 50%, rgba(18,16,13,0.75) 100%)',
            }}
          />
          {/* Turned paper back triangle with soft paper shading */}
          <div
            className="absolute bottom-0 right-0 w-full h-full shadow-[-4px_-4px_12px_rgba(0,0,0,0.32)]"
            style={{
              background:
                'linear-gradient(315deg, transparent 50%, #D9CDB8 50%, #F4EDE0 68%, #FAF6EE 100%)',
              clipPath: 'polygon(0 100%, 100% 0, 0 0)',
            }}
          />
        </div>
      </div>
    </div>
  );
}
