# Pixel Dithering Tool Examples

This directory contains various example files demonstrating different ways to use the Pixel Dithering Tool web component.

## Examples

### 1. Basic Usage (`basic-usage.html`)
- Shows the default Mac theme
- Minimal setup with no custom configuration
- Perfect for getting started

### 2. Windows 95 Theme (`windows95-theme.html`)
- Demonstrates the Windows 95 retro theme
- Shows how to apply different visual styling
- Includes Win95-style container styling

### 3. Custom Slider Colors (`custom-slider-colors.html`)
- Shows how to customize slider colors
- Uses Mac theme with custom slider styling
- Demonstrates color parameterization

### 4. JavaScript API Control (`javascript-api.html`)
- Interactive example with buttons to change themes
- Shows programmatic control of the web component
- Demonstrates the JavaScript API methods

### 5. Multiple Instances (`multiple-instances.html`)
- Shows multiple instances on the same page
- Each with different configurations
- Demonstrates that multiple tools can coexist

## Usage

1. Build the web component:
   ```bash
   npm run build:webcomponent
   ```

2. Open any example file in a web browser
3. The examples will automatically load the web component from the `dist-webcomponent` directory

## Web Component Attributes

- `theme`: Set to "mac" or "win95" for different themes
- `slider-button-color`: Color of the slider button/thumb
- `slider-fill-color`: Color of the filled portion of the slider
- `slider-empty-color`: Color of the empty portion of the slider

## JavaScript API

The web component exposes these methods:
- `setTheme(theme)`: Change the theme programmatically
- `setSliderColors(buttonColor, fillColor, emptyColor)`: Change slider colors

## File Structure

```
examples/
├── README.md
├── basic-usage.html
├── windows95-theme.html
├── custom-slider-colors.html
├── javascript-api.html
└── multiple-instances.html
```
