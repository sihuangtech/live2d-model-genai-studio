'use client';

import React, { useState } from 'react';
import { GeneratedAsset } from '../types';
import { createModelPackage } from '../services/exportService';

interface ResultsGalleryProps {
  assets: GeneratedAsset[];
}

export const ResultsGallery: React.FC<ResultsGalleryProps> = ({ assets }) => {
  const [isZipping, setIsZipping] = useState(false);

  const handleDownloadZip = async () => {
    setIsZipping(true);
    try {
      const blob = await createModelPackage(assets, "MyLive2DCharacter");
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'live2d_character_pack.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error(e);
      alert("Failed to package files.");
    } finally {
      setIsZipping(false);
    }
  };

  if (assets.length === 0) return null;

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row justify-between items-center border-b border-gray-700 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Generated Assets</h2>
          <p className="text-sm text-gray-400 mt-1">Includes AI-segmented transparent parts</p>
        </div>
        <button
          onClick={handleDownloadZip}
          disabled={isZipping || assets.some(a => a.status === 'pending' || a.status === 'processing_parts')}
          className="mt-4 sm:mt-0 px-6 py-2 bg-brand-600 hover:bg-brand-500 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
        >
          {isZipping ? <i className="fas fa-spinner fa-spin"/> : <i className="fas fa-file-archive"/>}
          <span>Download Live2D Package (.zip)</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {assets.map((asset) => (
          <div key={asset.id} className="bg-gray-800 rounded-xl overflow-hidden border border-gray-700 shadow-lg flex flex-col">
            <div className="aspect-[3/4] bg-gray-900 relative group overflow-hidden">
              {/* Status Overlays */}
              {asset.status === 'pending' && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-900/90 z-20">
                  <div className="text-center">
                    <i className="fas fa-circle-notch fa-spin text-brand-500 text-3xl mb-2"></i>
                    <p className="text-sm text-gray-400">Generative AI Rendering...</p>
                  </div>
                </div>
              )}
              {asset.status === 'processing_parts' && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-900/90 z-20">
                  <div className="text-center">
                    <i className="fas fa-cog fa-spin text-accent-500 text-3xl mb-2"></i>
                    <p className="text-sm text-gray-400">AI Segmenting Parts...</p>
                  </div>
                </div>
              )}
              {asset.status === 'failed' && (
                 <div className="absolute inset-0 flex items-center justify-center bg-red-900/20 z-20">
                    <div className="text-center text-red-400 px-4">
                        <i className="fas fa-exclamation-triangle text-3xl mb-2"></i>
                        <p>{asset.description}</p>
                    </div>
                 </div>
              )}

              {/* Main Image */}
              {asset.url && (
                <img 
                  src={asset.url} 
                  alt={asset.type} 
                  className="w-full h-full object-contain p-2"
                />
              )}

              {/* Segmented Parts Overlay Preview */}
              {asset.segmentedParts && asset.segmentedParts.length > 0 && (
                 <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-2 text-xs text-white">
                    <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-hide">
                       {asset.segmentedParts.map((part, idx) => (
                          <img 
                            key={idx} 
                            src={part.previewUrl} 
                            title={part.label} 
                            className="w-8 h-8 bg-gray-700 rounded border border-gray-600 object-contain"
                          />
                       ))}
                    </div>
                    <div className="text-center mt-1 text-brand-400 font-bold">
                       {asset.segmentedParts.length} Parts Extracted
                    </div>
                 </div>
              )}
            </div>

            <div className="p-4 bg-gray-800">
              <h3 className="font-semibold text-white">{asset.type}</h3>
              <p className="text-xs text-gray-400 mt-1">
                 {asset.description}
              </p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="bg-gray-800/50 rounded-lg p-6 border border-gray-700">
        <h3 className="text-lg font-semibold text-brand-400 mb-2">
          <i className="fas fa-wand-magic-sparkles mr-2"></i>
          Automated Workflow Explained
        </h3>
        <ol className="list-decimal list-inside space-y-2 text-gray-300 text-sm">
            <li>The AI generates a <strong>Texture Atlas</strong> with "knolling" layout.</li>
            <li>A second AI Vision model scans the atlas to identify parts (Eyes, Mouth, Hair, etc.).</li>
            <li>The system performs <strong>Algorithmic Color Keying</strong> to remove the white background.</li>
            <li>Parts are saved as individual transparent PNGs in the ZIP file under <code>/parts</code>.</li>
            <li>Simply import these PNGs into Live2D Cubism to begin meshing!</li>
        </ol>
      </div>
    </div>
  );
};