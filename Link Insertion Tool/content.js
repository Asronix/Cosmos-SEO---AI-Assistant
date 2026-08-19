// Content script - runs on the page
let articleData = null;
let highlightTimeout = null;
let highlightedElements = [];
let previewedElement = null;

// Initialize
function initialize() {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', extractAndStore);
  } else {
    extractAndStore();
  }
  if (document.readyState !== 'complete') {
    window.addEventListener('load', extractAndStore);
  }
}

function extractAndStore() {
  articleData = extractArticle();
  console.log('SEO AI Inserter: Content ready');
}

if (document.readyState === 'complete' || document.readyState === 'interactive') {
  extractAndStore();
} else {
  document.addEventListener('DOMContentLoaded', extractAndStore);
}

// Message listener - FIXED preview handler
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'extractArticle') {
    try {
      const data = extractArticle();
      sendResponse({ success: true, data });
    } catch (error) {
      sendResponse({ success: false, error: error.message });
    }
    return true;
  }
  
  if (request.action === 'replaceParagraph') {
    try {
      replaceParagraph(request.data.index, request.data.text);
      sendResponse({ success: true });
    } catch (error) {
      sendResponse({ success: false, error: error.message });
    }
    return true;
  }
  
  if (request.action === 'highlightParagraph') {
    try {
      highlightParagraph(request.data.index, request.data.highlight);
      sendResponse({ success: true });
    } catch (error) {
      sendResponse({ success: false, error: error.message });
    }
    return true;
  }
  
  if (request.action === 'previewSuggestion') {
    try {
      previewSuggestion(request.data.text, request.data.index);
      sendResponse({ success: true });
    } catch (error) {
      sendResponse({ success: false, error: error.message });
    }
    return true;
  }
  
  if (request.action === 'clearHighlights') {
    try {
      clearHighlights();
      clearPreview();
      sendResponse({ success: true });
    } catch (error) {
      sendResponse({ success: false, error: error.message });
    }
    return true;
  }
  
  if (request.action === 'ping') {
    sendResponse({ success: true, ready: true });
    return true;
  }
  
  return true;
});

function extractArticle() {
  // Try multiple selectors for article content
  let mainContent = document.querySelector('article') || 
                    document.querySelector('main') ||
                    document.querySelector('.entry-content') ||
                    document.querySelector('.post-content') ||
                    document.querySelector('.content') ||
                    document.querySelector('.post') ||
                    document.querySelector('.single-post') ||
                    document.querySelector('.jeg_inner_content') ||
                    document.querySelector('.jeg_main_content') ||
                    document.body;
  
  const headings = [];
  const paragraphs = [];
  let currentHeading = 'Introduction';
  
  // Get all heading elements
  const headingElements = mainContent.querySelectorAll('h1, h2, h3, h4, h5, h6');
  headingElements.forEach(el => {
    const text = el.textContent.trim();
    if (text) {
      const level = parseInt(el.tagName[1]);
      currentHeading = text;
      headings.push({ level, text });
    }
  });
  
  // Get all paragraph elements - MORE INCLUSIVE
  const allElements = mainContent.querySelectorAll('p, li, div:not(.jeg_share):not(.jeg_meta):not(.ads-wrapper)');
  
  allElements.forEach((el) => {
    const tag = el.tagName.toLowerCase();
    let text = el.textContent.trim();
    
    // Skip if empty or too short
    if (!text || text.length < 20) return;
    
    // Skip if it's likely not content (share buttons, meta, ads)
    const parentClasses = el.closest('div')?.className || '';
    if (parentClasses.includes('share') || parentClasses.includes('meta') || parentClasses.includes('ad')) return;
    if (el.closest('.jeg_share') || el.closest('.jeg_meta') || el.closest('.ads-wrapper')) return;
    
    // Clean the text
    text = text.replace(/\s+/g, ' ').trim();
    
    if (tag === 'p' || tag === 'li') {
      paragraphs.push({
        text: text,
        heading: currentHeading,
        index: paragraphs.length,
        element: el
      });
    } else if (tag === 'div' && text.length > 50) {
      // Also capture divs with substantial text that might not be wrapped in p tags
      // Check if it already contains p tags - if so, skip to avoid duplication
      if (!el.querySelector('p')) {
        paragraphs.push({
          text: text,
          heading: currentHeading,
          index: paragraphs.length,
          element: el
        });
      }
    }
  });
  
  // If still no paragraphs, try getting all text blocks from the body
  if (paragraphs.length === 0) {
    const bodyText = document.body.textContent.replace(/\s+/g, ' ').trim();
    // Split by periods into sentences
    const sentences = bodyText.match(/[^.!?]+[.!?]+/g) || [];
    let currentHeading = 'Introduction';
    sentences.forEach((sentence, i) => {
      if (sentence.length > 30) {
        paragraphs.push({
          text: sentence.trim(),
          heading: currentHeading,
          index: i,
          element: null
        });
      }
    });
  }
  
  const title = document.querySelector('h1')?.textContent?.trim() || document.title || 'Article';
  
  console.log(`📄 Extracted ${paragraphs.length} paragraphs from article`);
  console.log(`📄 Sample paragraph: "${paragraphs[0]?.text?.substring(0, 100)}..."`);
  
  return {
    title,
    headings,
    paragraphs: paragraphs.map(p => ({
      text: p.text,
      heading: p.heading,
      index: p.index
    })),
    totalParagraphs: paragraphs.length,
    url: window.location.href
  };
}

function replaceParagraph(index, newText) {
  const allParagraphs = document.querySelectorAll('p');
  let targetElement = null;
  
  if (articleData && articleData.paragraphs[index]) {
    const originalText = articleData.paragraphs[index].text;
    for (const el of allParagraphs) {
      if (el.textContent.trim() === originalText) {
        targetElement = el;
        break;
      }
    }
  }
  
  if (!targetElement && allParagraphs[index]) {
    targetElement = allParagraphs[index];
  }
  
  if (targetElement) {
    targetElement.style.backgroundColor = '#e8f0fe';
    targetElement.style.transition = 'background-color 0.5s';
    targetElement.style.borderLeft = '4px solid #4f8cf7';
    targetElement.style.paddingLeft = '12px';
    
    targetElement.textContent = newText;
    targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    setTimeout(() => {
      targetElement.style.backgroundColor = '';
      targetElement.style.borderLeft = '';
      targetElement.style.paddingLeft = '';
    }, 5000);
    
    return true;
  }
  
  throw new Error('Could not find the target paragraph');
}

function highlightParagraph(index, highlight) {
  clearHighlights();
  
  if (!highlight) return;
  
  const allParagraphs = document.querySelectorAll('p');
  let targetElement = null;
  
  if (articleData && articleData.paragraphs[index]) {
    const originalText = articleData.paragraphs[index].text;
    for (const el of allParagraphs) {
      if (el.textContent.trim() === originalText) {
        targetElement = el;
        break;
      }
    }
  }
  
  if (!targetElement && allParagraphs[index]) {
    targetElement = allParagraphs[index];
  }
  
  if (targetElement) {
    targetElement.style.backgroundColor = '#fffde7';
    targetElement.style.borderLeft = '4px solid #ffd700';
    targetElement.style.paddingLeft = '12px';
    targetElement.style.transition = 'all 0.3s';
    highlightedElements.push(targetElement);
    targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

function previewSuggestion(text, index) {
  clearPreview();
  clearHighlights();
  
  const allParagraphs = document.querySelectorAll('p');
  let bestMatch = null;
  let bestScore = 0;
  
  const cleanText = text.replace(/\s+/g, ' ').trim();
  const textWords = cleanText.split(' ').slice(0, 15);
  const searchPattern = textWords.join(' ');
  
  for (const el of allParagraphs) {
    const elText = el.textContent.replace(/\s+/g, ' ').trim();
    if (elText.includes(searchPattern.substring(0, 80))) {
      bestMatch = el;
      break;
    }
    const similarity = calculateSimilarity(elText, cleanText);
    if (similarity > bestScore) {
      bestScore = similarity;
      bestMatch = el;
    }
  }
  
  if (bestMatch && bestScore > 0.25) {
    if (!bestMatch.dataset.originalHtml) {
      bestMatch.dataset.originalHtml = bestMatch.innerHTML;
    }
    
    bestMatch.style.backgroundColor = '#e6f7e6';
    bestMatch.style.borderLeft = '4px solid #34a853';
    bestMatch.style.paddingLeft = '12px';
    bestMatch.style.transition = 'all 0.3s';
    bestMatch.style.boxShadow = '0 0 0 3px rgba(52, 168, 83, 0.2)';
    bestMatch.style.borderRadius = '4px';
    
    bestMatch.textContent = text;
    
    previewedElement = bestMatch;
    bestMatch.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    if (highlightTimeout) {
      clearTimeout(highlightTimeout);
    }
    highlightTimeout = setTimeout(() => {
      clearPreview();
    }, 8000);
  }
}

function clearPreview() {
  if (previewedElement) {
    if (previewedElement.dataset.originalHtml) {
      previewedElement.innerHTML = previewedElement.dataset.originalHtml;
    } else {
      previewedElement.textContent = previewedElement.textContent;
    }
    previewedElement.style.backgroundColor = '';
    previewedElement.style.borderLeft = '';
    previewedElement.style.paddingLeft = '';
    previewedElement.style.boxShadow = '';
    previewedElement.style.borderRadius = '';
    previewedElement = null;
  }
  
  if (highlightTimeout) {
    clearTimeout(highlightTimeout);
    highlightTimeout = null;
  }
}

function calculateSimilarity(text1, text2) {
  const words1 = new Set(text1.toLowerCase().split(/\s+/));
  const words2 = new Set(text2.toLowerCase().split(/\s+/));
  const intersection = new Set([...words1].filter(x => words2.has(x)));
  const union = new Set([...words1, ...words2]);
  return intersection.size / union.size;
}

function clearHighlights() {
  for (const el of highlightedElements) {
    el.style.backgroundColor = '';
    el.style.borderLeft = '';
    el.style.paddingLeft = '';
    if (el.dataset.originalHtml) {
      el.innerHTML = el.dataset.originalHtml;
    }
  }
  highlightedElements = [];
}

window.__SEO_AI_INSERTER = {
  extractArticle,
  articleData: () => articleData,
  clearHighlights,
  clearPreview
};