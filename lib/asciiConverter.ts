import { AsciiData, ColorCell, ConversionOptions, ImagePixelData, PixelData } from '@/types';
import { CHARSETS } from './charsets';
import { ImageProcessor } from './imageProcessor';

/**
 * ASCII 转换核心类
 */
export class AsciiConverter {
  /**
   * 转换像素数据为 ASCII 艺术
   */
  convert(pixelData: ImagePixelData, options: ConversionOptions): AsciiData {
    const { charset, invert, colored, enhance, enhanceMethod, sharpen } = options;

    const chars = CHARSETS[charset];
    let { pixels } = pixelData;
    const { width, height } = pixelData;

    // 应用锐化滤镜
    if (sharpen) {
      pixels = this.applySharpen(pixels);
    }

    let asciiText = '';
    const colorData: ColorCell[][] = [];

    for (let y = 0; y < height; y++) {
      let line = '';
      const colorRow: ColorCell[] = [];

      for (let x = 0; x < width; x++) {
        const pixel = pixels[y][x];
        let brightness = ImageProcessor.calculateBrightness(pixel.r, pixel.g, pixel.b);

        // 增强对比度
        if (enhance && enhanceMethod !== 'none') {
          brightness = this.enhanceContrast(brightness, enhanceMethod);
        }

        // 根据亮度映射字符
        const char = this.mapBrightnessToChar(brightness, chars, invert);
        line += char;

        // 如果启用彩色模式，保存颜色信息
        if (colored) {
          colorRow.push({
            char: char,
            color: ImageProcessor.rgbToString(pixel.r, pixel.g, pixel.b),
          });
        }
      }

      asciiText += line + '\n';
      if (colored) {
        colorData.push(colorRow);
      }
    }

    return {
      text: asciiText,
      colorData: colored ? colorData : null,
      width: width,
      height: height,
    };
  }

  /**
   * 增强对比度
   */
  private enhanceContrast(brightness: number, method: string): number {
    const normalized = brightness / 255;
    let enhanced: number;

    switch (method) {
      case 'strong':
        // 强对比度 - 扩展动态范围
        if (normalized < 0.5) {
          enhanced = 0.5 * Math.pow(normalized * 2, 0.8);
        } else {
          enhanced = 1 - 0.5 * Math.pow((1 - normalized) * 2, 0.8);
        }
        break;

      case 'threshold':
        // 阈值化 - 黑白分明
        enhanced = normalized < 0.4 ? 0 : 1;
        break;

      case 'adaptive':
        // 自适应
        if (normalized < 0.2) {
          enhanced = 0;
        } else if (normalized > 0.8) {
          enhanced = 1;
        } else {
          enhanced = (normalized - 0.2) / 0.6;
        }
        break;

      case 'standard':
      default:
        // 标准增强
        enhanced = Math.pow(normalized, 0.85);
        break;
    }

    return Math.floor(enhanced * 255);
  }

  /**
   * 应用锐化滤镜（增强边缘）
   */
  private applySharpen(pixelData: PixelData[][]): PixelData[][] {
    const width = pixelData[0].length;
    const height = pixelData.length;
    const result: PixelData[][] = [];

    // 锐化卷积核
    const kernel = [
      [0, -1, 0],
      [-1, 5, -1],
      [0, -1, 0],
    ];

    for (let y = 0; y < height; y++) {
      const row: PixelData[] = [];
      for (let x = 0; x < width; x++) {
        // 边缘像素不处理
        if (x === 0 || y === 0 || x === width - 1 || y === height - 1) {
          row.push(pixelData[y][x]);
          continue;
        }

        let r = 0,
          g = 0,
          b = 0;
        for (let ky = -1; ky <= 1; ky++) {
          for (let kx = -1; kx <= 1; kx++) {
            const pixel = pixelData[y + ky][x + kx];
            const weight = kernel[ky + 1][kx + 1];
            r += pixel.r * weight;
            g += pixel.g * weight;
            b += pixel.b * weight;
          }
        }

        row.push({
          r: Math.max(0, Math.min(255, r)),
          g: Math.max(0, Math.min(255, g)),
          b: Math.max(0, Math.min(255, b)),
          a: pixelData[y][x].a,
        });
      }
      result.push(row);
    }

    return result;
  }

  /**
   * 将亮度映射到字符
   */
  private mapBrightnessToChar(brightness: number, charset: string, invert: boolean): string {
    const normalized = brightness / 255;
    const ratio = invert ? 1 - normalized : normalized;
    let index = Math.floor(ratio * (charset.length - 1));
    index = Math.max(0, Math.min(index, charset.length - 1));
    return charset[index];
  }

  /**
   * 生成完整的 HTML 文档
   */
  generateFullHTML(asciiText: string, colorData: ColorCell[][] | null, colored: boolean): string {
    const htmlContent = colored && colorData ? this.generateColoredHTML(colorData) : this.escapeHtmlText(asciiText);

    return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ASCII 艺术 - Rokid AR</title>
    <style>
        body {
            margin: 0;
            padding: 20px;
            background: #1e1e1e;
            color: #00ff00;
            overflow: auto;
        }
        pre {
            font-family: 'Courier New', Courier, monospace;
            font-size: 10px;
            line-height: 1;
            margin: 0;
            letter-spacing: 0;
            white-space: pre;
            word-wrap: normal;
            overflow-x: auto;
        }
    </style>
</head>
<body>
    <pre>${htmlContent}</pre>
</body>
</html>`;
  }

  /**
   * 生成彩色 HTML
   */
  private generateColoredHTML(colorData: ColorCell[][]): string {
    let html = '';
    for (const row of colorData) {
      for (const cell of row) {
        html += `<span style="color: ${cell.color};">${this.escapeHtml(cell.char)}</span>`;
      }
      html += '\n';
    }
    return html;
  }

  /**
   * 转义 HTML 特殊字符
   */
  private escapeHtml(text: string): string {
    const map: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;',
      ' ': '&nbsp;',
    };
    return text.replace(/[&<>"' ]/g, (m) => map[m]);
  }

  /**
   * 转义 HTML 文本（保留空格）
   */
  private escapeHtmlText(text: string): string {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
}

