import { ArtStyle, GenerationRequest } from '../types';

export const constructLive2DPrompt = (request: GenerationRequest, viewType: 'full' | 'atlas' | 'face'): string => {
  const baseAttributes = `Character: ${request.gender}, ${request.hairColor} hair, ${request.eyeColor} eyes, wearing ${request.clothing}.`;
  
  const styleKeywords = {
    [ArtStyle.ANIME_FLAT]: "flat color, cel shading, anime style, clean lines, high contrast",
    [ArtStyle.ANIME_PAINTERLY]: "detailed anime style, soft shading, watercolor texture, illustration quality",
    [ArtStyle.CHIBI]: "chibi style, 2 heads tall, cute, super deformed, thick outlines",
    [ArtStyle.SEMI_REALISM]: "semi-realistic, final fantasy style, detailed textures, soft lighting",
    [ArtStyle.KEMONO]: "kemono style, furry, animal ears, tail, fluffy texture"
  };

  const technicalConstraints = "best quality, 8k, white background, neutral lighting, no shadows on floor.";
  
  if (viewType === 'full') {
    return `
      Create a character design sheet for a VTuber model.
      ${baseAttributes}
      Style: ${styleKeywords[request.style]}.
      
      CRITICAL VIEW REQUIREMENTS:
      - Full body front view.
      - A-Pose (arms slightly away from body).
      - Legs straight, feet forward.
      - Neutral expression.
      - Perfectly symmetrical anatomy.
      - No perspective distortion (orthographic).
      - Plain white background.
      - High resolution line art.
      ${technicalConstraints}
    `;
  }

  if (viewType === 'atlas') {
    return `
      Create a "Live2D Texture Atlas" / Component Breakdown for the character.
      ${baseAttributes}
      Style: ${styleKeywords[request.style]}.

      CRITICAL LAYOUT REQUIREMENTS (For Auto-Segmentation):
      - Objects must be arranged in a grid ("knolling" style).
      - BACKGROUND MUST BE PURE WHITE (#FFFFFF).
      - SIGNIFICANT WHITESPACE between every part.
      - Do NOT overlap any parts.
      
      REQUIRED PARTS TO DISPLAY SEPARATELY:
      1. Head Base (Skin only, no features)
      2. Front Hair / Bangs
      3. Back Hair
      4. Left Eye (Sclera + Iris + Highlight)
      5. Right Eye
      6. Mouth (Neutral)
      7. Mouth (Open)
      8. Torso
      9. Left Arm
      10. Right Arm
      11. Legs
      
      Ensure clean, closed lines for easy masking.
    `;
  }

  if (viewType === 'face') {
    return `
      Create a Face Expression Sheet for Live2D rigging.
      ${baseAttributes}
      Style: ${styleKeywords[request.style]}.

      REQUIREMENTS:
      - Zoom in on face elements.
      - Separate rows for Eyes and Mouths.
      - Row 1: Eyes (Open), Eyes (Closed), Eyes (Happy).
      - Row 2: Mouth (Neutral), Mouth (Smile Open), Mouth (O-Shape).
      - Row 3: Eyebrows (Neutral, Sad, Angry).
      - Pure white background.
    `;
  }

  return "";
};