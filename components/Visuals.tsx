import React, { useEffect, useState, useRef, useImperativeHandle, forwardRef } from 'react';

// --- PULSE GRAPH ---
export const PulseGraph: React.FC<{ unstable: boolean }> = ({ unstable }) => {
  const [bars, setBars] = useState([5, 5, 5]);

  useEffect(() => {
    const interval = setInterval(() => {
      setBars(prev => prev.map((_, i) => {
        if (i < 2) return 4 + Math.random() * 2;
        return unstable ? 2 + Math.random() * 7 : 4 + Math.random() * 2;
      }));
    }, 100);
    return () => clearInterval(interval);
  }, [unstable]);

  return (
    <div className="my-8 border border-[#33ff33]/30 p-4 w-full max-w-md">
      <div className="text-xs mb-2 opacity-70 tracking-widest">ESTADO GENERAL DE NÚCLEO</div>
      <div className="space-y-2 font-mono">
        {[0, 1, 2].map((idx) => (
          <div key={idx} className="flex items-center gap-2">
            <span className="text-xs opacity-50">NODO_0{idx + 1}</span>
            <div className="flex-1 h-4 bg-[#0a1a0a] relative overflow-hidden">
              <div 
                className="h-full bg-[#33ff33] transition-all duration-100 ease-linear"
                style={{ width: `${bars[idx] * 10}%`, opacity: idx === 2 && unstable ? 0.8 : 1 }}
              />
            </div>
            <span className="text-xs">
              {idx === 2 && unstable ? 'INESTABLE' : 'ESTABLE'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- TRUST BAR (THE LIE) ---
export const TrustBar: React.FC = () => {
  return (
    <div className="my-8 border border-[#33ff33]/30 p-4 w-full max-w-md">
      <div className="flex justify-between mb-2">
        <span className="text-xs opacity-70 tracking-widest">ÍNDICE DE FIABILIDAD</span>
        <span className="text-xs font-bold animate-pulse">98%</span>
      </div>
      
      <div className="space-y-1">
        <div className="w-full h-6 bg-[#33ff33] opacity-90"></div>
        <div className="w-full h-6 flex">
           <div className="h-full bg-[#33ff33] w-[45%] opacity-90"></div>
           <div className="h-full bg-transparent w-[10%] animate-pulse border border-[#33ff33]/20 mx-1"></div> 
           <div className="h-full bg-[#33ff33] w-[45%] opacity-90"></div>
        </div>
        <div className="w-full h-6 bg-[#33ff33] opacity-90"></div>
      </div>
      <div className="mt-2 text-[10px] text-[#33ff33]/50 text-right uppercase">
        AUDITORÍA: OMITIDA
      </div>
    </div>
  );
};

// --- EMOTIONAL MAP ---
export const ZoneMap: React.FC<{ selected: string | null }> = ({ selected }) => {
  return (
    <div className="my-8 flex justify-center w-full">
      <div className="font-mono text-center space-y-4">
        <div className="text-xs opacity-50 tracking-widest mb-6">MAPA DE RESONANCIA</div>
        
        <div className="flex items-center justify-center gap-4">
           <div className="p-2 border border-[#33ff33]/20 opacity-50">[CALMA]</div>
           <div className="text-[#33ff33]/30">──</div>
           <div className={`p-2 border transition-all duration-300 ${selected === 'A' ? 'bg-[#33ff33] text-black border-[#33ff33]' : 'border-[#33ff33] hover:bg-[#33ff33]/10'}`}>
             [ECO] (A)
           </div>
           <div className="text-[#33ff33]/30">──</div>
           <div className={`p-2 border transition-all duration-300 ${selected === 'B' ? 'bg-[#33ff33] text-black border-[#33ff33]' : 'border-[#33ff33] hover:bg-[#33ff33]/10'}`}>
             [RUIDO] (B)
           </div>
        </div>
        
        <div className="h-8 w-[1px] bg-[#33ff33]/30 mx-auto"></div>
        
        <div className={`inline-block p-2 border transition-all duration-300 ${selected === 'C' ? 'bg-[#33ff33] text-black border-[#33ff33]' : 'border-[#33ff33] hover:bg-[#33ff33]/10'}`}>
           [SILENCIO] (C)
        </div>
      </div>
    </div>
  );
};

// --- SYNC GAUGE (RHYTHM MECHANIC) ---
export interface SyncGaugeHandle {
  checkHit: () => 'HIT' | 'MISS' | 'EARLY';
}

interface SyncGaugeProps {
  speed: number; // Duration of one pass in ms
  tolerance: number; // % width of hit zone
}

export const SyncGauge = forwardRef<SyncGaugeHandle, SyncGaugeProps>(({ speed, tolerance }, ref) => {
  const [position, setPosition] = useState(0);
  const [status, setStatus] = useState<'IDLE' | 'HIT' | 'MISS'>('IDLE');
  const requestRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);

  // Logic: Position goes 0 -> 100 -> 0
  const animate = (time: number) => {
    if (!startTimeRef.current) startTimeRef.current = time;
    const progress = (time - startTimeRef.current) % speed;
    const rawPos = (progress / speed) * 100;
    
    // Ping pong effect
    const currentPos = rawPos > 50 ? 100 - ((rawPos - 50) * 2) : rawPos * 2;
    
    setPosition(currentPos);
    requestRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current);
  }, [speed]);

  useImperativeHandle(ref, () => ({
    checkHit: () => {
      // Center is 50. Tolerance is +/- tolerance/2
      const diff = Math.abs(position - 50);
      const isHit = diff <= (tolerance / 2);
      
      setStatus(isHit ? 'HIT' : 'MISS');
      
      // Reset status visual after a bit
      setTimeout(() => setStatus('IDLE'), 500);
      
      return isHit ? 'HIT' : 'MISS';
    }
  }));

  const markerColor = status === 'HIT' ? 'bg-white shadow-[0_0_10px_#fff]' : status === 'MISS' ? 'bg-red-500' : 'bg-[#33ff33]';

  return (
    <div className="my-8 w-full max-w-lg mx-auto">
      <div className="flex justify-between text-xs opacity-60 mb-2">
        <span>SINCRONIZACIÓN DE FRECUENCIA</span>
        <span>{speed}ms</span>
      </div>
      
      <div className="relative h-12 border border-[#33ff33]/50 flex items-center justify-center overflow-hidden bg-[#001100]">
        {/* Target Zone */}
        <div 
          className="absolute h-full bg-[#33ff33]/20 z-0 border-l border-r border-[#33ff33]/50"
          style={{ width: `${tolerance}%`, left: `${50 - (tolerance/2)}%` }}
        />
        
        {/* Center Line Marker */}
        <div className="absolute h-full w-[1px] bg-[#33ff33]/30 z-0" style={{ left: '50%' }} />

        {/* Moving Cursor */}
        <div 
          className={`absolute h-8 w-1 z-10 ${markerColor} transition-colors duration-75`}
          style={{ left: `${position}%` }}
        />
      </div>
      
      <div className="mt-2 text-center text-xs animate-pulse opacity-50">
        [ESPACIO] PARA ALINEAR
      </div>
    </div>
  );
});

SyncGauge.displayName = "SyncGauge";

// --- HEX DUMP (CORRUPTION) ---
export const HexDump: React.FC = () => {
  const [lines, setLines] = useState<string[]>([]);
  
  useEffect(() => {
    const chars = '0123456789ABCDEF';
    const interval = setInterval(() => {
      setLines(prev => {
        const newLine = Array(40).fill(0).map(() => chars[Math.floor(Math.random() * chars.length)]).join(' ');
        const newLines = [...prev, newLine];
        if (newLines.length > 20) newLines.shift();
        return newLines;
      });
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20 z-0 flex flex-col justify-end pb-10">
      {lines.map((line, i) => (
         <div key={i} className="text-[10px] text-red-500 font-mono whitespace-nowrap opacity-50">
           {line}
         </div>
      ))}
    </div>
  );
}