// utils/dataCollection.js

export const getSessionId = () => {
  let sessionId = sessionStorage.getItem('screeningSessionId');
  if (!sessionId) {
    sessionId = `session_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`;
    sessionStorage.setItem('screeningSessionId', sessionId);
  }
  return sessionId;
};

export const collectInteractionData = (data) => ({
  ...data,
  timestamp: data.timestamp || Date.now(),
  sessionId: getSessionId()
});

export const saveGameData = (childId, gameType, data) => {
  const storageKey = `screening_${childId}_${gameType}`;
  try {
    localStorage.setItem(storageKey, JSON.stringify({ data, timestamp: Date.now() }));
  } catch (error) {
    console.warn('Unable to save game data locally:', error);
  }
};

export const loadGameData = (childId, gameType) => {
  const storageKey = `screening_${childId}_${gameType}`;
  try {
    const stored = localStorage.getItem(storageKey);
    return stored ? JSON.parse(stored) : null;
  } catch (error) {
    console.warn('Unable to load game data:', error);
    return null;
  }
};
