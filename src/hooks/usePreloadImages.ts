import { useEffect, useState } from 'react';

interface PreloadImageOptions {
  priority?: 'high' | 'low';
  timeout?: number;
}

export const usePreloadImages = (
  imageUrls: string[],
  options: PreloadImageOptions = {}
) => {
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set());
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(true);

  const { priority = 'low', timeout = 10000 } = options;

  useEffect(() => {
    if (!imageUrls.length) {
      setIsLoading(false);
      return;
    }

    let isMounted = true;
    const loaded = new Set<string>();
    const failed = new Set<string>();

    const preloadImage = (url: string): Promise<void> => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        const timeoutId = setTimeout(() => {
          img.src = '';
          reject(new Error(`Image load timeout: ${url}`));
        }, timeout);

        img.onload = () => {
          clearTimeout(timeoutId);
          if (isMounted) {
            loaded.add(url);
            setLoadedImages(new Set(loaded));
          }
          resolve();
        };

        img.onerror = () => {
          clearTimeout(timeoutId);
          if (isMounted) {
            failed.add(url);
            setFailedImages(new Set(failed));
          }
          reject(new Error(`Failed to load image: ${url}`));
        };

        // Set crossOrigin for external images
        if (url.startsWith('http') && !url.includes(window.location.origin)) {
          img.crossOrigin = 'anonymous';
        }

        img.src = url;
      });
    };

    const preloadImages = async () => {
      try {
        if (priority === 'high') {
          // Load all images in parallel for high priority
          await Promise.allSettled(imageUrls.map(preloadImage));
        } else {
          // Load images sequentially for low priority to avoid blocking
          for (const url of imageUrls) {
            try {
              await preloadImage(url);
              // Small delay between loads to prevent blocking
              await new Promise(resolve => setTimeout(resolve, 50));
            } catch (error) {
              console.warn('Failed to preload image:', url, error);
            }
          }
        }
      } catch (error) {
        console.error('Error preloading images:', error);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    preloadImages();

    return () => {
      isMounted = false;
    };
  }, [imageUrls, priority, timeout]);

  return {
    loadedImages: Array.from(loadedImages),
    failedImages: Array.from(failedImages),
    isLoading,
    progress: imageUrls.length > 0 ? (loadedImages.size + failedImages.size) / imageUrls.length : 1
  };
};