'use client';

import React, { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { InputForm } from './components/InputForm';
import { ResultsGallery } from './components/ResultsGallery';
import { GeneratedAsset, GenerationRequest } from './types';
import { generateModelAssets } from './services/geminiService';

const App: React.FC = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [assets, setAssets] = useState<GeneratedAsset[]>([]);
  const [error, setError] = useState<string | null>(null);
  
  // Assuming API KEY is available via process.env as per instructions
  // In a real deployed app without backend, you might need to prompt user for key if env is missing
  const apiKey = process.env.NEXT_PUBLIC_API_KEY || '';
  const [userKey, setUserKey] = useState(apiKey);
  const [showKeyInput, setShowKeyInput] = useState(!apiKey);

  const handleGeneration = async (request: GenerationRequest) => {
    if (!userKey) {
      alert("Please provide a valid Gemini API Key.");
      return;
    }

    setIsGenerating(true);
    setError(null);
    setAssets([]); // Clear previous

    try {
      await generateModelAssets(request, userKey, (newAsset) => {
        setAssets(prev => {
          // If asset exists, update it, otherwise add it
          const index = prev.findIndex(a => a.id === newAsset.id);
          if (index >= 0) {
            const updated = [...prev];
            updated[index] = newAsset;
            return updated;
          }
          return [...prev, newAsset];
        });
      });
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Hero />
      
      <main className="flex-grow container mx-auto px-4 py-8 sm:px-6 lg:px-8 -mt-10 relative z-20">
        
        {/* API Key Fallback UI */}
        {showKeyInput && (
          <div className="max-w-3xl mx-auto mb-6 bg-yellow-900/30 border border-yellow-700/50 p-4 rounded-lg flex items-center space-x-4">
             <i className="fas fa-key text-yellow-500 text-xl"></i>
             <div className="flex-grow">
               <p className="text-yellow-200 text-sm mb-1">Environment API Key not detected.</p>
               <input 
                 type="password" 
                 placeholder="Enter Google Gemini API Key" 
                 className="w-full bg-gray-900 border border-gray-700 text-white px-3 py-1 rounded text-sm focus:ring-1 focus:ring-yellow-500 outline-none"
                 onChange={(e) => setUserKey(e.target.value)}
                 value={userKey}
               />
             </div>
          </div>
        )}

        <div className="max-w-4xl mx-auto space-y-12">
          
          <section>
            <InputForm onSubmit={handleGeneration} isGenerating={isGenerating} />
          </section>

          {error && (
            <div className="bg-red-900/50 border border-red-500/50 text-red-200 px-6 py-4 rounded-lg flex items-center space-x-3">
              <i className="fas fa-times-circle text-xl"></i>
              <span>{error}</span>
            </div>
          )}

          <section>
            <ResultsGallery assets={assets} />
          </section>

        </div>
      </main>

      <footer className="bg-gray-900 border-t border-gray-800 py-8 mt-12">
        <div className="container mx-auto px-6 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Live2D GenAI Studio. Powered by Gemini Pro Vision.</p>
          <p className="mt-2 text-xs">
            Live2D is a registered trademark of Live2D Inc. This tool is a fan-made utility for asset generation.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
