import React, { useState, useRef, useCallback, useEffect } from "react";

interface ResizableRetroWindowProps {
  title: string;
  children: React.ReactNode;
  onClose?: () => void;
  className?: string;
  active?: boolean;
  headless?: boolean;
  style?: React.CSSProperties;
  minWidth?: number;
  minHeight?: number;
  maxWidth?: number;
  maxHeight?: number;
  onResize?: (width: number, height: number) => void;
  resizable?: boolean;
}

export function ResizableRetroWindow({
  title,
  children,
  onClose,
  className = "",
  active = true,
  headless = false,
  style = {},
  minWidth = 300,
  minHeight = 200,
  maxWidth = window.innerWidth - 20,
  maxHeight = window.innerHeight - 20,
  onResize,
  resizable = true,
}: ResizableRetroWindowProps) {
  const [size, setSize] = useState({
    width: typeof style.width === 'number' ? style.width : parseInt(String(style.width)) || 560,
    height: typeof style.height === 'number' ? style.height : parseInt(String(style.height)) || 400,
  });
  const [isResizing, setIsResizing] = useState(false);
  const [resizeDirection, setResizeDirection] = useState<string>("");
  const windowRef = useRef<HTMLDivElement>(null);
  const startPosRef = useRef({ x: 0, y: 0 });
  const startSizeRef = useRef({ width: 0, height: 0 });
  const animationFrameRef = useRef<number>();

  const handleMouseDown = useCallback((e: React.MouseEvent, direction: string) => {
    e.preventDefault();
    e.stopPropagation();
    
    setIsResizing(true);
    setResizeDirection(direction);
    
    startPosRef.current = { x: e.clientX, y: e.clientY };
    startSizeRef.current = { width: Number(size.width), height: Number(size.height) };
    
    document.body.style.cursor = getResizeCursor(direction);
    document.body.style.userSelect = 'none';
  }, [size]);

  const getResizeCursor = (direction: string): string => {
    switch (direction) {
      case 'se': return 'se-resize';
      case 'sw': return 'sw-resize';
      case 'ne': return 'ne-resize';
      case 'nw': return 'nw-resize';
      case 'n': return 'n-resize';
      case 's': return 's-resize';
      case 'e': return 'e-resize';
      case 'w': return 'w-resize';
      default: return 'default';
    }
  };

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isResizing) return;

    // Cancel any pending animation frame
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    // Use requestAnimationFrame for smooth updates
    animationFrameRef.current = requestAnimationFrame(() => {
      const deltaX = e.clientX - startPosRef.current.x;
      const deltaY = e.clientY - startPosRef.current.y;
      
      let newWidth = startSizeRef.current.width;
      let newHeight = startSizeRef.current.height;

      // Calculate new dimensions based on resize direction
      if (resizeDirection.includes('e')) {
        newWidth = startSizeRef.current.width + deltaX;
      }
      if (resizeDirection.includes('w')) {
        newWidth = startSizeRef.current.width - deltaX;
      }
      if (resizeDirection.includes('s')) {
        newHeight = startSizeRef.current.height + deltaY;
      }
      if (resizeDirection.includes('n')) {
        newHeight = startSizeRef.current.height - deltaY;
      }

      // Apply constraints
      newWidth = Math.max(minWidth, Math.min(maxWidth, newWidth));
      newHeight = Math.max(minHeight, Math.min(maxHeight, newHeight));

      setSize({ width: newWidth, height: newHeight });
      
      if (onResize) {
        onResize(newWidth, newHeight);
      }
    });
  }, [isResizing, resizeDirection, minWidth, minHeight, maxWidth, maxHeight, onResize]);

  const handleMouseUp = useCallback(() => {
    setIsResizing(false);
    setResizeDirection("");
    document.body.style.cursor = 'default';
    document.body.style.userSelect = '';
    
    // Cancel any pending animation frame
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
  }, []);

  useEffect(() => {
    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isResizing, handleMouseMove, handleMouseUp]);

  const resizeHandleStyle: React.CSSProperties = {
    position: 'absolute',
    backgroundColor: 'transparent',
    zIndex: 10,
  };

  if (headless) {
    return (
      <div className={`window headless ${resizable ? 'resizable' : ''} ${className}`} ref={windowRef} style={{ ...style, width: size.width, height: size.height, position: 'relative' }}>
        <article>{children}</article>
        
        {/* Resize handles */}
        {resizable && (
        <div
          style={{
            ...resizeHandleStyle,
            bottom: -2,
            right: -2,
            width: 12,
            height: 12,
            cursor: 'se-resize',
          }}
          onMouseDown={(e) => handleMouseDown(e, 'se')}
        >
          <div style={{
            position: 'absolute',
            bottom: 2,
            right: 2,
            width: 6,
            height: 6,
            background: 'linear-gradient(-45deg, transparent 40%, #888 40%, #888 50%, transparent 50%, transparent 90%, #888 90%)',
          }} />
        </div>
        )}
        
        {resizable && (
        <div
          style={{
            ...resizeHandleStyle,
            bottom: -2,
            left: -2,
            width: 12,
            height: 12,
            cursor: 'sw-resize',
          }}
          onMouseDown={(e) => handleMouseDown(e, 'sw')}
        >
          <div style={{
            position: 'absolute',
            bottom: 2,
            left: 2,
            width: 6,
            height: 6,
            background: 'linear-gradient(45deg, transparent 40%, #888 40%, #888 50%, transparent 50%, transparent 90%, #888 90%)',
          }} />
        </div>
        )}
        
        {resizable && (
        <div
          style={{
            ...resizeHandleStyle,
            top: -2,
            right: -2,
            width: 12,
            height: 12,
            cursor: 'ne-resize',
          }}
          onMouseDown={(e) => handleMouseDown(e, 'ne')}
        >
          <div style={{
            position: 'absolute',
            top: 2,
            right: 2,
            width: 6,
            height: 6,
            background: 'linear-gradient(45deg, transparent 40%, #888 40%, #888 50%, transparent 50%, transparent 90%, #888 90%)',
          }} />
        </div>
        )}
        
        {resizable && (
        <div
          style={{
            ...resizeHandleStyle,
            top: -2,
            left: -2,
            width: 12,
            height: 12,
            cursor: 'nw-resize',
          }}
          onMouseDown={(e) => handleMouseDown(e, 'nw')}
        >
          <div style={{
            position: 'absolute',
            top: 2,
            left: 2,
            width: 6,
            height: 6,
            background: 'linear-gradient(-45deg, transparent 40%, #888 40%, #888 50%, transparent 50%, transparent 90%, #888 90%)',
          }} />
        </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`window ${resizable ? 'resizable' : ''} ${active ? "active" : ""} ${className}`}
      ref={windowRef}
      style={{ 
        ...style, 
        width: size.width, 
        height: size.height, 
        position: 'relative',
        minWidth,
        minHeight,
      }}
    >
      <div className="title-bar">
        <h1 className="title">{title}</h1>
      </div>
      <div className="window-pane" style={{ height: 'calc(100% - 36px)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {children}
      </div>
      
      {/* Corner resize handles */}
      {resizable && (
      <div
        style={{
          ...resizeHandleStyle,
          bottom: -2,
          right: -2,
          width: 12,
          height: 12,
          cursor: 'se-resize',
        }}
        onMouseDown={(e) => handleMouseDown(e, 'se')}
      >
        <div style={{
          position: 'absolute',
          bottom: 1,
          right: 1,
          width: 8,
          height: 8,
          background: 'linear-gradient(-45deg, transparent 0%, transparent 30%, #000 30%, #000 40%, transparent 40%, transparent 60%, #000 60%, #000 70%, transparent 70%)',
        }} />
      </div>
      )}
      
      {resizable && (
      <div
        style={{
          ...resizeHandleStyle,
          bottom: -2,
          left: -2,
          width: 12,
          height: 12,
          cursor: 'sw-resize',
        }}
        onMouseDown={(e) => handleMouseDown(e, 'sw')}
      >
        <div style={{
          position: 'absolute',
          bottom: 1,
          left: 1,
          width: 8,
          height: 8,
          background: 'linear-gradient(45deg, transparent 0%, transparent 30%, #000 30%, #000 40%, transparent 40%, transparent 60%, #000 60%, #000 70%, transparent 70%)',
        }} />
      </div>
      )}
      
      {resizable && (
      <div
        style={{
          ...resizeHandleStyle,
          top: 20,
          right: -2,
          width: 12,
          height: 12,
          cursor: 'ne-resize',
        }}
        onMouseDown={(e) => handleMouseDown(e, 'ne')}
      >
        <div style={{
          position: 'absolute',
          top: 1,
          right: 1,
          width: 8,
          height: 8,
          background: 'linear-gradient(45deg, transparent 0%, transparent 30%, #000 30%, #000 40%, transparent 40%, transparent 60%, #000 60%, #000 70%, transparent 70%)',
        }} />
      </div>
      )}
      
      {resizable && (
      <div
        style={{
          ...resizeHandleStyle,
          top: 20,
          left: -2,
          width: 12,
          height: 12,
          cursor: 'nw-resize',
        }}
        onMouseDown={(e) => handleMouseDown(e, 'nw')}
      >
        <div style={{
          position: 'absolute',
          top: 1,
          left: 1,
          width: 8,
          height: 8,
          background: 'linear-gradient(-45deg, transparent 0%, transparent 30%, #000 30%, #000 40%, transparent 40%, transparent 60%, #000 60%, #000 70%, transparent 70%)',
        }} />
      </div>
      )}
      
      {/* Edge resize handles */}
      {resizable && (
      <div
        style={{
          ...resizeHandleStyle,
          top: 20,
          left: 12,
          right: 12,
          height: 4,
          cursor: 'n-resize',
        }}
        onMouseDown={(e) => handleMouseDown(e, 'n')}
      />
      )}
      
      {resizable && (
      <div
        style={{
          ...resizeHandleStyle,
          bottom: -2,
          left: 12,
          right: 12,
          height: 4,
          cursor: 's-resize',
        }}
        onMouseDown={(e) => handleMouseDown(e, 's')}
      />
      )}
      
      {resizable && (
      <div
        style={{
          ...resizeHandleStyle,
          left: -2,
          top: 32,
          bottom: 12,
          width: 4,
          cursor: 'w-resize',
        }}
        onMouseDown={(e) => handleMouseDown(e, 'w')}
      />
      )}
      
      {resizable && (
      <div
        style={{
          ...resizeHandleStyle,
          right: -2,
          top: 32,
          bottom: 12,
          width: 4,
          cursor: 'e-resize',
        }}
        onMouseDown={(e) => handleMouseDown(e, 'e')}
      />
      )}
    </div>
  );
}