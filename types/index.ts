// TypeScript 类型定义

export interface PixelData {
  r: number;
  g: number;
  b: number;
  a: number;
}

export interface ImagePixelData {
  pixels: PixelData[][];
  width: number;
  height: number;
}

export interface AsciiData {
  text: string;
  colorData: ColorCell[][] | null;
  width: number;
  height: number;
}

export interface ColorCell {
  char: string;
  color: string;
}

export type CharsetType = 'standard';

export type EnhanceMethod = 'none' | 'standard' | 'strong';

export interface ConversionOptions {
  charset: CharsetType;
  invert: boolean;
  colored: boolean;
  enhance: boolean;
  enhanceMethod: EnhanceMethod;
  sharpen: boolean;
}

export interface ProcessingOptions {
  aspectRatioCorrection?: number;
  useSmoothing?: boolean;
}

export interface ImageInfo {
  width: number;
  height: number;
  size: number;
  name: string;
}

