// utils/StorageManager.js

export const StorageManager = {
  // Save results for a specific child
  saveResults: (childId, results) => {
    const key = `results_${childId}`;
    try {
      localStorage.setItem(key, JSON.stringify({
        results,
        timestamp: Date.now()
      }));
      return true;
    } catch (error) {
      console.error('Storage error:', error);
      return false;
    }
  },

  // Retrieve results for a specific child
  getResults: (childId) => {
    const key = `results_${childId}`;
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : null;
    } catch (error) {
      console.error('Retrieval error:', error);
      return null;
    }
  },

  // Clear results for a specific child
  clearResults: (childId) => {
    const key = `results_${childId}`;
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Clear error:', error);
      return false;
    }
  },

  // Get all saved results in localStorage
  getAllResults: () => {
    const results = [];
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key.startsWith('results_')) {
          const data = localStorage.getItem(key);
          results.push(JSON.parse(data));
        }
      }
    } catch (error) {
      console.error('Error fetching all results:', error);
    }
    return results;
  }
};
