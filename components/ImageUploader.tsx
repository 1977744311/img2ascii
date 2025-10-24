'use client';

import { useCallback, useState } from 'react';
import { Upload } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface ImageUploaderProps {
  onImageLoad: (file: File) => void;
}

export function ImageUploader({ onImageLoad }: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);

      const file = e.dataTransfer.files[0];
      if (file && file.type.startsWith('image/')) {
        onImageLoad(file);
      }
    },
    [onImageLoad]
  );

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        onImageLoad(file);
      }
    },
    [onImageLoad]
  );

  const handleClick = () => {
    document.getElementById('file-input')?.click();
  };

  return (
    <Card
      className={`relative cursor-pointer transition-all duration-300 hover:border-primary/50 ${
        isDragging ? 'border-primary bg-primary/5 scale-105' : ''
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleClick}
    >
      <input
        id="file-input"
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/webp"
        className="hidden"
        onChange={handleFileSelect}
      />
      <div className="flex flex-col items-center justify-center p-12 text-center">
        <Upload className="w-16 h-16 mb-4 text-primary" />
        <p className="text-lg font-semibold mb-2">点击或拖拽图片到此处</p>
        <p className="text-sm text-muted-foreground">支持 JPG、PNG、WebP 格式</p>
      </div>
    </Card>
  );
}

