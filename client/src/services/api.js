
const API_BASE_URL = (
  process.env.REACT_APP_API_URL || 'http://localhost:5000'
).replace(/\/+$/, '') + '/api';

/**
 * Common API Request Handler
 */
const apiRequest = async (endpoint, options = {}) => {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, options);

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      errorText || `API request failed with status ${response.status}`
    );
  }

  return response.json();
};

/**
 * Text Translation Service
 */
export const translateDocument = async (
  sourceText,
  targetLanguage,
  sourceLanguage = 'auto'
) => {
  return apiRequest('/translate/document', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      sourceText,
      targetLanguage,
      sourceLanguage
    })
  });
};

/**
 * Video Localization Service
 * Backend accepts a YouTube video URL through JSON.
 */
export const localizeVideo = async (
  videoUrl,
  targetLanguage,
  sourceLanguage
) => {
  return apiRequest('/localize/video', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      videoUrl,
      targetLanguage,
      sourceLanguage
    })
  });
};

/**
 * Audio Localization Service
 * Backend expects multipart/form-data.
 */
export const localizeAudio = async (
  audioFile,
  targetLanguage,
  sourceLanguage = 'auto'
) => {
  const formData = new FormData();

  formData.append('audio', audioFile);
  formData.append('targetLanguage', targetLanguage);
  formData.append('sourceLanguage', sourceLanguage);

  return apiRequest('/localize/audio', {
    method: 'POST',
    body: formData
  });
};

/**
 * Text Summarization Service
 */
export const summarizeText = async (text, detailLevel) => {
  return apiRequest('/summarize', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      text,
      detailLevel
    })
  });
};

/**
 * Language Assistant Service
 */
export const chatWithAssistant = async (message) => {
  return apiRequest('/chat/language-assistant', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      message
    })
  });
};

/**
 * Export All API Services
 */
const apiServices = {
  translateDocument,
  localizeVideo,
  localizeAudio,
  summarizeText,
  chatWithAssistant
};

export default apiServices;