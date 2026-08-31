import axios from 'axios';

// Base URL configured via environment variable with fallback
const BASE_URL = import.meta.env.VITE_N8N_BASE_URL || '/n8n/webhook';

// Axios instance configured for n8n endpoints
const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 120000, // 2-minute timeout for AI generation workflows
});

/**
 * Generate a structured video outline from a video title.
 * 
 * @param {string} title - The YouTube video title
 * @returns {Promise<{outline: {video_title: string, modules: Array<{module_number: number, title: string, purpose: string, key_points: string[]}>}}>}
 */
export async function generateOutline(title) {
  const response = await apiClient.post('/generate-outline', {
    title: title.trim(),
  });
  return response.data;
}

/**
 * Generate a complete multi-module script from an approved outline.
 * 
 * @param {string} title - The YouTube video title
 * @param {object} outline - The approved outline object
 * @returns {Promise<{script: {video_title: string, modules: Array<{module_number: number, title: string, script: string}>}}>}
 */
export async function generateScript(title, outline) {
  const response = await apiClient.post('/generate-script', {
    title: title.trim(),
    approved_outline: outline,
  });
  return response.data;
}

/**
 * Export the complete script as a Word-compatible .doc file and trigger automatic download.
 * 
 * @param {string} title - The YouTube video title
 * @param {object} script - The full script object
 * @returns {Promise<boolean>} - True if download initiated successfully
 */
export async function exportScript(title, script) {
  const response = await apiClient.post(
    '/export-script',
    {
      title: title.trim(),
      script: script,
    },
    {
      responseType: 'blob',
    }
  );

  // Create an Object URL from the returned binary blob
  const blob = new Blob([response.data], {
    type: 'application/msword',
  });
  const downloadUrl = window.URL.createObjectURL(blob);

  // Generate safe filename from the video title
  const sanitizedTitle = (title || 'video_script')
    .replace(/[^a-zA-Z0-9\s_-]/g, '')
    .trim()
    .replace(/\s+/g, '_');
  const filename = `${sanitizedTitle || 'video_script'}.doc`;

  // Create temporary link to trigger download
  const link = document.createElement('a');
  link.href = downloadUrl;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();

  // Clean up the DOM element and object URL
  document.body.removeChild(link);
  window.URL.revokeObjectURL(downloadUrl);

  return true;
}
