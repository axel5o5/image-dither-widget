# Theming Guide

This document explains how to customize the appearance of the Pixel Dithering Tool.

## Built-in Themes

### Mac Theme (Default)
- **Background**: White (#ffffff)
- **Borders**: Black (#000000)
- **Font**: Chicago, monospace
- **Buttons**: White background with black borders
- **Shadows**: 2px offset with black color

### Windows 95 Theme
- **Background**: Light gray (#c0c0c0)
- **Borders**: Dark gray (#808080)
- **Font**: MS Sans Serif, Tahoma, sans-serif
- **Buttons**: 3D inset/outset effect
- **Shadows**: Inset shadows for 3D effect

## Custom Styling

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

### Overriding Theme Variables

You can override any theme variable:

```css
/* Custom Mac theme with different colors */
.pd-theme-mac {
  --pd-bg: #f0f0f0;
  --pd-border: #333333;
  --pd-button-bg: #e0e0e0;
  --pd-button-border: #666666;
}
```

### Creating Custom Themes

1. **Define your theme class**:
```css
.pd-theme-custom {
  --pd-bg: #2d2d2d;
  --pd-border: #00ff00;
  --pd-font: "Courier New", monospace;
  --pd-button-bg: #404040;
  --pd-button-border: #00ff00;
  --pd-button-shadow: 0 0 10px #00ff00;
}
```

2. **Apply the theme**:
```html
<pixel-dithering-tool class="pd-theme-custom"></pixel-dithering-tool>
```

## Slider Customization

### Color Properties

- `slider-button-color`: Color of the slider thumb/button
- `slider-fill-color`: Color of the filled portion
- `slider-empty-color`: Color of the empty portion

### Examples

```html
<!-- Retro green theme -->
<pixel-dithering-tool 
  slider-button-color="#00ff00"
  slider-fill-color="#008000"
  slider-empty-color="#004000">
</pixel-dithering-tool>

<!-- Neon pink theme -->
<pixel-dithering-tool 
  slider-button-color="#ff00ff"
  slider-fill-color="#ff0080"
  slider-empty-color="#800040">
</pixel-dithering-tool>
```

## Advanced Styling

### Custom CSS Classes

You can add custom CSS classes to override specific elements:

```css
/* Custom button styling */
pixel-dithering-tool .btn {
  background: linear-gradient(45deg, #ff6b6b, #4ecdc4);
  border: none;
  border-radius: 8px;
  color: white;
  font-weight: bold;
}

/* Custom slider styling */
pixel-dithering-tool .mac-slider-vertical {
  border-radius: 8px;
  background: linear-gradient(180deg, #f0f0f0, #e0e0e0);
}

/* Custom window styling */
pixel-dithering-tool .window {
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}
```

### Responsive Design

The component is designed to be responsive:

```css
/* Mobile-friendly sizing */
@media (max-width: 768px) {
  pixel-dithering-tool {
    --pd-font-size: 12px;
    --pd-button-size: 24px;
  }
}

/* High-DPI displays */
@media (min-resolution: 2dppx) {
  pixel-dithering-tool {
    --pd-border-width: 0.5px;
  }
}
```

## Theme Development

### Best Practices

1. **Maintain Contrast**: Ensure sufficient contrast for accessibility
2. **Consistent Spacing**: Use consistent padding and margins
3. **Color Harmony**: Choose colors that work well together
4. **Readability**: Ensure text is readable against backgrounds

### Testing Themes

1. **Test with Different Images**: Ensure themes work with various image types
2. **Test Accessibility**: Check contrast ratios and readability
3. **Test Responsiveness**: Verify themes work on different screen sizes
4. **Test Performance**: Ensure custom themes don't impact performance

### Common Issues

#### Low Contrast
```css
/* Bad: Low contrast */
.pd-theme-bad {
  --pd-bg: #f0f0f0;
  --pd-border: #f5f5f5; /* Too similar to background */
}

/* Good: High contrast */
.pd-theme-good {
  --pd-bg: #f0f0f0;
  --pd-border: #333333; /* Clear contrast */
}
```

#### Inconsistent Spacing
```css
/* Bad: Inconsistent spacing */
.pd-theme-bad {
  --pd-padding: 8px;
  --pd-margin: 12px;
  --pd-gap: 6px;
}

/* Good: Consistent spacing */
.pd-theme-good {
  --pd-padding: 8px;
  --pd-margin: 8px;
  --pd-gap: 8px;
}
```

## Integration with Existing Styles

### CSS Framework Integration

```css
/* Bootstrap integration */
.pd-theme-bootstrap {
  --pd-bg: var(--bs-light);
  --pd-border: var(--bs-border-color);
  --pd-font: var(--bs-font-sans-serif);
}

/* Tailwind CSS integration */
.pd-theme-tailwind {
  --pd-bg: theme('colors.gray.100');
  --pd-border: theme('colors.gray.300');
  --pd-font: theme('fontFamily.sans');
}
```

### Dark Mode Support

```css
/* Dark mode theme */
@media (prefers-color-scheme: dark) {
  .pd-theme-auto {
    --pd-bg: #1a1a1a;
    --pd-border: #404040;
    --pd-button-bg: #2d2d2d;
    --pd-button-border: #606060;
  }
}
```

## Troubleshooting

### Common Issues

1. **Theme not applying**: Check CSS specificity and class names
2. **Colors not changing**: Verify CSS custom properties are defined
3. **Layout issues**: Check for conflicting CSS rules
4. **Performance issues**: Avoid complex gradients and shadows

### Debugging

```css
/* Debug theme variables */
.pd-theme-debug {
  --pd-bg: red !important;
  --pd-border: blue !important;
  --pd-button-bg: green !important;
}
```

### Browser Compatibility

- **CSS Custom Properties**: Supported in all modern browsers
- **CSS Grid**: Used for layout, supported in all modern browsers
- **Flexbox**: Used for component layout, supported in all modern browsers
