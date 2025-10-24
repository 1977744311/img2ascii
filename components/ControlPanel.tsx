'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { EnhanceMethod } from '@/types';

interface ControlPanelProps {
  width: number;
  aspectRatio: number;
  enhanceMethod: EnhanceMethod;
  sharpen: boolean;
  invert: boolean;
  onWidthChange: (value: number) => void;
  onAspectRatioChange: (value: number) => void;
  onEnhanceMethodChange: (value: EnhanceMethod) => void;
  onSharpenChange: (value: boolean) => void;
  onInvertChange: (value: boolean) => void;
}

export function ControlPanel({
  width,
  aspectRatio,
  enhanceMethod,
  sharpen,
  invert,
  onWidthChange,
  onAspectRatioChange,
  onEnhanceMethodChange,
  onSharpenChange,
  onInvertChange,
}: ControlPanelProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>参数设置</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* 字符宽度 */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label>字符宽度</Label>
            <span className="text-sm font-semibold">{width}</span>
          </div>
          <Slider
            value={[width]}
            min={20}
            max={60}
            step={1}
            onValueChange={(values) => onWidthChange(values[0])}
          />
          <p className="text-xs text-muted-foreground">AR眼镜提词器建议: 40字符/行</p>
        </div>

        {/* 宽高比修正 */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label>宽高比修正</Label>
            <span className="text-sm font-semibold">{aspectRatio.toFixed(2)}</span>
          </div>
          <Slider
            value={[aspectRatio]}
            min={0.3}
            max={1.5}
            step={0.05}
            onValueChange={(values) => onAspectRatioChange(values[0])}
          />
          <p className="text-xs text-muted-foreground">调整图片显示比例，避免变形</p>
        </div>

        {/* 对比度增强 */}
        <div className="space-y-2">
          <Label>对比度增强</Label>
          <Select value={enhanceMethod} onValueChange={onEnhanceMethodChange}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">不增强</SelectItem>
              <SelectItem value="standard">
                <div className="flex items-center gap-2">
                  标准增强 <Badge variant="secondary">推荐</Badge>
                </div>
              </SelectItem>
              <SelectItem value="strong">强对比度</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* 锐化边缘 */}
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label>锐化边缘</Label>
            <p className="text-xs text-muted-foreground">增强清晰度</p>
          </div>
          <Switch checked={sharpen} onCheckedChange={onSharpenChange} />
        </div>

        {/* 反转颜色 */}
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label>反转颜色</Label>
            <p className="text-xs text-muted-foreground">白底黑字图片需勾选</p>
          </div>
          <Switch checked={invert} onCheckedChange={onInvertChange} />
        </div>
      </CardContent>
    </Card>
  );
}

