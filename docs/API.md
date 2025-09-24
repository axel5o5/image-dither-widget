# API Documentation

## Web Component API

### Attributes

#### `theme`
- **Type**: `"mac" | "win95"`
- **Default**: `"mac"`
- **Description**: Sets the visual theme of the component

```html
<pixel-dithering-tool theme="win95"></pixel-dithering-tool>
```

#### `slider-button-color`
- **Type**: `string` (CSS color)
- **Default**: `"#ffffff"`
- **Description**: Color of the slider button/thumb

```html
<pixel-dithering-tool slider-button-color="#ff6b6b"></pixel-dithering-tool>
```

#### `slider-fill-color`
- **Type**: `string` (CSS color)
- **Default**: `"#000000"`
- **Description**: Color of the filled portion of the slider

```html
<pixel-dithering-tool slider-fill-color="#4ecdc4"></pixel-dithering-tool>
```

#### `slider-empty-color`
- **Type**: `string` (CSS color)
- **Default**: `"#ffffff"`
- **Description**: Color of the empty portion of the slider

```html
<pixel-dithering-tool slider-empty-color="#f7f7f7"></pixel-dithering-tool>
```

### Methods

#### `setTheme(theme)`
- **Parameters**: `theme: "mac" | "win95"`
- **Description**: Changes the theme programmatically

```javascript
const tool = document.getElementById('my-tool');
tool.setTheme('win95');
```

#### `setSliderColors(buttonColor, fillColor, emptyColor)`
- **Parameters**: 
  - `buttonColor: string` - Slider button color
  - `fillColor: string` - Slider fill color
  - `emptyColor: string` - Slider empty color
- **Description**: Changes slider colors programmatically

```javascript
const tool = document.getElementById('my-tool');
tool.setSliderColors('#8a2be2', '#ffd700', '#e0ffff');
```

## React Component API

### Props

```tsx
interface ImageDithererProps {
  className?: string;
  theme?: 'mac' | 'win95';
  sliderButtonColor?: string;
  sliderFillColor?: string;
  sliderEmptyColor?: string;
}
```

#### `className`
- **Type**: `string`
- **Default**: `""`
- **Description**: Additional CSS class names

#### `theme`
- **Type**: `'mac' | 'win95'`
- **Default**: `'mac'`
- **Description**: Visual theme

#### `sliderButtonColor`
- **Type**: `string`
- **Default**: `"#ffffff"`
- **Description**: Slider button color

#### `sliderFillColor`
- **Type**: `string`
- **Default**: `"#000000"`
- **Description**: Slider fill color

#### `sliderEmptyColor`
- **Type**: `string`
- **Default**: `"#ffffff"`
- **Description**: Slider empty color

### Usage Examples

```tsx
// Basic usage
<ImageDitherer />

// With custom theme
<ImageDitherer theme="win95" />

// With custom colors
<ImageDitherer 
  theme="mac"
  sliderButtonColor="#ff6b6b"
  sliderFillColor="#4ecdc4"
  sliderEmptyColor="#f7f7f7"
/>

// With custom className
<ImageDitherer 
  className="my-custom-class"
  theme="win95"
/>
```

## Events

The web component doesn't currently expose custom events, but you can listen to standard DOM events:

```javascript
const tool = document.getElementById('my-tool');

// Listen for attribute changes
const observer = new MutationObserver((mutations) => {
  mutations.forEach((mutation) => {
    if (mutation.type === 'attributes') {
      console.log('Attribute changed:', mutation.attributeName);
    }
  });
});

observer.observe(tool, { attributes: true });
```

## Styling

### CSS Custom Properties

The component uses CSS custom properties for theming:

```css
.pd-theme-mac {
  --pd-bg: #ffffff;
  --pd-border: #000000;
  --pd-font: "Chicago", monospace;
  --pd-button-bg: #ffffff;
  --pd-button-border: #000000;
  --pd-button-shadow: 2px 2px 0 -1px #000000;
}

.pd-theme-win95 {
  --pd-bg: #c0c0c0;
  --pd-border: #000000;
  --pd-font: "MS Sans Serif", "Tahoma", sans-serif;
  --pd-button-bg: #c0c0c0;
  --pd-button-border: #808080;
  --pd-button-shadow: inset -1px -1px #000000, inset 1px 1px #ffffff;
}
```

### Custom Styling

You can override component styles:

```css
pixel-dithering-tool {
  --pd-bg: #f0f0f0;
  --pd-border: #333333;
  --pd-button-bg: #e0e0e0;
}
```

## Browser Support

- **Chrome**: 88+
- **Firefox**: 85+
- **Safari**: 14+
- **Edge**: 88+

### Required Features
- ES6 Modules
- Custom Elements
- Canvas API
- File API
- CSS Custom Properties
