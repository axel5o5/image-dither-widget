// Pixel size mapping constants
export const PIXEL_SIZE_MAX = 8;
export const PIXEL_SIZE_MIN_FOR_LOG = 0.1; // approach zero without hitting it
export const PIXEL_SIZE_ZERO_THRESHOLD = 0.05; // treat below as 0x (native)

// Algorithm options for the UI
export const algorithmOptions = [
  { value: 'atkinson', label: 'Atkinson' },
  { value: 'floyd-steinberg', label: 'Floyd-Steinberg' },
  { value: 'ordered', label: 'Ordered' },
  { value: 'threshold', label: 'Threshold' },
  { value: 'sierra', label: 'Sierra' },
  { value: 'stucki', label: 'Stucki' },
];

// Default slider colors
export const DEFAULT_SLIDER_COLORS = {
  buttonColor: "#ffffff",
  fillColor: "#000000",
  emptyColor: "#ffffff"
} as const;
