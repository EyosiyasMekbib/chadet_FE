import qs from 'qs';

export const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";

export function getStrapiURL(path = "") {
    return `${STRAPI_URL}${path}`;
}

export function getStrapiMedia(url: string | null) {
    if (url == null) {
        return null;
    }

    // Return the full URL if the media is already a full URL
    if (url.startsWith("http") || url.startsWith("//")) {
        return url;
    }

    // Otherwise prepend the Strapi URL
    return `${STRAPI_URL}${url}`;
}

export async function fetchAPI(path: string, urlParamsObject = {}, options = {}) {
    // Merge default and user options
    const mergedOptions = {
        headers: {
            "Content-Type": "application/json",
        },
        cache: 'no-store' as RequestCache, // Disable caching for development
        ...options,
    };

    // Build request URL using qs for proper nested object handling
    const queryString = qs.stringify(urlParamsObject, {
        encodeValuesOnly: true, // prettify URL
    });

    const requestUrl = `${getStrapiURL(`/api${path}`)}${queryString ? `?${queryString}` : ''}`;

    // Trigger API call
    try {
        const response = await fetch(requestUrl, mergedOptions);

        // Handle response
        if (!response.ok) {
            const errorText = await response.text();
            console.error('Strapi API Error:', {
                url: requestUrl,
                status: response.status,
                statusText: response.statusText,
                error: errorText
            });
            throw new Error(`Strapi API error: ${response.status} ${response.statusText}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Fetch error for:', requestUrl, error);
        throw error;
    }
}
