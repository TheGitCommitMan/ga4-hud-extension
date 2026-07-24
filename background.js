// background.js - service worker for MV3
chrome.runtime.onInstalled.addListener(() => {
  // No special setup needed now
});

// Relay messages from content script to popup (if needed)
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'eventCount') {
    // Broadcast to all extension views (e.g., popup)
    chrome.runtime.sendMessage(message);
  }
});
