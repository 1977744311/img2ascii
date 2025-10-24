import { CharsetType } from '@/types';

// 字符集定义 - 从暗到亮排列
export const CHARSETS: Record<CharsetType, string> = {
  standard: ' .:-=+*#%@', // 10 级灰度
};

// 字符集显示名称和描述
export const CHARSET_INFO: Record<
  CharsetType,
  { name: string; description: string; recommended: boolean }
> = {
  standard: {
    name: '标准',
    description: '10级灰度',
    recommended: false,
  },
};

// 默认字符集
export const DEFAULT_CHARSET: CharsetType = 'standard';

