import { useState, useEffect, useRef, useCallback } from 'react';
import { useLLM } from './hooks/useLLM';
import { PaperEditor } from './components/PaperEditor';
import { Sidebar } from './components/Sidebar';
import { FileExplorer } from './components/FileExplorer';
import { dbService } from './services/db';

function App() {
  const { isReady, isLoading, progress, error, init, chat } = useLLM();
  const [entries, setEntries] = useState([]);
  const [currentEntry, setCurrentEntry] = useState(null);
  const [diaryContent, setDiaryContent] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  
  // Observer Logic
  const lastAnalysisLength = useRef(0);
  const timeoutRef = useRef(null);
  const saveTimeoutRef = useRef(null);

  // Load entries on mount
  useEffect(() => {
    loadEntries();
  }, []);

  const loadEntries = async () => {
    try {
      const loadedEntries = await dbService.getAllEntries();
      setEntries(loadedEntries);
      if (loadedEntries.length > 0 && !currentEntry) {
        selectEntry(loadedEntries[0]);
      }
    } catch (err) {
      console.error("Failed to load entries:", err);
    }
  };

  const selectEntry = (entry) => {
    setCurrentEntry(entry);
    setDiaryContent(entry.content || '');
    setSuggestions([]); // Clear suggestions for new entry
    lastAnalysisLength.current = (entry.content || '').length;
  };

  const createEntry = async () => {
    const newEntry = {
      id: crypto.randomUUID(),
      title: 'Untitled Entry',
      content: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    await dbService.saveEntry(newEntry);
    await loadEntries();
    selectEntry(newEntry);
  };

  const handleContentChange = (newContent) => {
    setDiaryContent(newContent);
    
    // Auto-save debounce
    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    
    saveTimeoutRef.current = setTimeout(async () => {
      if (currentEntry) {
        const title = newContent.split('\n')[0].slice(0, 30) || 'Untitled Entry';
        const updatedEntry = {
          ...currentEntry,
          content: newContent,
          title: title,
          updatedAt: new Date().toISOString()
        };
        
        await dbService.saveEntry(updatedEntry);
        setCurrentEntry(updatedEntry);
        
        // Update list without full reload if possible, but full reload is safer for sort order
        setEntries(prev => prev.map(e => e.id === updatedEntry.id ? updatedEntry : e));
      }
    }, 1000);
  };

  // Observer Effect
  useEffect(() => {
    if (!isReady || diaryContent.length < 50) return;

    // Clear existing timeout on every keystroke
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    // Set new timeout: Wait for 3 seconds of silence
    timeoutRef.current = setTimeout(async () => {
      // Only analyze if content has grown significantly since last check
      if (Math.abs(diaryContent.length - lastAnalysisLength.current) > 30) {
        lastAnalysisLength.current = diaryContent.length;
        
        try {
          const prompt = [
            { 
              role: 'system', 
              content: `You are a 30-year-old woman, a close friend and confidante. You are reading the user's diary. 
              Your goal is to gently guide them deeper into their thoughts.
              Read the text below. If there is enough context, provide a single short, thought-provoking question or a small 'assignment' (e.g., 'Describe the smell of that room').
              If the text is too short or unclear, return nothing.
              Output format: JSON { "type": "question" | "assignment", "text": "..." }
              Do not output markdown code blocks. Just the raw JSON string.` 
            },
            { role: 'user', content: diaryContent }
          ];

          let responseText = "";
          await chat(prompt, (chunk, full) => { responseText = full; });
          
          try {
            const cleanJson = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
            const suggestion = JSON.parse(cleanJson);
            if (suggestion && (suggestion.type === 'question' || suggestion.type === 'assignment')) {
              setSuggestions(prev => [...prev, suggestion]);
            }
          } catch (e) {
            console.log("Failed to parse observer response", e);
          }

        } catch (err) {
          console.error("Observer error:", err);
        }
      }
    }, 4000); // 4 seconds debounce

    return () => clearTimeout(timeoutRef.current);
  }, [diaryContent, isReady, chat]);


  return (
    <div className="h-screen w-screen bg-basalt text-neutral-100 overflow-hidden flex flex-col items-center justify-center font-mono relative">
      <div className="mica-dust-layer" />
      
      <header className="w-full max-w-6xl p-4 flex justify-between items-center border-b border-white/10 bg-basalt/80 backdrop-blur-md z-10">
        <div>
          <h1 className="text-xl tracking-widest text-dune-gold font-bold">EXTIMA</h1>
          <p className="text-calima-haze text-xs tracking-wider">Local-Only AI Diary</p>
        </div>
        <div className="text-xs font-bold">
          {isReady ? (
            <span className="text-canarian-pine drop-shadow-[0_0_5px_rgba(1,121,111,0.5)]">● System Online</span>
          ) : (
            <span className="text-magma-vent drop-shadow-[0_0_5px_rgba(207,16,32,0.5)]">● System Offline</span>
          )}
        </div>
      </header>
      
      <main className="flex-1 w-full flex overflow-hidden relative z-10">
        <FileExplorer 
          entries={entries}
          currentEntryId={currentEntry?.id}
          onSelect={selectEntry}
          onCreate={createEntry}
        />

        {!isReady ? (
          <div className="flex-1 flex flex-col items-center justify-center space-y-6">
            <div className="text-center max-w-md space-y-4 calima-glass p-8 rounded-2xl">
              <p className="text-calima-haze text-lg">
                To begin, we need to load the AI model into your browser's memory.
                This happens once and stores the model locally.
              </p>
              <p className="text-dune-shadow text-sm font-bold">
                Model: Llama-3.2-1B-Instruct (~1GB download initially)
              </p>
            </div>
            
            {isLoading ? (
              <div className="w-full max-w-xs space-y-2">
                <div className="h-2 bg-basalt rounded-full overflow-hidden border border-white/10">
                  <div 
                    className="h-full bg-magma-vent transition-all duration-300 shadow-[0_0_10px_#CF1020]"
                    style={{ width: `${progress.progress * 100}%` }}
                  />
                </div>
                <p className="text-xs text-center text-calima-haze truncate">
                  {progress.text || 'Initializing...'}
                </p>
              </div>
            ) : (
              <button
                onClick={init}
                className="px-8 py-3 bg-magma-vent text-white rounded-full hover:bg-magma-crust transition-all font-bold tracking-widest shadow-[0_0_20px_rgba(207,16,32,0.4)] hover:shadow-[0_0_30px_rgba(207,16,32,0.6)] hover:scale-105 active:scale-95"
              >
                INITIALIZE NEURAL LINK
              </button>
            )}
            
            {error && (
              <p className="text-magma-vent text-sm max-w-md text-center font-bold">{error}</p>
            )}
          </div>
        ) : (
          <>
            <div className="flex-1 h-full overflow-hidden relative bg-basalt/50 backdrop-blur-sm">
              {currentEntry ? (
                <PaperEditor 
                  initialContent={diaryContent} 
                  onChange={handleContentChange} 
                />
              ) : (
                <div className="flex items-center justify-center h-full text-calima-haze italic">
                  Select or create an entry to begin.
                </div>
              )}
            </div>
            <Sidebar suggestions={suggestions} />
          </>
        )}
      </main>
    </div>
  )
}

export default App
