'use client';

import { Button } from '@/components/ui/button';
import { Download, FileText, Copy, Files } from 'lucide-react';
import { AsciiData } from '@/types';
import { useCallback } from 'react';

interface ExportButtonsProps {
  asciiData: AsciiData | null;
  onGenerateHTML: () => string;
  disabled?: boolean;
}

export function ExportButtons({ asciiData, onGenerateHTML, disabled }: ExportButtonsProps) {
  const downloadFile = useCallback((blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, []);

  const handleDownloadTxt = useCallback(() => {
    if (!asciiData) return;
    const blob = new Blob([asciiData.text], { type: 'text/plain;charset=utf-8' });
    downloadFile(blob, 'ascii-art.txt');
  }, [asciiData, downloadFile]);

  const handleDownloadHtml = useCallback(() => {
    const html = onGenerateHTML();
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    downloadFile(blob, 'ascii-manga.html');
  }, [onGenerateHTML, downloadFile]);

  const handleCopy = useCallback(async () => {
    if (!asciiData) return;
    try {
      await navigator.clipboard.writeText(asciiData.text);
      alert('已复制到剪贴板！');
    } catch (error) {
      console.error('复制失败:', error);
      alert('复制失败，请重试');
    }
  }, [asciiData]);

  const handleSplitDownload = useCallback(() => {
    if (!asciiData) return;

    const linesPerFile = 500;
    const lines = asciiData.text.split('\n');
    const totalFiles = Math.ceil(lines.length / linesPerFile);

    if (totalFiles === 1) {
      alert('图片不够长，不需要分页。直接使用"下载TXT"即可。');
      return;
    }

    const confirmDownload = confirm(
      `将生成 ${totalFiles} 个文件，每个约 ${linesPerFile} 行。继续下载？`
    );
    if (!confirmDownload) return;

    for (let i = 0; i < totalFiles; i++) {
      const start = i * linesPerFile;
      const end = Math.min((i + 1) * linesPerFile, lines.length);
      const chunk = lines.slice(start, end).join('\n');

      const blob = new Blob([chunk], { type: 'text/plain;charset=utf-8' });
      setTimeout(() => {
        downloadFile(blob, `ascii-manga-part${i + 1}-of-${totalFiles}.txt`);
      }, i * 200);
    }

    setTimeout(() => {
      alert(`已生成 ${totalFiles} 个文件，请逐个导入到提词器中阅读。`);
    }, totalFiles * 200 + 100);
  }, [asciiData, downloadFile]);

  return (
    <div className="flex flex-wrap gap-3 justify-center">
      <Button onClick={handleDownloadTxt} disabled={disabled} size="lg" variant="default">
        <Download className="w-4 h-4 mr-2" />
        下载 TXT
      </Button>

      <Button onClick={handleDownloadHtml} disabled={disabled} size="lg" variant="default">
        <FileText className="w-4 h-4 mr-2" />
        下载 HTML
      </Button>

      <Button onClick={handleCopy} disabled={disabled} size="lg" variant="default">
        <Copy className="w-4 h-4 mr-2" />
        复制文本
      </Button>

      <Button onClick={handleSplitDownload} disabled={disabled} size="lg" variant="default">
        <Files className="w-4 h-4 mr-2" />
        分页下载
      </Button>
    </div>
  );
}

