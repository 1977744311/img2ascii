'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { AsciiConverter } from '@/lib/asciiConverter';
import { AsciiData, ConversionOptions, ImagePixelData } from '@/types';

export function useAsciiConverter() {
  const [asciiData, setAsciiData] = useState<AsciiData | null>(null);
  const [isConverting, setIsConverting] = useState(false);
  const converterRef = useRef<AsciiConverter | null>(null);

  // 初始化 converter
  useEffect(() => {
    if (!converterRef.current) {
      converterRef.current = new AsciiConverter();
    }
  }, []);

  const convert = useCallback(
    async (pixelData: ImagePixelData, options: ConversionOptions) => {
      if (!converterRef.current) return;

      setIsConverting(true);

      // 使用 requestAnimationFrame 优化渲染
      await new Promise((resolve) => requestAnimationFrame(resolve));

      try {
        const result = converterRef.current.convert(pixelData, options);
        setAsciiData(result);
      } catch (error) {
        console.error('转换失败:', error);
        throw error;
      } finally {
        setIsConverting(false);
      }
    },
    []
  );

  const generateHTML = useCallback(
    (colored: boolean): string => {
      if (!converterRef.current || !asciiData) return '';
      return converterRef.current.generateFullHTML(asciiData.text, asciiData.colorData, colored);
    },
    [asciiData]
  );

  const reset = useCallback(() => {
    setAsciiData(null);
    setIsConverting(false);
  }, []);

  return {
    asciiData,
    isConverting,
    convert,
    generateHTML,
    reset,
  };
}

