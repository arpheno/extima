import { useState, useEffect, useCallback, createContext, useContext } from 'react';
import { llmService } from '../services/llm';

const LLMContext = createContext(null);

export function LLMProvider({ children }) {
  const [isReady, setIsReady] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState({ text: '', progress: 0 });
  const [error, setError] = useState(null);

  const init = useCallback(async () => {
    if (isReady) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      await llmService.initialize((report) => {
        setProgress({
          text: report.text,
          progress: report.progress
        });
      });
      setIsReady(true);
    } catch (err) {
      setError(err.message || 'Failed to initialize LLM');
    } finally {
      setIsLoading(false);
    }
  }, [isReady]);

  const chat = useCallback(async (messages, onUpdate) => {
    if (!isReady) {
      throw new Error("LLM not ready");
    }
    return await llmService.chat(messages, onUpdate);
  }, [isReady]);

  return (
    <LLMContext.Provider value={{ isReady, isLoading, progress, error, init, chat }}>
      {children}
    </LLMContext.Provider>
  );
}

export function useLLM() {
  const context = useContext(LLMContext);
  if (!context) {
    throw new Error('useLLM must be used within an LLMProvider');
  }
  return context;
}
