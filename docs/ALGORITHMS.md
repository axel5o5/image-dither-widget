# Dithering Algorithms

This document explains the dithering algorithms implemented in the Pixel Dithering Tool.

## Overview

Dithering is a technique used to reduce the color palette of an image while maintaining visual quality. It works by distributing quantization errors across neighboring pixels to create the illusion of more colors than are actually present.

## Algorithm Types

### 1. Error Diffusion Algorithms

These algorithms distribute quantization errors to neighboring pixels to maintain detail and reduce banding.

#### Atkinson Dithering
- **Pattern**: Distributes error to 6 neighboring pixels
- **Weights**: 1/8 for each neighbor
- **Characteristics**: Balanced, good for general use
- **Use Case**: Default algorithm, works well for most images

#### Floyd-Steinberg Dithering
- **Pattern**: Distributes error to 4 neighboring pixels
- **Weights**: 7/16, 3/16, 5/16, 1/16
- **Characteristics**: Classic algorithm, widely used
- **Use Case**: Good for detailed images, standard choice

#### Sierra Dithering
- **Pattern**: Distributes error to 6 neighboring pixels
- **Weights**: 5/32, 3/32, 2/32, 4/32, 3/32, 2/32
- **Characteristics**: Improved error distribution
- **Use Case**: Better for images with fine details

#### Stucki Dithering
- **Pattern**: Distributes error to 12 neighboring pixels
- **Weights**: More complex distribution
- **Characteristics**: High quality, slower processing
- **Use Case**: Best quality for detailed images

### 2. Ordered Dithering

Uses a fixed pattern (Bayer matrix) to determine pixel values.

#### Ordered Dithering
- **Pattern**: Bayer matrix (4x4 or 8x8)
- **Characteristics**: Fast, predictable pattern
- **Use Case**: When you want a consistent dithering pattern

### 3. Simple Algorithms

#### Threshold Dithering
- **Method**: Simple threshold comparison
- **Characteristics**: Fastest, no error distribution
- **Use Case**: Quick preview, simple black/white conversion

## Color Palettes

### Two-Color Palettes
These palettes use a threshold to determine between two colors:

- **Monochrome**: Black and white
- **Sepia**: Brown tones
- **Blue**: Blue color scheme
- **Green**: Green color scheme
- **Red**: Red color scheme
- **Purple**: Purple color scheme

### Multi-Color Palettes
These palettes use color matching to find the closest color:

- **CGA**: 4-color CGA palette
- **EGA**: 16-color EGA palette
- **Game Boy**: Classic Game Boy colors
- **C64**: Commodore 64 palette
- **Grayscale**: 4 or 8-level grayscale

## Algorithm Selection Guide

### For Photographs
- **Floyd-Steinberg**: Good balance of quality and speed
- **Atkinson**: Slightly softer results
- **Sierra**: Better for fine details

### For Graphics/Art
- **Ordered**: Consistent pattern, good for pixel art
- **Threshold**: Simple, fast for basic conversion

### For High Quality
- **Stucki**: Best quality, slower processing
- **Sierra**: Good quality with reasonable speed

### For Speed
- **Threshold**: Fastest
- **Ordered**: Fast with consistent results

## Technical Implementation

### Error Distribution
Error diffusion algorithms work by:
1. Calculate the difference between original and quantized pixel
2. Distribute this error to neighboring pixels
3. Use weighted distribution to maintain image quality

### Color Matching
For multi-color palettes:
1. Calculate color distance (Euclidean distance in RGB space)
2. Find the closest color in the palette
3. Use that color for the pixel

### Performance Considerations
- **Chunked Processing**: Large images are processed in chunks
- **Progress Updates**: Real-time progress feedback
- **Memory Management**: Efficient canvas and image data handling
- **Configurable Resolution**: Adjust processing resolution for quality vs. performance

## Customization

### Adding New Algorithms
To add a new algorithm:

1. Add the algorithm name to the `DitheringAlgorithm` type
2. Implement the algorithm function in `ditheringAlgorithms.ts`
3. Add it to the `algorithmOptions` array
4. Update the algorithm selection UI

### Adding New Palettes
To add a new palette:

1. Add the palette name to the `ColorPalette` type
2. Define the palette in `colorPalettes.ts`
3. Add it to the palette selection UI

## Performance Tips

### For Large Images
- Use lower processing resolution for preview
- Use higher resolution for final output
- Consider using faster algorithms for real-time preview

### For Real-time Processing
- Use threshold or ordered dithering
- Reduce processing resolution
- Implement debouncing for parameter changes

### For High Quality Output
- Use Stucki or Sierra algorithms
- Use higher processing resolution
- Consider using multi-color palettes for better results
