import qs from 'qs';
import { PageData, StrapiResponse } from '@/types/strapi';

const API_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL || 'http://localhost:1337';

interface RequestOptions {
  headers?: HeadersInit;
  cache?: RequestCache;
}

async function fetchAPI(path: string, urlParamsObject = {}, options: RequestOptions = {}) {
  try {
    // Merge default and user options
    const mergedOptions = {
      headers: {
        'Content-Type': 'application/json',
      },
      ...options,
    };

    // Build request URL
    const queryString = qs.stringify(urlParamsObject, {
      encodeValuesOnly: true, // prettify URL
    });
    const requestUrl = `${API_URL}/api${path}${
      queryString ? `?${queryString}` : ''
    }`;

    // Trigger API call
    const response = await fetch(requestUrl, mergedOptions);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API call failed:', error);
    throw error;
  }
}

// API methods
export async function getAboutPage(locale = 'en') {
  const data = await fetchAPI('/about-page', {
    populate: '*',
    locale,
  });
  return data.data;
}

export async function getFeatures(locale = 'en') {
  const data = await fetchAPI('/features', {
    populate: '*',
    locale,
  });
  return data.data;
}

export async function getStatistics(locale = 'en') {
  const data = await fetchAPI('/statistics', {
    populate: '*',
    locale,
  });
  return data.data;
}

export async function getCapabilities(locale = 'en') {
  const data = await fetchAPI('/capabilities', {
    populate: '*',
    locale,
  });
  return data.data;
}

export async function getCaseStudies(locale = 'en') {
  const data = await fetchAPI('/case-studies', {
    populate: '*',
    locale,
  });
  return data.data;
}

export async function getIndustries(locale = 'en') {
  const data = await fetchAPI('/industries', {
    populate: '*',
    locale,
  });
  return data.data;
}

export async function getGlobalSettings(locale = 'en') {
  const data = await fetchAPI('/global-setting', {
    populate: '*',
    locale,
  });
  return data.data;
}

// Helper function to get image URL
export function getStrapiMediaURL(url: string | null): string {
  if (!url) return '';
  
  // Return API URL if url is relative
  if (url.startsWith('/')) {
    return `${API_URL}${url}`;
  }
  
  return url;
}

export async function getPageBySlug(slug: string): Promise<PageData | null> {
  try {
    const params = {
      filters: { slug: { $eq: slug } },
      populate: {
        seo: true,
        sections: {
          populate: '*'
        }
      }
    };

    const response: StrapiResponse<PageData[]> = await fetchAPI('/pages', params);

    console.log('Page data:', response);
    return response.data[0] || null;
  } catch (error) {
    console.error(`Error fetching page with slug "${slug}":`, error);
    return null;
  }
}
export { fetchAPI, API_URL };
