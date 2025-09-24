import React from 'react';
import { ImageDitherer } from '../components/ImageDitherer';
import { ResizableRetroWindow } from '../components/ResizableRetroWindow';

export default function ThemeDemo() {
  return (
    <div style={{ display: 'flex', gap: '20px', padding: '20px', background: '#ffffff', minHeight: '100vh', alignItems: 'flex-start' }}>
      {/* Mac Theme with default colors */}
      <div style={{ flexShrink: 0 }}>
        <ImageDitherer theme="mac" />
      </div>

      {/* Mac Theme with custom slider colors */}
      <div style={{ flexShrink: 0 }}>
        <ImageDitherer 
          theme="mac" 
          sliderButtonColor="#ff6b6b"
          sliderFillColor="#4ecdc4"
          sliderEmptyColor="#f7f7f7"
        />
      </div>

      {/* Windows 95 Theme */}
      <div style={{ flexShrink: 0 }}>
        <ResizableRetroWindow
          title="Pixel Dithering Tool"
          className="pd-win95-window"
          style={{ width: 600, height: 500 }}
          resizable={false}
          themeClass="win95"
        >
          <ImageDitherer theme="win95" />
        </ResizableRetroWindow>
      </div>
    </div>
  );
}
