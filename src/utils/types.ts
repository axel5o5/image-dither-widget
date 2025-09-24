import { DitheringAlgorithm } from './ditheringAlgorithms';
import { ColorPalette } from './colorPalettes';

export interface ImageDithererProps {
  className?: string;
  theme?: 'mac' | 'win95';
  sliderButtonColor?: string;
  sliderFillColor?: string;
  sliderEmptyColor?: string;
}

export interface VerticalRetroSliderProps {
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  disabled?: boolean;
  className?: string;
  height?: number;
  buttonColor?: string;
  fillColor?: string;
  emptyColor?: string;
}

export interface RetroButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  title?: string;
  label?: string;
}

export interface ResizableRetroWindowProps {
  title: string;
  children: React.ReactNode;
  onClose?: () => void;
  className?: string;
  active?: boolean;
  headless?: boolean;
  style?: React.CSSProperties;
  minWidth?: number;
  minHeight?: number;
  maxWidth?: number;
  maxHeight?: number;
  onResize?: (width: number, height: number) => void;
  resizable?: boolean;
  themeClass?: string;
}

export interface RetroSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
  disabled?: boolean;
  className?: string;
}

export { DitheringAlgorithm, ColorPalette };
