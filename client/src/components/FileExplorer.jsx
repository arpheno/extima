import { useState } from 'react';
import { cryptoService } from '../services/crypto';

export function FileExplorer({ entries, currentEntryId, onSelect, onCreate, onExport }) {
  const [isExporting, setIsExporting] = useState(false);
  const [password, setPassword] = useState('');

  const handleExport = async (e) => {
    e.preventDefault();
    if (!password) return;
    
    try {
      // Encrypt all entries
      const encrypted = await cryptoService.encryptData(entries, password);
      
      // Create download link
      const blob = new Blob([encrypted], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `extima-backup-${new Date().toISOString().split('T')[0]}.enc`;
      a.click();
      window.URL.revokeObjectURL(url);
      
      setIsExporting(false);
      setPassword('');
    } catch (err) {
      console.error("Export failed:", err);
      alert("Export failed");
    }
  };

  return (
    <div className="w-64 h-full bg-basalt/90 border-r border-white/10 flex flex-col text-calima-haze font-mono text-sm backdrop-blur-md">
      <div className="p-4 border-b border-white/10 flex justify-between items-center">
        <span className="font-bold tracking-widest text-dune-gold">FILES</span>
        <button 
          onClick={onCreate}
          className="text-calima-haze hover:text-dune-gold transition-colors text-xl"
          title="New Entry"
        >
          +
        </button>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
        {entries.map(entry => (
          <button
            key={entry.id}
            onClick={() => onSelect(entry)}
            className={`w-full text-left p-3 border-b border-white/5 hover:bg-white/5 transition-all truncate group
              ${currentEntryId === entry.id ? 'bg-white/10 text-dune-gold border-l-2 border-l-dune-gold' : 'text-calima-haze'}
            `}
          >
            <div className="font-bold truncate group-hover:text-white transition-colors">{entry.title || 'Untitled'}</div>
            <div className="text-xs text-white/30 mt-1">
              {new Date(entry.updatedAt).toLocaleDateString()}
            </div>
          </button>
        ))}
      </div>

      <div className="p-4 border-t border-white/10">
        {isExporting ? (
          <form onSubmit={handleExport} className="space-y-2">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Encryption Password"
              className="w-full bg-basalt border border-white/20 rounded p-2 text-xs text-white focus:outline-none focus:border-dune-gold placeholder:text-white/20"
              autoFocus
            />
            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 bg-dune-gold text-basalt py-1 rounded text-xs font-bold hover:bg-dune-shadow hover:text-white transition-colors"
              >
                Save
              </button>
              <button
                type="button"
                onClick={() => setIsExporting(false)}
                className="flex-1 bg-white/10 text-calima-haze py-1 rounded text-xs hover:bg-white/20"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <button
            onClick={() => setIsExporting(true)}
            className="w-full py-2 border border-white/20 rounded text-xs hover:bg-white/5 hover:border-dune-gold hover:text-dune-gold transition-all text-calima-haze"
          >
            Export Encrypted Backup
          </button>
        )}
      </div>
    </div>
  );
}
