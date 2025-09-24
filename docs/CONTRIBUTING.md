# Contributing Guide

Thank you for your interest in contributing to the Pixel Dithering Tool! This guide will help you get started with contributing to the project.

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Git
- A code editor (VS Code recommended)

### Development Setup

1. **Fork the repository** on GitHub
2. **Clone your fork**:
   ```bash
   git clone https://github.com/your-username/image-dithering-tool.git
   cd image-dithering-tool
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```

4. **Start the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser** to `http://localhost:3000`

## Development Workflow

### 1. Create a Feature Branch

```bash
git checkout -b feature/your-feature-name
```

### 2. Make Your Changes

- Write clean, readable code
- Follow the existing code style
- Add comments for complex logic
- Update documentation if needed

### 3. Test Your Changes

```bash
# Run the development server
npm run dev

# Build the project
npm run build

# Build web component
npm run build:webcomponent
```

### 4. Commit Your Changes

```bash
git add .
git commit -m "Add: Brief description of your changes"
```

### 5. Push and Create Pull Request

```bash
git push origin feature/your-feature-name
```

Then create a Pull Request on GitHub.

## Code Style

### TypeScript/JavaScript

- Use TypeScript for all new code
- Follow the existing naming conventions
- Use meaningful variable and function names
- Add type annotations where helpful

```typescript
// Good
const handleImageUpload = (file: File): void => {
  // Implementation
};

// Bad
const upload = (f) => {
  // Implementation
};
```

### React Components

- Use functional components with hooks
- Extract custom hooks for reusable logic
- Use proper prop types and interfaces

```tsx
// Good
interface ImageDithererProps {
  theme?: 'mac' | 'win95';
  className?: string;
}

export function ImageDitherer({ theme = 'mac', className }: ImageDithererProps) {
  // Component implementation
}

// Bad
export function ImageDitherer(props: any) {
  // Component implementation
}
```

### CSS

- Use CSS custom properties for theming
- Follow BEM methodology for class names
- Keep styles organized and commented

```css
/* Good */
.pd-theme-custom {
  --pd-bg: #ffffff;
  --pd-border: #000000;
}

.pd-theme-custom .btn {
  background-color: var(--pd-bg);
  border: 1px solid var(--pd-border);
}

/* Bad */
.custom-theme {
  background: white;
  border: 1px solid black;
}
```

## Project Structure

```
src/
├── components/           # React components
│   ├── ImageDitherer.tsx
│   ├── ResizableRetroWindow.tsx
│   └── ui/              # UI components
├── utils/               # Utility functions
│   ├── types.ts
│   ├── constants.ts
│   ├── colorPalettes.ts
│   └── ditheringAlgorithms.ts
├── styles/              # CSS files
│   ├── globals.css
│   └── themes.css
└── webcomponent/        # Web component wrapper
    └── simple-webcomponent.ts
```

## Adding New Features

### 1. New Dithering Algorithm

1. **Add algorithm type** to `src/utils/types.ts`:
   ```typescript
   export type DitheringAlgorithm = 'atkinson' | 'floyd-steinberg' | 'your-algorithm';
   ```

2. **Implement algorithm** in `src/utils/ditheringAlgorithms.ts`:
   ```typescript
   yourAlgorithm: async (imageData: ImageData, thresholdValue: number): Promise<ImageData> => {
     // Algorithm implementation
   }
   ```

3. **Add to options** in `src/utils/constants.ts`:
   ```typescript
   export const algorithmOptions = [
     // ... existing options
     { value: 'your-algorithm', label: 'Your Algorithm' }
   ];
   ```

### 2. New Color Palette

1. **Add palette type** to `src/utils/types.ts`:
   ```typescript
   export type ColorPalette = 'monochrome' | 'your-palette';
   ```

2. **Define palette** in `src/utils/colorPalettes.ts`:
   ```typescript
   export const colorPalettes: Record<ColorPalette, PaletteDefinition> = {
     // ... existing palettes
     'your-palette': { dark: [0, 0, 0], light: [255, 255, 255] }
   };
   ```

3. **Add to UI** in `src/components/ImageDitherer.tsx`:
   ```tsx
   <RetroSelect
     options={[
       // ... existing options
       { value: 'your-palette', label: 'Your Palette' }
     ]}
   />
   ```

### 3. New Theme

1. **Add theme class** to `src/styles/themes.css`:
   ```css
   .pd-theme-your-theme {
     --pd-bg: #your-color;
     --pd-border: #your-color;
     /* ... other properties */
   }
   ```

2. **Update types** in `src/utils/types.ts`:
   ```typescript
   export interface ImageDithererProps {
     theme?: 'mac' | 'win95' | 'your-theme';
   }
   ```

## Testing

### Manual Testing

1. **Test all features**:
   - Image upload
   - All dithering algorithms
   - All color palettes
   - All themes
   - Slider controls
   - Zoom and pan
   - Save functionality

2. **Test different browsers**:
   - Chrome
   - Firefox
   - Safari
   - Edge

3. **Test responsive design**:
   - Desktop
   - Tablet
   - Mobile

### Automated Testing

```bash
# Run tests (when implemented)
npm test

# Run linting
npm run lint

# Type checking
npm run type-check
```

## Documentation

### Code Documentation

- Add JSDoc comments for functions
- Document complex algorithms
- Explain non-obvious code

```typescript
/**
 * Applies Atkinson dithering algorithm to image data
 * @param imageData - The image data to process
 * @param thresholdValue - The threshold value for dithering
 * @returns Promise<ImageData> - The dithered image data
 */
export const atkinson = async (imageData: ImageData, thresholdValue: number): Promise<ImageData> => {
  // Implementation
};
```

### README Updates

- Update README.md for new features
- Add examples for new functionality
- Update API documentation

### Example Files

- Add new examples to `examples/` directory
- Update example documentation
- Test all examples work correctly

## Pull Request Guidelines

### Before Submitting

1. **Test your changes** thoroughly
2. **Update documentation** if needed
3. **Add examples** for new features
4. **Check for linting errors**
5. **Ensure builds pass**

### Pull Request Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Tested on multiple browsers
- [ ] Tested responsive design
- [ ] Updated examples
- [ ] Updated documentation

## Screenshots
Add screenshots if applicable

## Checklist
- [ ] Code follows project style
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] Examples updated
```

## Issue Reporting

### Bug Reports

When reporting bugs, include:

1. **Steps to reproduce**
2. **Expected behavior**
3. **Actual behavior**
4. **Browser and version**
5. **Screenshots** if applicable

### Feature Requests

When requesting features, include:

1. **Use case description**
2. **Proposed solution**
3. **Alternatives considered**
4. **Additional context**

## Code Review Process

### Review Checklist

- [ ] Code follows project style
- [ ] Functions are well-documented
- [ ] No breaking changes without discussion
- [ ] Performance considerations addressed
- [ ] Security implications considered
- [ ] Accessibility maintained

### Review Guidelines

- Be constructive and helpful
- Focus on code, not the person
- Suggest improvements, don't just criticize
- Ask questions if something is unclear

## Release Process

### Version Bumping

- **Patch** (1.0.1): Bug fixes
- **Minor** (1.1.0): New features
- **Major** (2.0.0): Breaking changes

### Release Checklist

- [ ] All tests pass
- [ ] Documentation updated
- [ ] Examples updated
- [ ] Version bumped
- [ ] Changelog updated
- [ ] Release notes written

## Community Guidelines

### Be Respectful

- Use welcoming and inclusive language
- Be respectful of differing viewpoints
- Accept constructive criticism gracefully
- Focus on what's best for the community

### Be Helpful

- Help others learn and grow
- Share knowledge and experience
- Provide constructive feedback
- Welcome newcomers

## Getting Help

### Questions

- Check existing issues and discussions
- Ask in GitHub Discussions
- Join our community chat (if available)

### Resources

- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Web Components Documentation](https://developer.mozilla.org/en-US/docs/Web/Web_Components)

Thank you for contributing to the Pixel Dithering Tool! 🎉
