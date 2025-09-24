# Deployment Guide

This document explains how to deploy the Pixel Dithering Tool in various environments.

## Web Component Deployment

### 1. Build the Web Component

```bash
npm run build:webcomponent
```

This creates a `dist-webcomponent/` directory with:
- `pixel-dithering-tool.js` - Main web component file
- `pixel-dithering-tool.umd.js` - UMD version for older browsers

### 2. Deploy to Web Server

#### Static Hosting (GitHub Pages, Netlify, Vercel)

1. **Copy the built files** to your web server:
   ```bash
   cp -r dist-webcomponent/* /path/to/web/server/
   ```

2. **Include in your HTML**:
   ```html
   <!DOCTYPE html>
   <html>
   <head>
       <title>My App</title>
   </head>
   <body>
       <pixel-dithering-tool></pixel-dithering-tool>
       <script type="module" src="pixel-dithering-tool.js"></script>
   </body>
   </html>
   ```

#### CDN Deployment

1. **Upload to CDN** (AWS S3, CloudFront, etc.)
2. **Update script source**:
   ```html
   <script type="module" src="https://your-cdn.com/pixel-dithering-tool.js"></script>
   ```

### 3. Integration Examples

#### Basic HTML Page
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pixel Dithering Tool</title>
    <style>
        body {
            font-family: sans-serif;
            margin: 0;
            padding: 20px;
            background-color: #f0f0f0;
        }
        .container {
            max-width: 800px;
            margin: 0 auto;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Pixel Dithering Tool</h1>
        <pixel-dithering-tool></pixel-dithering-tool>
    </div>
    <script type="module" src="pixel-dithering-tool.js"></script>
</body>
</html>
```

#### React Application
```tsx
import React, { useEffect, useRef } from 'react';

function App() {
  const toolRef = useRef(null);

  useEffect(() => {
    // Load the web component
    import('./pixel-dithering-tool.js');
  }, []);

  return (
    <div>
      <h1>My React App</h1>
      <pixel-dithering-tool ref={toolRef}></pixel-dithering-tool>
    </div>
  );
}

export default App;
```

#### Vue.js Application
```vue
<template>
  <div>
    <h1>My Vue App</h1>
    <pixel-dithering-tool ref="tool"></pixel-dithering-tool>
  </div>
</template>

<script>
export default {
  mounted() {
    // Load the web component
    import('./pixel-dithering-tool.js');
  }
}
</script>
```

## React Component Deployment

### 1. Build the React App

```bash
npm run build
```

This creates a `build/` directory with the React application.

### 2. Deploy to Web Server

#### Static Hosting
```bash
# Copy to web server
cp -r build/* /path/to/web/server/
```

#### Docker Deployment
```dockerfile
FROM nginx:alpine
COPY build/ /usr/share/nginx/html/
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### 3. Integration in React Apps

#### As a Component
```tsx
import { ImageDitherer } from './src/components/ImageDitherer';

function App() {
  return (
    <div>
      <h1>My App</h1>
      <ImageDitherer theme="mac" />
    </div>
  );
}
```

#### With Custom Styling
```tsx
import { ImageDitherer } from './src/components/ImageDitherer';
import './custom-styles.css';

function App() {
  return (
    <div className="my-app">
      <ImageDitherer 
        theme="win95"
        sliderButtonColor="#ff6b6b"
        sliderFillColor="#4ecdc4"
        sliderEmptyColor="#f7f7f7"
      />
    </div>
  );
}
```

## Production Considerations

### Performance Optimization

#### Web Component
- **Minification**: The build process automatically minifies the code
- **Tree Shaking**: Unused code is removed during build
- **Compression**: Enable gzip compression on your web server

#### React Component
- **Code Splitting**: Use dynamic imports for better performance
- **Lazy Loading**: Load the component only when needed

```tsx
import { lazy, Suspense } from 'react';

const ImageDitherer = lazy(() => import('./components/ImageDitherer'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ImageDitherer />
    </Suspense>
  );
}
```

### Security Considerations

#### Content Security Policy (CSP)
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; script-src 'self' 'unsafe-inline';">
```

#### HTTPS
- Always serve over HTTPS in production
- Use secure headers for better security

### Browser Compatibility

#### Web Component
- **Modern Browsers**: Chrome 88+, Firefox 85+, Safari 14+, Edge 88+
- **Polyfills**: For older browsers, include polyfills for Custom Elements

#### React Component
- **React 18+**: Requires React 18 or higher
- **TypeScript**: Requires TypeScript 4.5+

### Monitoring and Analytics

#### Error Tracking
```javascript
// Add error tracking
window.addEventListener('error', (event) => {
  console.error('Error:', event.error);
  // Send to your error tracking service
});
```

#### Performance Monitoring
```javascript
// Monitor performance
const observer = new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    console.log('Performance:', entry);
  }
});
observer.observe({ entryTypes: ['measure', 'navigation'] });
```

## Environment-Specific Deployment

### Development
```bash
npm run dev
```

### Staging
```bash
npm run build
# Deploy to staging server
```

### Production
```bash
npm run build:all
# Deploy to production server
```

### Docker Deployment

#### Dockerfile for Web Component
```dockerfile
FROM nginx:alpine
COPY dist-webcomponent/ /usr/share/nginx/html/
COPY examples/ /usr/share/nginx/html/examples/
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### Dockerfile for React App
```dockerfile
FROM nginx:alpine
COPY build/ /usr/share/nginx/html/
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Kubernetes Deployment

#### Web Component
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: pixel-dithering-tool
spec:
  replicas: 3
  selector:
    matchLabels:
      app: pixel-dithering-tool
  template:
    metadata:
      labels:
        app: pixel-dithering-tool
    spec:
      containers:
      - name: nginx
        image: nginx:alpine
        ports:
        - containerPort: 80
        volumeMounts:
        - name: app-files
          mountPath: /usr/share/nginx/html
      volumes:
      - name: app-files
        configMap:
          name: pixel-dithering-tool-files
```

## Troubleshooting

### Common Issues

#### Web Component Not Loading
1. Check script path and file existence
2. Verify MIME type is `application/javascript`
3. Check browser console for errors

#### Styling Issues
1. Verify CSS files are loaded
2. Check for conflicting styles
3. Ensure proper CSS specificity

#### Performance Issues
1. Enable gzip compression
2. Use CDN for static assets
3. Optimize images before processing

### Debug Mode

Enable debug mode for development:

```javascript
// Add debug flag
localStorage.setItem('pixel-dithering-debug', 'true');
```

### Logging

Add logging for production debugging:

```javascript
// Custom logging
const logger = {
  info: (message) => console.log(`[Pixel Dithering] ${message}`),
  error: (message) => console.error(`[Pixel Dithering] ${message}`),
  warn: (message) => console.warn(`[Pixel Dithering] ${message}`)
};
```
