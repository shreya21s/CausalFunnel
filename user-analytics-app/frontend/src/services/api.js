import axios from 'axios';

// Instantiate axios client with local Express API base URL
const API = axios.create({
  baseURL: 'http://localhost:5000/api'
});

/**
 * Fetch all tracked session aggregates
 */
export const getSessions = async () => {
  const response = await API.get('/sessions');
  return response.data;
};

/**
 * Fetch chronological events for a specific session ID
 */
export const getSessionDetails = async (sessionId) => {
  const response = await API.get(`/sessions/${sessionId}`);
  return response.data;
};

/**
 * Fetch click coordinates for a given URL
 */
export const getHeatmapData = async (url) => {
  const response = await API.get(`/heatmap`, {
    params: { url }
  });
  return response.data;
};

/**
 * Fetch all distinct URLs tracked to populate the dropdown selection list
 */
export const getUniqueUrls = async () => {
  const response = await API.get('/heatmap/urls');
  return response.data;
};

export default {
  getSessions,
  getSessionDetails,
  getHeatmapData,
  getUniqueUrls
};
