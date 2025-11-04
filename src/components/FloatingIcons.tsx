import React, { useEffect, useState } from 'react';
import { Code, Globe, Smartphone, Database, Shield, Zap } from 'lucide-react';

interface FloatingIcon {
  id: number;
  icon: React.ReactNode;
  x: number;
  y: number;
  delay: number;
  size: number;
}

const FloatingIcons: React.FC = () => {
  const [icons, setIcons] = useState<FloatingIcon[]>([]);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only show on desktop and after initial load
    if (window.innerWidth <= 768) {
      return;
    }

    const timer = setTimeout(() => setIsVisible(true), 1000);

    const iconComponents = [
      <Code key="code" className="text-purple-400" />,
      <Globe key="globe" className="text-blue-400" />,
      <Smartphone key="smartphone" className="text-green-400" />,
      <Database key="database" className="text-cyan-400" />,
      <Shield key="shield" className="text-pink-400" />,
      <Zap key="zap" className="text-yellow-400" />
    ];

    const generateIcons = () => {
      const newIcons: FloatingIcon[] = [];
      const maxIcons = 8; // Reduced from original

      for (let i = 0; i < maxIcons; i++) {
        newIcons.push({
          id: i,
          icon: iconComponents[i % iconComponents.length],
          x: Math.random() * 100,
          y: Math.random() * 100,
          delay: Math.random() * 2,
          size: 16 + Math.random() * 8
        });
      }

      setIcons(newIcons);
    };

    generateIcons();

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {icons.map((icon) => (
        <div
          key={icon.id}
          className="absolute animate-float opacity-20"
          style={{
            left: `${icon.x}%`,
            top: `${icon.y}%`,
            animationDelay: `${icon.delay}s`,
            animationDuration: `${3 + Math.random() * 2}s`,
            fontSize: `${icon.size}px`
          }}
        >
          {icon.icon}
        </div>
      ))}
    </div>
  );
};

export default FloatingIcons;