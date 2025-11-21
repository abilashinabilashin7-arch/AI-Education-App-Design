import { Brain, Sparkles } from 'lucide-react';

export function SplashScreen() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-blue-700">
      <div className="text-center animate-fade-in">
        <div className="relative inline-block mb-6">
          <div className="absolute inset-0 blur-2xl bg-white/30 rounded-full animate-pulse"></div>
          <div className="relative bg-white rounded-3xl p-8 shadow-2xl">
            <Brain className="w-24 h-24 text-purple-600 mx-auto" strokeWidth={1.5} />
            <Sparkles className="w-8 h-8 text-blue-600 absolute -top-2 -right-2 animate-bounce" />
          </div>
        </div>
        
        <h1 className="text-white mb-3">LearnCopilot</h1>
        <p className="text-xl text-blue-100">Your Personal Learning Copilot</p>
        
        <div className="mt-12 flex justify-center gap-2">
          <div className="w-2 h-2 bg-white/40 rounded-full animate-pulse"></div>
          <div className="w-2 h-2 bg-white/60 rounded-full animate-pulse delay-150"></div>
          <div className="w-2 h-2 bg-white/80 rounded-full animate-pulse delay-300"></div>
        </div>
      </div>
    </div>
  );
}
