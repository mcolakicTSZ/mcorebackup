import React, { useEffect, useState } from 'react';
import { usePreloadImages } from '../hooks/usePreloadImages';

interface ResourcePreloaderProps {
  criticalImages?: string[];
  onComplete?: () => void;
  showProgress?: boolean;
}

const ResourcePreloader: React.FC<ResourcePreloaderProps> = ({
  criticalImages = [],
  onComplete,
  showProgress = false
}) => {
  const [isComplete, setIsComplete] = useState(false);
  const { isLoading, progress } = usePreloadImages(criticalImages, {
    priority: 'high',
    timeout: 5000
  });

  useEffect(() => {
    if (!isLoading && !isComplete) {
      setIsComplete(true);
      onComplete?.();
    }
  }, [isLoading, isComplete, onComplete]);

  if (isComplete) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-cyber z-50 flex items-center justify-center">
      <div className="text-center">
        <div className="relative w-20 h-20 mx-auto mb-6">
          {/* Main loading spinner */}
          <div className="absolute inset-0 border-4 border-purple-500/20 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-transparent border-t-purple-500 rounded-full animate-spin"></div>
          
          {/* Progress ring */}
          <div className="absolute inset-0 border-4 border-transparent border-r-pink-500 rounded-full animate-spin" 
               style={{ animationDuration: '1.5s', animationDirection: 'reverse' }}></div>
        </div>
        
        <h2 className="text-2xl font-bold text-white mb-2">Učitavanje...</h2>
        <p className="text-gray-300 mb-4">Pripremamo vašu web stranicu</p>
        
        {showProgress && (
          <div className="w-64 mx-auto">
            <div className="w-full bg-gray-700 rounded-full h-2 mb-2">
              <div 
                className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress * 100}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-400">{Math.round(progress * 100)}%</p>
          </div>
        )}
        
        {/* Loading dots */}
        <div className="flex justify-center space-x-1 mt-4">
          <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
          <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        </div>
      </div>
    </div>
  );
};

export default ResourcePreloader;

