function App() {
  return (
    <div className="h-screen w-screen bg-neutral-900 text-neutral-100 overflow-hidden flex flex-col items-center justify-center">
      <header className="mb-8 text-center">
        <h1 className="font-mono text-3xl tracking-widest text-neutral-200 mb-2">EXTIMA</h1>
        <p className="text-neutral-500 font-mono text-sm">Local-Only AI Diary</p>
      </header>
      
      <main className="w-full max-w-2xl p-6 border border-neutral-800 bg-neutral-900/50 backdrop-blur-sm rounded-lg">
        <div className="text-center text-neutral-400 font-mono">
          <p>System Initialized.</p>
          <p className="mt-4 text-xs opacity-50">Waiting for user input...</p>
        </div>
      </main>
    </div>
  )
}

export default App
