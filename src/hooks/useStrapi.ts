import { useState, useEffect } from 'react';
import { fetchHeroContent, fetchServices, fetchAboutContent, fetchContactInfo } from '../lib/strapi';

// Cache for storing fetched data
const cache = new Map();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

// Helper function to get cached data
const getCachedData = (key: string) => {
  const cached = cache.get(key);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data;
  }
  return null;
};

// Helper function to set cached data
const setCachedData = (key: string, data: any) => {
  cache.set(key, { data, timestamp: Date.now() });
};

// Hook for Hero Content
export const useHeroContent = () => {
  const [heroContent, setHeroContent] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadHeroContent = async () => {
      try {
        setLoading(true);
        
        // Check cache first
        const cached = getCachedData('heroContent');
        if (cached) {
          setHeroContent(cached);
          setLoading(false);
          return;
        }

        // Set timeout for API call
        const timeoutPromise = new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Request timeout')), 5000)
        );

        const dataPromise = fetchHeroContent();
        const data = await Promise.race([dataPromise, timeoutPromise]);
        
        if (data) {
          setCachedData('heroContent', data);
          setHeroContent(data);
        } else {
          // Use fallback data if API fails
          setHeroContent({
            attributes: {
              title: 'MI RADIMO',
              subtitle: 'WEB',
              description: 'Profesionalna izrada web stranica u Zagrebu',
              cta_button_text: 'Započnite projekt',
              cta_button_link: '/contact'
            }
          });
        }
      } catch (err) {
        console.error('Error loading hero content:', err);
        setError(err instanceof Error ? err.message : 'Error loading hero content');
        
        // Use fallback data on error
        setHeroContent({
          attributes: {
            title: 'MI RADIMO',
            subtitle: 'WEB',
            description: 'Profesionalna izrada web stranica u Zagrebu',
            cta_button_text: 'Započnite projekt',
            cta_button_link: '/contact'
          }
        });
      } finally {
        setLoading(false);
      }
    };

    loadHeroContent();
  }, []);

  return { heroContent, loading, error };
};

// Hook for Services
export const useServices = () => {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadServices = async () => {
      try {
        setLoading(true);
        
        // Check cache first
        const cached = getCachedData('services');
        if (cached) {
          setServices(cached);
          setLoading(false);
          return;
        }

        // Set timeout for API call
        const timeoutPromise = new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Request timeout')), 5000)
        );

        const dataPromise = fetchServices();
        const data = await Promise.race([dataPromise, timeoutPromise]);
        
        if (data) {
          setCachedData('services', data);
          setServices(data || []);
        } else {
          setServices([]);
        }
      } catch (err) {
        console.error('Error loading services:', err);
        setError(err instanceof Error ? err.message : 'Error loading services');
        setServices([]);
      } finally {
        setLoading(false);
      }
    };

    loadServices();
  }, []);

  return { services, loading, error };
};

// Hook for About Content
export const useAboutContent = () => {
  const [aboutContent, setAboutContent] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadAboutContent = async () => {
      try {
        setLoading(true);
        
        // Check cache first
        const cached = getCachedData('aboutContent');
        if (cached) {
          setAboutContent(cached);
          setLoading(false);
          return;
        }

        // Set timeout for API call
        const timeoutPromise = new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Request timeout')), 5000)
        );

        const dataPromise = fetchAboutContent();
        const data = await Promise.race([dataPromise, timeoutPromise]);
        
        if (data) {
          setCachedData('aboutContent', data);
          setAboutContent(data);
        } else {
          setAboutContent(null);
        }
      } catch (err) {
        console.error('Error loading about content:', err);
        setError(err instanceof Error ? err.message : 'Error loading about content');
        setAboutContent(null);
      } finally {
        setLoading(false);
      }
    };

    loadAboutContent();
  }, []);

  return { aboutContent, loading, error };
};

// Hook for Contact Info
export const useContactInfo = () => {
  const [contactInfo, setContactInfo] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadContactInfo = async () => {
      try {
        setLoading(true);
        
        // Check cache first
        const cached = getCachedData('contactInfo');
        if (cached) {
          setContactInfo(cached);
          setLoading(false);
          return;
        }

        // Set timeout for API call
        const timeoutPromise = new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Request timeout')), 5000)
        );

        const dataPromise = fetchContactInfo();
        const data = await Promise.race([dataPromise, timeoutPromise]);
        
        if (data) {
          setCachedData('contactInfo', data);
          setContactInfo(data);
        } else {
          setContactInfo(null);
        }
      } catch (err) {
        console.error('Error loading contact info:', err);
        setError(err instanceof Error ? err.message : 'Error loading contact info');
        setContactInfo(null);
      } finally {
        setLoading(false);
      }
    };

    loadContactInfo();
  }, []);

  return { contactInfo, loading, error };
};
