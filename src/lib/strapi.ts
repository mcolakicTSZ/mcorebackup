const STRAPI_URL = 'http://localhost:1337';

// Helper function to fetch data from Strapi with timeout
const fetchFromStrapi = async (endpoint: string, timeoutMs: number = 5000) => {
  try {
    // Create AbortController for timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

    const response = await fetch(`${STRAPI_URL}/api/${endpoint}?populate=*`, {
      headers: {
        'Content-Type': 'application/json',
      },
      signal: controller.signal,
    });
    
    clearTimeout(timeoutId);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      console.warn(`Request timeout for ${endpoint}`);
      return null;
    }
    console.error(`Error fetching from Strapi (${endpoint}):`, error);
    return null;
  }
};

// Helper functions for fetching content
export const fetchHeroContent = async () => {
  const data = await fetchFromStrapi('hero-content', 3000);
  return data?.data;
};

export const fetchServices = async () => {
  const data = await fetchFromStrapi('service', 3000);
  return data?.data;
};

export const fetchAboutContent = async () => {
  const data = await fetchFromStrapi('about-content', 3000);
  return data?.data;
};

export const fetchContactInfo = async () => {
  const data = await fetchFromStrapi('contact-info', 3000);
  return data?.data;
};