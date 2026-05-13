'use client';

import React, { useState } from 'react';
import { ArtStyle, GenerationRequest } from '../types';

interface InputFormProps {
  onSubmit: (data: GenerationRequest) => void;
  isGenerating: boolean;
}

export const InputForm: React.FC<InputFormProps> = ({ onSubmit, isGenerating }) => {
  const [formData, setFormData] = useState<GenerationRequest>({
    prompt: '',
    style: ArtStyle.ANIME_FLAT,
    gender: 'Female',
    hairColor: 'Silver',
    eyeColor: 'Blue',
    clothing: 'Cyberpunk casual',
  });

  const handleChange = (field: keyof GenerationRequest, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="bg-gray-800 rounded-xl shadow-xl p-6 sm:p-8 border border-gray-700">
      <form onSubmit={handleSubmit} className="space-y-6">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Style Selection */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Art Style</label>
            <select
              value={formData.style}
              onChange={(e) => handleChange('style', e.target.value as ArtStyle)}
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
            >
              {Object.values(ArtStyle).map((style) => (
                <option key={style} value={style}>{style}</option>
              ))}
            </select>
          </div>

          {/* Gender */}
          <div className="space-y-2">
             <label className="text-sm font-medium text-gray-300">Character Base</label>
             <select
              value={formData.gender}
              onChange={(e) => handleChange('gender', e.target.value)}
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-brand-500 outline-none"
             >
               <option value="Female">Female</option>
               <option value="Male">Male</option>
               <option value="Androgynous">Androgynous</option>
               <option value="Creature">Creature / Mascot</option>
             </select>
          </div>

          {/* Attributes */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Hair Color</label>
            <input
              type="text"
              value={formData.hairColor}
              onChange={(e) => handleChange('hairColor', e.target.value)}
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-brand-500 outline-none"
              placeholder="e.g. Pastel Pink"
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Eye Color</label>
            <input
              type="text"
              value={formData.eyeColor}
              onChange={(e) => handleChange('eyeColor', e.target.value)}
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-brand-500 outline-none"
              placeholder="e.g. Heterochromia Red/Blue"
            />
          </div>
        </div>

        {/* Detailed Description */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-300">Clothing & Details</label>
          <textarea
            value={formData.clothing}
            onChange={(e) => handleChange('clothing', e.target.value)}
            className="w-full h-24 bg-gray-900 border border-gray-600 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-brand-500 outline-none resize-none"
            placeholder="Describe the outfit, accessories, and specific character traits..."
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isGenerating}
          className={`w-full py-4 rounded-lg font-bold text-lg shadow-lg flex items-center justify-center space-x-2 transition-all transform hover:-translate-y-1 ${
            isGenerating 
              ? 'bg-gray-600 cursor-not-allowed text-gray-400' 
              : 'bg-gradient-to-r from-brand-500 to-accent-500 hover:from-brand-400 hover:to-accent-400 text-white'
          }`}
        >
          {isGenerating ? (
            <>
              <i className="fas fa-circle-notch fa-spin"></i>
              <span>Designing Model...</span>
            </>
          ) : (
            <>
              <i className="fas fa-magic"></i>
              <span>Generate Live2D Assets</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};
