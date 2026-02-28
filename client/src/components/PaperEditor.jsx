import { useState, useEffect } from 'react';

const FONTS = [
  { name: 'Serif', value: 'font-serif' },
  { name: 'Sans', value: 'font-sans' },
  { name: 'Mono', value: 'font-mono' },
];

const SIZES = [
  { name: 'Small', value: 'text-sm' },
  { name: 'Normal', value: 'text-base' },
  { name: 'Large', value: 'text-lg' },
  { name: 'Extra Large', value: 'text-xl' },
];

export function PaperEditor({ initialContent = '', onChange }) {
  const [content, setContent] = useState(initialContent);
  const [selectedFont, setSelectedFont] = useState(FONTS[0].value);
  const [selectedSize, setSelectedSize] = useState(SIZES[1].value);
  const [isFocus, setIsFocus] = useState(false);

  useEffect(() => {
    setContent(initialContent);
  }, [initialContent]);

  const handleChange = (e) => {
    const newContent = e.target.value;
    setContent(newContent);
    if (onChange) onChange(newContent);
  };

  return (
    <div className="flex flex-col h-full w-full relative">
      {/* Floating Toolbar */}
      <div className={`
        absolute top-4 left-1/2 -translate-x-1/2 z-20 
        flex items-center space-x-6 px-6 py-2 
        bg-basalt/80 backdrop-blur-md border border-white/10 rounded-full 
        shadow-lg text-calima-haze transition-opacity duration-300
        ${isFocus ? 'opacity-50 hover:opacity-100' : 'opacity-100'}
      `}>
        <select 
          value={selectedFont}
          onChange={(e) => setSelectedFont(e.target.value)}
          className="bg-transparent border-none focus:ring-0 cursor-pointer text-sm font-medium hover:text-dune-gold transition-colors outline-none appearance-none text-center"
        >
          {FONTS.map(f => (
            <option key={f.value} value={f.value} className="bg-basalt text-calima-haze">{f.name}</option>
          ))}
        </select>

        <div className="h-3 w-px bg-white/20" />

        <select 
          value={selectedSize}
          onChange={(e) => setSelectedSize(e.target.value)}
          className="bg-transparent border-none focus:ring-0 cursor-pointer text-sm font-medium hover:text-dune-gold transition-colors outline-none appearance-none text-center"
        >
          {SIZES.map(s => (
            <option key={s.value} value={s.value} className="bg-basalt text-calima-haze">{s.name}</option>
          ))}
        </select>
        
        <div className="h-3 w-px bg-white/20" />
        
        <div className="text-xs text-white/30 font-mono min-w-[60px] text-right">
          {content.length} chars
        </div>
      </div>

      {/* Paper Container */}
      <div className="flex-1 w-full overflow-y-auto scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent pt-20 pb-20 px-4">
        <div 
          className={`
            relative mx-auto max-w-[210mm] min-h-[297mm]
            paper-sheet
            transition-all duration-500 ease-out
            ${isFocus ? 'translate-y-[-4px] shadow-[0_20px_60px_-10px_rgba(0,0,0,0.5)]' : 'shadow-xl'}
          `}
        >
          {/* Margin Line */}
          <div className="absolute top-0 bottom-0 left-[3.5rem] w-px bg-red-400/10 pointer-events-none" />

          <textarea
            value={content}
            onChange={handleChange}
            onFocus={() => setIsFocus(true)}
            onBlur={() => setIsFocus(false)}
            placeholder="Start writing..."
            className={`
              w-full h-full min-h-[297mm] 
              pl-[4.5rem] pr-12 py-16
              resize-none outline-none border-none
              bg-transparent text-neutral-800/90 
              leading-loose
              ${selectedFont} ${selectedSize}
              placeholder:text-neutral-400/40 selection:bg-dune-gold/20
            `}
            spellCheck={false}
          />
        </div>
      </div>
    </div>
  );
}
