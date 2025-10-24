'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { AsciiData, ImageInfo } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Loader2 } from 'lucide-react';

interface PreviewPanelProps {
  asciiData: AsciiData | null;
  imageUrl: string | null;
  imageInfo: ImageInfo | null;
  isConverting: boolean;
}

export function PreviewPanel({ asciiData, imageUrl, imageInfo, isConverting }: PreviewPanelProps) {
  if (!asciiData && !isConverting) {
    return null;
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>预览效果</CardTitle>
          {isConverting && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="w-4 h-4 animate-spin" />
              处理中...
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="comparison" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="comparison">对比视图</TabsTrigger>
            <TabsTrigger value="fullscreen">全屏视图</TabsTrigger>
          </TabsList>

          {/* 对比视图 */}
          <TabsContent value="comparison" className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              {/* 原图 */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">📷 原始图片</h3>
                </div>
                <div className="bg-black rounded-lg p-4 flex flex-col items-center justify-center min-h-[300px]">
                  {imageUrl && (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={imageUrl}
                        alt="原图"
                        className="max-w-full max-h-[400px] object-contain rounded shadow-lg"
                      />
                      {imageInfo && (
                        <div className="mt-4 text-xs text-green-400 font-mono text-center">
                          <div>尺寸: {imageInfo.width} × {imageInfo.height} px</div>
                          <div>文件: {imageInfo.name}</div>
                          <div>大小: {(imageInfo.size / 1024).toFixed(1)} KB</div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>

              {/* ASCII 结果 */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">🎨 ASCII 转换结果</h3>
                  {asciiData && (
                    <Badge variant="outline">
                      {asciiData.width} × {asciiData.height}
                    </Badge>
                  )}
                </div>
                <ScrollArea className="bg-black rounded-lg p-4 h-[450px]">
                  {asciiData && (
                    <pre className="text-green-400 font-mono text-[8px] leading-[0.85] tracking-tighter whitespace-pre">
                      {asciiData.text}
                    </pre>
                  )}
                </ScrollArea>
              </div>
            </div>
          </TabsContent>

          {/* 全屏视图 */}
          <TabsContent value="fullscreen">
            <ScrollArea className="bg-black rounded-lg p-6 h-[600px] w-full">
              {asciiData && (
                <pre className="text-green-400 font-mono text-xs leading-tight tracking-tight whitespace-pre inline-block">
                  {asciiData.text}
                </pre>
              )}
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

