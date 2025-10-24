import { ImagePixelData, PixelData, ProcessingOptions } from '@/types';

/**
 * 图片处理核心类
 */
export class ImageProcessor {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private image: HTMLImageElement | null = null;
  private originalWidth = 0;
  private originalHeight = 0;

  constructor() {
    if (typeof window !== 'undefined') {
      this.canvas = document.createElement('canvas');
      this.ctx = this.canvas.getContext('2d')!;
    } else {
      // SSR 环境下的占位
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      this.canvas = null as any;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      this.ctx = null as any;
    }
  }

  /**
   * 从文件加载图片
   */
  async loadImage(file: File): Promise<void> {
    if (!file.type.startsWith('image/')) {
      throw new Error('请上传有效的图片文件');
    }

    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = (e) => {
        const img = new Image();

        img.onload = () => {
          this.image = img;
          this.originalWidth = img.width;
          this.originalHeight = img.height;
          resolve();
        };

        img.onerror = () => {
          reject(new Error('图片加载失败'));
        };

        img.src = e.target?.result as string;
      };

      reader.onerror = () => {
        reject(new Error('文件读取失败'));
      };

      reader.readAsDataURL(file);
    });
  }

  /**
   * 获取指定宽度的像素数据
   */
  getPixelData(targetWidth: number, options: ProcessingOptions = {}): ImagePixelData {
    if (!this.image) {
      throw new Error('请先加载图片');
    }

    const { aspectRatioCorrection = 0.5, useSmoothing = true } = options;

    // 计算等比例缩放后的高度
    const aspectRatio = this.originalHeight / this.originalWidth;
    const targetHeight = Math.floor(targetWidth * aspectRatio * aspectRatioCorrection);

    // 设置 canvas 尺寸
    this.canvas.width = targetWidth;
    this.canvas.height = targetHeight;

    // 清空画布
    this.ctx.clearRect(0, 0, targetWidth, targetHeight);

    // 图像平滑设置
    this.ctx.imageSmoothingEnabled = useSmoothing;
    if (useSmoothing) {
      this.ctx.imageSmoothingQuality = 'high';
    }

    // 绘制图片
    this.ctx.drawImage(this.image, 0, 0, targetWidth, targetHeight);

    // 获取像素数据
    const imageData = this.ctx.getImageData(0, 0, targetWidth, targetHeight);
    const pixels = imageData.data;

    // 将像素数据转换为二维数组
    const pixelArray: PixelData[][] = [];
    for (let y = 0; y < targetHeight; y++) {
      const row: PixelData[] = [];
      for (let x = 0; x < targetWidth; x++) {
        const index = (y * targetWidth + x) * 4;
        row.push({
          r: pixels[index],
          g: pixels[index + 1],
          b: pixels[index + 2],
          a: pixels[index + 3],
        });
      }
      pixelArray.push(row);
    }

    return {
      pixels: pixelArray,
      width: targetWidth,
      height: targetHeight,
    };
  }

  /**
   * 计算像素亮度（使用感知亮度公式 ITU-R BT.709）
   */
  static calculateBrightness(r: number, g: number, b: number): number {
    return Math.floor(r * 0.2126 + g * 0.7152 + b * 0.0722);
  }

  /**
   * RGB 转 CSS 字符串
   */
  static rgbToString(r: number, g: number, b: number): string {
    return `rgb(${r}, ${g}, ${b})`;
  }

  /**
   * 检查图片是否已加载
   */
  isImageLoaded(): boolean {
    return this.image !== null;
  }

  /**
   * 获取原始图片尺寸
   */
  getOriginalSize(): { width: number; height: number } {
    return {
      width: this.originalWidth,
      height: this.originalHeight,
    };
  }

  /**
   * 重置处理器
   */
  reset(): void {
    this.image = null;
    this.originalWidth = 0;
    this.originalHeight = 0;
    if (this.ctx && this.canvas) {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }
}

