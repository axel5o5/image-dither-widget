export type DitheringAlgorithm = 'atkinson' | 'floyd-steinberg' | 'ordered' | 'threshold' | 'sierra' | 'stucki' | 'quantized-floyd' | 'quantized-ordered';

export interface DitheringAlgorithmFunction {
  (imageData: ImageData, thresholdValue: number): Promise<ImageData>;
}

export interface DitheringAlgorithms {
  [key: string]: DitheringAlgorithmFunction;
}

// Helper function to find closest color in palette
export const findClosestColor = (r: number, g: number, b: number, colors: [number, number, number][]): [number, number, number] => {
  let minDistance = Infinity;
  let closestColor: [number, number, number] = colors[0];
  
  for (const color of colors) {
    const distance = Math.sqrt(
      Math.pow(r - color[0], 2) +
      Math.pow(g - color[1], 2) +
      Math.pow(b - color[2], 2)
    );
    
    if (distance < minDistance) {
      minDistance = distance;
      closestColor = color;
    }
  }
  
  return closestColor;
};

// Helper function to apply color palette (supports both 2-color and multi-color)
export const applyColorPalette = (
  gray: number, 
  thresholdValue: number, 
  palette: any, // Will be properly typed when we extract palettes
  isMultiColorPalette: (palette: any) => boolean,
  findClosestColor: (r: number, g: number, b: number, colors: [number, number, number][]) => [number, number, number]
): [number, number, number] => {
  if (isMultiColorPalette(palette)) {
    // For multi-color palettes, map grayscale to closest color
    return findClosestColor(gray, gray, gray, palette.colors);
  } else {
    // For two-color palettes, use threshold
    const isDark = gray <= thresholdValue;
    return isDark ? palette.dark : palette.light;
  }
};

// Helper function for quantized color matching
export const quantizeToClosest = (r: number, g: number, b: number, colors: [number, number, number][]): [number, number, number] => {
  return findClosestColor(r, g, b, colors);
};

// Atkinson dithering algorithm
export const atkinsonDither = (
  imageData: ImageData,
  thresholdValue: number,
  processingRef: React.MutableRefObject<boolean>,
  setProgress: (progress: number) => void,
  applyColorPalette: (gray: number, thresholdValue: number, palette: any) => [number, number, number],
  palette: any
): Promise<ImageData> => {
  return new Promise((resolve) => {
    const { data, width, height } = imageData;
    const output = new Uint8ClampedArray(data);

    const totalPixels = width * height;
    let processedPixels = 0;
    let currentY = 0;
    const chunkSize = Math.max(1, Math.floor(height / 50));

    const processChunk = () => {
      if (!processingRef.current) {
        resolve(new ImageData(output, width, height));
        return;
      }

      const endY = Math.min(currentY + chunkSize, height);
      
      for (let y = currentY; y < endY; y++) {
        for (let x = 0; x < width; x++) {
          const idx = (y * width + x) * 4;
          const gray = Math.round(0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2]);
          const [newR, newG, newB] = applyColorPalette(gray, thresholdValue, palette);
          
          const errorR = data[idx] - newR;
          const errorG = data[idx + 1] - newG;
          const errorB = data[idx + 2] - newB;

          output[idx] = newR;
          output[idx + 1] = newG;
          output[idx + 2] = newB;

          // Distribute error to neighboring pixels (Atkinson pattern)
          const errorDistribution = 1/8;
          const neighbors = [
            [x + 1, y], [x + 2, y],
            [x - 1, y + 1], [x, y + 1], [x + 1, y + 1],
            [x, y + 2]
          ];

          for (const [nx, ny] of neighbors) {
            if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
              const nIdx = (ny * width + nx) * 4;
              output[nIdx] = Math.max(0, Math.min(255, output[nIdx] + errorR * errorDistribution));
              output[nIdx + 1] = Math.max(0, Math.min(255, output[nIdx + 1] + errorG * errorDistribution));
              output[nIdx + 2] = Math.max(0, Math.min(255, output[nIdx + 2] + errorB * errorDistribution));
            }
          }
        }
      }

      currentY = endY;
      processedPixels += (endY - currentY) * width;
      setProgress((processedPixels / totalPixels) * 100);

      if (currentY < height) {
        requestAnimationFrame(processChunk);
      } else {
        resolve(new ImageData(output, width, height));
      }
    };

    processChunk();
  });
};

// Floyd-Steinberg dithering algorithm
export const floydSteinbergDither = (
  imageData: ImageData,
  thresholdValue: number,
  processingRef: React.MutableRefObject<boolean>,
  setProgress: (progress: number) => void,
  applyColorPalette: (gray: number, thresholdValue: number, palette: any) => [number, number, number],
  palette: any
): Promise<ImageData> => {
  return new Promise((resolve) => {
    const { data, width, height } = imageData;
    const output = new Uint8ClampedArray(data);

    const totalPixels = width * height;
    let processedPixels = 0;
    let currentY = 0;
    const chunkSize = Math.max(1, Math.floor(height / 50));

    const processChunk = () => {
      if (!processingRef.current) {
        resolve(new ImageData(output, width, height));
        return;
      }

      const endY = Math.min(currentY + chunkSize, height);
      
      for (let y = currentY; y < endY; y++) {
        for (let x = 0; x < width; x++) {
          const idx = (y * width + x) * 4;
          const gray = Math.round(0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2]);
          const [newR, newG, newB] = applyColorPalette(gray, thresholdValue, palette);
          
          const errorR = data[idx] - newR;
          const errorG = data[idx + 1] - newG;
          const errorB = data[idx + 2] - newB;

          output[idx] = newR;
          output[idx + 1] = newG;
          output[idx + 2] = newB;

          // Floyd-Steinberg error distribution
          if (x + 1 < width) {
            const rightIdx = (y * width + (x + 1)) * 4;
            output[rightIdx] = Math.max(0, Math.min(255, output[rightIdx] + errorR * 7/16));
            output[rightIdx + 1] = Math.max(0, Math.min(255, output[rightIdx + 1] + errorG * 7/16));
            output[rightIdx + 2] = Math.max(0, Math.min(255, output[rightIdx + 2] + errorB * 7/16));
          }
          
          if (y + 1 < height) {
            if (x > 0) {
              const bottomLeftIdx = ((y + 1) * width + (x - 1)) * 4;
              output[bottomLeftIdx] = Math.max(0, Math.min(255, output[bottomLeftIdx] + errorR * 3/16));
              output[bottomLeftIdx + 1] = Math.max(0, Math.min(255, output[bottomLeftIdx + 1] + errorG * 3/16));
              output[bottomLeftIdx + 2] = Math.max(0, Math.min(255, output[bottomLeftIdx + 2] + errorB * 3/16));
            }
            
            const bottomIdx = ((y + 1) * width + x) * 4;
            output[bottomIdx] = Math.max(0, Math.min(255, output[bottomIdx] + errorR * 5/16));
            output[bottomIdx + 1] = Math.max(0, Math.min(255, output[bottomIdx + 1] + errorG * 5/16));
            output[bottomIdx + 2] = Math.max(0, Math.min(255, output[bottomIdx + 2] + errorB * 5/16));
            
            if (x + 1 < width) {
              const bottomRightIdx = ((y + 1) * width + (x + 1)) * 4;
              output[bottomRightIdx] = Math.max(0, Math.min(255, output[bottomRightIdx] + errorR * 1/16));
              output[bottomRightIdx + 1] = Math.max(0, Math.min(255, output[bottomRightIdx + 1] + errorG * 1/16));
              output[bottomRightIdx + 2] = Math.max(0, Math.min(255, output[bottomRightIdx + 2] + errorB * 1/16));
            }
          }
        }
      }

      currentY = endY;
      processedPixels += (endY - currentY) * width;
      setProgress((processedPixels / totalPixels) * 100);

      if (currentY < height) {
        requestAnimationFrame(processChunk);
      } else {
        resolve(new ImageData(output, width, height));
      }
    };

    processChunk();
  });
};

// Create the dithering algorithms object
export const createDitheringAlgorithms = (
  processingRef: React.MutableRefObject<boolean>,
  setProgress: (progress: number) => void,
  applyColorPalette: (gray: number, thresholdValue: number, palette: any) => [number, number, number],
  palette: any
): DitheringAlgorithms => ({
  atkinson: (imageData: ImageData, thresholdValue: number) => 
    atkinsonDither(imageData, thresholdValue, processingRef, setProgress, applyColorPalette, palette),
  'floyd-steinberg': (imageData: ImageData, thresholdValue: number) => 
    floydSteinbergDither(imageData, thresholdValue, processingRef, setProgress, applyColorPalette, palette),
  // Add other algorithms as needed
});
