// Background service worker - Fixed version
console.log('SEO AI Inserter background loaded');

// Handle installation
chrome.runtime.onInstalled.addListener((details) => {
  console.log('SEO AI Inserter installed:', details.reason);
  
  if (details.reason === 'install') {
    chrome.storage.local.set({
      model: 'gemini-1.5-flash',
      apiProvider: 'gemini',
      history: []
    });
  }
});

// Handle messages
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getApiKey') {
    chrome.storage.local.get(['apiKey', 'apiProvider'], (result) => {
      sendResponse({ 
        apiKey: result.apiKey || '',
        apiProvider: result.apiProvider || 'gemini'
      });
    });
    return true;
  }
  
  if (request.action === 'setApiKey') {
    chrome.storage.local.set({ 
      apiKey: request.apiKey,
      apiProvider: request.apiProvider || 'gemini'
    }, () => {
      sendResponse({ success: true });
    });
    return true;
  }
});

// Keep service worker alive (optional but helps)
chrome.alarms.create('keepAlive', { periodInMinutes: 5 });

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'keepAlive') {
    console.log('Service worker kept alive');
  }
});

// Handle errors gracefully
self.addEventListener('error', function(e) {
  console.log('Background error:', e.message);
});

console.log('SEO AI Inserter background ready');