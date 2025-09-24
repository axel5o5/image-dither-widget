import React from 'react';
import { createRoot } from 'react-dom/client';
import { ImageDitherer } from '../components/ImageDitherer';
import '../styles/globals.css';
import '../styles/themes.css';

class PixelDitheringTool extends HTMLElement {
  private root: any = null;
  private props: any = {};

  static get observedAttributes() {
    return [
      'theme',
      'slider-button-color',
      'slider-fill-color', 
      'slider-empty-color',
      'class-name'
    ];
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
      this.props[name] = newValue;
      this.render();
    }
  }

  private render() {
    if (!this.root) {
      this.root = createRoot(this);
    }

    const props = {
      theme: this.getAttribute('theme') || 'mac',
      sliderButtonColor: this.getAttribute('slider-button-color') || '#ffffff',
      sliderFillColor: this.getAttribute('slider-fill-color') || '#000000',
      sliderEmptyColor: this.getAttribute('slider-empty-color') || '#ffffff',
      className: this.getAttribute('class-name') || ''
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
customElements.define('pixel-dithering-tool', PixelDitheringTool);

export default PixelDitheringTool;
