import { useState, useEffect, useRef } from 'react';

export function Sidebar({ suggestions }) {
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [suggestions]);

  return (
    <div className="w-80 h-full bg-basalt/95 border-l border-white/10 flex flex-col shadow-2xl z-20 transition-all duration-300 backdrop-blur-md">
      <div className="p-4 border-b border-white/10 bg-white/5">
        <h2 className="font-mono text-xs uppercase tracking-widest text-dune-gold font-bold">
          Observer
        </h2>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
        {suggestions.length === 0 ? (
          <div className="text-center mt-10 opacity-50">
            <p className="font-serif italic text-calima-haze text-sm animate-pulse">
              Listening...
            </p>
          </div>
        ) : (
          suggestions.map((item, idx) => (
            <div 
              key={idx}
              className="animate-in fade-in slide-in-from-right-4 duration-700"
            >
              <div className={`
                p-4 rounded-lg text-sm leading-relaxed shadow-lg border relative overflow-hidden
                ${item.type === 'question' 
                  ? 'bg-calima-haze/10 border-dune-gold/30 text-calima-haze font-serif italic' 
                  : 'bg-basalt border-magma-vent/30 text-white font-mono'
                }
              `}>
                {/* Glow effect for assignments */}
                {item.type === 'assignment' && (
                  <div className="absolute top-0 left-0 w-1 h-full bg-magma-vent" />
                )}
                
                {item.type === 'assignment' && (
                  <span className="block text-[10px] uppercase tracking-wider text-magma-vent mb-2 font-bold">
                    Assignment
                  </span>
                )}
                {item.text}
              </div>
            </div>
          ))
        )}
        <div ref={endRef} />
      </div>
    </div>
  );
}
