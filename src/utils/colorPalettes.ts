export type ColorPalette = 'monochrome' | 'sepia' | 'blue' | 'green' | 'red' | 'purple' | 'cga' | 'ega' | 'gameboy' | 'grayscale4' | 'grayscale8' | 'c64';

export interface PaletteColors {
  dark: [number, number, number];
  light: [number, number, number];
}

export interface MultiPaletteColors {
  colors: [number, number, number][];
}

export type PaletteDefinition = PaletteColors | MultiPaletteColors;

// Helper function to check if palette has multiple colors
export const isMultiColorPalette = (palette: PaletteDefinition): palette is MultiPaletteColors => {
  return 'colors' in palette;
};

// Color palettes
export const colorPalettes: Record<ColorPalette, PaletteDefinition> = {
  // Two-color palettes
  monochrome: { dark: [0, 0, 0], light: [255, 255, 255] },
  sepia: { dark: [101, 67, 33], light: [255, 248, 220] },
  blue: { dark: [0, 41, 102], light: [173, 216, 255] },
  green: { dark: [0, 102, 51], light: [204, 255, 204] },
  red: { dark: [102, 0, 0], light: [255, 204, 204] },
  purple: { dark: [51, 0, 102], light: [229, 204, 255] },
  
  // Multi-color palettes
  cga: {
    colors: [
      [0, 0, 0],       // Black
      [85, 255, 85],   // Green
      [255, 85, 85],   // Red
      [255, 255, 85],  // Yellow
      [85, 85, 255],   // Blue
      [85, 255, 255],  // Cyan
      [255, 85, 255],  // Magenta
      [255, 255, 255]  // White
    ]
  },
  ega: {
    colors: [
      [0, 0, 0],       // Black
      [0, 0, 170],     // Blue
      [0, 170, 0],     // Green
      [0, 170, 170],   // Cyan
      [170, 0, 0],     // Red
      [170, 0, 170],   // Magenta
      [170, 85, 0],    // Brown
      [170, 170, 170], // Light Gray
      [85, 85, 85],    // Dark Gray
      [85, 85, 255],   // Light Blue
      [85, 255, 85],   // Light Green
      [85, 255, 255],  // Light Cyan
      [255, 85, 85],   // Light Red
      [255, 85, 255],  // Light Magenta
      [255, 255, 85],  // Yellow
      [255, 255, 255]  // White
    ]
  },
  gameboy: {
    colors: [
      [15, 56, 15],    // Dark Green
      [48, 98, 48],    // Medium Green
      [139, 172, 15],  // Light Green
      [155, 188, 15]   // Lightest Green
    ]
  },
  grayscale4: {
    colors: [
      [0, 0, 0],       // Black
      [85, 85, 85],    // Dark Gray
      [170, 170, 170], // Light Gray
      [255, 255, 255]  // White
    ]
  },
  grayscale8: {
    colors: [
      [0, 0, 0],       // Black
      [36, 36, 36],    // Dark Gray 1
      [73, 73, 73],    // Dark Gray 2
      [109, 109, 109], // Medium Gray 1
      [146, 146, 146], // Medium Gray 2
      [182, 182, 182], // Light Gray 1
      [219, 219, 219], // Light Gray 2
      [255, 255, 255]  // White
    ]
  },
  c64: {
    colors: [
      [0, 0, 0],       // Black
      [255, 255, 255], // White
      [136, 0, 0],     // Red
      [170, 255, 238], // Cyan
      [204, 68, 204],  // Purple
      [0, 204, 85],    // Green
      [0, 0, 170],     // Blue
      [238, 238, 119], // Yellow
      [221, 136, 85],  // Orange
      [102, 68, 0],    // Brown
      [255, 119, 119], // Light Red
      [51, 51, 51],    // Dark Gray
      [119, 119, 119], // Medium Gray
      [170, 255, 102], // Light Green
      [0, 136, 255],   // Light Blue
      [187, 187, 187]  // Light Gray
    ]
  }
};
