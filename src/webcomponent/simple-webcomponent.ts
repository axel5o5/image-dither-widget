// Simple web component that can be used as a standalone script
// This approach bundles everything together for easier distribution

import React from 'react';
import { createRoot } from 'react-dom/client';
import { ImageDitherer } from '../components/ImageDitherer';

// Inline styles to avoid external CSS dependencies
const styles = `
  .wrapper {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    align-content: center;
    justify-items: center;
    background-color: #ffffff;
  }
  
  .pd-theme-mac .wrapper {
    background: #ffffff;
  }
  
  .pd-theme-win95 .wrapper {
    background: #008080;
  }
`;

// Inject styles
const styleSheet = document.createElement('style');
styleSheet.textContent = styles;
document.head.appendChild(styleSheet);

class PixelDitheringToolElement extends HTMLElement {
  private root: any = null;
  private shadowRoot: ShadowRoot;

  static get observedAttributes() {
    return ['theme', 'slider-button-color', 'slider-fill-color', 'slider-empty-color'];
  }

  constructor() {
    super();
    this.shadowRoot = this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  disconnectedCallback() {
    if (this.root) {
      this.root.unmount();
    }
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    if (oldValue !== newValue) {
      this.render();
    }
  }

  private render() {
    if (!this.root) {
      this.root = createRoot(this.shadowRoot);
    }

    const props = {
      theme: this.getAttribute('theme') || 'mac',
      sliderButtonColor: this.getAttribute('slider-button-color') || '#ffffff',
      sliderFillColor: this.getAttribute('slider-fill-color') || '#000000',
      sliderEmptyColor: this.getAttribute('slider-empty-color') || '#ffffff',
      className: ''
    };

    this.root.render(React.createElement(ImageDitherer, props));
  }

  // Public API methods
  public setTheme(theme: 'mac' | 'win95') {
    this.setAttribute('theme', theme);
  }

  public setSliderColors(buttonColor: string, fillColor: string, emptyColor: string) {
    this.setAttribute('slider-button-color', buttonColor);
    this.setAttribute('slider-fill-color', fillColor);
    this.setAttribute('slider-empty-color', emptyColor);
  }

  public getTheme(): string {
    return this.getAttribute('theme') || 'mac';
  }

  public getSliderColors(): { buttonColor: string; fillColor: string; emptyColor: string } {
    return {
      buttonColor: this.getAttribute('slider-button-color') || '#ffffff',
      fillColor: this.getAttribute('slider-fill-color') || '#000000',
      emptyColor: this.getAttribute('slider-empty-color') || '#ffffff'
    };
  }
}

// Register the custom element
customElements.define('pixel-dithering-tool', PixelDitheringToolElement);

export default PixelDitheringToolElement;
