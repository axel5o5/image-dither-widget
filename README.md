# Pixel Dithering Tool

A powerful, customizable web component for applying various dithering algorithms to images. Built with React and TypeScript, featuring retro Mac and Windows 95 themes with extensive customization options.

## 🚀 Features

- **Multiple Dithering Algorithms**: Atkinson, Floyd-Steinberg, Ordered, Threshold, Sierra, Stucki, and more
- **Color Palettes**: Monochrome, Sepia, CGA, EGA, Game Boy, C64, and custom palettes
- **Interactive Controls**: Real-time threshold and pixel size adjustment
- **Zoom & Pan**: Mouse wheel zoom and drag-to-pan functionality
- **Retro Themes**: Mac and Windows 95 styling with customizable colors
- **Web Component**: Embeddable as a custom HTML element
- **High Performance**: Optimized for large images with configurable processing resolution

## 📦 Installation

### As a Web Component

1. Build the web component:
   ```bash
   npm run build:webcomponent
   ```

2. Include the built files in your HTML:
   ```html
   <script type="module" src="dist-webcomponent/pixel-dithering-tool.js"></script>
   <pixel-dithering-tool></pixel-dithering-tool>
   ```

### As a React Component

1. Install dependencies:
   ```bash
   npm install
   ```

2. Import and use the component:
   ```tsx
   import { ImageDitherer } from './src/components/ImageDitherer';
   
   function App() {
     return <ImageDitherer theme="mac" />;
   }
   ```

## 🎨 Usage

### Basic Usage

```html
<!-- Default Mac theme -->
<pixel-dithering-tool></pixel-dithering-tool>

<!-- Windows 95 theme -->
<pixel-dithering-tool theme="win95"></pixel-dithering-tool>
```

### Custom Slider Colors

```html
<pixel-dithering-tool 
  theme="mac" 
  slider-button-color="#ff6b6b"
  slider-fill-color="#4ecdc4"
  slider-empty-color="#f7f7f7">
</pixel-dithering-tool>
```

### JavaScript API

```javascript
const tool = document.getElementById('my-tool');

// Change theme
tool.setTheme('win95');

// Customize slider colors
tool.setSliderColors('#8a2be2', '#ffd700', '#e0ffff');
```

## 🛠️ Development

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Setup

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd image-dithering-tool
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   npm run dev
   ```

### Build Commands

```bash
# Development build
npm run build

# Web component build
npm run build:webcomponent

# Build everything
npm run build:all
```

## 🎯 Examples

Check out the `examples/` directory for various usage scenarios:

- **`basic-usage.html`** - Default Mac theme
- **`windows95-theme.html`** - Windows 95 retro styling
- **`custom-slider-colors.html`** - Custom slider colors
- **`javascript-api.html`** - Interactive JavaScript control
- **`multiple-instances.html`** - Multiple instances on one page

## 🎨 Theming

### Mac Theme (Default)
- Clean, minimalist design
- White background with black borders
- Classic Mac-style buttons and sliders

### Windows 95 Theme
- Retro Windows 95 styling
- Gray background with 3D borders
- Authentic Win95 button and window styling

### Custom Colors
- Slider button color
- Slider fill color  
- Slider empty color
- All colors can be customized via attributes or JavaScript API

## 🔧 Configuration

### Web Component Attributes

| Attribute | Type | Default | Description |
|-----------|------|---------|-------------|
| `theme` | `"mac" \| "win95"` | `"mac"` | Visual theme |
| `slider-button-color` | `string` | `"#ffffff"` | Slider button/thumb color |
| `slider-fill-color` | `string` | `"#000000"` | Filled portion color |
| `slider-empty-color` | `string` | `"#ffffff"` | Empty portion color |

### React Component Props

```tsx
interface ImageDithererProps {
  className?: string;
  theme?: 'mac' | 'win95';
  sliderButtonColor?: string;
  sliderFillColor?: string;
  sliderEmptyColor?: string;
}
```

## 🎛️ Controls

### Sliders
- **Threshold**: Controls dithering sensitivity (0-255)
- **Pixel Size**: Adjusts pixel block size for retro effect

### Buttons
- **Settings**: Open algorithm and palette selection
- **Fit**: Auto-fit image to window
- **Reset**: Clear workspace and reset settings
- **Save**: Download dithered image

### Mouse Controls
- **Wheel**: Zoom in/out
- **Drag**: Pan around the image
- **Click**: Upload new image

## 🧮 Algorithms

### Error Diffusion
- **Atkinson**: Balanced error distribution
- **Floyd-Steinberg**: Classic dithering algorithm
- **Sierra**: Improved error diffusion
- **Stucki**: High-quality error diffusion

### Ordered Dithering
- **Ordered**: Bayer matrix dithering
- **Quantized**: Color palette optimization

### Simple
- **Threshold**: Basic black/white conversion

## 🎨 Color Palettes

### Two-Color Palettes
- **Monochrome**: Black and white
- **Sepia**: Brown tones
- **Blue**: Blue color scheme
- **Green**: Green color scheme
- **Red**: Red color scheme
- **Purple**: Purple color scheme

### Multi-Color Palettes
- **CGA**: 4-color CGA palette
- **EGA**: 16-color EGA palette
- **Game Boy**: Classic Game Boy colors
- **C64**: Commodore 64 palette
- **Grayscale**: 4 or 8-level grayscale

## 📁 Project Structure

```
src/
├── components/
│   ├── ImageDitherer.tsx          # Main component
│   ├── ResizableRetroWindow.tsx   # Window wrapper
│   ├── RetroButton.tsx           # Button component
│   ├── VerticalRetroSlider.tsx    # Slider component
│   └── ui/                        # UI components
├── utils/
│   ├── types.ts                  # TypeScript types
│   ├── constants.ts              # Constants
│   ├── colorPalettes.ts          # Color palette definitions
│   └── ditheringAlgorithms.ts   # Algorithm implementations
├── styles/
│   ├── globals.css               # Global styles
│   └── themes.css                # Theme-specific styles
└── webcomponent/
    └── simple-webcomponent.ts   # Web component wrapper

examples/
├── basic-usage.html
├── windows95-theme.html
├── custom-slider-colors.html
├── javascript-api.html
├── multiple-instances.html
└── README.md
```

## 🔧 Technical Details

### Performance
- **Chunked Processing**: Large images are processed in chunks to prevent UI blocking
- **Retina Support**: High-DPI display support with proper scaling
- **Memory Management**: Efficient canvas and image data handling
- **Configurable Resolution**: Adjust processing resolution for quality vs. performance

### Browser Support
- Modern browsers with ES6+ support
- Canvas API support required
- File API support for image upload

### Dependencies
- React 18+
- TypeScript
- Lucide React (icons)
- Radix UI (dialog component)

## 🚀 Deployment

### Web Component
1. Build the web component:
   ```bash
   npm run build:webcomponent
   ```

2. Deploy the `dist-webcomponent/` directory to your web server

3. Include in your HTML:
   ```html
   <script type="module" src="path/to/pixel-dithering-tool.js"></script>
   ```

### React Application
1. Build the React app:
   ```bash
   npm run build
   ```

2. Deploy the `build/` directory to your web server

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Original design inspiration from [Figma Design](https://www.figma.com/design/kCicNrQxLe6dGbCKerLXkW/Image-Dithering-Tool)
- Dithering algorithms based on established computer graphics techniques
- Retro styling inspired by classic Mac and Windows 95 interfaces

## 📞 Support

For questions, issues, or feature requests, please open an issue on the GitHub repository.

---

**Made with ❤️ for the retro computing community**