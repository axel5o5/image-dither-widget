import React, {
  useRef,
  useState,
  useCallback,
  useEffect,
} from "react";
import { ResizableRetroWindow } from "./ResizableRetroWindow";
import { RetroButton } from "./RetroButton";
import { Settings, Download, Trash2, Frame } from "lucide-react";
import { VerticalRetroSlider } from "./VerticalRetroSlider";
import { RetroSelect } from "./RetroSelect";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import "../styles/themes.css";

// Import extracted utilities
import { DitheringAlgorithm, ColorPalette, ImageDithererProps } from "../utils/types";
import { colorPalettes, isMultiColorPalette } from "../utils/colorPalettes";
import { findClosestColor, applyColorPalette, quantizeToClosest, createDitheringAlgorithms } from "../utils/ditheringAlgorithms";
import { algorithmOptions, PIXEL_SIZE_MAX, PIXEL_SIZE_MIN_FOR_LOG, PIXEL_SIZE_ZERO_THRESHOLD, DEFAULT_SLIDER_COLORS } from "../utils/constants";

export function ImageDitherer({ 
  className = "", 
  theme = "mac",
  sliderButtonColor = DEFAULT_SLIDER_COLORS.buttonColor,
  sliderFillColor = DEFAULT_SLIDER_COLORS.fillColor, 
  sliderEmptyColor = DEFAULT_SLIDER_COLORS.emptyColor
}: ImageDithererProps) {
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  const [pendingObjectUrl, setPendingObjectUrl] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [threshold, setThreshold] = useState(128);
  const [progress, setProgress] = useState(0);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<DitheringAlgorithm>('atkinson');
  const [showProperties, setShowProperties] = useState(false);
  const [pixelSize, setPixelSize] = useState(1);
  const [pixelSlider, setPixelSlider] = useState(50);
  const [zoom, setZoom] = useState(1);
  const [selectedPalette, setSelectedPalette] = useState<ColorPalette>('monochrome');
  const [windowSize] = useState({ width: 600, height: 500 });
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const originalCanvasRef = useRef<HTMLCanvasElement>(null);
  const ditheredCanvasRef = useRef<HTMLCanvasElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const originalImageDataRef = useRef<ImageData | null>(null);
  const processingRef = useRef<boolean>(false);
  const lastDitheredImageRef = useRef<ImageData | null>(null);
  const baseDisplaySizeRef = useRef<{ width: number; height: number }>({ width: 0, height: 0 });
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const panStartRef = useRef<{ mouseX: number; mouseY: number; panX: number; panY: number } | null>(null);

  // Pixel size mapping helpers
  const sliderToPixelSize = useCallback((slider01: number) => {
    if (slider01 <= 0) return 0;
    const ratio = PIXEL_SIZE_MAX / PIXEL_SIZE_MIN_FOR_LOG;
    return PIXEL_SIZE_MIN_FOR_LOG * Math.pow(ratio, slider01);
  }, []);

  const updatePixelSizeFromSlider = useCallback((sliderValue: number) => {
    setPixelSlider(sliderValue);
    const t = Math.max(0, Math.min(1, sliderValue / 100));
    const mapped = sliderToPixelSize(t);
    setPixelSize(mapped);
  }, [sliderToPixelSize]);

  // Helper function to setup retina canvas
  const setupRetinaCanvas = useCallback((
    canvas: HTMLCanvasElement,
    width: number,
    height: number,
  ) => {
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    const devicePixelRatio = window.devicePixelRatio || 1;
    canvas.width = width * devicePixelRatio;
    canvas.height = height * devicePixelRatio;
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.scale(devicePixelRatio, devicePixelRatio);
    return ctx;
  }, []);

  // Create dithering algorithms with current palette
  const ditherAlgorithms = useCallback(
    {
      atkinson: (
        imageData: ImageData,
        thresholdValue: number,
      ): Promise<ImageData> => {
        return new Promise((resolve) => {
          const { data, width, height } = imageData;
          const output = new Uint8ClampedArray(data);

          const totalPixels = width * height;
          let processedPixels = 0;
          let currentY = 0;
          const chunkSize = Math.max(1, Math.floor(height / 50));

          const processChunk = () => {
            if (!processingRef.current) {
              resolve(new ImageData(output, width, height));
              return;
            }

            const endY = Math.min(currentY + chunkSize, height);

            for (let y = currentY; y < endY; y++) {
              for (let x = 0; x < width; x++) {
                const idx = (y * width + x) * 4;

                const gray = Math.round(
                  0.299 * output[idx] +
                    0.587 * output[idx + 1] +
                    0.114 * output[idx + 2],
                );

                const palette = colorPalettes[selectedPalette];
                const [r, g, b] = applyColorPalette(gray, thresholdValue, palette, isMultiColorPalette, findClosestColor);
                const newValue = gray > thresholdValue ? 255 : 0;
                const error = gray - newValue;

                output[idx] = r;
                output[idx + 1] = g;
                output[idx + 2] = b;
                output[idx + 3] = 255;

                const errorFraction = error / 8;

                const distributeError = (dx: number, dy: number) => {
                  const nx = x + dx;
                  const ny = y + dy;
                  if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
                    const nIdx = (ny * width + nx) * 4;
                    const newR = output[nIdx] + errorFraction;
                    const newG = output[nIdx + 1] + errorFraction;
                    const newB = output[nIdx + 2] + errorFraction;

                    output[nIdx] = Math.max(0, Math.min(255, newR));
                    output[nIdx + 1] = Math.max(0, Math.min(255, newG));
                    output[nIdx + 2] = Math.max(0, Math.min(255, newB));
                  }
                };

                // Atkinson dithering pattern
                distributeError(1, 0);
                distributeError(2, 0);
                distributeError(-1, 1);
                distributeError(0, 1);
                distributeError(1, 1);
                distributeError(0, 2);

                processedPixels++;
              }
            }

            currentY = endY;
            setProgress(Math.round((processedPixels / totalPixels) * 100));

            if (currentY < height) {
              setTimeout(processChunk, 0);
            } else {
              resolve(new ImageData(output, width, height));
            }
          };

          setTimeout(processChunk, 0);
        });
      },

      'floyd-steinberg': (
        imageData: ImageData,
        thresholdValue: number,
      ): Promise<ImageData> => {
        return new Promise((resolve) => {
          const { data, width, height } = imageData;
          const output = new Uint8ClampedArray(data);

          const totalPixels = width * height;
          let processedPixels = 0;
          let currentY = 0;
          const chunkSize = Math.max(1, Math.floor(height / 50));

          const processChunk = () => {
            if (!processingRef.current) {
              resolve(new ImageData(output, width, height));
              return;
            }

            const endY = Math.min(currentY + chunkSize, height);

            for (let y = currentY; y < endY; y++) {
              for (let x = 0; x < width; x++) {
                const idx = (y * width + x) * 4;

                const gray = Math.round(
                  0.299 * output[idx] +
                    0.587 * output[idx + 1] +
                    0.114 * output[idx + 2],
                );

                const palette = colorPalettes[selectedPalette];
                const [r, g, b] = applyColorPalette(gray, thresholdValue, palette, isMultiColorPalette, findClosestColor);
                const newValue = gray > thresholdValue ? 255 : 0;
                const error = gray - newValue;

                output[idx] = r;
                output[idx + 1] = g;
                output[idx + 2] = b;
                output[idx + 3] = 255;

                // Floyd-Steinberg error distribution
                if (x + 1 < width) {
                  const rightIdx = (y * width + (x + 1)) * 4;
                  output[rightIdx] = Math.max(0, Math.min(255, output[rightIdx] + error * 7/16));
                  output[rightIdx + 1] = Math.max(0, Math.min(255, output[rightIdx + 1] + error * 7/16));
                  output[rightIdx + 2] = Math.max(0, Math.min(255, output[rightIdx + 2] + error * 7/16));
                }
                
                if (y + 1 < height) {
                  if (x > 0) {
                    const bottomLeftIdx = ((y + 1) * width + (x - 1)) * 4;
                    output[bottomLeftIdx] = Math.max(0, Math.min(255, output[bottomLeftIdx] + error * 3/16));
                    output[bottomLeftIdx + 1] = Math.max(0, Math.min(255, output[bottomLeftIdx + 1] + error * 3/16));
                    output[bottomLeftIdx + 2] = Math.max(0, Math.min(255, output[bottomLeftIdx + 2] + error * 3/16));
                  }
                  
                  const bottomIdx = ((y + 1) * width + x) * 4;
                  output[bottomIdx] = Math.max(0, Math.min(255, output[bottomIdx] + error * 5/16));
                  output[bottomIdx + 1] = Math.max(0, Math.min(255, output[bottomIdx + 1] + error * 5/16));
                  output[bottomIdx + 2] = Math.max(0, Math.min(255, output[bottomIdx + 2] + error * 5/16));
                  
                  if (x + 1 < width) {
                    const bottomRightIdx = ((y + 1) * width + (x + 1)) * 4;
                    output[bottomRightIdx] = Math.max(0, Math.min(255, output[bottomRightIdx] + error * 1/16));
                    output[bottomRightIdx + 1] = Math.max(0, Math.min(255, output[bottomRightIdx + 1] + error * 1/16));
                    output[bottomRightIdx + 2] = Math.max(0, Math.min(255, output[bottomRightIdx + 2] + error * 1/16));
                  }
                }

                processedPixels++;
              }
            }

            currentY = endY;
            setProgress(Math.round((processedPixels / totalPixels) * 100));

            if (currentY < height) {
              setTimeout(processChunk, 0);
            } else {
              resolve(new ImageData(output, width, height));
            }
          };

          setTimeout(processChunk, 0);
        });
      },

      threshold: (
        imageData: ImageData,
        thresholdValue: number,
      ): Promise<ImageData> => {
        return new Promise((resolve) => {
          const { data, width, height } = imageData;
          const output = new Uint8ClampedArray(data);

          for (let i = 0; i < data.length; i += 4) {
            const gray = Math.round(
              0.299 * data[i] +
                0.587 * data[i + 1] +
                0.114 * data[i + 2],
            );

            const palette = colorPalettes[selectedPalette];
            const [r, g, b] = applyColorPalette(gray, thresholdValue, palette);

            output[i] = r;
            output[i + 1] = g;
            output[i + 2] = b;
            output[i + 3] = 255;
          }

          resolve(new ImageData(output, width, height));
        });
      },
    },
    [selectedPalette, applyColorPalette, findClosestColor],
  );

  const applyDithering = useCallback(
    async (thresholdValue: number, algorithm: DitheringAlgorithm = selectedAlgorithm) => {
      console.log('applyDithering called with:', { thresholdValue, algorithm, hasImageData: !!originalImageDataRef.current });
      
      if (!originalImageDataRef.current || processingRef.current) {
        console.log('applyDithering early return:', { hasImageData: !!originalImageDataRef.current, isProcessing: processingRef.current });
        return;
      }

      const ditheredCanvas = ditheredCanvasRef.current;
      if (!ditheredCanvas) {
        console.log('No dithered canvas found');
        return;
      }

      processingRef.current = true;
      setIsProcessing(true);
      setProgress(0);

      try {
        console.log('Starting dithering with algorithm:', algorithm);
        const dithered = await ditherAlgorithms[algorithm](
          originalImageDataRef.current!,
          thresholdValue,
        );
        console.log('Dithering completed, result:', dithered);
        
        if (processingRef.current) {
          lastDitheredImageRef.current = dithered;

          const base = baseDisplaySizeRef.current.width > 0
            ? baseDisplaySizeRef.current
            : { width: dithered.width, height: dithered.height };
          const displayWidth = Math.max(1, Math.round(base.width * zoom));
          const displayHeight = Math.max(1, Math.round(base.height * zoom));

          // Keep on-screen size constant regardless of pixel size by drawing to an offscreen canvas at base size,
          // then applying nearest-neighbor scaling of source pixels to simulate larger pixel blocks.
          const ctx = setupRetinaCanvas(ditheredCanvas, displayWidth, displayHeight);
          if (!ctx) return;
          ctx.imageSmoothingEnabled = false;

          // Create a temporary canvas to put the image data
          const tempCanvas = document.createElement("canvas");
          const tempCtx = tempCanvas.getContext("2d");
          if (tempCtx) {
            tempCanvas.width = dithered.width;
            tempCanvas.height = dithered.height;
            tempCtx.putImageData(dithered, 0, 0);
            // Downscale to sample resolution based on pixelSize, then scale back up blocky
            // If pixelSize is ~0, treat as native resolution (no blockiness)
            const effectivePixel = pixelSize < PIXEL_SIZE_ZERO_THRESHOLD ? 1 : Math.max(PIXEL_SIZE_MIN_FOR_LOG, pixelSize);
            const sampleW = Math.max(1, Math.floor(dithered.width / effectivePixel));
            const sampleH = Math.max(1, Math.floor(dithered.height / effectivePixel));
            const sampleCanvas = document.createElement("canvas");
            sampleCanvas.width = sampleW;
            sampleCanvas.height = sampleH;
            const sampleCtx = sampleCanvas.getContext("2d");
            if (!sampleCtx) return;
            sampleCtx.imageSmoothingEnabled = false;
            // draw downscaled
            sampleCtx.drawImage(tempCanvas, 0, 0, sampleW, sampleH);
            // draw upscaled to display keeping blocky pixels
            ctx.drawImage(sampleCanvas, 0, 0, displayWidth, displayHeight);
          }
        }
      } catch (error) {
        console.error("Error during dithering:", error);
      } finally {
        processingRef.current = false;
        setIsProcessing(false);
        setProgress(0);
      }
    },
    [ditherAlgorithms, selectedAlgorithm, setupRetinaCanvas, zoom, pixelSize],
  );

  // Event handlers
  const handleUploadClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleFileUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    console.log('File selected:', file);
    
    if (!file) return;

    const objectUrl = URL.createObjectURL(file);
    console.log('Created object URL:', objectUrl);
    setPendingObjectUrl(objectUrl);
    
    const img = new Image();
    img.onload = () => {
      console.log('Image loaded:', { width: img.width, height: img.height });
      setOriginalImage(img);
      // Don't set pendingObjectUrl to null here - let processImage handle cleanup
    };
    img.onerror = (error) => {
      console.error('Image load error:', error);
    };
    img.src = objectUrl;
  }, []);

  const handleThresholdChange = useCallback((value: number) => {
    setThreshold(value);
  }, []);

  const handlePropertiesToggle = useCallback(() => {
    setShowProperties(!showProperties);
  }, [showProperties]);

  const handleReset = useCallback(() => {
    setOriginalImage(null);
    setThreshold(128);
    setPixelSize(1);
    setPixelSlider(50);
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setSelectedAlgorithm('atkinson');
    setSelectedPalette('monochrome');
    if (pendingObjectUrl) {
      URL.revokeObjectURL(pendingObjectUrl);
      setPendingObjectUrl(null);
    }
  }, [pendingObjectUrl]);

  const snapToFit = useCallback(() => {
    if (!originalImage || !imageContainerRef.current) return;
    
    const container = imageContainerRef.current;
    const containerRect = container.getBoundingClientRect();
    const containerWidth = containerRect.width - 16; // Account for padding
    const containerHeight = containerRect.height - 16;
    
    const imageAspect = originalImage.width / originalImage.height;
    const containerAspect = containerWidth / containerHeight;
    
    let newZoom = 1;
    if (imageAspect > containerAspect) {
      newZoom = containerWidth / originalImage.width;
    } else {
      newZoom = containerHeight / originalImage.height;
    }
    
    setZoom(newZoom);
    setPan({ x: 0, y: 0 });
  }, [originalImage]);

  const downloadDithered = useCallback(() => {
    const canvas = ditheredCanvasRef.current;
    if (!canvas) return;

    const link = document.createElement('a');
    link.download = 'dithered-image.png';
    link.href = canvas.toDataURL();
    link.click();
  }, []);

  // Mouse event handlers for panning
  const handleMouseDownPan = useCallback((e: React.MouseEvent) => {
    if (!originalImage) return;
    e.preventDefault();
    setIsPanning(true);
    panStartRef.current = {
      mouseX: e.clientX,
      mouseY: e.clientY,
      panX: pan.x,
      panY: pan.y
    };
  }, [originalImage, pan]);

  const handleMouseMovePan = useCallback((e: MouseEvent) => {
    if (!isPanning || !panStartRef.current) return;
    e.preventDefault();
    
    const deltaX = e.clientX - panStartRef.current.mouseX;
    const deltaY = e.clientY - panStartRef.current.mouseY;
    
    setPan({
      x: panStartRef.current.panX + deltaX,
      y: panStartRef.current.panY + deltaY
    });
  }, [isPanning]);

  const handleMouseUpPan = useCallback(() => {
    setIsPanning(false);
    panStartRef.current = null;
  }, []);

  const handleWheelZoom = useCallback((e: React.WheelEvent) => {
    if (!originalImage) return;
    e.preventDefault();
    
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    const newZoom = Math.max(0.1, Math.min(5, zoom * delta));
    setZoom(newZoom);
  }, [originalImage, zoom]);

  // Global mouse event listeners for panning
  useEffect(() => {
    if (isPanning) {
      document.addEventListener('mousemove', handleMouseMovePan);
      document.addEventListener('mouseup', handleMouseUpPan);
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMovePan);
        document.removeEventListener('mouseup', handleMouseUpPan);
      };
    }
  }, [isPanning, handleMouseMovePan, handleMouseUpPan]);

  // Process image when it loads
  const processImage = useCallback(
    (img: HTMLImageElement, objectUrl?: string) => {
      console.log('processImage called with:', { imgWidth: img.width, imgHeight: img.height, objectUrl });
      
      const originalCanvas = originalCanvasRef.current;
      const ditheredCanvas = ditheredCanvasRef.current;

      if (!originalCanvas || !ditheredCanvas) {
        console.log('Missing canvases:', { originalCanvas: !!originalCanvas, ditheredCanvas: !!ditheredCanvas });
        return;
      }

      // Compute available space using the actual container size (fallback to fixed window)
      const container = imageContainerRef.current;
      const containerWidth = container ? container.clientWidth : (windowSize.width - 120);
      const containerHeight = container ? container.clientHeight : (windowSize.height - 160);
      const availableWidth = Math.max(100, containerWidth);
      const availableHeight = Math.max(100, containerHeight);
      const maxDisplaySize = Math.max(100, Math.min(availableWidth, availableHeight));
      const displayScale = Math.min(maxDisplaySize / img.width, maxDisplaySize / img.height, 1);
      const displayWidth = Math.floor(img.width * displayScale);
      const displayHeight = Math.floor(img.height * displayScale);
      baseDisplaySizeRef.current = { width: displayWidth, height: displayHeight };

      // Choose a higher internal processing resolution independent of display size
      const MAX_PROCESSING_SIZE = 1024; // raise to 2048 if you want even more detail
      const processingScale = Math.min(MAX_PROCESSING_SIZE / img.width, MAX_PROCESSING_SIZE / img.height, 1);
      const processingWidth = Math.max(1, Math.floor(img.width * processingScale));
      const processingHeight = Math.max(1, Math.floor(img.height * processingScale));

      // Setup retina canvases
      const originalCtx = setupRetinaCanvas(
        originalCanvas,
        processingWidth,
        processingHeight,
      );
      const ditheredCtx = setupRetinaCanvas(
        ditheredCanvas,
        displayWidth,
        displayHeight,
      );

      if (!originalCtx || !ditheredCtx) return;
      ditheredCtx.imageSmoothingEnabled = false;

      try {
        // Draw original image
        originalCtx.clearRect(0, 0, processingWidth, processingHeight);
        originalCtx.drawImage(
          img,
          0,
          0,
          processingWidth,
          processingHeight,
        );

        // Get image data from the original canvas for processing
        // We need to get the image data at the actual canvas resolution
        const devicePixelRatio = window.devicePixelRatio || 1;
        const imageData = originalCtx.getImageData(
          0,
          0,
          processingWidth * devicePixelRatio,
          processingHeight * devicePixelRatio,
        );
        originalImageDataRef.current = imageData;

        // Apply initial dithering
        applyDithering(threshold, selectedAlgorithm);

        // Center the image to fit the container at initial zoom
        setZoom(1);
        const viewportW = availableWidth;
        const viewportH = availableHeight;
        setPan({
          x: Math.floor((viewportW - displayWidth) / 2),
          y: Math.floor((viewportH - displayHeight) / 2),
        });

        // Clean up object URL if provided
        if (objectUrl) {
          URL.revokeObjectURL(objectUrl);
          setPendingObjectUrl(null);
        }
      } catch (error) {
        console.error("Error processing image:", error);
      }
    },
    [setupRetinaCanvas, applyDithering, threshold, selectedAlgorithm, windowSize],
  );

  useEffect(() => {
    console.log('useEffect triggered:', { originalImage: !!originalImage, pendingObjectUrl });
    if (originalImage) {
      console.log('Calling processImage');
      processImage(originalImage, pendingObjectUrl);
    }
  }, [originalImage, processImage]);

  // Apply dithering when parameters change
  useEffect(() => {
    if (originalImageDataRef.current) {
      processingRef.current = false;
      const timer = setTimeout(() => {
        applyDithering(threshold, selectedAlgorithm);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [threshold, selectedAlgorithm, selectedPalette, applyDithering]);

  // Redraw at new zoom or pixel size
  useEffect(() => {
    const dithered = lastDitheredImageRef.current;
    const canvas = ditheredCanvasRef.current;
    if (!dithered || !canvas) return;

    const base = baseDisplaySizeRef.current.width > 0
      ? baseDisplaySizeRef.current
      : { width: dithered.width, height: dithered.height };
    const displayWidth = Math.max(1, Math.round(base.width * zoom));
    const displayHeight = Math.max(1, Math.round(base.height * zoom));

    const ctx = setupRetinaCanvas(canvas, displayWidth, displayHeight);
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;

    const tempCanvas = document.createElement("canvas");
    const tempCtx = tempCanvas.getContext("2d");
    if (!tempCtx) return;
    tempCanvas.width = dithered.width;
    tempCanvas.height = dithered.height;
    tempCtx.putImageData(dithered, 0, 0);

    const offscreen = document.createElement("canvas");
    offscreen.width = dithered.width;
    offscreen.height = dithered.height;
    const offCtx = offscreen.getContext("2d");
    if (!offCtx) return;
    offCtx.imageSmoothingEnabled = false;
    offCtx.drawImage(tempCanvas, 0, 0);

    const effectivePixel = pixelSize < PIXEL_SIZE_ZERO_THRESHOLD ? 1 : Math.max(PIXEL_SIZE_MIN_FOR_LOG, pixelSize);
    const sampleW = Math.max(1, Math.floor(dithered.width / effectivePixel));
    const sampleH = Math.max(1, Math.floor(dithered.height / effectivePixel));

    ctx.drawImage(offscreen, 0, 0, sampleW, sampleH, 0, 0, displayWidth, displayHeight);
  }, [zoom, pixelSize, setupRetinaCanvas]);

  const handleWindowResize = (_width: number, _height: number) => {};

  return (
    <div className={`wrapper pd-theme-${theme} ${className}`} style={{ padding: "10px" }}>
      <ResizableRetroWindow
        title="Pixel Dithering Tool"
        className="block"
        style={{
          width: windowSize.width,
          height: windowSize.height,
        }}
        onResize={handleWindowResize}
        resizable={false}
        themeClass={theme}
      >
        <div style={{ display: "flex", height: "100%", gap: 8 }}>
          {/* Left Side: Controls */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8, width: 120 }}>
            <div className="slider-well">
              <div style={{ display: "grid", gridTemplateRows: "auto auto", justifyItems: "center", gap: 6 }}>
                <div style={{ display: "flex", gap: 4 }}>
                  {/* Threshold Column */}
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, width: 44 }}>
                    <div style={{ fontSize: "10px", textAlign: "center", width: "100%" }}>
                      <strong>255</strong>
                    </div>

                    <VerticalRetroSlider
                      value={threshold}
                      min={0}
                      max={255}
                      onChange={handleThresholdChange}
                      disabled={!originalImage}
                      height={200}
                      buttonColor={sliderButtonColor}
                      fillColor={sliderFillColor}
                      emptyColor={sliderEmptyColor}
                    />

                    <div style={{ fontSize: "9px", textAlign: "center", width: "100%" }}>{threshold}</div>
                  </div>

                  {/* Pixel Size Column */}
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, width: 44 }}>
                    <div style={{ fontSize: "10px", textAlign: "center", width: "100%" }}>
                      <strong>8x</strong>
                    </div>

                    <VerticalRetroSlider
                      value={pixelSlider}
                      min={0}
                      max={100}
                      step={1}
                      onChange={updatePixelSizeFromSlider}
                      disabled={!originalImage}
                      height={200}
                      buttonColor={sliderButtonColor}
                      fillColor={sliderFillColor}
                      emptyColor={sliderEmptyColor}
                    />

                    <div style={{ fontSize: "9px", textAlign: "center", width: "100%" }}>{pixelSize < PIXEL_SIZE_ZERO_THRESHOLD ? "0x" : `${pixelSize.toFixed(2)}x`}</div>
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 6, width: "100%" }}>
                  <RetroButton
                    style={{ height: 32, padding: 0, display: "flex", alignItems: "center", justifyContent: "center" }}
                    onClick={handlePropertiesToggle}
                    disabled={isProcessing}
                    title="Open settings"
                    label="Open settings"
                  >
                    <Settings size={16} aria-hidden="true" />
                  </RetroButton>
                  <RetroButton
                    style={{ height: 32, padding: 0, display: "flex", alignItems: "center", justifyContent: "center" }}
                    onClick={snapToFit}
                    disabled={isProcessing || !originalImage}
                    title="Fit image to window"
                    label="Fit image to window"
                  >
                    <Frame size={16} aria-hidden="true" />
                  </RetroButton>
                  <RetroButton
                    style={{ height: 32, padding: 0, display: "flex", alignItems: "center", justifyContent: "center" }}
                    onClick={handleReset}
                    disabled={isProcessing || !originalImage}
                    title="Reset workspace"
                    label="Reset workspace"
                  >
                    <Trash2 size={16} aria-hidden="true" />
                  </RetroButton>
                  <RetroButton
                    style={{ height: 32, padding: 0, display: "flex", alignItems: "center", justifyContent: "center" }}
                    onClick={downloadDithered}
                    disabled={isProcessing || !originalImage}
                    title="Save dithered image"
                    label="Save dithered image"
                  >
                    <Download size={16} aria-hidden="true" />
                  </RetroButton>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Image Well */}
          <div style={{ flex: 1, height: "100%" }}>
            <div
              className="imagewell"
              style={{
                position: "relative",
                height: "100%",
                width: "100%",
                overflow: "hidden",
                cursor: isPanning ? 'grabbing' : (originalImage ? 'grab' : 'default')
              }}
              ref={imageContainerRef}
              onWheel={handleWheelZoom}
              onMouseDown={handleMouseDownPan}
            >
              {originalImage ? (
                <div
                  style={{
                    position: "absolute",
                    left: pan.x,
                    top: pan.y,
                    cursor: isPanning ? 'grabbing' : 'inherit'
                  }}
                >
                  <canvas
                    ref={ditheredCanvasRef}
                    style={{ display: "block" }}
                  />
                </div>
              ) : (
                <RetroButton
                  onClick={handleUploadClick}
                  disabled={isProcessing}
                >
                  Choose Image...
                </RetroButton>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
              />

              <canvas
                ref={originalCanvasRef}
                style={{ display: "none" }}
              />
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div
          className="progressbar"
          style={{
            position: "absolute",
            bottom: 8,
            left: 8,
            right: 8,
            height: 16,
            display: isProcessing ? "block" : "none"
          }}
        >
          <div
            className="progresslevel"
            style={{ width: `${progress}%` }}
          />
        </div>
      </ResizableRetroWindow>

      {/* Settings Dialog */}
      <Dialog open={showProperties} onOpenChange={setShowProperties}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Dithering Settings</DialogTitle>
          </DialogHeader>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <label style={{ display: "block", marginBottom: 8, fontWeight: "bold" }}>
                Algorithm:
              </label>
              <RetroSelect
                value={selectedAlgorithm}
                onChange={(value) => setSelectedAlgorithm(value as DitheringAlgorithm)}
                options={algorithmOptions}
                disabled={isProcessing}
              />
            </div>
            <div>
              <label style={{ display: "block", marginBottom: 8, fontWeight: "bold" }}>
                Color Palette:
              </label>
              <RetroSelect
                value={selectedPalette}
                onChange={(value) => setSelectedPalette(value as ColorPalette)}
                options={[
                  { value: 'monochrome', label: 'Monochrome' },
                  { value: 'sepia', label: 'Sepia' },
                  { value: 'blue', label: 'Blue' },
                  { value: 'green', label: 'Green' },
                  { value: 'red', label: 'Red' },
                  { value: 'purple', label: 'Purple' },
                  { value: 'cga', label: 'CGA' },
                  { value: 'ega', label: 'EGA' },
                  { value: 'gameboy', label: 'Game Boy' },
                  { value: 'grayscale4', label: 'Grayscale 4' },
                  { value: 'grayscale8', label: 'Grayscale 8' },
                  { value: 'c64', label: 'C64' },
                ]}
                disabled={isProcessing}
              />
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
