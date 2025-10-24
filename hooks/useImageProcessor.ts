'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { ImageProcessor } from '@/lib/imageProcessor';
import { ImagePixelData, ImageInfo } from '@/types';

export function useImageProcessor() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [imageInfo, setImageInfo] = useState<ImageInfo | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const processorRef = useRef<ImageProcessor | null>(null);

  // 初始化 processor
  useEffect(() => {
    if (typeof window !== 'undefined' && !processorRef.current) {
      processorRef.current = new ImageProcessor();
    }
  }, []);

  const loadImage = useCallback(async (file: File) => {
    if (!processorRef.current) return;

    try {
      await processorRef.current.loadImage(file);

      const size = processorRef.current.getOriginalSize();
      setImageInfo({
        width: size.width,
        height: size.height,
        size: file.size,
        name: file.name,
      });

      // 创建预览 URL
      const url = URL.createObjectURL(file);
      setImageUrl(url);

      setIsLoaded(true);
    } catch (error) {
      console.error('加载图片失败:', error);
      throw error;
    }
  }, []);

  const getPixelData = useCallback(
    (width: number, options?: { useSmoothing?: boolean; aspectRatioCorrection?: number }): ImagePixelData | null => {
      if (!processorRef.current || !isLoaded) return null;

      try {
        return processorRef.current.getPixelData(width, {
          aspectRatioCorrection: options?.aspectRatioCorrection ?? 0.5,
          useSmoothing: options?.useSmoothing ?? true,
        });
      } catch (error) {
        console.error('获取像素数据失败:', error);
        return null;
      }
    },
    [isLoaded]
  );

  const reset = useCallback(() => {
    if (processorRef.current) {
      processorRef.current.reset();
    }
    if (imageUrl) {
      URL.revokeObjectURL(imageUrl);
    }
    setIsLoaded(false);
    setImageInfo(null);
    setImageUrl(null);
  }, [imageUrl]);

  return {
    isLoaded,
    imageInfo,
    imageUrl,
    loadImage,
    getPixelData,
    reset,
  };
}

