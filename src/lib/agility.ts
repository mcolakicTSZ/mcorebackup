import { createClient } from '@agility/content-fetch';

const API_KEY = process.env.VITE_AGILITY_API_KEY || '';
const GUID = process.env.VITE_AGILITY_GUID || '';
const PREVIEW = process.env.VITE_AGILITY_PREVIEW === 'true';

export const agilityClient = createClient({
  guid: GUID,
  apiKey: API_KEY,
  isPreview: PREVIEW
});

export async function fetchContent(contentID: string) {
  try {
    const content = await agilityClient.getContentList({
      referenceName: contentID,
      languageCode: 'en-us'
    });
    return content.items;
  } catch (error) {
    console.error('Error fetching content from Agility CMS:', error);
    return [];
  }
}