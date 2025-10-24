'use client';

import { useState, useCallback, useEffect, useTransition } from 'react';
import { ImageUploader } from '@/components/ImageUploader';
import { ControlPanel } from '@/components/ControlPanel';
import { PreviewPanel } from '@/components/PreviewPanel';
import { ExportButtons } from '@/components/ExportButtons';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useImageProcessor } from '@/hooks/useImageProcessor';
import { useAsciiConverter } from '@/hooks/useAsciiConverter';
import { EnhanceMethod } from '@/types';
import { RotateCcw } from 'lucide-react';

export default function Home() {
  // 状态管理 - 使用最佳效果参数作为默认值
  const [width, setWidth] = useState(40);
  const [aspectRatio, setAspectRatio] = useState(0.5);
  const [enhanceMethod, setEnhanceMethod] = useState<EnhanceMethod>('standard');
  const [sharpen, setSharpen] = useState(true);
  const [invert, setInvert] = useState(false);
  const [isPending, startTransition] = useTransition();

  // Hooks
  const { isLoaded, imageInfo, imageUrl, loadImage, getPixelData, reset: resetImage } = useImageProcessor();
  const { asciiData, isConverting, convert, generateHTML, reset: resetAscii } = useAsciiConverter();

  // 处理图片上传
  const handleImageLoad = useCallback(
    async (file: File) => {
      try {
        await loadImage(file);
      } catch {
        alert('图片加载失败，请重试');
      }
    },
    [loadImage]
  );

  // 更新预览
  const updatePreview = useCallback(() => {
    if (!isLoaded) return;

    startTransition(() => {
      const pixelData = getPixelData(width, {
        useSmoothing: !sharpen,
        aspectRatioCorrection: aspectRatio,
      });

      if (pixelData) {
        convert(pixelData, {
          charset: 'standard',
          invert,
          colored: false,
          enhance: enhanceMethod !== 'none',
          enhanceMethod,
          sharpen,
        });
      }
    });
  }, [isLoaded, width, aspectRatio, invert, enhanceMethod, sharpen, getPixelData, convert]);

  // 图片加载后自动转换
  useEffect(() => {
    if (isLoaded) {
      updatePreview();
    }
  }, [isLoaded, updatePreview]);

  // 重置所有
  const handleReset = useCallback(() => {
    resetImage();
    resetAscii();
    setWidth(40);
    setAspectRatio(0.5);
    setEnhanceMethod('standard');
    setSharpen(true);
    setInvert(false);
  }, [resetImage, resetAscii]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* 页头 */}
        <header className="text-center mb-8">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl p-8 shadow-xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-3">图片转 ASCII</h1>
            <p className="text-lg opacity-90">专为 Rokid AR 眼镜提词器优化 - 每行40字符</p>
          </div>
        </header>

        {/* 主内容区 */}
        <div className="space-y-6">
          {/* 上传区域或操作按钮 */}
          {!isLoaded ? (
            <ImageUploader onImageLoad={handleImageLoad} />
          ) : (
            <div className="flex justify-center">
              <Button onClick={handleReset} variant="destructive" size="lg">
                <RotateCcw className="w-4 h-4 mr-2" />
                重新上传
              </Button>
            </div>
          )}

          {/* 控制面板和预览 */}
          {isLoaded && (
            <>
              <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1">
                  <ControlPanel
                    width={width}
                    aspectRatio={aspectRatio}
                    enhanceMethod={enhanceMethod}
                    sharpen={sharpen}
                    invert={invert}
                    onWidthChange={setWidth}
                    onAspectRatioChange={setAspectRatio}
                    onEnhanceMethodChange={setEnhanceMethod}
                    onSharpenChange={setSharpen}
                    onInvertChange={setInvert}
                  />
                </div>

                <div className="lg:col-span-2">
                  <PreviewPanel
                    asciiData={asciiData}
                    imageUrl={imageUrl}
                    imageInfo={imageInfo}
                    isConverting={isConverting || isPending}
                  />
                </div>
              </div>

              {/* 导出按钮 */}
              {asciiData && (
                <>
                  <Separator />
                  <div className="flex justify-center">
                    <ExportButtons
                      asciiData={asciiData}
                      onGenerateHTML={() => generateHTML(false)}
                      disabled={isConverting || isPending}
                    />
                  </div>
                </>
              )}
            </>
          )}
        </div>

        {/* 页脚 */}
        <footer className="mt-12 text-center text-sm text-muted-foreground space-y-2">
          <p>💚 专为 Rokid AR 眼镜优化 | 所有处理都在浏览器本地完成</p>
          <p className="text-xs">支持各类图片转换，推荐使用高对比度图片效果更佳</p>
        </footer>
      </div>
    </div>
  );
}
