import React, { useEffect, useState } from 'react';

interface CursorState {
  x: number;
  y: number;
  isClicking: boolean;
  isHovering: boolean;
  isDragging: boolean;
  isLoading: boolean;
}

const CustomCursor: React.FC = () => {
  const [cursor, setCursor] = useState<CursorState>({
    x: 0,
    y: 0,
    isClicking: false,
    isHovering: false,
    isDragging: false,
    isLoading: false,
  });

  const [trails, setTrails] = useState<Array<{ x: number; y: number; id: number }>>([]);

  useEffect(() => {
    let trailId = 0;

    const updateCursor = (e: MouseEvent) => {
      setCursor(prev => ({
        ...prev,
        x: e.clientX,
        y: e.clientY,
      }));

      // Add trail effect
      const newTrail = { x: e.clientX, y: e.clientY, id: trailId++ };
      setTrails(prev => [...prev.slice(-5), newTrail]); // Keep last 5 trails
    };

    const handleMouseDown = () => {
      setCursor(prev => ({ ...prev, isClicking: true }));
    };

    const handleMouseUp = () => {
      setCursor(prev => ({ ...prev, isClicking: false }));
    };

    const handleMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = target.tagName === 'BUTTON' || 
                           target.tagName === 'A' || 
                           target.tagName === 'INPUT' ||
                           target.hasAttribute('role') ||
                           target.closest('button') ||
                           target.closest('a');
      
      setCursor(prev => ({ ...prev, isHovering: !!isInteractive }));
    };

    const handleDragStart = () => {
      setCursor(prev => ({ ...prev, isDragging: true }));
    };

    const handleDragEnd = () => {
      setCursor(prev => ({ ...prev, isDragging: false }));
    };

    // Add event listeners
    document.addEventListener('mousemove', updateCursor);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseover', handleMouseEnter);
    document.addEventListener('dragstart', handleDragStart);
    document.addEventListener('dragend', handleDragEnd);

    // Cleanup
    return () => {
      document.removeEventListener('mousemove', updateCursor);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseover', handleMouseEnter);
      document.removeEventListener('dragstart', handleDragStart);
      document.removeEventListener('dragend', handleDragEnd);
    };
  }, []);

  // Clean up old trails
  useEffect(() => {
    const interval = setInterval(() => {
      setTrails(prev => prev.filter(trail => Date.now() - trail.id < 1000));
    }, 100);

    return () => clearInterval(interval);
  }, []);

  const getCursorClasses = () => {
    const classes = ['custom-cursor'];
    
    if (cursor.isClicking) classes.push('clicking');
    if (cursor.isHovering) classes.push('pulsing');
    if (cursor.isDragging) classes.push('dragging');
    if (cursor.isLoading) classes.push('loading');
    
    return classes.join(' ');
  };

  return (
    <>
      {/* Main cursor */}
      <div
        className={getCursorClasses()}
        style={{
          transform: `translate(${cursor.x - 10}px, ${cursor.y - 10}px)`,
        }}
      />
      
      {/* Cursor dot */}
      <div
        className="cursor-dot"
        style={{
          transform: `translate(${cursor.x - 2}px, ${cursor.y - 2}px)`,
        }}
      />
      
      {/* Trail effect */}
      {trails.map((trail, index) => (
        <div
          key={trail.id}
          className="cursor-trail"
          style={{
            transform: `translate(${trail.x - 3}px, ${trail.y - 3}px)`,
            opacity: 0.6 - (index * 0.1),
            scale: 1 - (index * 0.1),
          }}
        />
      ))}
    </>
  );
};

export default CustomCursor;



