// services/api.js

// Base API URL from Vite env or fallback to localhost
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

/**
 * Submit raw screening/game data to the backend
 * @param {string} childId - Unique child identifier
 * @param {string} gameType - Type of game/test (e.g., 'stage1', 'dyslexia')
 * @param {object} data - Raw game/test data
 */
export const submitScreeningData = async (childId, gameType, data) => {
  try {
    const response = await fetch(`${API_BASE_URL}/screening`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        childId,
        gameType,
        data,
        timestamp: Date.now()
      })
    });

    if (!response.ok) throw new Error('Failed to submit data');

    return await response.json();
  } catch (error) {
    console.error('API Error [submitScreeningData]:', error);
    throw error;
  }
};

/**
 * Request a risk assessment from the backend
 * @param {string} childId - Unique child identifier
 * @param {object} features - Extracted features from Stage 1 game
 */
export const getRiskAssessment = async (childId, features) => {
  try {
    const response = await fetch(`${API_BASE_URL}/assess`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ childId, features })
    });

    if (!response.ok) throw new Error('Failed to get assessment');

    return await response.json();
  } catch (error) {
    console.error('API Error [getRiskAssessment]:', error);
    throw error;
  }
};

/**
 * Generate and retrieve the full screening report for a child
 * @param {string} childId - Unique child identifier
 */
export const generateReport = async (childId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/report/${childId}`);

    if (!response.ok) throw new Error('Failed to generate report');

    return await response.json();
  } catch (error) {
    console.error('API Error [generateReport]:', error);
    throw error;
  }
};
