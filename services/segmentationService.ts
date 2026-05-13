import { GoogleGenAI, Type } from "@google/genai";

export interface BoundingBox {
  label: string;
  ymin: number;
  xmin: number;
  ymax: number;
  xmax: number;
}

/**
 * Uses Gemini Vision to find coordinates of Live2D parts in the atlas
 */
export const detectPartsCoordinates = async (
  base64Image: string,
  apiKey: string
): Promise<BoundingBox[]> => {
  const ai = new GoogleGenAI({ apiKey });
  const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg);base64,/, "");

  const prompt = `
    Analyze this character texture atlas. 
    Identify the bounding boxes [ymin, xmin, ymax, xmax] (normalized 0 to 1) for the following distinct parts if they are visible:
    
    Target Parts:
    - head_base (face skin only)
    - eye_left
    - eye_right
    - mouth_closed
    - mouth_open
    - eyebrow_left
    - eyebrow_right
    - hair_front (bangs)
    - hair_back
    - body_torso
    - arm_left
    - arm_right
    - leg_left
    - leg_right

    Return a JSON object with a list of parts. 
    Strictly output JSON.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash", // Using Flash for fast vision tasks
      contents: {
        parts: [
          { inlineData: { mimeType: "image/png", data: cleanBase64 } },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            parts: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  label: { type: Type.STRING },
                  ymin: { type: Type.NUMBER },
                  xmin: { type: Type.NUMBER },
                  ymax: { type: Type.NUMBER },
                  xmax: { type: Type.NUMBER },
                }
              }
            }
          }
        }
      }
    });

    const result = JSON.parse(response.text || "{}");
    return result.parts || [];
  } catch (error) {
    console.error("Segmentation AI Analysis failed:", error);
    return [];
  }
};

/**
 * Crops the image based on boxes and removes white background
 */
export const extractAndCleanParts = async (
  imageUrl: string,
  boxes: BoundingBox[]
): Promise<{ label: string, blob: Blob, previewUrl: string }[]> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = async () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d", { willReadFrequently: true });

      if (!ctx) {
        reject("No canvas context");
        return;
      }

      const parts = await Promise.all(boxes.map(async (box) => {
        const w = img.width;
        const h = img.height;

        // Calculate pixel coordinates with a small padding
        const padding = 5;
        const x = Math.max(0, Math.floor(box.xmin * w) - padding);
        const y = Math.max(0, Math.floor(box.ymin * h) - padding);
        const width = Math.min(w - x, Math.ceil((box.xmax - box.xmin) * w) + (padding * 2));
        const height = Math.min(h - y, Math.ceil((box.ymax - box.ymin) * h) + (padding * 2));

        if (width <= 0 || height <= 0) return null;

        canvas.width = width;
        canvas.height = height;

        // Clear and Draw
        ctx.clearRect(0, 0, width, height);
        ctx.drawImage(img, x, y, width, height, 0, 0, width, height);

        // Alpha Masking (Remove White Background)
        const frameData = ctx.getImageData(0, 0, width, height);
        const data = frameData.data;
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          
          // Threshold for "White"
          // If pixel is very bright, make it transparent
          if (r > 230 && g > 230 && b > 230) {
            data[i + 3] = 0; // Alpha 0
          }
        }
        ctx.putImageData(frameData, 0, 0);

        // Convert to Blob
        return new Promise<{ label: string, blob: Blob, previewUrl: string } | null>(res => {
          canvas.toBlob(blob => {
            if (blob) {
              const url = URL.createObjectURL(blob);
              res({ label: box.label, blob, previewUrl: url });
            } else {
              res(null);
            }
          }, 'image/png');
        });
      }));

      resolve(parts.filter((p): p is { label: string, blob: Blob, previewUrl: string } => p !== null));
    };
    img.onerror = reject;
    img.src = imageUrl;
  });
};