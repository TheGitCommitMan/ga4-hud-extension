// popup.js - updates event count display
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'eventCount') {
    const countDiv = document.getElementById('eventCount');
    if (countDiv) {
      countDiv.textContent = `Events: ${message.count}`;
    }
  }
});
