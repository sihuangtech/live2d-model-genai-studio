export enum ArtStyle {
  ANIME_FLAT = 'Anime (Flat/Cel Shaded)',
  ANIME_PAINTERLY = 'Anime (Painterly)',
  CHIBI = 'Chibi / Q-Version',
  SEMI_REALISM = 'Semi-Realism',
  KEMONO = 'Kemono / Furry'
}

export enum ModelPart {
  FULL_BODY = 'Full Body Reference',
  TEXTURE_ATLAS = 'Texture Atlas (Separated Parts)',
  FACE_DETAILS = 'Face Details (Eyes/Mouth/Brows)',
  HAIR_LAYERS = 'Hair Layers (Front/Side/Back)'
}

export interface SegmentedPart {
  label: string;
  blob: Blob;
  previewUrl: string; // For display
}

export interface GenerationRequest {
  prompt: string;
  style: ArtStyle;
  gender: string;
  hairColor: string;
  eyeColor: string;
  clothing: string;
}

export interface GeneratedAsset {
  id: string;
  type: ModelPart;
  url: string; // The full sheet URL
  status: 'pending' | 'processing_parts' | 'completed' | 'failed';
  description: string;
  segmentedParts?: SegmentedPart[]; // The auto-split parts
}

export interface GenerationState {
  isGenerating: boolean;
  step: 'input' | 'generating' | 'refining' | 'completed';
  assets: GeneratedAsset[];
  technicalPrompt: string;
  error?: string;
}