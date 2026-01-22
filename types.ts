export enum Emotion {
  SHOCKED = 'Shocked',
  EXCITED = 'Excited',
  PENSIVE = 'Pensive',
  SERIOUS = 'Serious',
  HAPPY = 'Happy'
}

export enum VisualStyle {
  TECH_MODERN = 'Tech/Modern',
  BUSINESS = 'Business',
  FUN_COLORFUL = 'Fun/Colorful',
  MINIMALIST = 'Minimalist',
  DRAMATIC = 'Dramatic'
}

export enum AspectRatio {
  SQUARE_1_1 = '1:1',
  PORTRAIT_2_3 = '2:3',
  LANDSCAPE_3_2 = '3:2',
  PORTRAIT_3_4 = '3:4',
  LANDSCAPE_4_3 = '4:3',
  PORTRAIT_9_16 = '9:16',
  LANDSCAPE_16_9 = '16:9',
  WIDE_21_9 = '21:9'
}

export enum ImageSize {
  SIZE_1K = '1K',
  SIZE_2K = '2K',
  SIZE_4K = '4K'
}

export enum ModelTier {
  STANDARD = 'Standard',
  PRO = 'Pro'
}

export interface ThumbnailRequest {
  imageBase64: string;
  title: string;
  description?: string;
  emotion: Emotion;
  style: VisualStyle;
  textIntensity: number; // 0 to 100
  aspectRatio: AspectRatio;
  imageSize: ImageSize;
  tier: ModelTier;
}

export interface GeneratedThumbnail {
  id: string;
  imageUrl: string;
  prompt: string;
}