import { GoogleGenAI } from "@google/genai";
import { GeneratedAsset, GenerationRequest, ModelPart } from '../types';
import { constructLive2DPrompt } from './promptEngineering';
import { detectPartsCoordinates, extractAndCleanParts } from './segmentationService';

// Helper to generate a unique ID
const generateId = () => Math.random().toString(36).substr(2, 9);

export const generateModelAssets = async (
  request: GenerationRequest, 
  apiKey: string,
  onProgress: (asset: GeneratedAsset) => void
): Promise<void> => {
  
  if (!apiKey) {
    throw new Error("API Key is missing.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const jobs = [
    { type: ModelPart.FULL_BODY, promptType: 'full' as const },
    { type: ModelPart.TEXTURE_ATLAS, promptType: 'atlas' as const },
    { type: ModelPart.FACE_DETAILS, promptType: 'face' as const }
  ];

  for (const job of jobs) {
    const assetId = generateId();
    
    // Notify start
    onProgress({
      id: assetId,
      type: job.type,
      url: '',
      status: 'pending',
      description: `Generating ${job.type}...`
    });

    try {
      const prompt = constructLive2DPrompt(request, job.promptType);
      
      // 1. Generate Image
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-image-preview', 
        contents: {
          parts: [{ text: prompt }]
        },
        config: {
          imageConfig: {
            aspectRatio: job.promptType === 'full' ? '9:16' : '1:1',
            imageSize: '2K' 
          }
        }
      });

      let imageUrl = '';
      let base64Data = '';
      
      if (response.candidates && response.candidates[0].content.parts) {
         for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
              base64Data = part.inlineData.data;
              imageUrl = `data:image/png;base64,${base64Data}`;
              break;
            }
         }
      }

      if (!imageUrl) {
        throw new Error("No image data returned from API.");
      }

      // 2. If it's the Texture Atlas, perform Auto-Segmentation
      let segmentedParts = undefined;
      
      if (job.type === ModelPart.TEXTURE_ATLAS) {
        // Update status
        onProgress({
          id: assetId,
          type: job.type,
          url: imageUrl,
          status: 'processing_parts',
          description: `Auto-segmenting parts (AI Analysis)...`
        });

        // Call Vision API to find parts
        const boxes = await detectPartsCoordinates(base64Data, apiKey);
        
        if (boxes.length > 0) {
          // Crop and clean parts
          segmentedParts = await extractAndCleanParts(imageUrl, boxes);
        }
      }

      // Notify completion
      onProgress({
        id: assetId,
        type: job.type,
        url: imageUrl,
        status: 'completed',
        description: segmentedParts ? `Completed (${segmentedParts.length} parts extracted)` : 'Completed',
        segmentedParts
      });

    } catch (error: any) {
      console.error("Generation failed:", error);
      onProgress({
        id: assetId,
        type: job.type,
        url: '',
        status: 'failed',
        description: `Failed: ${error.message || 'Unknown error'}`
      });
    }
  }
};