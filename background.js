// Background service worker for Prompt Preparer
// Handles extension icon clicks to toggle visibility

chrome.action.onClicked.addListener((tab) => {
  chrome.tabs.sendMessage(tab.id, { action: 'toggle' }, (response) => {
    // Handle connection errors gracefully
    if (chrome.runtime.lastError) {
      console.log('Could not send message to content script:', chrome.runtime.lastError.message);
      console.log('Content script may not be loaded yet. Try refreshing the page.');
    }
  });
});
