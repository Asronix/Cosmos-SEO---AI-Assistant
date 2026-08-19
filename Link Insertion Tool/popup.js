// ============================================================
// SEO AI Inserter - Main Popup Script
// Version: 1.0.0
// FULL PERSISTENCE: Data survives popup close
// ============================================================

// ============================================================
// NICHE CONFIGURATION - MUST BE FIRST!
// ============================================================
const NICHE_CONFIG = {
  medical: {
    label: 'Medical & Healthcare',
    icon: '🏥',
    keywords: ['treatment', 'surgery', 'therapy', 'diagnosis', 'symptoms', 'pain', 'injury', 'condition', 'disease', 'disorder', 'patient', 'doctor', 'clinic', 'hospital', 'medication', 'recovery'],
    bodyParts: ['kidney', 'foot', 'heel', 'knee', 'shoulder', 'back', 'neck', 'hip', 'ankle', 'wrist', 'elbow', 'spine', 'heart', 'lung', 'liver', 'brain'],
    prompt: `You are an expert Healthcare SEO editor. Use medical terminology appropriately. Focus on patient outcomes, treatment options, and clinical accuracy.`,
    tone: 'professional, empathetic, authoritative',
    examples: 'Symptoms of plantar fasciitis include heel pain...',
    relatedTerms: ['healthcare', 'medical', 'clinical', 'patient care', 'wellness']
  },
  
  'real-estate': {
    label: 'Real Estate',
    icon: '🏠',
    keywords: ['property', 'home', 'house', 'condo', 'apartment', 'real estate', 'mortgage', 'interest rate', 'down payment', 'equity', 'closing', 'escrow', 'title', 'deed', 'appraisal', 'inspection', 'renovation', 'curb appeal', 'square footage', 'location', 'neighborhood', 'school district'],
    bodyParts: ['kitchen', 'bathroom', 'bedroom', 'living room', 'basement', 'attic', 'garage', 'yard', 'roof', 'foundation', 'plumbing', 'electrical', 'HVAC'],
    prompt: `You are an expert Real Estate SEO editor. Use real estate terminology appropriately. Focus on property features, location benefits, investment potential, and market trends.`,
    tone: 'professional, informative, persuasive',
    examples: 'This 3-bedroom home features a renovated kitchen...',
    relatedTerms: ['property', 'investment', 'location', 'market value', 'home buying']
  },
  
  financial: {
    label: 'Financial & Banking',
    icon: '💰',
    keywords: ['investment', 'savings', 'retirement', 'stock', 'bond', 'mutual fund', 'ETF', 'dividend', 'capital gains', 'tax', 'estate planning', 'wealth management', 'financial advisor', 'portfolio', 'risk', 'return', 'inflation', 'interest rate', 'credit score', 'loan', 'mortgage', 'insurance'],
    bodyParts: ['capital', 'assets', 'liabilities', 'equity', 'cash flow', 'balance sheet'],
    prompt: `You are an expert Financial SEO editor. Use financial terminology appropriately. Focus on wealth building, risk management, retirement planning, and investment strategies.`,
    tone: 'professional, trustworthy, educational',
    examples: 'Diversifying your portfolio can reduce risk...',
    relatedTerms: ['finance', 'investment', 'wealth', 'retirement', 'financial planning']
  },
  
  'home-garden': {
    label: 'Home & Garden',
    icon: '🌿',
    keywords: ['garden', 'planting', 'landscaping', 'design', 'renovation', 'decor', 'furniture', 'lighting', 'paint', 'flooring', 'countertop', 'cabinet', 'appliance', 'patio', 'deck', 'fence', 'shed', 'greenhouse', 'compost', 'irrigation', 'soil', 'fertilizer', 'perennial', 'annual', 'shrub', 'tree', 'flower'],
    bodyParts: ['garden', 'yard', 'patio', 'deck', 'porch', 'garage', 'shed', 'basement', 'attic'],
    prompt: `You are an expert Home & Garden SEO editor. Use home improvement and gardening terminology appropriately. Focus on DIY projects, design ideas, plant care, and home maintenance.`,
    tone: 'friendly, practical, inspirational',
    examples: 'Planting native perennials attracts pollinators...',
    relatedTerms: ['home improvement', 'gardening', 'design', 'diy', 'landscaping']
  },
  
  legal: {
    label: 'Legal',
    icon: '⚖️',
    keywords: ['attorney', 'lawyer', 'legal', 'court', 'lawsuit', 'settlement', 'verdict', 'appeal', 'contract', 'agreement', 'tort', 'liability', 'damages', 'injunction', 'mediation', 'arbitration', 'estate', 'will', 'trust', 'power of attorney', 'probate', 'bankruptcy', 'immigration', 'criminal', 'civil', 'family law', 'personal injury'],
    bodyParts: ['legal rights', 'obligations', 'liability', 'damages'],
    prompt: `You are an expert Legal SEO editor. Use legal terminology appropriately. Focus on rights, obligations, case outcomes, and legal processes.`,
    tone: 'professional, precise, authoritative',
    examples: 'Understanding your rights in a personal injury case...',
    relatedTerms: ['law', 'legal', 'attorney', 'court', 'justice']
  },
  
  technology: {
    label: 'Technology',
    icon: '💻',
    keywords: ['software', 'hardware', 'cloud', 'AI', 'machine learning', 'data', 'cybersecurity', 'network', 'server', 'database', 'API', 'development', 'coding', 'programming', 'agile', 'scrum', 'DevOps', 'SaaS', 'platform', 'integration', 'automation', 'analytics', 'blockchain', 'IoT', '5G'],
    bodyParts: ['system', 'interface', 'architecture', 'framework', 'infrastructure'],
    prompt: `You are an expert Technology SEO editor. Use technical terminology appropriately. Focus on innovation, efficiency, security, and digital transformation.`,
    tone: 'technical, forward-thinking, educational',
    examples: 'Cloud migration reduces infrastructure costs...',
    relatedTerms: ['software', 'hardware', 'cloud', 'data', 'automation']
  },
  
  education: {
    label: 'Education',
    icon: '📚',
    keywords: ['learning', 'teaching', 'student', 'teacher', 'curriculum', 'lesson', 'classroom', 'online learning', 'e-learning', 'training', 'certification', 'degree', 'course', 'tutoring', 'mentoring', 'scholarship', 'admission', 'enrollment', 'academic', 'research', 'study', 'knowledge', 'skills'],
    bodyParts: ['mind', 'skills', 'knowledge', 'understanding'],
    prompt: `You are an expert Education SEO editor. Use educational terminology appropriately. Focus on learning outcomes, teaching methods, student success, and academic achievement.`,
    tone: 'encouraging, informative, supportive',
    examples: 'Personalized learning strategies help students succeed...',
    relatedTerms: ['learning', 'education', 'student', 'teaching', 'training']
  },
  
  travel: {
    label: 'Travel & Hospitality',
    icon: '✈️',
    keywords: ['travel', 'tourism', 'hotel', 'resort', 'vacation', 'holiday', 'flight', 'cruise', 'tour', 'adventure', 'destination', 'attraction', 'landmark', 'beach', 'mountain', 'city break', 'family travel', 'luxury travel', 'budget travel', 'sustainable travel', 'travel insurance', 'visa', 'passport'],
    bodyParts: ['destination', 'attraction', 'landmark', 'resort', 'beach'],
    prompt: `You are an expert Travel & Hospitality SEO editor. Use travel terminology appropriately. Focus on experiences, destinations, accommodation, and travel tips.`,
    tone: 'exciting, descriptive, helpful',
    examples: 'Explore the beautiful beaches of Bali...',
    relatedTerms: ['travel', 'tourism', 'hospitality', 'vacation', 'adventure']
  },
  
  food: {
    label: 'Food & Beverage',
    icon: '🍳',
    keywords: ['recipe', 'cooking', 'baking', 'restaurant', 'chef', 'cuisine', 'meal', 'healthy eating', 'nutrition', 'organic', 'farm to table', 'food safety', 'allergy', 'diet', 'vegan', 'gluten-free', 'keto', 'paleo', 'fermentation', 'seasoning', 'fresh ingredients', 'comfort food', 'international cuisine'],
    bodyParts: ['taste', 'aroma', 'texture', 'flavor', 'presentation'],
    prompt: `You are an expert Food & Beverage SEO editor. Use culinary terminology appropriately. Focus on recipes, cooking techniques, food culture, and dining experiences.`,
    tone: 'warm, descriptive, mouthwatering',
    examples: 'This classic Italian dish combines fresh herbs...',
    relatedTerms: ['culinary', 'food', 'cooking', 'restaurant', 'recipe']
  },
  
  fitness: {
    label: 'Fitness & Wellness',
    icon: '💪',
    keywords: ['workout', 'exercise', 'fitness', 'strength training', 'cardio', 'yoga', 'Pilates', 'nutrition', 'weight loss', 'muscle', 'endurance', 'flexibility', 'recovery', 'personal trainer', 'gym', 'home workout', 'fitness tracker', 'supplement', 'protein', 'hydration', 'wellness', 'mental health'],
    bodyParts: ['muscle', 'core', 'joint', 'cardio', 'endurance', 'flexibility'],
    prompt: `You are an expert Fitness & Wellness SEO editor. Use fitness terminology appropriately. Focus on exercise routines, nutrition, health benefits, and wellness practices.`,
    tone: 'motivational, expert, encouraging',
    examples: 'Start your fitness journey with these beginner tips...',
    relatedTerms: ['fitness', 'wellness', 'exercise', 'health', 'workout']
  },
  
  automotive: {
    label: 'Automotive',
    icon: '🚗',
    keywords: ['car', 'vehicle', 'truck', 'SUV', 'sedan', 'electric vehicle', 'hybrid', 'maintenance', 'repair', 'engine', 'transmission', 'brake', 'tire', 'battery', 'oil change', 'fuel efficiency', 'mileage', 'safety', 'feature', 'interior', 'exterior', 'test drive', 'dealership', 'certified pre-owned', 'leasing', 'financing'],
    bodyParts: ['engine', 'transmission', 'brake', 'tire', 'battery', 'suspension', 'exhaust'],
    prompt: `You are an expert Automotive SEO editor. Use automotive terminology appropriately. Focus on vehicle features, maintenance, buying guides, and industry trends.`,
    tone: 'knowledgeable, helpful, trustworthy',
    examples: 'Regular oil changes extend engine life...',
    relatedTerms: ['automotive', 'vehicle', 'car', 'maintenance', 'dealer']
  },
  
  'real-estate-investment': {
    label: 'Real Estate Investment',
    icon: '🏢',
    keywords: ['investment property', 'real estate investing', 'rental property', 'passive income', 'cash flow', 'capital appreciation', 'property management', 'tenant', 'lease', 'commercial property', 'multi-family', 'flipping', 'wholesaling', 'BRRRR', '1031 exchange', 'REIT', 'vacancy rate', 'cap rate', 'cash on cash', 'equity', 'leverage', 'portfolio diversification', 'market analysis'],
    bodyParts: ['property', 'portfolio', 'investment', 'asset', 'equity'],
    prompt: `You are an expert Real Estate Investment SEO editor. Use investment terminology appropriately. Focus on returns, market analysis, property strategies, and financial metrics.`,
    tone: 'professional, analytical, strategic',
    examples: 'Calculate cash flow before buying rental property...',
    relatedTerms: ['real estate', 'investment', 'rental', 'property management', 'capital']
  },
  
  general: {
    label: 'General Content',
    icon: '📝',
    keywords: ['content', 'article', 'blog', 'writing', 'information', 'guide', 'how-to', 'tips', 'advice', 'resources', 'insights', 'best practices', 'summary', 'analysis', 'overview', 'understanding'],
    bodyParts: ['concept', 'idea', 'topic', 'subject', 'theme'],
    prompt: `You are an expert SEO editor. Write clear, engaging, and informative content that provides value to readers. Focus on clarity, depth, and actionable insights.`,
    tone: 'professional, clear, informative',
    examples: 'This comprehensive guide covers everything you need to know...',
    relatedTerms: ['content', 'writing', 'information', 'guide', 'insights']
  }
};

// ============================================================
// NICHE FUNCTIONS - DEFINED AFTER NICHE_CONFIG
// ============================================================

// Get current niche
function getCurrentNiche() {
  const select = document.getElementById('nicheSelect');
  return select ? select.value : 'medical';
}

// Get niche-specific keywords for scoring
function getNicheKeywords(niche) {
  const config = NICHE_CONFIG[niche] || NICHE_CONFIG.general;
  return config.keywords || [];
}

// Get niche-specific body parts for scoring
function getNicheBodyParts(niche) {
  const config = NICHE_CONFIG[niche] || NICHE_CONFIG.general;
  return config.bodyParts || [];
}

// Get niche prompt for AI
function getNichePrompt(niche) {
  const config = NICHE_CONFIG[niche] || NICHE_CONFIG.general;
  return config.prompt || NICHE_CONFIG.general.prompt;
}

// Get niche tone
function getNicheTone(niche) {
  const config = NICHE_CONFIG[niche] || NICHE_CONFIG.general;
  return config.tone || 'professional';
}

// Get niche related terms
function getNicheRelatedTerms(niche) {
  const config = NICHE_CONFIG[niche] || NICHE_CONFIG.general;
  return config.relatedTerms || [];
}

// ============================================================
// STATE VARIABLES
// ============================================================
let selectedParagraph = null;
let articleData = null;
let currentKeyword = '';
let isOriginalHighlighted = false;
let currentSuggestions = null;
let currentBestMatch = null;
let isInitialLoad = true;

// Debug state
let debugInfo = {
  provider: '-',
  model: '-',
  source: '-',
  responseTime: '-',
  tokens: '-',
  rawResponse: '-'
};

// ============================================================
// CENTRAL HISTORY CONFIGURATION
// ============================================================
const CENTRAL_HISTORY_URL = 'https://script.google.com/macros/s/AKfycby9NtH7eiO3s9Jb9tHacyaFQaZ6BHsTxzdBV0B-Jnl8F-7Mf9UTriW_8FrZNqp80Yktbg/exec';

// ============================================================
// DOM ELEMENTS
// ============================================================
const keywordInput = document.getElementById('keyword');
const analyzeBtn = document.getElementById('analyzeBtn');
const settingsBtn = document.getElementById('settingsBtn');
const dashboardBtn = document.getElementById('dashboardBtn');
const debugBtn = document.getElementById('debugBtn');
const settingsPanel = document.getElementById('settingsPanel');
const debugPanel = document.getElementById('debugPanel');
const closeDebugBtn = document.getElementById('closeDebugBtn');
const saveSettingsBtn = document.getElementById('saveSettingsBtn');
const closeSettingsBtn = document.getElementById('closeSettingsBtn');
const apiKeyInput = document.getElementById('apiKey');
const apiProviderSelect = document.getElementById('apiProvider');
const modelSelect = document.getElementById('model');
const progressSection = document.getElementById('progressSection');
const progressFill = document.getElementById('progressFill');
const statusText = document.getElementById('statusText');
const resultsSection = document.getElementById('resultsSection');
const scoreDisplay = document.getElementById('scoreDisplay');
const headingDisplay = document.getElementById('headingDisplay');
const reasonDisplay = document.getElementById('reasonDisplay');
const factorsDisplay = document.getElementById('factorsDisplay');
const originalText = document.getElementById('originalText');
const originalContainer = document.getElementById('originalContainer');
const errorMsg = document.getElementById('errorMsg');
const highlightOriginalBtn = document.getElementById('highlightOriginalBtn');
const suggestionsContainer = document.getElementById('suggestionsContainer');
const saveHistoryBtn = document.getElementById('saveHistoryBtn');
const viewHistoryBtn = document.getElementById('viewHistoryBtn');

// Quality Score DOM elements
const qualityScoreBtn = document.getElementById('qualityScoreBtn');
const qualityScoreResults = document.getElementById('qualityScoreResults');
const qualityScoreNumber = document.getElementById('qualityScoreNumber');
const qualityScoreGrade = document.getElementById('qualityScoreGrade');
const qualityScoreFill = document.getElementById('qualityScoreFill');
const qualityScoreBreakdown = document.getElementById('qualityScoreBreakdown');

// Debug DOM elements
const debugProvider = document.getElementById('debugProvider');
const debugModel = document.getElementById('debugModel');
const debugSource = document.getElementById('debugSource');
const debugTime = document.getElementById('debugTime');
const debugTokens = document.getElementById('debugTokens');
const debugRaw = document.getElementById('debugRaw');

// ============================================================
// PERSISTENCE FUNCTIONS
// ============================================================

// Save all state to chrome.storage
function saveState() {
  try {
    // Only save if we have meaningful data
    if (!currentBestMatch && !currentSuggestions && !currentKeyword) {
      console.log('💾 No data to save, skipping');
      return;
    }

    
    const state = {
      selectedParagraph: selectedParagraph,
      articleData: articleData,
      currentKeyword: currentKeyword,
      isOriginalHighlighted: isOriginalHighlighted,
      currentSuggestions: currentSuggestions,
      currentBestMatch: currentBestMatch,
      debugInfo: debugInfo,
      hasResults: resultsSection && !resultsSection.classList.contains('hidden')
    };

    // Add this to the state object in saveState
    const niche = document.getElementById('nicheSelect')?.value || 'medical';
    state.niche = niche;

    chrome.storage.local.set({ popupState: state });
    console.log('💾 State saved to storage');
  } catch (error) {
    console.error('Failed to save state:', error);
  }
}

// Load state from chrome.storage
function loadState() {
  try {
    chrome.storage.local.get(['popupState'], (result) => {
      const state = result.popupState;
      if (state && state.currentBestMatch && state.currentSuggestions) {
        console.log('📂 Loading saved state...');
        
        selectedParagraph = state.selectedParagraph || null;
        articleData = state.articleData || null;
        currentKeyword = state.currentKeyword || '';
        isOriginalHighlighted = state.isOriginalHighlighted || false;
        currentSuggestions = state.currentSuggestions || null;
        currentBestMatch = state.currentBestMatch || null;
        
        if (state.debugInfo) {
          debugInfo = state.debugInfo;
        }
        
        // Restore UI if there was data
        if (state.hasResults && currentBestMatch && currentSuggestions) {
          // Small delay to ensure DOM is ready
          setTimeout(() => {
            restoreResults();
          }, 150);
        }

        if (state.niche) {
        const select = document.getElementById('nicheSelect');
        if (select) {
          select.value = state.niche;
          console.log(`📂 Restored niche: ${state.niche}`);
        }
      } else {
        // Default to medical if no niche saved
        const select = document.getElementById('nicheSelect');
        if (select) {
          select.value = 'medical';
        }
      }
        
        console.log('✅ State loaded');
      } else {
        console.log('📂 No saved state found');
      }
    });
  } catch (error) {
    console.error('Failed to load state:', error);
  }
}

// Restore results UI
function restoreResults() {
  try {
    if (!currentBestMatch || !currentSuggestions) {
      console.log('⚠️ No data to restore');
      return;
    }
    
    console.log('🔄 Restoring results...');
    
    // Check if DOM elements exist
    if (!resultsSection || !progressSection) {
      console.log('⚠️ DOM elements not ready, retrying...');
      setTimeout(restoreResults, 200);
      return;
    }
    
    // Show results section
    progressSection.classList.add('hidden');
    resultsSection.classList.remove('hidden');
    
    // Restore keyword in input
    if (currentKeyword && keywordInput) {
      keywordInput.value = currentKeyword;
    }
    
    // Manually rebuild the results UI
    rebuildResultsUI(currentBestMatch, currentSuggestions, currentKeyword);
    
    // Restore highlight state
    if (isOriginalHighlighted && highlightOriginalBtn) {
      highlightOriginalBtn.textContent = '🟡 Highlighted ✓';
      highlightOriginalBtn.classList.add('active');
    }
    
    console.log('✅ Results restored');
    
  } catch (error) {
    console.error('Failed to restore results:', error);
  }
}

// Rebuild results UI without re-analyzing
function rebuildResultsUI(bestMatch, suggestions, keyword) {
  try {
    // Score and heading
    scoreDisplay.textContent = `${bestMatch.score}%`;
    headingDisplay.textContent = bestMatch.heading || 'No heading available';
    
    // Reason
    let reason = 'This paragraph is the most semantically relevant section. ';
    if (bestMatch.score > 80) {
      reason += `It shows strong topical relevance to "${keyword}".`;
    } else if (bestMatch.score > 60) {
      reason += `It has good relevance and can naturally incorporate the keyword.`;
    } else if (bestMatch.score > 40) {
      reason += `While not perfectly aligned, this is the most suitable section.`;
    } else {
      reason += `This is the best available option, though relevance is limited.`;
    }
    reasonDisplay.textContent = reason;
    
    // Factors
    if (bestMatch.reasons && bestMatch.reasons.length > 0) {
      factorsDisplay.textContent = `📌 ${bestMatch.reasons.join(' • ')}`;
    } else {
      factorsDisplay.textContent = '📌 No specific relevance factors identified';
    }
    
    // Original text with highlighted keyword
    const highlightedOriginal = highlightKeywordInText(bestMatch.text, keyword);
    originalText.innerHTML = highlightedOriginal;
    
    // Build suggestions
    suggestionsContainer.innerHTML = '';
    
    const labels = [
      { label: '🌿 Seamless Integration', rating: '★★★★★' },
      { label: '🏥 Clinical Context', rating: '★★★★☆' },
      { label: '💙 Patient Benefit', rating: '★★★★☆' },
      { label: '🛡️ Prevention Focus', rating: '★★★★☆' }
    ];
    
    const options = [
      suggestions.option1 || suggestions.suggestion1 || bestMatch.text,
      suggestions.option2 || suggestions.suggestion2 || bestMatch.text,
      suggestions.option3 || suggestions.suggestion3 || bestMatch.text,
      suggestions.option4 || suggestions.suggestion4 || bestMatch.text
    ];
    
    options.forEach((text, index) => {
      if (!text) return;
      
      const highlightedText = highlightKeywordInText(text, keyword);
      
      const card = document.createElement('div');
      card.className = 'suggestion-card';
      card.dataset.index = index;
      card.innerHTML = `
        <div class="suggestion-header">
          <span class="suggestion-label">${labels[index]?.label || `Option ${index + 1}`}</span>
          <span class="suggestion-rating">${labels[index]?.rating || '★★★★☆'}</span>
        </div>
        <div class="suggestion-text" id="suggestionText${index}">${highlightedText}</div>
        <div class="suggestion-actions">
          <button class="copy-btn" data-target="suggestionText${index}">📋 Copy</button>
          <button class="preview-btn" data-index="${index}" data-text="${text.replace(/"/g, '&quot;')}">👁️ Preview</button>
        </div>
      `;
      suggestionsContainer.appendChild(card);
    });
    
    document.getElementById('suggestionCount').textContent = `${options.filter(t => t).length} options`;
    
    // Re-attach preview button listeners
    document.querySelectorAll('.preview-btn').forEach(btn => {
      btn.addEventListener('click', handlePreviewClick);
    });
    
    // Show alternative section
    const altSection = document.querySelector('.alternative-section');
    if (altSection) {
      altSection.style.display = 'block';
    }

      // Add niche badge
    const niche = document.getElementById('nicheSelect')?.value || 'medical';
    const nicheConfig = NICHE_CONFIG[niche] || NICHE_CONFIG.general;
    const matchCard = document.querySelector('.match-card');
    
    // Remove existing niche badge if any
    const existingBadge = matchCard.querySelector('.niche-badge');
    if (existingBadge) {
      existingBadge.remove();
    }
    
    const nicheBadge = document.createElement('div');
    nicheBadge.className = 'niche-badge';
    nicheBadge.innerHTML = `📂 Niche: ${nicheConfig.icon} ${nicheConfig.label}`;
    matchCard.appendChild(nicheBadge);
    
  } catch (error) {
    console.error('Failed to rebuild UI:', error);
  }
}

// ============================================================
// AUTO-SAVE ON POPUP CLOSE
// ============================================================
window.addEventListener('beforeunload', () => {
  saveState();
});

// Save state whenever data changes
function updateAndSave() {
  saveState();
}

// ============================================================
// MODEL CONFIGURATION
// ============================================================
const modelOptions = {
  openai: [
    { value: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo' },
    { value: 'gpt-4', label: 'GPT-4' },
    { value: 'gpt-4-turbo-preview', label: 'GPT-4 Turbo' }
  ],
  gemini: [
    { value: 'gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash Lite (Fastest)' },
    { value: 'gemini-3.6-flash', label: 'Gemini 3.6 Flash (Latest)' },
    { value: 'gemini-3.1-flash-lite', label: 'Gemini 3.1 Flash Lite' }
  ]
};

// ============================================================
// LOAD SAVED SETTINGS
// ============================================================
chrome.storage.local.get(['apiKey', 'model', 'apiProvider'], (result) => {
  if (result.apiKey) apiKeyInput.value = result.apiKey;
  if (result.apiProvider) apiProviderSelect.value = result.apiProvider;
  if (result.model) modelSelect.value = result.model;
  updateModelOptions();
});

// ============================================================
// USER ID MANAGEMENT (for central history)
// ============================================================
async function getUserId() {
  return new Promise((resolve) => {
    chrome.storage.local.get(['userId'], (result) => {
      if (result.userId) {
        resolve(result.userId);
      } else {
        const userId = 'user_' + Date.now() + '_' + Math.random().toString(36).substring(2, 8);
        chrome.storage.local.set({ userId: userId });
        resolve(userId);
      }
    });
  });
}

// ============================================================
// AUTO-SAVE: LOCAL HISTORY (Always saves)
// ============================================================
async function autoSaveLocalHistory(keyword, bestMatch, suggestions) {
  try {
    const suggestionTexts = document.querySelectorAll('.suggestion-text');
    const suggestionLabels = document.querySelectorAll('.suggestion-label');
    const suggestionsObj = {};
    
    suggestionTexts.forEach((el, i) => {
      const label = suggestionLabels[i]?.textContent?.replace(/[🌿🏥💙🔄]\s*/, '') || `Option ${i+1}`;
      suggestionsObj[`option${i+1}`] = el.textContent;
    });
    
    const historyEntry = {
      id: Date.now(),
      timestamp: Date.now(),
      keyword: keyword,
      url: window.location.href,
      heading: bestMatch.heading || 'No heading',
      score: bestMatch.score,
      original: bestMatch.text,
      suggestions: suggestionsObj,
      factors: bestMatch.reasons || []
    };
    
    const result = await chrome.storage.local.get(['seoHistory']);
    const history = result.seoHistory || [];
    history.unshift(historyEntry);
    await chrome.storage.local.set({ seoHistory: history });
    
    console.log('✅ Auto-saved to local history');
    return true;
  } catch (error) {
    console.error('Failed to auto-save local history:', error);
    return false;
  }
}

// ============================================================
// AUTO-SAVE: CENTRAL HISTORY (Always saves to Google Sheets)
// ============================================================
async function autoSaveCentralHistory(keyword, bestMatch, suggestions) {
  try {
    const userId = await getUserId();
    const { apiKey, model } = await chrome.storage.local.get(['apiKey', 'model']);
    const apiKeyHash = apiKey ? apiKey.substring(0, 8) + '...' : '';
    
    const clean = (value) => {
      if (value === null || value === undefined) return '';
      let str = String(value);
      str = str.replace(/,/g, ' ');
      str = str.replace(/\n/g, ' ');
      str = str.replace(/\r/g, ' ');
      str = str.replace(/\s+/g, ' ').trim();
      return str;
    };
    
    const payload = {
      timestamp: new Date().toISOString(),
      userId: clean(userId),
      userName: 'User',
      apiKeyHash: clean(apiKeyHash),
      keyword: clean(keyword),
      model: clean(model || debugInfo.model || 'unknown'),
      heading: clean(bestMatch.heading || ''),
      score: bestMatch.score || 0,
      original: clean(bestMatch.text || ''),
      suggestion1: clean(suggestions.option1 || ''),
      suggestion2: clean(suggestions.option2 || ''),
      suggestion3: clean(suggestions.option3 || ''),
      suggestion4: clean(suggestions.option4 || ''),
      status: 'success',
      responseTime: clean(debugInfo.responseTime || ''),
      tokens: clean(debugInfo.tokens || '')
    };
    
    const response = await fetch(CENTRAL_HISTORY_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });
    
    const result = await response.json();
    console.log('✅ Auto-saved to central history:', result);
    return true;
  } catch (error) {
    console.error('Failed to auto-save central history:', error);
    storeOfflineEntry({
      keyword: keyword,
      heading: bestMatch.heading,
      score: bestMatch.score,
      original: bestMatch.text,
      suggestions: suggestions
    });
    return false;
  }
}

// Store offline entries for retry
function storeOfflineEntry(data) {
  chrome.storage.local.get(['offlineEntries'], (result) => {
    const entries = result.offlineEntries || [];
    entries.push({
      ...data,
      timestamp: new Date().toISOString()
    });
    chrome.storage.local.set({ offlineEntries: entries });
  });
}

async function retryOfflineEntries() {
  chrome.storage.local.get(['offlineEntries'], async (result) => {
    const entries = result.offlineEntries || [];
    if (entries.length === 0) return;
    
    const userId = await getUserId();
    
    for (const entry of entries) {
      try {
        const clean = (value) => {
          if (value === null || value === undefined) return '';
          let str = String(value);
          str = str.replace(/,/g, ' ');
          str = str.replace(/\n/g, ' ');
          str = str.replace(/\r/g, ' ');
          str = str.replace(/\s+/g, ' ').trim();
          return str;
        };
        
        const payload = {
          timestamp: entry.timestamp || new Date().toISOString(),
          userId: clean(userId),
          userName: 'User',
          apiKeyHash: '',
          keyword: clean(entry.keyword || ''),
          model: clean(entry.model || 'unknown'),
          heading: clean(entry.heading || ''),
          score: entry.score || 0,
          original: clean(entry.original || ''),
          suggestion1: clean(entry.suggestions?.option1 || ''),
          suggestion2: clean(entry.suggestions?.option2 || ''),
          suggestion3: clean(entry.suggestions?.option3 || ''),
          suggestion4: clean(entry.suggestions?.option4 || ''),
          status: 'success (retried)',
          responseTime: '',
          tokens: ''
        };
        
        const response = await fetch(CENTRAL_HISTORY_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        
        if (response.ok) {
          const remaining = entries.filter(e => e !== entry);
          chrome.storage.local.set({ offlineEntries: remaining });
        }
      } catch (e) {
        console.log('Retry failed, will try again later');
      }
    }
  });
}

// Retry offline entries when online
if (navigator.onLine) {
  retryOfflineEntries();
}
window.addEventListener('online', retryOfflineEntries);

// ============================================================
// UI FUNCTIONS
// ============================================================
function updateModelOptions() {
  const provider = apiProviderSelect.value;
  const options = modelOptions[provider] || [];
  
  modelSelect.innerHTML = '';
  
  options.forEach(opt => {
    const option = document.createElement('option');
    option.value = opt.value;
    option.textContent = opt.label;
    modelSelect.appendChild(option);
  });
  
  if (provider === 'openai') {
    modelSelect.value = 'gpt-3.5-turbo';
  } else {
    modelSelect.value = 'gemini-3.5-flash-lite';
  }
}

function updateDebugDisplay() {
  debugProvider.textContent = debugInfo.provider;
  debugModel.textContent = debugInfo.model;
  debugSource.textContent = debugInfo.source;
  debugTime.textContent = debugInfo.responseTime;
  debugTokens.textContent = debugInfo.tokens;
  debugRaw.textContent = debugInfo.rawResponse;
  
  if (debugInfo.source === 'AI API (Live)') {
    debugSource.style.color = '#34a853';
  } else if (debugInfo.source.includes('Fallback')) {
    debugSource.style.color = '#f5a623';
  } else {
    debugSource.style.color = '#666';
  }
}

function updateProgress(percentage, status) {
  progressFill.style.width = `${percentage}%`;
  statusText.textContent = status;
}

function showError(message) {
  errorMsg.textContent = message;
  errorMsg.classList.remove('hidden');
  setTimeout(() => errorMsg.classList.add('hidden'), 8000);
}

function hideError() {
  errorMsg.classList.add('hidden');
}

function showStatus(message) {
  statusText.textContent = message;
  statusText.style.color = '#34a853';
}

function clearStatus() {
  statusText.textContent = '';
  statusText.style.color = '#666';
}

// ============================================================
// EVENT LISTENERS
// ============================================================
// Debug panel toggle
debugBtn.addEventListener('click', () => {
  debugPanel.classList.toggle('hidden');
  updateDebugDisplay();
});

closeDebugBtn.addEventListener('click', () => {
  debugPanel.classList.add('hidden');
});

// Settings toggle
settingsBtn.addEventListener('click', () => settingsPanel.classList.toggle('hidden'));
closeSettingsBtn.addEventListener('click', () => settingsPanel.classList.add('hidden'));

// Dashboard buttons
dashboardBtn.addEventListener('click', () => {
  chrome.tabs.create({ url: chrome.runtime.getURL('dashboard.html') });
});

viewHistoryBtn.addEventListener('click', () => {
  chrome.tabs.create({ url: chrome.runtime.getURL('dashboard.html') });
});

// Central Dashboard buttons
document.getElementById('centralDashboardBtn').addEventListener('click', () => {
  chrome.tabs.create({ url: chrome.runtime.getURL('dashboard-central.html') });
});

document.getElementById('viewCentralHistoryBtn').addEventListener('click', () => {
  chrome.tabs.create({ url: chrome.runtime.getURL('dashboard-central.html') });
});

// Save settings
saveSettingsBtn.addEventListener('click', () => {
  const apiKey = apiKeyInput.value.trim();
  if (!apiKey) {
    showError('Please enter your API key');
    return;
  }
  
  const provider = apiProviderSelect.value;
  if (provider === 'gemini') {
    if (!apiKey.startsWith('AIza') && !apiKey.startsWith('AQ')) {
      showError('⚠️ Invalid Gemini API key. Should start with "AIza" or "AQ"');
      return;
    }
  }
  if (provider === 'openai' && !apiKey.startsWith('sk-')) {
    showError('⚠️ Invalid OpenAI API key. Should start with "sk-"');
    return;
  }
  
  chrome.storage.local.set({
    apiKey,
    model: modelSelect.value,
    apiProvider: apiProviderSelect.value
  }, () => {
    settingsPanel.classList.add('hidden');
    showStatus('✅ Settings saved!');
    setTimeout(clearStatus, 2000);
  });
});

// Analyze button
analyzeBtn.addEventListener('click', async () => {
  const keyword = keywordInput.value.trim();
  if (!keyword) {
    showError('Please enter a target keyword');
    keywordInput.focus();
    return;
  }
  
  currentKeyword = keyword;
  
  const { apiKey, apiProvider } = await chrome.storage.local.get(['apiKey', 'apiProvider']);
  if (!apiKey) {
    settingsPanel.classList.remove('hidden');
    showError('⚠️ Please configure your API key first');
    return;
  }
  
  await analyzeArticle(keyword);
});

keywordInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') analyzeBtn.click();
});

// NOTE: Save to History button is now OPTIONAL
saveHistoryBtn.addEventListener('click', async () => {
  if (!currentBestMatch || !currentSuggestions) {
    showError('No results to save');
    return;
  }
  
  const suggestionTexts = document.querySelectorAll('.suggestion-text');
  const suggestionLabels = document.querySelectorAll('.suggestion-label');
  const suggestionsObj = {};
  
  suggestionTexts.forEach((el, i) => {
    const label = suggestionLabels[i]?.textContent?.replace(/[🌿🏥💙🔄]\s*/, '') || `Option ${i+1}`;
    suggestionsObj[`option${i+1}`] = el.textContent;
  });
  
  const historyEntry = {
    id: Date.now(),
    timestamp: Date.now(),
    keyword: currentKeyword,
    url: window.location.href,
    heading: currentBestMatch.heading || 'No heading',
    score: currentBestMatch.score,
    original: currentBestMatch.text,
    suggestions: suggestionsObj,
    factors: currentBestMatch.reasons || []
  };
  
  try {
    const result = await chrome.storage.local.get(['seoHistory']);
    const history = result.seoHistory || [];
    history.unshift(historyEntry);
    await chrome.storage.local.set({ seoHistory: history });
    showStatus('✅ Saved to history!');
    setTimeout(clearStatus, 2000);
  } catch (error) {
    console.error('Save failed:', error);
    showError('Failed to save history');
  }
});

// Quality Score button
if (qualityScoreBtn) {
  qualityScoreBtn.addEventListener('click', async () => {
    if (!articleData || !currentKeyword) {
      showError('Please analyze an article first');
      return;
    }
    await analyzeContentQuality(currentKeyword, articleData);
  });
}

// ============================================================
// CONTENT SCRIPT COMMUNICATION
// ============================================================
async function ensureContentScript(tabId) {
  try {
    const response = await chrome.tabs.sendMessage(tabId, { action: 'ping' });
    return response?.success || false;
  } catch (error) {
    return false;
  }
}

async function injectContentScript(tabId) {
  try {
    await chrome.scripting.executeScript({
      target: { tabId: tabId },
      files: ['content.js']
    });
    await new Promise(resolve => setTimeout(resolve, 500));
    return true;
  } catch (error) {
    return false;
  }
}

async function sendMessageWithRetry(tabId, message, maxRetries = 3) {
  let lastError;
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      if (attempt > 0) {
        await new Promise(resolve => setTimeout(resolve, 500 * attempt));
        const isReady = await ensureContentScript(tabId);
        if (!isReady) await injectContentScript(tabId);
      }
      const response = await chrome.tabs.sendMessage(tabId, message);
      return response;
    } catch (error) {
      lastError = error;
      if (attempt === maxRetries - 1) {
        await injectContentScript(tabId);
        try {
          const response = await chrome.tabs.sendMessage(tabId, message);
          return response;
        } catch (finalError) {
          lastError = finalError;
        }
      }
    }
  }
  throw lastError || new Error('Failed to communicate with content script');
}

// ============================================================
// MAIN ANALYSIS FUNCTION
// ============================================================
async function analyzeArticle(keyword) {
  try {
    hideError();
    resultsSection.classList.add('hidden');
    progressSection.classList.remove('hidden');
    analyzeBtn.disabled = true;
    progressFill.classList.add('pulsing');
    updateProgress(5, '🔄 Getting current tab...');
    
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab || !tab.id) throw new Error('No active tab found');
    
    updateProgress(15, '📄 Preparing content script...');
    const isReady = await ensureContentScript(tab.id);
    if (!isReady) {
      updateProgress(20, '📄 Injecting content script...');
      await injectContentScript(tab.id);
    }
    
    updateProgress(25, '📄 Extracting article content...');
    const response = await sendMessageWithRetry(tab.id, { action: 'extractArticle' });
    
    if (!response || !response.success) {
      throw new Error(response?.error || 'Failed to extract article content');
    }
    
    articleData = response.data;
    if (!articleData.paragraphs || articleData.paragraphs.length === 0) {
      throw new Error('No paragraphs found in the article');
    }
    
    updateProgress(40, '🔍 Scoring paragraphs...');
    const scoredParagraphs = scoreParagraphs(articleData.paragraphs, keyword);
    
    if (scoredParagraphs.length === 0) {
      throw new Error('No suitable paragraphs found for this keyword');
    }
    
    const bestMatch = scoredParagraphs[0];
    selectedParagraph = bestMatch;
    currentBestMatch = bestMatch;
    
    updateProgress(60, '🤖 Generating AI suggestions...');
    
    const startTime = Date.now();
    const suggestions = await getAISuggestions(keyword, bestMatch, articleData);
    currentSuggestions = suggestions;
    
    debugInfo.responseTime = `${Date.now() - startTime}ms`;
    updateDebugDisplay();
    
    updateProgress(90, '✨ Preparing results...');
    await displayResults(bestMatch, suggestions, keyword);
    
    updateProgress(100, '✅ Complete!');
    progressFill.classList.remove('pulsing');
    
    setTimeout(() => {
      progressSection.classList.add('hidden');
      resultsSection.classList.remove('hidden');
    }, 500);
    
    
  } catch (error) {
    console.error('Analysis error:', error);
    showError(error.message || 'An error occurred. Please refresh and try again.');
    progressFill.classList.remove('pulsing');
    progressSection.classList.add('hidden');
  } finally {
    analyzeBtn.disabled = false;
  }
}

// ============================================================
// PARAGRAPH SCORING - WITH NICHE SUPPORT & FALLBACK
// ============================================================
function scoreParagraphs(paragraphs, keyword) {
  const niche = getCurrentNiche();
  const keywordWords = keyword.toLowerCase().split(' ');
  
  // Get niche-specific keywords
  const nicheKeywords = getNicheKeywords(niche);
  const nicheBodyParts = getNicheBodyParts(niche);
  
  // Also include general terms as fallback
  const fallbackTerms = ['treatment', 'surgery', 'therapy', 'diagnosis', 'symptoms', 'pain', 'injury', 'condition', 'disease', 'disorder', 'care', 'health', 'procedure', 'recovery', 'prevention'];
  const fallbackParts = ['body', 'skin', 'muscle', 'joint', 'bone', 'tissue', 'cell', 'nerve', 'blood', 'heart', 'lung', 'liver', 'kidney', 'brain', 'spine'];
  
  // Use niche-specific or fallback to general
  const useNicheKeywords = nicheKeywords.length > 0 ? nicheKeywords : fallbackTerms;
  const useBodyParts = nicheBodyParts.length > 0 ? nicheBodyParts : fallbackParts;
  
  const scored = paragraphs
    .map(p => {
      const text = p.text.toLowerCase();
      let score = 0;
      let reasons = [];
      
      // 1. Topic similarity (+40 max)
      let topicMatches = 0;
      keywordWords.forEach(word => {
        if (word.length > 2 && text.includes(word)) {
          topicMatches++;
        }
      });
      const topicScore = Math.min((topicMatches / Math.max(keywordWords.length, 1)) * 40, 40);
      score += topicScore;
      if (topicScore > 0) reasons.push(`Topic: ${topicMatches}/${keywordWords.length}`);
      
      // 2. Niche-specific terminology (+20)
      const nicheMatches = useNicheKeywords.filter(term => text.includes(term));
      if (nicheMatches.length > 0) {
        const nicheScore = Math.min(nicheMatches.length * 3, 20);
        score += nicheScore;
        reasons.push(`Niche: ${nicheMatches.slice(0, 3).join(', ')}${nicheMatches.length > 3 ? '...' : ''}`);
      }
      
      // 3. Related terms (+15)
      const bodyMatches = useBodyParts.filter(part => text.includes(part));
      if (bodyMatches.length > 0) {
        const bodyScore = Math.min(bodyMatches.length * 3, 15);
        score += bodyScore;
        reasons.push(`Related: ${bodyMatches.slice(0, 3).join(', ')}${bodyMatches.length > 3 ? '...' : ''}`);
      }
      
      // 4. Length bonus (+10)
      const wordCount = text.split(/\s+/).length;
      if (wordCount > 50) score += 10;
      else if (wordCount > 30) score += 5;
      else if (wordCount > 10) score += 2;
      
      // 5. Penalize if keyword already exists (-100)
      if (text.includes(keyword.toLowerCase())) {
        score = -100;
        reasons = ['Keyword already exists'];
      }
      
      // 6. BONUS: If paragraph is longer and has more sentences, give a small boost
      const sentences = text.match(/[^.!?]+[.!?]+/g) || [];
      if (sentences.length > 2) score += 3;
      
      return {
        ...p,
        score: Math.round(Math.max(score, 0)),
        text: p.text,
        reasons: reasons.length > 0 ? reasons : ['General content']
      };
    })
    .filter(p => p.score > 0);
  
  // Sort by score descending
  scored.sort((a, b) => b.score - a.score);
  
  // If no paragraphs scored above 0, return the first few paragraphs with a default score
  if (scored.length === 0 && paragraphs.length > 0) {
    console.log('⚠️ No paragraphs scored > 0, using first 5 paragraphs as fallback');
    return paragraphs.slice(0, 5).map((p, index) => ({
      ...p,
      score: 50 - (index * 5),
      reasons: ['Fallback - no keyword matches found']
    }));
  }
  
  return scored;
}

// ============================================================
// AI SUGGESTIONS - WITH NICHE SUPPORT
// ============================================================
async function getAISuggestions(keyword, paragraph, articleData) {
  const { apiKey, model, apiProvider } = await chrome.storage.local.get(['apiKey', 'model', 'apiProvider']);
  if (!apiKey) throw new Error('API key not configured');
  
  const provider = apiProvider || 'gemini';
  const modelName = model || 'gemini-3.5-flash-lite';
  const niche = getCurrentNiche();
  
  debugInfo.provider = provider.toUpperCase();
  debugInfo.model = modelName;
  
  const prevParagraph = getSiblingParagraph(articleData.paragraphs, paragraph.index, -1);
  const nextParagraph = getSiblingParagraph(articleData.paragraphs, paragraph.index, 1);
  
  // Get niche-specific config
  const nicheConfig = NICHE_CONFIG[niche] || NICHE_CONFIG.general;
  const nichePrompt = nicheConfig.prompt || NICHE_CONFIG.general.prompt;
  const nicheTone = nicheConfig.tone || 'professional';
  
  const prompt = `${nichePrompt}

TASK: Insert the target keyword naturally into the given paragraph.

CRITICAL RULES:
1. The keyword is: "${keyword}"
2. Insert it only ONCE
3. Keep 90%+ of the original text
4. Each variation must be DIFFERENT from the others
5. No promotional language
6. No square brackets or placeholders
7. Use a ${nicheTone} tone appropriate for ${nicheConfig.label}
8. The paragraph MUST remain natural and accurate

NICHE-SPECIFIC GUIDELINES:
- Use appropriate ${niche} terminology
- Maintain professional authority
- Keep language accessible to the target audience

ORIGINAL PARAGRAPH:
${paragraph.text}

CONTEXT:
- Heading: ${paragraph.heading || 'No heading'}
- Previous: ${prevParagraph || 'None'}
- Next: ${nextParagraph || 'None'}

Generate 4 COMPLETELY DIFFERENT variations. Each must insert "${keyword}" in a unique way:

Option 1 (Seamless Integration - keyword flows naturally within a sentence):
Option 2 (Contextual Relevance - keyword tied to ${niche} reasoning):
Option 3 (Value Focus - keyword linked to benefits or outcomes):
Option 4 (Preventive/Strategic Context - keyword in prevention or strategic context):

IMPORTANT: Each option must be UNIQUE. Do NOT just copy the same text with minor changes.

Return ONLY valid JSON:
{
  "option1": "revised paragraph",
  "option2": "revised paragraph",
  "option3": "revised paragraph",
  "option4": "revised paragraph"
}`;

  try {
    let suggestions;
    let rawResponse = '';
    
    console.log(`Calling ${provider} API with model ${modelName}...`);
    debugInfo.source = 'AI API (Live)';
    
    if (provider === 'openai') {
      const result = await callOpenAI(apiKey, modelName, prompt);
      suggestions = result.suggestions;
      rawResponse = result.raw;
    } else {
      const result = await callGemini(apiKey, modelName, prompt);
      suggestions = result.suggestions;
      rawResponse = result.raw;
    }
    
    debugInfo.rawResponse = rawResponse.substring(0, 500) + (rawResponse.length > 500 ? '\n... (truncated)' : '');
    debugInfo.tokens = '~' + Math.round(rawResponse.length / 4);
    updateDebugDisplay();
    
    const values = Object.values(suggestions);
    const allSame = values.every(v => v === values[0]);
    const allEmpty = values.every(v => !v || v.trim() === '');
    
    if (allSame || allEmpty) {
      console.log('AI returned identical/empty results, using smart fallback');
      debugInfo.source = 'Fallback (AI returned duplicate)';
      updateDebugDisplay();
      return generateSmartFallback(keyword, paragraph.text);
    }
    
    return suggestions;
    
  } catch (error) {
    console.error('AI API error:', error);
    debugInfo.source = `Fallback (Error: ${error.message.substring(0, 50)})`;
    debugInfo.rawResponse = `ERROR: ${error.message}`;
    debugInfo.tokens = '-';
    updateDebugDisplay();
    return generateSmartFallback(keyword, paragraph.text);
  }
}

// ============================================================
// FALLBACK GENERATOR
// ============================================================
function generateSmartFallback(keyword, text) {
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
  const firstSentence = sentences[0] || text;
  const lastSentence = sentences[sentences.length - 1] || text;
  const middleText = sentences.slice(1, -1).join(' ') + (sentences.length > 2 ? ' ' : '');
  
  let cleanLast = lastSentence.trim().replace(/[.!?]+$/, '');
  
  const variations = [
    `${firstSentence} ${middleText}${cleanLast}, with ${keyword} playing a key role in comprehensive management.`,
    `${firstSentence} ${middleText}${cleanLast}, and clinical assessment may include ${keyword} when indicated.`,
    `${firstSentence} ${middleText}${cleanLast}, which is why patients often benefit from ${keyword}.`,
    `${firstSentence} ${middleText}${cleanLast}, and preventive strategies often incorporate ${keyword} to optimize outcomes.`
  ];
  
  return {
    option1: variations[0],
    option2: variations[1],
    option3: variations[2],
    option4: variations[3]
  };
}

// ============================================================
// GEMINI API CALL
// ============================================================
async function callGemini(apiKey, model, prompt) {
  const attempts = [
    { model: model, version: 'v1' },
    { model: model, version: 'v1beta' },
    { model: 'gemini-2.0-flash-exp', version: 'v1' },
    { model: 'gemini-2.0-flash-exp', version: 'v1beta' },
    { model: 'gemini-pro', version: 'v1' },
    { model: 'gemini-pro', version: 'v1beta' }
  ];
  
  const seen = new Set();
  const uniqueAttempts = attempts.filter(a => {
    const key = `${a.model}-${a.version}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  
  let lastError = null;
  
  for (const attempt of uniqueAttempts) {
    try {
      const url = `https://generativelanguage.googleapis.com/${attempt.version}/models/${attempt.model}:generateContent?key=${apiKey}`;
      
      console.log(`Trying: ${attempt.model} (${attempt.version})`);
      
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.8,
            maxOutputTokens: 800,
            topP: 0.95,
            topK: 40
          }
        })
      });
      
      if (response.ok) {
        const data = await response.json();
        const content = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
        console.log(`✅ Success with: ${attempt.model} (${attempt.version})`);
        return {
          suggestions: parseAIResponse(content),
          raw: content
        };
      } else {
        const error = await response.json();
        console.log(`❌ Failed: ${attempt.model} (${attempt.version}) - ${error.error?.message || 'Unknown error'}`);
        lastError = error;
      }
    } catch (e) {
      console.log(`❌ Error with ${attempt.model}:`, e.message);
      lastError = e;
    }
  }
  
  throw new Error(lastError?.error?.message || lastError?.message || 'All Gemini models failed');
}

// ============================================================
// OPENAI API CALL
// ============================================================
async function callOpenAI(apiKey, model, prompt) {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: model,
      messages: [
        { role: 'system', content: 'You are an expert Healthcare SEO editor. Return only valid JSON. Each option must be unique and different from the others.' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.8,
      max_tokens: 800
    })
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error?.message || 'OpenAI API request failed');
  }
  
  const data = await response.json();
  const content = data.choices[0].message.content;
  return {
    suggestions: parseAIResponse(content),
    raw: content
  };
}

// ============================================================
// AI RESPONSE PARSER
// ============================================================
function parseAIResponse(content) {
  try {
    const parsed = JSON.parse(content);
    return {
      option1: parsed.option1 || parsed.suggestion1 || '',
      option2: parsed.option2 || parsed.suggestion2 || '',
      option3: parsed.option3 || parsed.suggestion3 || '',
      option4: parsed.option4 || parsed.suggestion4 || ''
    };
  } catch (e) {
    const lines = content.split('\n').filter(line => line.trim());
    const result = { option1: '', option2: '', option3: '', option4: '' };
    let currentKey = 'option1';
    
    for (const line of lines) {
      const trimmed = line.trim();
      if (trimmed.match(/^Option\s*1/i) || trimmed.match(/^1\./) || trimmed.match(/option1/i)) {
        currentKey = 'option1';
        result.option1 = trimmed.replace(/^Option\s*1[.:]?\s*/i, '').replace(/^1[.:]?\s*/, '').replace(/^option1[.:]?\s*/i, '');
      } else if (trimmed.match(/^Option\s*2/i) || trimmed.match(/^2\./) || trimmed.match(/option2/i)) {
        currentKey = 'option2';
        result.option2 = trimmed.replace(/^Option\s*2[.:]?\s*/i, '').replace(/^2[.:]?\s*/, '').replace(/^option2[.:]?\s*/i, '');
      } else if (trimmed.match(/^Option\s*3/i) || trimmed.match(/^3\./) || trimmed.match(/option3/i)) {
        currentKey = 'option3';
        result.option3 = trimmed.replace(/^Option\s*3[.:]?\s*/i, '').replace(/^3[.:]?\s*/, '').replace(/^option3[.:]?\s*/i, '');
      } else if (trimmed.match(/^Option\s*4/i) || trimmed.match(/^4\./) || trimmed.match(/option4/i)) {
        currentKey = 'option4';
        result.option4 = trimmed.replace(/^Option\s*4[.:]?\s*/i, '').replace(/^4[.:]?\s*/, '').replace(/^option4[.:]?\s*/i, '');
      } else if (trimmed && result[currentKey]) {
        result[currentKey] += ' ' + trimmed;
      }
    }
    return result;
  }
}

// ============================================================
// HELPER FUNCTIONS
// ============================================================
function getSiblingParagraph(paragraphs, index, offset) {
  const targetIndex = index + offset;
  if (targetIndex >= 0 && targetIndex < paragraphs.length) {
    return paragraphs[targetIndex].text;
  }
  return null;
}

function highlightKeywordInText(text, keyword) {
  if (!keyword || !text) return text;
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  return text.replace(regex, '<span class="keyword-highlight">$1</span>');
}

// ============================================================
// QUALITY SCORE FUNCTIONS
// ============================================================
async function analyzeContentQuality(keyword, articleData) {
  const btn = qualityScoreBtn;
  const results = qualityScoreResults;
  const numberEl = qualityScoreNumber;
  const gradeEl = qualityScoreGrade;
  const fillEl = qualityScoreFill;
  const breakdownEl = qualityScoreBreakdown;
  
  // Show loading state
  btn.disabled = true;
  btn.textContent = '⏳ Analyzing...';
  results.classList.remove('hidden');
  
  // Score each section
  const scores = scoreContentQuality(keyword, articleData);
  
  // Calculate total score
  const totalScore = Math.round(
    (scores.keywordDensity * 0.25) +
    (scores.semanticRelevance * 0.25) +
    (scores.coverage * 0.20) +
    (scores.structure * 0.15) +
    (scores.paragraphQuality * 0.15)
  );
  
  // Determine grade
  let grade, gradeClass;
  if (totalScore >= 80) {
    grade = 'Excellent';
    gradeClass = 'excellent';
  } else if (totalScore >= 60) {
    grade = 'Good';
    gradeClass = 'good';
  } else if (totalScore >= 40) {
    grade = 'Fair';
    gradeClass = 'fair';
  } else {
    grade = 'Poor';
    gradeClass = 'poor';
  }
  
  // Animate score
  numberEl.textContent = '0';
  fillEl.style.width = '0%';
  
  setTimeout(() => {
    numberEl.textContent = totalScore;
    fillEl.style.width = `${totalScore}%`;
    gradeEl.textContent = grade;
    gradeEl.className = `quality-score-grade ${gradeClass}`;
  }, 300);
  
  // Build breakdown
  const breakdownItems = [
    { label: '🔑 Keyword Density', score: scores.keywordDensity, max: 100 },
    { label: '🧠 Semantic Relevance', score: scores.semanticRelevance, max: 100 },
    { label: '📚 Topic Coverage', score: scores.coverage, max: 100 },
    { label: '📐 Article Structure', score: scores.structure, max: 100 },
    { label: '✍️ Paragraph Quality', score: scores.paragraphQuality, max: 100 }
  ];
  
  let breakdownHtml = '';
  breakdownItems.forEach(item => {
    const scoreClass = item.score >= 70 ? 'high' : (item.score >= 40 ? 'medium' : 'low');
    breakdownHtml += `
      <div class="quality-breakdown-item">
        <span class="label">${item.label}</span>
        <span class="score ${scoreClass}">${item.score}%</span>
      </div>
    `;
  });
  breakdownEl.innerHTML = breakdownHtml;
  
  // Build supporting sections list
  const supportingSections = findSupportingSections(keyword, articleData);
  let sectionsHtml = `
    <div class="quality-section-list">
      <h5>📌 Sections Supporting "${keyword}"</h5>
  `;
  
  if (supportingSections.length === 0) {
    sectionsHtml += `
      <div style="font-size: 13px; color: #888; padding: 4px 0;">
        No sections directly support this keyword. Consider adding more relevant content.
      </div>
    `;
  } else {
    supportingSections.forEach((section, i) => {
      const icon = section.relevance > 0.5 ? '🟢' : (section.relevance > 0.3 ? '🟡' : '🔴');
      sectionsHtml += `
        <div class="quality-section-item">
          <span class="bullet ${section.relevance > 0.5 ? 'good' : (section.relevance > 0.3 ? 'warning' : 'bad')}">
            ${icon}
          </span>
          <span>${i+1}. ${section.heading}</span>
          <span style="margin-left: auto; font-size: 12px; color: #888;">
            ${Math.round(section.relevance * 100)}% match
          </span>
        </div>
      `;
    });
  }
  sectionsHtml += '</div>';
  
  // Append to results
  const existingSections = breakdownEl.nextElementSibling;
  if (existingSections && existingSections.classList.contains('quality-section-list')) {
    existingSections.remove();
  }
  breakdownEl.insertAdjacentHTML('afterend', sectionsHtml);
  
  btn.disabled = false;
  btn.textContent = '🎯 Analyze Content Quality';
}

function scoreContentQuality(keyword, articleData) {
  const keywordLower = keyword.toLowerCase();
  const keywordWords = keywordLower.split(' ');
  
  let allText = '';
  const headings = articleData.headings || [];
  const paragraphs = articleData.paragraphs || [];
  
  paragraphs.forEach(p => { allText += p.text + ' '; });
  
  // 1. Keyword Density
  const wordCount = allText.split(/\s+/).length;
  const keywordCount = (allText.toLowerCase().match(new RegExp(keywordLower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length;
  const density = (keywordCount / wordCount) * 100;
  const keywordDensity = Math.min(Math.max(density / 1.5 * 100, 0), 100);
  
  // 2. Semantic Relevance
  let semanticScore = 0;
  headings.forEach(h => {
    const hText = h.text.toLowerCase();
    if (hText.includes(keywordLower)) {
      semanticScore += 30;
    }
    keywordWords.forEach(word => {
      if (word.length > 2 && hText.includes(word)) {
        semanticScore += 10;
      }
    });
  });
  const relatedTerms = ['treatment', 'surgery', 'therapy', 'diagnosis', 'symptoms', 'pain', 'injury', 'condition'];
  let relatedCount = 0;
  relatedTerms.forEach(term => {
    if (allText.toLowerCase().includes(term)) relatedCount++;
  });
  semanticScore += Math.min(relatedCount * 5, 30);
  const semanticRelevance = Math.min(semanticScore, 100);
  
  // 3. Topic Coverage
  let sectionsWithKeyword = 0;
  headings.forEach(h => {
    if (h.text.toLowerCase().includes(keywordLower)) sectionsWithKeyword++;
  });
  paragraphs.forEach(p => {
    if (p.text.toLowerCase().includes(keywordLower)) sectionsWithKeyword++;
  });
  const coverage = Math.min((sectionsWithKeyword / 10) * 100, 100);
  
  // 4. Article Structure
  const h2Count = headings.filter(h => h.level === 2).length;
  const h3Count = headings.filter(h => h.level === 3).length;
  let structureScore = 0;
  if (h2Count >= 3) structureScore += 40;
  else if (h2Count >= 2) structureScore += 25;
  else structureScore += 10;
  if (h3Count >= 3) structureScore += 30;
  else if (h3Count >= 2) structureScore += 20;
  else structureScore += 10;
  if (paragraphs.length > 5) structureScore += 30;
  else if (paragraphs.length > 3) structureScore += 20;
  else structureScore += 10;
  const structure = Math.min(structureScore, 100);
  
  // 5. Paragraph Quality
  let totalLength = 0;
  paragraphs.forEach(p => { totalLength += p.text.length; });
  const avgLength = paragraphs.length > 0 ? totalLength / paragraphs.length : 0;
  let paragraphQuality = 0;
  if (avgLength > 200) paragraphQuality = 100;
  else if (avgLength > 150) paragraphQuality = 80;
  else if (avgLength > 100) paragraphQuality = 60;
  else if (avgLength > 60) paragraphQuality = 40;
  else paragraphQuality = 20;
  
  return {
    keywordDensity: Math.round(keywordDensity),
    semanticRelevance: Math.round(semanticRelevance),
    coverage: Math.round(coverage),
    structure: Math.round(structure),
    paragraphQuality: Math.round(paragraphQuality)
  };
}

function findSupportingSections(keyword, articleData) {
  const keywordLower = keyword.toLowerCase();
  const keywordWords = keywordLower.split(' ');
  const sections = [];
  
  const headings = articleData.headings || [];
  const paragraphs = articleData.paragraphs || [];
  
  headings.forEach(h => {
    let relevance = 0;
    const hText = h.text.toLowerCase();
    if (hText.includes(keywordLower)) {
      relevance = 1.0;
    } else {
      let matches = 0;
      keywordWords.forEach(word => {
        if (word.length > 2 && hText.includes(word)) matches++;
      });
      relevance = matches / keywordWords.length;
    }
    if (relevance > 0.1) {
      sections.push({
        heading: h.text,
        relevance: Math.min(relevance, 1.0),
        type: 'heading'
      });
    }
  });
  
  let currentHeading = 'Introduction';
  const paraSections = [];
  paragraphs.forEach(p => {
    let relevance = 0;
    const pText = p.text.toLowerCase();
    if (pText.includes(keywordLower)) {
      relevance = 1.0;
    } else {
      let matches = 0;
      keywordWords.forEach(word => {
        if (word.length > 2 && pText.includes(word)) matches++;
      });
      const medicalTerms = ['treatment', 'surgery', 'therapy', 'diagnosis', 'symptoms', 'pain', 'injury', 'condition'];
      let medMatches = 0;
      medicalTerms.forEach(term => {
        if (pText.includes(term)) medMatches++;
      });
      relevance = (matches / keywordWords.length) + (medMatches * 0.05);
      relevance = Math.min(relevance, 1.0);
    }
    if (relevance > 0.1) {
      paraSections.push({
        heading: p.heading || currentHeading,
        relevance: Math.min(relevance, 1.0),
        type: 'paragraph'
      });
    }
  });
  
  const allSections = [...sections, ...paraSections];
  const uniqueSections = [];
  const seen = new Set();
  allSections.forEach(s => {
    const key = s.heading + s.relevance;
    if (!seen.has(key)) {
      seen.add(key);
      uniqueSections.push(s);
    }
  });
  
  uniqueSections.sort((a, b) => b.relevance - a.relevance);
  return uniqueSections.slice(0, 10);
}

// ============================================================
// DISPLAY RESULTS + AUTO-SAVE
// ============================================================
async function displayResults(bestMatch, suggestions, keyword) {
  currentSuggestions = suggestions;
  currentBestMatch = bestMatch;
  
  // Display results in UI
  scoreDisplay.textContent = `${bestMatch.score}%`;
  headingDisplay.textContent = bestMatch.heading || 'No heading available';
  
  let reason = 'This paragraph is the most semantically relevant section. ';
  if (bestMatch.score > 80) {
    reason += `It shows strong topical relevance to "${keyword}".`;
  } else if (bestMatch.score > 60) {
    reason += `It has good relevance and can naturally incorporate the keyword.`;
  } else if (bestMatch.score > 40) {
    reason += `While not perfectly aligned, this is the most suitable section.`;
  } else {
    reason += `This is the best available option, though relevance is limited.`;
  }
  reasonDisplay.textContent = reason;
  
  if (bestMatch.reasons && bestMatch.reasons.length > 0) {
    factorsDisplay.textContent = `📌 ${bestMatch.reasons.join(' • ')}`;
  } else {
    factorsDisplay.textContent = '📌 No specific relevance factors identified';
  }
  
  const highlightedOriginal = highlightKeywordInText(bestMatch.text, keyword);
  originalText.innerHTML = highlightedOriginal;
  
  suggestionsContainer.innerHTML = '';
  
  const labels = [
    { label: '🌿 Seamless Integration', rating: '★★★★★' },
    { label: '🏥 Clinical Context', rating: '★★★★☆' },
    { label: '💙 Patient Benefit', rating: '★★★★☆' },
    { label: '🛡️ Prevention Focus', rating: '★★★★☆' }
  ];
  
  const options = [
    suggestions.option1 || suggestions.suggestion1 || bestMatch.text,
    suggestions.option2 || suggestions.suggestion2 || bestMatch.text,
    suggestions.option3 || suggestions.suggestion3 || bestMatch.text,
    suggestions.option4 || suggestions.suggestion4 || bestMatch.text
  ];
  
  options.forEach((text, index) => {
    if (!text) return;
    
    const highlightedText = highlightKeywordInText(text, keyword);
    
    const card = document.createElement('div');
    card.className = 'suggestion-card';
    card.dataset.index = index;
    card.innerHTML = `
      <div class="suggestion-header">
        <span class="suggestion-label">${labels[index]?.label || `Option ${index + 1}`}</span>
        <span class="suggestion-rating">${labels[index]?.rating || '★★★★☆'}</span>
      </div>
      <div class="suggestion-text" id="suggestionText${index}">${highlightedText}</div>
      <div class="suggestion-actions">
        <button class="copy-btn" data-target="suggestionText${index}">📋 Copy</button>
        <button class="preview-btn" data-index="${index}" data-text="${text.replace(/"/g, '&quot;')}">👁️ Preview</button>
      </div>
    `;
    suggestionsContainer.appendChild(card);
  });
  
  document.getElementById('suggestionCount').textContent = `${options.filter(t => t).length} options`;
  
  document.querySelectorAll('.preview-btn').forEach(btn => {
    btn.addEventListener('click', handlePreviewClick);
  });
  
  // ============================================================
  // 🔥 AUTO-SAVE TO BOTH LOCAL AND CENTRAL HISTORY
  // ============================================================
  try {
    await autoSaveLocalHistory(keyword, bestMatch, suggestions);
    await autoSaveCentralHistory(keyword, bestMatch, suggestions);
    console.log('✅ Auto-saved to both local and central history');
  } catch (e) {
    console.log('Auto-save warning (non-critical):', e);
  }
  
  // Show alternative section after results
  const altSection = document.querySelector('.alternative-section');
  if (altSection) {
    altSection.style.display = 'block';
  }
  
  // Add niche badge
  const niche = document.getElementById('nicheSelect')?.value || 'medical';
  const nicheConfig = NICHE_CONFIG[niche] || NICHE_CONFIG.general;
  const matchCard = document.querySelector('.match-card');
  
  // Remove existing niche badge if any
  const existingBadge = matchCard.querySelector('.niche-badge');
  if (existingBadge) {
    existingBadge.remove();
  }
  
  const nicheBadge = document.createElement('div');
  nicheBadge.className = 'niche-badge';
  nicheBadge.innerHTML = `📂 Niche: ${nicheConfig.icon} ${nicheConfig.label}`;
  matchCard.appendChild(nicheBadge);
  
  // Save state for persistence
  saveState();
}

// ============================================================
// PREVIEW HANDLER
// ============================================================
async function handlePreviewClick(e) {
  const btn = e.currentTarget;
  const index = parseInt(btn.dataset.index);
  const text = btn.dataset.text;
  
  if (!text) return;
  
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  
  try {
    document.querySelectorAll('.preview-btn').forEach(b => {
      b.classList.remove('active-preview', 'previewed');
    });
    
    await sendMessageWithRetry(tab.id, {
      action: 'previewSuggestion',
      data: {
        text: text,
        index: index
      }
    });
    
    btn.classList.add('previewed');
    btn.textContent = '✅ Previewed!';
    
    setTimeout(() => {
      btn.textContent = '👁️ Preview';
      btn.classList.remove('previewed');
    }, 3000);
    
    showStatus(`✅ Preview #${index + 1} shown on page`);
    setTimeout(clearStatus, 2000);
    
  } catch (err) {
    console.error('Preview failed:', err);
    showError('Failed to preview on page.');
  }
}

// ============================================================
// EVENT DELEGATION
// ============================================================
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('copy-btn')) {
    const targetId = e.target.dataset.target;
    const textElement = document.getElementById(targetId);
    if (textElement) {
      const text = textElement.textContent;
      navigator.clipboard.writeText(text).then(() => {
        e.target.textContent = '✅ Copied!';
        e.target.classList.add('copied');
        setTimeout(() => {
          e.target.textContent = '📋 Copy';
          e.target.classList.remove('copied');
        }, 2000);
      });
    }
  }
});

// ============================================================
// ORIGINAL HIGHLIGHT
// ============================================================
highlightOriginalBtn.addEventListener('click', async () => {
  if (!selectedParagraph) return;
  
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  try {
    await sendMessageWithRetry(tab.id, {
      action: 'highlightParagraph',
      data: {
        index: selectedParagraph.index,
        highlight: !isOriginalHighlighted
      }
    });
    
    isOriginalHighlighted = !isOriginalHighlighted;
    highlightOriginalBtn.textContent = isOriginalHighlighted ? '🟡 Highlighted ✓' : '🟡 Highlight on Page';
    highlightOriginalBtn.classList.toggle('active', isOriginalHighlighted);
    
    if (isOriginalHighlighted) {
      showStatus('✅ Original highlighted on page');
    } else {
      showStatus('✅ Highlights cleared');
    }
    setTimeout(clearStatus, 2000);
    
    // Save state
    saveState();
  } catch (err) {
    console.error('Highlight failed:', err);
    showError('Failed to highlight on page. Try refreshing.');
  }
});

// ============================================================
// REPLACE BUTTON
// ============================================================
document.getElementById('replaceBtn').addEventListener('click', async () => {
  if (!selectedParagraph) return;
  
  const firstSuggestion = document.querySelector('.suggestion-text');
  if (!firstSuggestion) {
    showError('No suggestion to replace with');
    return;
  }
  
  const revisedText = firstSuggestion.textContent;
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  
  try {
    await sendMessageWithRetry(tab.id, {
      action: 'replaceParagraph',
      data: {
        index: selectedParagraph.index,
        text: revisedText
      }
    });
    showStatus('✅ Paragraph replaced on page!');
    setTimeout(clearStatus, 3000);
  } catch (err) {
    console.error('Replace failed:', err);
    showError('Failed to replace on page. Try refreshing.');
  }
});

// ============================================================
// EXPORT BUTTON
// ============================================================
document.getElementById('exportBtn').addEventListener('click', () => {
  if (!selectedParagraph) return;
  
  const suggestionTexts = document.querySelectorAll('.suggestion-text');
  const suggestionLabels = document.querySelectorAll('.suggestion-label');
  let suggestionsStr = '';
  
  suggestionTexts.forEach((el, i) => {
    const label = suggestionLabels[i]?.textContent || `Option ${i+1}`;
    suggestionsStr += `\n${label}:\n${el.textContent}\n`;
  });
  
  const text = `
  ═══════════════════════════════════════
    Cosmos SEO - AI Content Suite
  ═══════════════════════════════════════

  📌 KEYWORD: ${currentKeyword}
  📍 HEADING: ${headingDisplay.textContent}
  📊 RELEVANCE SCORE: ${scoreDisplay.textContent}
  💡 EXPLANATION: ${reasonDisplay.textContent}
  📌 FACTORS: ${factorsDisplay.textContent}

  ─────────────────────────────────────
  📄 ORIGINAL PARAGRAPH:
  ${originalText.textContent}

  ─────────────────────────────────────
  ✨ AI SUGGESTIONS:
  ${suggestionsStr}

  ═══════════════════════════════════════
    v1.0.0 • Cosmos SEO by J.E.Jr.
  ═══════════════════════════════════════
  `.trim();
  
  navigator.clipboard.writeText(text).then(() => {
    showStatus('✅ Exported to clipboard!');
    setTimeout(clearStatus, 2000);
  }).catch(() => showError('Failed to export'));
});

// ============================================================
// CLEAR BUTTON
// ============================================================
document.getElementById('clearBtn').addEventListener('click', () => {
  resultsSection.classList.add('hidden');
  keywordInput.value = '';
  keywordInput.focus();
  selectedParagraph = null;
  articleData = null;
  currentSuggestions = null;
  currentBestMatch = null;
  isOriginalHighlighted = false;
  highlightOriginalBtn.textContent = '🟡 Highlight on Page';
  highlightOriginalBtn.classList.remove('active');
  
  // Clear quality score results
  if (qualityScoreResults) {
    qualityScoreResults.classList.add('hidden');
  }
  
  chrome.tabs.query({ active: true, currentWindow: true }, ([tab]) => {
    if (tab) {
      chrome.tabs.sendMessage(tab.id, { action: 'clearHighlights' });
    }
  });
  
  // Clear saved state
  chrome.storage.local.remove(['popupState']);
});

// ============================================================
// ALTERNATIVE SECTION STATE
// ============================================================
let alternativeParagraphs = [];
let currentAlternativeIndex = 0;
let isUsingAlternative = false;

// ============================================================
// ALTERNATIVE SECTION FUNCTIONS
// ============================================================

// Find all scored paragraphs
function findAlternativeSections(keyword, articleData) {
  const scored = scoreParagraphs(articleData.paragraphs, keyword);
  // Filter out the already selected best match
  const filtered = scored.filter(p => p.index !== selectedParagraph?.index);
  return filtered;
}

// Display alternative section
function displayAlternative(index) {
  if (alternativeParagraphs.length === 0 || index < 0 || index >= alternativeParagraphs.length) {
    return;
  }
  
  const alt = alternativeParagraphs[index];
  currentAlternativeIndex = index;
  
  // Update UI
  document.getElementById('altIndexDisplay').textContent = index + 1;
  document.getElementById('altScoreDisplay').textContent = `${alt.score}%`;
  document.getElementById('altHeadingDisplay').textContent = alt.heading || 'No heading available';
  document.getElementById('altOriginalText').textContent = alt.text;
  
  // Generate reason
  let reason = `Alternative section #${index + 1} `;
  if (alt.score > 60) {
    reason += `has good relevance and could be a strong alternative.`;
  } else if (alt.score > 40) {
    reason += `has moderate relevance and may work as an alternative.`;
  } else {
    reason += `has lower relevance but could still be used if needed.`;
  }
  document.getElementById('altReasonDisplay').textContent = reason;
  
  // Show factors
  if (alt.reasons && alt.reasons.length > 0) {
    document.getElementById('altFactorsDisplay').textContent = `📌 ${alt.reasons.join(' • ')}`;
  } else {
    document.getElementById('altFactorsDisplay').textContent = '📌 No specific relevance factors identified';
  }
  
  // Update position
  document.getElementById('alternativePosition').textContent = 
    `${index + 1} / ${alternativeParagraphs.length}`;
  
  // Update nav buttons
  document.getElementById('prevAlternativeBtn').disabled = index === 0;
  document.getElementById('nextAlternativeBtn').disabled = index === alternativeParagraphs.length - 1;
  
  // Show results
  document.getElementById('alternativeResults').classList.remove('hidden');
  
  // Store current alternative for use
  window.currentAlternative = alt;
}

// ============================================================
// ALTERNATIVE BUTTON EVENT LISTENERS
// ============================================================

// Find Alternative button
document.getElementById('findAlternativeBtn').addEventListener('click', () => {
  if (!articleData || !currentKeyword) {
    showError('Please analyze an article first');
    return;
  }
  
  // Find alternatives
  alternativeParagraphs = findAlternativeSections(currentKeyword, articleData);
  
  if (alternativeParagraphs.length === 0) {
    showError('No alternative sections found');
    document.getElementById('alternativeCount').textContent = '0 available';
    return;
  }
  
  document.getElementById('alternativeCount').textContent = `${alternativeParagraphs.length} available`;
  currentAlternativeIndex = 0;
  displayAlternative(0);
});

// Previous Alternative button
document.getElementById('prevAlternativeBtn').addEventListener('click', () => {
  if (currentAlternativeIndex > 0) {
    displayAlternative(currentAlternativeIndex - 1);
  }
});

// Next Alternative button
document.getElementById('nextAlternativeBtn').addEventListener('click', () => {
  if (currentAlternativeIndex < alternativeParagraphs.length - 1) {
    displayAlternative(currentAlternativeIndex + 1);
  }
});

// Preview Alternative on Page
document.getElementById('altPreviewBtn').addEventListener('click', async () => {
  if (!window.currentAlternative) {
    showError('No alternative selected');
    return;
  }
  
  const text = window.currentAlternative.text;
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  
  try {
    await sendMessageWithRetry(tab.id, {
      action: 'previewSuggestion',
      data: {
        text: text,
        index: window.currentAlternative.index
      }
    });
    showStatus(`✅ Previewed alternative #${currentAlternativeIndex + 1} on page`);
    setTimeout(clearStatus, 2000);
  } catch (err) {
    console.error('Preview failed:', err);
    showError('Failed to preview on page.');
  }
});

// Highlight Alternative on Page
document.getElementById('altHighlightBtn').addEventListener('click', async () => {
  if (!window.currentAlternative) {
    showError('No alternative selected');
    return;
  }
  
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  
  try {
    await sendMessageWithRetry(tab.id, {
      action: 'highlightParagraph',
      data: {
        index: window.currentAlternative.index,
        highlight: true
      }
    });
    showStatus(`✅ Highlighted alternative #${currentAlternativeIndex + 1} on page`);
    setTimeout(clearStatus, 2000);
  } catch (err) {
    console.error('Highlight failed:', err);
    showError('Failed to highlight on page.');
  }
});

// Use This Section button
document.getElementById('altUseBtn').addEventListener('click', async () => {
  if (!window.currentAlternative) {
    showError('No alternative selected');
    return;
  }
  
  // Switch to use this alternative as the main selection
  const alt = window.currentAlternative;
  selectedParagraph = alt;
  
  // Regenerate suggestions for this paragraph
  updateProgress(60, '🤖 Generating AI suggestions for alternative...');
  
  const startTime = Date.now();
  const suggestions = await getAISuggestions(currentKeyword, alt, articleData);
  currentSuggestions = suggestions;
  
  debugInfo.responseTime = `${Date.now() - startTime}ms`;
  updateDebugDisplay();
  
  // Update display
  await displayResults(alt, suggestions, currentKeyword);
  
  // Hide alternative section and show results
  document.getElementById('alternativeResults').classList.add('hidden');
  resultsSection.classList.remove('hidden');
  
  showStatus(`✅ Switched to alternative #${currentAlternativeIndex + 1}`);
  setTimeout(clearStatus, 2000);
  
  // Save state
  saveState();
});

// ============================================================
// CITATION GENERATOR
// ============================================================

// State
let currentCitations = [];
let citationFilter = 'all';
let isSearchingCitations = false;

// Credible source domains (non-competitor)
const CREDIBLE_SOURCES = [
  // Government sites
  { domain: 'nih.gov', type: 'gov', name: 'National Institutes of Health' },
  { domain: 'cdc.gov', type: 'gov', name: 'CDC' },
  { domain: 'fda.gov', type: 'gov', name: 'FDA' },
  { domain: 'medlineplus.gov', type: 'gov', name: 'MedlinePlus' },
  { domain: 'pubmed.ncbi.nlm.nih.gov', type: 'gov', name: 'PubMed' },
  // Educational sites
  { domain: 'mayoclinic.edu', type: 'edu', name: 'Mayo Clinic' },
  { domain: 'stanford.edu', type: 'edu', name: 'Stanford' },
  { domain: 'harvard.edu', type: 'edu', name: 'Harvard' },
  { domain: 'hopkinsmedicine.org', type: 'edu', name: 'Johns Hopkins' },
  // Health sites
  { domain: 'mayoclinic.org', type: 'health', name: 'Mayo Clinic' },
  { domain: 'clevelandclinic.org', type: 'health', name: 'Cleveland Clinic' },
  { domain: 'health.harvard.edu', type: 'health', name: 'Harvard Health' },
  { domain: 'webmd.com', type: 'health', name: 'WebMD' },
  { domain: 'healthline.com', type: 'health', name: 'Healthline' },
];

// ============================================================
// EMAIL IMPROVEMENT SUGGESTIONS - FIXED
// ============================================================

// State
let currentEmailSuggestions = [];
let selectedEmailIndex = 0;
let isGeneratingEmailSuggestions = false;
let currentEmailThread = '';

// ============================================================
// EMAIL IMPROVEMENT FUNCTIONS
// ============================================================

// Toggle thread input visibility
document.getElementById('analyzeThreadBtn').addEventListener('click', function() {
  const threadSection = document.getElementById('threadInputSection');
  const isHidden = threadSection.classList.contains('hidden');
  threadSection.classList.toggle('hidden');
  
  if (isHidden) {
    this.textContent = '📊 Hide Thread Input';
    this.classList.add('active-thread');
    document.getElementById('threadInput').focus();
    // If thread input has content, generate suggestions
    if (document.getElementById('threadInput').value.trim()) {
      generateEmailSuggestions(true);
    }
  } else {
    this.textContent = '📊 Analyze Thread & Suggest';
    this.classList.remove('active-thread');
  }
});

// Generate email suggestions - FIXED with proper thread handling
async function generateEmailSuggestions(useThread = false) {
  const btn = document.getElementById('improveEmailBtn');
  const results = document.getElementById('emailResults');
  const list = document.getElementById('emailSuggestionsList');
  const countEl = document.getElementById('emailSuggestionCount');
  const badgeEl = document.getElementById('emailBadge');
  
  if (isGeneratingEmailSuggestions) return;
  
  // Get email content
  const emailInput = document.getElementById('emailInput');
  const emailText = emailInput.value.trim();
  
  if (!emailText) {
    showToast('Please enter an email message to improve', 'error');
    emailInput.focus();
    return;
  }
  
  // Get thread content if using analyze thread
  let threadText = '';
  if (useThread) {
    const threadInput = document.getElementById('threadInput');
    threadText = threadInput.value.trim();
    if (!threadText) {
      showToast('Please paste the email thread for context', 'error');
      threadInput.focus();
      return;
    }
    currentEmailThread = threadText;
  } else {
    currentEmailThread = '';
  }
  
  isGeneratingEmailSuggestions = true;
  btn.disabled = true;
  btn.textContent = '⏳ Generating...';
  results.classList.remove('hidden');
  list.innerHTML = `
    <div class="email-loading">
      <div class="spinner"></div>
      <p style="margin-top:8px;">${useThread ? 'Analyzing thread and generating improvements...' : 'Generating email improvements...'}</p>
    </div>
  `;
  
  try {
    // Get API key
    const { apiKey, model, apiProvider } = await chrome.storage.local.get(['apiKey', 'model', 'apiProvider']);
    if (!apiKey) throw new Error('API key not configured');
    
    const provider = apiProvider || 'gemini';
    const modelName = model || 'gemini-3.5-flash-lite';
    
    // Build the prompt
    const prompt = buildEmailPrompt(emailText, threadText, useThread);
    
    let rawResponse = '';
    let suggestions = [];
    
    console.log(`Generating email suggestions with ${provider} API...`);
    console.log(`Using thread: ${useThread}`);
    
    if (provider === 'openai') {
      const result = await callOpenAI(apiKey, modelName, prompt);
      rawResponse = result.raw;
      suggestions = parseEmailResponse(result.raw);
    } else {
      const result = await callGemini(apiKey, modelName, prompt);
      rawResponse = result.raw;
      suggestions = parseEmailResponse(result.raw);
    }
    
    // If parsing failed or returned empty, use fallback
    if (suggestions.length === 0) {
      suggestions = generateFallbackEmailSuggestions(emailText);
    }
    
    currentEmailSuggestions = suggestions;
    selectedEmailIndex = 0;
    
    // Update UI
    countEl.textContent = suggestions.length;
    badgeEl.textContent = suggestions.length > 0 ? `Best: ${suggestions[0].label}` : 'No suggestions';
    
    renderEmailSuggestions(suggestions);
    
    showToast(`✅ Generated ${suggestions.length} email suggestions!`);
    
    // Auto-save to history
    await saveEmailToHistory(emailText, suggestions, useThread);
    
  } catch (error) {
    console.error('Email generation error:', error);
    list.innerHTML = `
      <div class="email-loading">
        <span style="font-size:24px;">⚠️</span>
        <p style="color:#dc2626;margin-top:4px;">Error: ${error.message}</p>
        <button class="secondary-btn" onclick="generateEmailSuggestions(${useThread})" style="margin-top:8px;">🔄 Retry</button>
      </div>
    `;
    showToast('Failed to generate suggestions', 'error');
  } finally {
    isGeneratingEmailSuggestions = false;
    btn.disabled = false;
    btn.textContent = '✨ Improve Email';
  }
}

// Build email prompt - SHORTER VERSION
function buildEmailPrompt(emailText, threadText, useThread) {
  let prompt = `You are a Business Communication expert for linkbuilding outreach.

Improve this linkbuilding negotiation email:

ORIGINAL:
${emailText}

`;
  
  if (useThread && threadText) {
    prompt += `
THREAD CONTEXT:
${threadText}

Use this context to make the best suggestion.
`;
  }
  
  prompt += `
Generate 3 shorter, improved versions:

1. FRIENDLY - Warm, approachable
2. FORMAL - Professional, polished  
3. CONVINCING - Persuasive, confident

RULES:
- Keep core message
- Make it shorter and punchier
- Use "Hi" not "Dear"
- End with clear call to action
- Be specific about value
- Make it sound humanly possible

OUTPUT FORMAT (ONLY THESE):
FRIENDLY VERSION:
[email]

FORMAL VERSION:
[email]

CONVINCING VERSION:
[email]

Generate 3 improved versions.`;
  
  return prompt;
}

// Parse email response - FIXED
function parseEmailResponse(response) {
  const suggestions = [];
  
  // Try to find each version
  const versions = [
    { label: 'Friendly', icon: '😊', badge: 'friendly', description: 'Warm & Approachable' },
    { label: 'Formal', icon: '👔', badge: 'formal', description: 'Professional & Polished' },
    { label: 'Convincing', icon: '🎯', badge: 'best', description: 'Persuasive & Confident' }
  ];
  
  // Extract each version
  for (const version of versions) {
    const regex = new RegExp(`${version.label}\\s*VERSION:\\s*([\\s\\S]*?)(?=\\s*\\w+\\s*VERSION:|$)`, 'i');
    const match = response.match(regex);
    if (match && match[1]) {
      let text = match[1].trim();
      // Clean up and shorten
      text = text.split('\n').filter(line => line.trim()).join('\n');
      if (text && text.length > 10) {
        suggestions.push({
          label: version.label,
          icon: version.icon,
          badge: version.badge,
          description: version.description,
          text: text
        });
      }
    }
  }
  
  // If we didn't find all, use fallback
  if (suggestions.length === 0) {
    return generateFallbackEmailSuggestions('Original email');
  }
  
  return suggestions;
}

// Fallback email suggestions - SHORTER
function generateFallbackEmailSuggestions(emailText) {
  return [
    {
      label: 'Friendly',
      icon: '😊',
      badge: 'friendly',
      description: 'Warm & Approachable',
      text: `Hi team,

Following up on our linkbuilding discussion. We're excited to work together.

Is there flexibility on pricing? We'd like to start with a test campaign and scale up.

Let's find a package that works for both sides.

Looking forward to your thoughts!

Best,
[Your Name]`
    },
    {
      label: 'Formal',
      icon: '👔',
      badge: 'formal',
      description: 'Professional & Polished',
      text: `Hi team,

Following up on our linkbuilding partnership discussion. We're very interested.

Would you consider a flexible pricing structure for the initial engagement? We're open to a phased approach.

Could we explore a custom package?

I look forward to your response.

Regards,
[Your Name]`
    },
    {
      label: 'Convincing',
      icon: '🎯',
      badge: 'best',
      description: 'Persuasive & Confident',
      text: `Hi team,

Following up on our linkbuilding partnership. We see great potential here.

Proposal: Start with a smaller test campaign, then scale based on results. This gives us both validation before committing fully.

I'm confident we can create something great together.

Looking forward to your response!

Best,
[Your Name]`
    }
  ];
}

// Render email suggestions - FIXED with proper event binding
function renderEmailSuggestions(suggestions) {
  const list = document.getElementById('emailSuggestionsList');
  
  if (suggestions.length === 0) {
    list.innerHTML = `<div class="email-loading"><p>No suggestions generated. Please try again.</p></div>`;
    return;
  }
  
  const badgeColors = {
    best: 'best',
    formal: 'formal',
    friendly: 'friendly'
  };
  
  let html = '';
  suggestions.forEach((suggestion, index) => {
    const isSelected = index === selectedEmailIndex;
    const badgeClass = badgeColors[suggestion.badge] || 'formal';
    
    html += `
      <div class="email-suggestion-item ${isSelected ? 'selected' : ''}" data-index="${index}">
        <div class="email-suggestion-header">
          <span class="email-suggestion-label">
            <span class="icon">${suggestion.icon}</span>
            ${suggestion.label}
            <span style="font-size:12px;color:#888;font-weight:400;">— ${suggestion.description}</span>
          </span>
          <span class="email-suggestion-badge ${badgeClass}">${index === 0 ? '⭐ Best' : ''}</span>
        </div>
        <div class="email-suggestion-text">${suggestion.text}</div>
        <div class="email-suggestion-actions">
          <button class="select-email-btn" data-index="${index}">✅ Select</button>
          <button class="copy-email-btn" data-index="${index}">📋 Copy</button>
        </div>
      </div>
    `;
  });
  
  list.innerHTML = html;
  
  // Add event listeners to the buttons
  list.querySelectorAll('.select-email-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      const index = parseInt(this.dataset.index);
      selectEmailSuggestion(index);
    });
  });
  
  list.querySelectorAll('.copy-email-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      const index = parseInt(this.dataset.index);
      copyEmailSuggestion(index);
    });
  });
  
  // Click on the card to select
  list.querySelectorAll('.email-suggestion-item').forEach(item => {
    item.addEventListener('click', function() {
      const index = parseInt(this.dataset.index);
      selectEmailSuggestion(index);
    });
  });
}

// Select email suggestion - FIXED
function selectEmailSuggestion(index) {
  selectedEmailIndex = index;
  const items = document.querySelectorAll('.email-suggestion-item');
  items.forEach((item, i) => {
    item.classList.toggle('selected', i === index);
  });
  const badgeEl = document.getElementById('emailBadge');
  if (currentEmailSuggestions[index]) {
    badgeEl.textContent = `Selected: ${currentEmailSuggestions[index].label}`;
  }
  showToast(`✅ Selected ${currentEmailSuggestions[index]?.label || 'suggestion'}`);
}

// Copy selected email - FIXED
function copyEmailSuggestion(index) {
  const suggestion = currentEmailSuggestions[index];
  if (!suggestion) {
    showToast('No suggestion to copy', 'error');
    return;
  }
  navigator.clipboard.writeText(suggestion.text).then(() => {
    showToast('✅ Email copied!');
  }).catch(() => {
    // Fallback copy method
    const textarea = document.createElement('textarea');
    textarea.value = suggestion.text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    showToast('✅ Email copied!');
  });
}

// Copy all email suggestions - FIXED
function copyAllEmailSuggestions() {
  if (currentEmailSuggestions.length === 0) {
    showToast('No suggestions to copy', 'error');
    return;
  }
  
  let text = '📧 Email Improvement Suggestions\n';
  text += '='.repeat(50) + '\n\n';
  currentEmailSuggestions.forEach((s, i) => {
    text += `${i+1}. ${s.label} (${s.description})\n`;
    text += `${s.text}\n\n`;
  });
  
  navigator.clipboard.writeText(text).then(() => {
    showToast(`✅ ${currentEmailSuggestions.length} suggestions copied!`);
  }).catch(() => {
    // Fallback
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    showToast(`✅ ${currentEmailSuggestions.length} suggestions copied!`);
  });
}

// Save email to history - FIXED
async function saveEmailToHistory(originalEmail, suggestions, usedThread) {
  try {
    // Check if we already have this entry (prevent duplicates)
    const result = await chrome.storage.local.get(['seoHistory']);
    const history = result.seoHistory || [];
    
    // Check for duplicate (same original email within last 5 seconds)
    const now = Date.now();
    const duplicate = history.some(entry => 
      entry.type === 'email' && 
      entry.original === originalEmail && 
      (now - entry.timestamp) < 5000
    );
    
    if (duplicate) {
      console.log('Email already saved recently, skipping duplicate');
      return true;
    }
    
    const historyEntry = {
      id: now,
      timestamp: now,
      type: 'email',
      keyword: 'Email Improvement',
      original: originalEmail,
      suggestions: suggestions.map(s => ({
        label: s.label,
        text: s.text
      })),
      usedThread: usedThread || false,
      threadContext: usedThread ? currentEmailThread : null
    };
    
    history.unshift(historyEntry);
    await chrome.storage.local.set({ seoHistory: history });
    console.log('✅ Email saved to history');
    return true;
  } catch (error) {
    console.error('Failed to save email history:', error);
    return false;
  }
}

// Clear email results - FIXED
function clearEmailResults() {
  document.getElementById('emailResults').classList.add('hidden');
  document.getElementById('emailInput').value = '';
  document.getElementById('threadInput').value = '';
  document.getElementById('threadInputSection').classList.add('hidden');
  const threadBtn = document.getElementById('analyzeThreadBtn');
  threadBtn.textContent = '📊 Analyze Thread & Suggest';
  threadBtn.classList.remove('active-thread');
  currentEmailSuggestions = [];
  selectedEmailIndex = 0;
  document.getElementById('emailBadge').textContent = 'Best Match';
}

// ============================================================
// EMAIL EVENT LISTENERS - FIXED
// ============================================================

// Improve Email button
document.getElementById('improveEmailBtn').addEventListener('click', function() {
  generateEmailSuggestions(false);
});

// ============================================================
// ANALYZE THREAD BUTTON - COMPLETE FIX
// ============================================================

// Get the analyze thread button
const analyzeThreadBtn = document.getElementById('analyzeThreadBtn');
const threadInputSection = document.getElementById('threadInputSection');
const threadInput = document.getElementById('threadInput');
const emailInput = document.getElementById('emailInput');

// Toggle thread input visibility
analyzeThreadBtn.addEventListener('click', function() {
  const isHidden = threadInputSection.classList.contains('hidden');
  
  if (isHidden) {
    // Show thread input
    threadInputSection.classList.remove('hidden');
    this.textContent = '📊 Hide Thread Input';
    this.classList.add('active-thread');
    threadInput.focus();
    
    // Check if email has content and thread has content, then generate
    if (emailInput.value.trim() && threadInput.value.trim()) {
      setTimeout(() => {
        generateEmailSuggestions(true);
      }, 300);
    } else if (emailInput.value.trim()) {
      showToast('Please paste the email thread for context', 'info');
    } else {
      showToast('Please enter an email message first', 'error');
      emailInput.focus();
    }
  } else {
    // Hide thread input
    threadInputSection.classList.add('hidden');
    this.textContent = '📊 Analyze Thread';
    this.classList.remove('active-thread');
  }
});

// Generate with thread when user presses Shift+Enter in thread input
threadInput.addEventListener('keydown', function(e) {
  if (e.key === 'Enter' && e.shiftKey) {
    e.preventDefault();
    if (emailInput.value.trim()) {
      generateEmailSuggestions(true);
    } else {
      showToast('Please enter an email message first', 'error');
      emailInput.focus();
    }
  }
});

// Also trigger when thread input has content and user clicks the main button
analyzeThreadBtn.addEventListener('click', function(e) {
  // This is handled by the main toggle above
  // But we also want to ensure generation happens if both fields have content
  const isHidden = threadInputSection.classList.contains('hidden');
  if (!isHidden && threadInput.value.trim() && emailInput.value.trim()) {
    // If thread section is visible and has content, generate
    generateEmailSuggestions(true);
  }
});

// Analyze Thread button - fixed toggle
document.getElementById('analyzeThreadBtn').addEventListener('click', function() {
  const threadSection = document.getElementById('threadInputSection');
  const isHidden = threadSection.classList.contains('hidden');
  threadSection.classList.toggle('hidden');
  
  if (isHidden) {
    this.textContent = '📊 Hide Thread Input';
    this.classList.add('active-thread');
    document.getElementById('threadInput').focus();
  } else {
    this.textContent = '📊 Analyze Thread & Suggest';
    this.classList.remove('active-thread');
  }
});

// Generate with thread context when user types in thread input
document.getElementById('threadInput').addEventListener('keydown', function(e) {
  if (e.key === 'Enter' && e.shiftKey) {
    e.preventDefault();
    generateEmailSuggestions(true);
  }
});

// Email Enter key support (Ctrl+Enter)
document.getElementById('emailInput').addEventListener('keydown', function(e) {
  if (e.key === 'Enter' && e.ctrlKey) {
    e.preventDefault();
    generateEmailSuggestions(false);
  }
});


const originalAnalyzeClick = analyzeThreadBtn.click;
analyzeThreadBtn.addEventListener('click', function(e) {
  // This will be handled by the main toggle above
  // But we also want to ensure generation happens
  const isHidden = threadSection.classList.contains('hidden');
  if (!isHidden && threadInput.value.trim() && emailInput.value.trim()) {
    // If thread section is visible and has content, generate
    generateEmailSuggestions(true);
  }
});

// Copy selected email button
document.getElementById('copyEmailSuggestionBtn').addEventListener('click', function() {
  if (currentEmailSuggestions.length === 0) {
    showToast('No suggestions to copy', 'error');
    return;
  }
  copyEmailSuggestion(selectedEmailIndex);
});

// Copy all email suggestions button
document.getElementById('copyAllEmailSuggestionsBtn').addEventListener('click', copyAllEmailSuggestions);

// Save email to history button
document.getElementById('saveEmailHistoryBtn').addEventListener('click', async function() {
  if (currentEmailSuggestions.length === 0) {
    showToast('No suggestions to save', 'error');
    return;
  }
  const emailInput = document.getElementById('emailInput');
  const usedThread = !document.getElementById('threadInputSection').classList.contains('hidden') && 
                     document.getElementById('threadInput').value.trim() !== '';
  await saveEmailToHistory(emailInput.value, currentEmailSuggestions, usedThread);
  showToast('✅ Email suggestions saved to history!');
});

// Clear email button
document.getElementById('clearEmailBtn').addEventListener('click', clearEmailResults);

// Make functions globally accessible
window.generateEmailSuggestions = generateEmailSuggestions;
window.selectEmailSuggestion = selectEmailSuggestion;
window.copyEmailSuggestion = copyEmailSuggestion;
window.copyAllEmailSuggestions = copyAllEmailSuggestions;
window.clearEmailResults = clearEmailResults;
window.saveEmailToHistory = saveEmailToHistory;

console.log('✅ Email Improver loaded!');

// ============================================================
// TITLE GENERATOR - FIXED
// ============================================================

// State
let currentTitles = { standard: [], questions: [] };
let currentTitleTab = 'standard';
let isGeneratingTitles = false;
let currentTopicForTitles = '';

// ============================================================
// TITLE GENERATOR FUNCTIONS
// ============================================================

async function generateTitles() {
  const btn = document.getElementById('generateTitlesBtn');
  const results = document.getElementById('titleResults');
  const list = document.getElementById('titleList');
  const topicInput = document.getElementById('titleTopic');
  
  // Check if elements exist
  if (!btn || !results || !list) {
    console.error('Title generator elements not found');
    showToast('Error: Title generator not loaded properly', 'error');
    return;
  }
  
  if (isGeneratingTitles) return;
  
  // Get topic from input
  const topic = topicInput ? topicInput.value.trim() : '';
  if (!topic) {
    showToast('Please enter a healthcare topic', 'error');
    if (topicInput) topicInput.focus();
    return;
  }
  
  currentTopicForTitles = topic;
  
  isGeneratingTitles = true;
  btn.disabled = true;
  btn.textContent = '⏳ Generating...';
  results.classList.remove('hidden');
  list.innerHTML = `
    <div class="title-loading">
      <div class="spinner"></div>
      <p style="margin-top:8px;">Generating SEO-optimized titles for "${topic}"...</p>
    </div>
  `;
  
  try {
    // Get API key
    const { apiKey, model, apiProvider } = await chrome.storage.local.get(['apiKey', 'model', 'apiProvider']);
    if (!apiKey) throw new Error('API key not configured');
    
    const provider = apiProvider || 'gemini';
    const modelName = model || 'gemini-3.5-flash-lite';
    
    // Build the prompt
    const prompt = buildTitlePrompt(topic);
    
    let rawResponse = '';
    let titles = { standard: [], questions: [] };
    
    console.log(`Generating titles with ${provider} API...`);
    
    if (provider === 'openai') {
      const result = await callOpenAI(apiKey, modelName, prompt);
      rawResponse = result.raw;
      titles = parseTitlesResponse(result.raw);
    } else {
      const result = await callGemini(apiKey, modelName, prompt);
      rawResponse = result.raw;
      titles = parseTitlesResponse(result.raw);
    }
    
    // If parsing failed or returned empty, use fallback
    if (titles.standard.length === 0 && titles.questions.length === 0) {
      titles = generateFallbackTitles(topic);
    }
    
    currentTitles = titles;
    
    // Update UI
    updateTitleUI(titles);
    
    showToast(`✅ Generated ${titles.standard.length + titles.questions.length} titles!`);
    
  } catch (error) {
    console.error('Title generation error:', error);
    list.innerHTML = `
      <div class="title-loading">
        <span style="font-size:24px;">⚠️</span>
        <p style="color:#dc2626;margin-top:4px;">Error: ${error.message}</p>
        <button class="secondary-btn" onclick="generateTitles()" style="margin-top:8px;">🔄 Retry</button>
      </div>
    `;
    showToast('Failed to generate titles', 'error');
  } finally {
    isGeneratingTitles = false;
    btn.disabled = false;
    btn.textContent = '🎯 Generate 20 Titles';
  }
}

function updateTitleUI(titles) {
  const totalFound = document.getElementById('titleTotalFound');
  if (totalFound) {
    totalFound.textContent = titles.standard.length + titles.questions.length;
  }
  
  // Update count in the section label
  const titleCount = document.getElementById('titleCount');
  if (titleCount) {
    titleCount.textContent = `${titles.standard.length + titles.questions.length} titles`;
  }
  
  // Update save button
  const saveBtn = document.getElementById('saveTitlesBtn');
  if (saveBtn) {
    saveBtn.style.display = 'inline-block';
  }
  
  renderTitles(titles, currentTitleTab);
}

function renderTitles(titles, tab) {
  const list = document.getElementById('titleList');
  if (!list) return;
  
  const displayTitles = tab === 'standard' ? titles.standard : titles.questions;
  
  if (displayTitles.length === 0) {
    list.innerHTML = `<div class="title-loading"><p>No titles generated. Please try again.</p></div>`;
    return;
  }
  
  let html = '';
  displayTitles.forEach((title, index) => {
    const charCount = title.length;
    let charClass = 'good';
    if (charCount > 70) charClass = 'bad';
    else if (charCount > 65) charClass = 'warning';
    
    // Highlight keyword in title
    const highlightedTitle = highlightKeywordInText(title, currentTopicForTitles || currentKeyword || '');
    
    html += `
      <div class="title-item">
        <span class="title-number">${index + 1}.</span>
        <span class="title-text">${highlightedTitle}</span>
        <span class="title-char-count ${charClass}">${charCount}</span>
        <div class="title-item-actions">
          <button class="copy-title-btn" onclick="copyTitle('${title.replace(/'/g, "\\'")}')">📋</button>
        </div>
      </div>
    `;
  });
  
  list.innerHTML = html;
}

function copyTitle(title) {
  navigator.clipboard.writeText(title).then(() => {
    showToast('✅ Title copied!');
  }).catch(() => {
    showToast('Failed to copy title', 'error');
  });
}

function copyAllTitles() {
  const tab = currentTitleTab;
  const titles = tab === 'standard' ? currentTitles.standard : currentTitles.questions;
  
  if (titles.length === 0) {
    showToast('No titles to copy', 'error');
    return;
  }
  
  let text = `📝 ${tab === 'standard' ? 'Standard' : 'Question'} Titles\n`;
  text += '='.repeat(50) + '\n\n';
  titles.forEach((title, i) => {
    text += `${i+1}. ${title}\n`;
  });
  
  navigator.clipboard.writeText(text).then(() => {
    showToast(`✅ ${titles.length} titles copied!`);
  }).catch(() => {
    showToast('Failed to copy titles', 'error');
  });
}

function exportTitles() {
  const tab = currentTitleTab;
  const titles = tab === 'standard' ? currentTitles.standard : currentTitles.questions;
  
  if (titles.length === 0) {
    showToast('No titles to export', 'error');
    return;
  }
  
  const topic = currentTopicForTitles || currentKeyword || 'Healthcare';
  let text = `📝 SEO Blog Titles: ${topic}\n`;
  text += '='.repeat(60) + `\nGenerated: ${new Date().toLocaleString()}\n`;
  text += `Type: ${tab === 'standard' ? 'Standard' : 'Question'} Titles\n`;
  text += `Total: ${titles.length}\n`;
  text += '='.repeat(60) + '\n\n';
  
  titles.forEach((title, i) => {
    text += `${i+1}. ${title} (${title.length} chars)\n`;
  });
  
  text += '\n' + '='.repeat(60) + '\n';
  text += 'Generated by SEO AI Inserter • Medical SEO Assistant by J.E.Jr.';
  
  navigator.clipboard.writeText(text).then(() => {
    showToast(`✅ ${titles.length} titles exported!`);
  }).catch(() => {
    showToast('Failed to export titles', 'error');
  });
}

async function saveTitlesToHistory() {
  const allTitles = [...currentTitles.standard, ...currentTitles.questions];
  if (allTitles.length === 0) {
    showToast('No titles to save', 'error');
    return;
  }
  
  const historyEntry = {
    id: Date.now(),
    timestamp: Date.now(),
    type: 'titles',
    keyword: currentTopicForTitles || currentKeyword || 'Healthcare',
    titles: {
      standard: currentTitles.standard,
      questions: currentTitles.questions
    },
    total: allTitles.length
  };
  
  try {
    const result = await chrome.storage.local.get(['seoHistory']);
    const history = result.seoHistory || [];
    history.unshift(historyEntry);
    await chrome.storage.local.set({ seoHistory: history });
    showToast(`✅ ${allTitles.length} titles saved to history!`);
  } catch (error) {
    console.error('Save failed:', error);
    showToast('Failed to save titles', 'error');
  }
}

// ============================================================
// TITLE GENERATOR EVENT LISTENERS
// ============================================================

// Generate Titles button
const generateBtn = document.getElementById('generateTitlesBtn');
if (generateBtn) {
  generateBtn.addEventListener('click', generateTitles);
}

// Save Titles button
const saveTitlesBtn = document.getElementById('saveTitlesBtn');
if (saveTitlesBtn) {
  saveTitlesBtn.addEventListener('click', saveTitlesToHistory);
}

// Copy Titles button
const copyTitlesBtn = document.getElementById('copyTitlesBtn');
if (copyTitlesBtn) {
  copyTitlesBtn.addEventListener('click', copyAllTitles);
}

// Export Titles button
const exportTitlesBtn = document.getElementById('exportTitlesBtn');
if (exportTitlesBtn) {
  exportTitlesBtn.addEventListener('click', exportTitles);
}

// Clear Titles button
const clearTitlesBtn = document.getElementById('clearTitlesBtn');
if (clearTitlesBtn) {
  clearTitlesBtn.addEventListener('click', function() {
    const results = document.getElementById('titleResults');
    const topicInput = document.getElementById('titleTopic');
    if (results) results.classList.add('hidden');
    if (topicInput) {
      topicInput.value = '';
      topicInput.focus();
    }
    currentTitles = { standard: [], questions: [] };
    const titleCount = document.getElementById('titleCount');
    if (titleCount) titleCount.textContent = '0 titles';
  });
}

// Title tab switching
document.querySelectorAll('.title-tab').forEach(tab => {
  tab.addEventListener('click', function() {
    document.querySelectorAll('.title-tab').forEach(t => t.classList.remove('active'));
    this.classList.add('active');
    currentTitleTab = this.dataset.tab;
    if (currentTitles.standard.length > 0 || currentTitles.questions.length > 0) {
      renderTitles(currentTitles, currentTitleTab);
    }
  });
});

// Enter key support for title topic
const titleTopicInput = document.getElementById('titleTopic');
if (titleTopicInput) {
  titleTopicInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      generateTitles();
    }
  });
}

// Make functions globally accessible
window.generateTitles = generateTitles;
window.copyTitle = copyTitle;
window.copyAllTitles = copyAllTitles;
window.exportTitles = exportTitles;
window.saveTitlesToHistory = saveTitlesToHistory;

console.log('✅ Title Generator loaded!');

// ============================================================
// TITLE GENERATOR - PROMPT BUILDER
// ============================================================

function buildTitlePrompt(topic) {
  return `You are an expert Healthcare SEO Strategist specializing in Medical SEO, E-E-A-T, YMYL content, healthcare advertising compliance, Google Search, and AI-powered search optimization.

Generate SEO-optimized blog post titles suitable for hospitals, specialist clinics, healthcare providers, and medical practices.

TOPIC: "${topic}"

--- OBJECTIVE ---
Generate:
- 10 informational blog titles
- 10 question-based blog titles

Total: 20 titles.

--- PRIORITY ORDER ---
1. Medical accuracy
2. Search intent alignment
3. Natural readability
4. SEO optimization
5. Character length

--- SEO REQUIREMENTS ---
- Target 55-65 characters (up to 70 if needed)
- Use the exact primary keyword where it reads naturally
- Match informational search intent
- Be evergreen
- Read naturally without keyword stuffing

--- SEARCH INTENT ---
Prioritize topics patients commonly research before seeking medical care:
- Symptoms, Causes, Risk factors, Prevention, Diagnosis
- Treatment options, Recovery, Prognosis
- Lifestyle management, Complications, Screening
- Early detection, When to seek medical care

--- TITLE VARIETY ---
Use diverse structures: How, Why, What, When, Can, Should, Does, Is, Signs of, Symptoms of, Causes of, Risk Factors for, Treatment Options for, Prevention Tips, Recovery Timeline, What to Expect, Types of, Living With, Myths vs Facts, Diagnosis Explained

--- MEDICAL WRITING STANDARDS ---
Titles must be:
- Evidence-based, medically accurate, neutral, educational
- Professional, patient-friendly, appropriate for educated adults
- Free of unnecessary medical jargon

--- E-E-A-T & YMYL ---
Every title should:
- Demonstrate medical expertise
- Address genuine patient concerns
- Reflect real search behavior
- Support topical authority
- Avoid misleading implications and unsupported medical claims
- Encourage informed healthcare decisions

--- HEALTHCARE COMPLIANCE ---
Do NOT create titles that:
- Guarantee results, promise cures, claim superiority
- Compare providers, exaggerate outcomes
- Encourage unnecessary treatment
- Create unrealistic expectations
- Use fear-based messaging

--- PROHIBITED WORDS ---
Do not use: Best, Top, Leading, Premier, World-Class, Advanced, Revolutionary, Breakthrough, State-of-the-Art, Miracle, Guaranteed, Fastest, Safest, No. 1, Ultimate, Exclusive, Superior, Cutting-Edge

Also avoid: Clickbait, ALL CAPS, Emojis, Excessive punctuation, Sensational wording, Emotional manipulation

--- LOCATION RULE ---
Do not mention any country, city, or location unless explicitly requested.

--- QUALITY REQUIREMENTS ---
Every title must be unique, non-duplicative, medically accurate, search-intent focused, SEO-friendly, natural sounding, and ethically click-worthy.

--- OUTPUT FORMAT ---
Return ONLY the titles in this exact format:

STANDARD TITLES:
1. [title]
2. [title]
...
10. [title]

QUESTION TITLES:
1. [title]
2. [title]
...
10. [title]

Generate 20 high-quality, SEO-optimized titles for "${topic}" following all the rules above.`;
}

// ============================================================
// TITLE GENERATOR - RESPONSE PARSER
// ============================================================

function parseTitlesResponse(response) {
  const result = { standard: [], questions: [] };
  
  // Look for standard titles section
  const standardMatch = response.match(/STANDARD TITLES:?([\s\S]*?)(?=QUESTION TITLES:|$)/i);
  if (standardMatch) {
    const lines = standardMatch[1].split('\n');
    for (const line of lines) {
      const trimmed = line.trim();
      const match = trimmed.match(/^\s*\d+[\.\)]\s*(.+)/);
      if (match) {
        const title = match[1].trim();
        if (title && title.length > 5) {
          result.standard.push(title);
        }
      }
    }
  }
  
  // If standard titles weren't found, try alternative pattern
  if (result.standard.length === 0) {
    const allLines = response.split('\n');
    let inStandard = false;
    let standardCount = 0;
    
    for (const line of allLines) {
      const trimmed = line.trim();
      if (trimmed.match(/^STANDARD TITLES/i) || trimmed.match(/^INFORMATIONAL TITLES/i)) {
        inStandard = true;
        continue;
      }
      if (trimmed.match(/^QUESTION TITLES/i) || trimmed.match(/^QUESTION-BASED TITLES/i)) {
        inStandard = false;
        continue;
      }
      
      if (inStandard) {
        const match = trimmed.match(/^\s*\d+[\.\)]\s*(.+)/);
        if (match) {
          const title = match[1].trim();
          if (title && title.length > 5 && standardCount < 10) {
            result.standard.push(title);
            standardCount++;
          }
        }
      }
    }
  }
  
  // Look for question titles section
  const questionMatch = response.match(/QUESTION TITLES:?([\s\S]*?)$/i);
  if (questionMatch) {
    const lines = questionMatch[1].split('\n');
    for (const line of lines) {
      const trimmed = line.trim();
      const match = trimmed.match(/^\s*\d+[\.\)]\s*(.+)/);
      if (match) {
        const title = match[1].trim();
        if (title && title.length > 5) {
          result.questions.push(title);
        }
      }
    }
  }
  
  // If question titles weren't found, try alternative pattern
  if (result.questions.length === 0) {
    const allLines = response.split('\n');
    let inQuestions = false;
    let questionCount = 0;
    
    for (const line of allLines) {
      const trimmed = line.trim();
      if (trimmed.match(/^QUESTION TITLES/i) || trimmed.match(/^QUESTION-BASED TITLES/i)) {
        inQuestions = true;
        continue;
      }
      
      if (inQuestions) {
        const match = trimmed.match(/^\s*\d+[\.\)]\s*(.+)/);
        if (match) {
          const title = match[1].trim();
          if (title && title.length > 5 && questionCount < 10) {
            result.questions.push(title);
            questionCount++;
          }
        }
      }
    }
  }
  
  return result;
}

// ============================================================
// TITLE GENERATOR - FALLBACK
// ============================================================

function generateFallbackTitles(topic) {
  const words = topic.split(' ');
  const mainWord = words[0] || topic;
  
  const standard = [
    `Understanding ${topic}: A Comprehensive Overview`,
    `Common Symptoms of ${topic} You Should Know`,
    `What Causes ${topic}? Risk Factors and Prevention`,
    `${topic} Diagnosis: What to Expect`,
    `Treatment Options for ${topic}: A Patient's Guide`,
    `Recovery Timeline After ${topic} Diagnosis`,
    `Lifestyle Changes to Manage ${topic}`,
    `When to See a Doctor About ${topic}`,
    `${topic} Prevention: Tips for Better Health`,
    `Everything You Need to Know About ${topic}`
  ];
  
  const questions = [
    `What Are the Early Signs of ${topic}?`,
    `How Is ${topic} Diagnosed?`,
    `What Are the Treatment Options for ${topic}?`,
    `Can ${topic} Be Prevented?`,
    `What Causes ${topic} to Develop?`,
    `When Should You Seek Help for ${topic}?`,
    `How Long Does Recovery From ${topic} Take?`,
    `What Are the Risk Factors for ${topic}?`,
    `Is ${topic} Serious?`,
    `What Happens If ${topic} Is Left Untreated?`
  ];
  
  return { standard, questions };
}

// ============================================================
// CITATION SEARCH FUNCTIONS
// ============================================================

async function searchCredibleSources(keyword) {
  const btn = document.getElementById('findCitationsBtn');
  const results = document.getElementById('citationResults');
  const list = document.getElementById('citationList');
  const countEl = document.getElementById('citationCount');
  
  if (isSearchingCitations) return;
  
  isSearchingCitations = true;
  btn.disabled = true;
  btn.textContent = '⏳ Searching...';
  results.classList.remove('hidden');
  list.innerHTML = `<div class="citation-loading"><span style="font-size:24px;">🔍</span><p>Searching for credible sources...</p></div>`;
  
  try {
    const allCitations = [];
    
    // 1. Try Wikipedia
    try {
      const wikiResults = await searchWikipediaCitations(keyword);
      allCitations.push(...wikiResults);
    } catch (e) { console.log('Wikipedia search skipped'); }
    
    // 2. Try PubMed
    try {
      const pubmedResults = await searchPubMedCitations(keyword);
      allCitations.push(...pubmedResults);
    } catch (e) { console.log('PubMed search skipped'); }
    
    // 3. Try domain search
    try {
      const domainResults = await searchDomainsForKeyword(keyword);
      allCitations.push(...domainResults);
    } catch (e) { console.log('Domain search skipped'); }
    
    // Remove duplicates
    const uniqueCitations = [];
    const seenTitles = new Set();
    allCitations.forEach(c => {
      const key = c.title.toLowerCase().substring(0, 50);
      if (!seenTitles.has(key)) {
        seenTitles.add(key);
        uniqueCitations.push(c);
      }
    });
    
    uniqueCitations.sort((a, b) => b.relevance - a.relevance);
    
    if (uniqueCitations.length === 0) {
      uniqueCitations.push(...generateSmartCitations(keyword));
    }
    
    currentCitations = uniqueCitations.slice(0, 15);
    countEl.textContent = `${currentCitations.length} sources`;
    document.getElementById('citationTotalFound').textContent = currentCitations.length;
    renderCitations(currentCitations);
    document.getElementById('refreshCitationsBtn').style.display = 'inline-block';
    
  } catch (error) {
    list.innerHTML = `<div class="citation-empty"><span class="icon">⚠️</span><p>Error: ${error.message}</p></div>`;
  } finally {
    isSearchingCitations = false;
    btn.disabled = false;
    btn.textContent = '🔍 Find Credible Sources';
  }
}

async function searchWikipediaCitations(keyword) {
  const results = [];
  try {
    const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(keyword)}&format=json&origin=*`;
    const response = await fetch(searchUrl);
    const data = await response.json();
    
    if (data.query?.search) {
      for (const result of data.query.search.slice(0, 3)) {
        const pageUrl = `https://en.wikipedia.org/w/api.php?action=query&prop=extracts&exintro&explaintext&titles=${encodeURIComponent(result.title)}&format=json&origin=*`;
        const pageResponse = await fetch(pageUrl);
        const pageData = await pageResponse.json();
        const pages = pageData.query.pages;
        const pageId = Object.keys(pages)[0];
        const extract = pages[pageId].extract || '';
        
        let snippet = '';
        const sentences = extract.match(/[^.!?]+[.!?]+/g) || [];
        for (const sentence of sentences) {
          if (sentence.toLowerCase().includes(keyword.toLowerCase())) {
            snippet = sentence.trim();
            break;
          }
        }
        if (!snippet && sentences.length > 0) snippet = sentences[0].trim();
        
        if (snippet) {
          results.push({
            title: result.title,
            url: `https://en.wikipedia.org/wiki/${encodeURIComponent(result.title.replace(/ /g, '_'))}`,
            domain: 'wikipedia.org',
            type: 'edu',
            sourceName: 'Wikipedia',
            relevance: Math.min((result.wordCount || 50) / 100, 0.9),
            snippet: snippet.substring(0, 200) + (snippet.length > 200 ? '...' : '')
          });
        }
      }
    }
  } catch (e) { console.error('Wikipedia error:', e); }
  return results;
}

async function searchPubMedCitations(keyword) {
  const results = [];
  try {
    const searchUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=${encodeURIComponent(keyword)}&retmax=3&retmode=json`;
    const response = await fetch(searchUrl);
    const data = await response.json();
    
    if (data.esearchresult?.idlist?.length > 0) {
      const ids = data.esearchresult.idlist.slice(0, 3);
      const summaryUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&id=${ids.join(',')}&retmode=json`;
      const summaryResponse = await fetch(summaryUrl);
      const summaryData = await summaryResponse.json();
      
      if (summaryData.result) {
        for (const id of ids) {
          const article = summaryData.result[id];
          if (article) {
            results.push({
              title: (article.title || 'Medical Research').substring(0, 100) + '...',
              url: `https://pubmed.ncbi.nlm.nih.gov/${id}/`,
              domain: 'pubmed.ncbi.nlm.nih.gov',
              type: 'gov',
              sourceName: 'PubMed (NIH)',
              relevance: 0.85,
              snippet: article.title ? article.title.substring(0, 150) + '...' : 'Peer-reviewed medical research.'
            });
          }
        }
      }
    }
  } catch (e) { console.error('PubMed error:', e); }
  return results;
}

async function searchDomainsForKeyword(keyword) {
  const results = [];
  const keywordLower = keyword.toLowerCase();
  
  for (const source of CREDIBLE_SOURCES.slice(0, 8)) {
    try {
      const url = `https://${source.domain}`;
      const response = await fetch(url, { signal: AbortSignal.timeout(3000) });
      
      if (response.ok) {
        const text = await response.text();
        const textLower = text.toLowerCase();
        
        if (textLower.includes(keywordLower)) {
          let relevance = 0.3;
          const words = keywordLower.split(' ');
          words.forEach(word => { if (word.length > 3 && textLower.includes(word)) relevance += 0.15; });
          relevance = Math.min(relevance, 0.9);
          
          const titleMatch = text.match(/<title>([^<]*)<\/title>/i);
          const title = titleMatch ? titleMatch[1].trim() : source.name;
          const snippet = findTextSnippet(text, keyword);
          
          results.push({
            title: title.length > 100 ? title.substring(0, 100) + '...' : title,
            url: url,
            domain: source.domain,
            type: source.type,
            sourceName: source.name,
            relevance: relevance,
            snippet: snippet || `Relevant ${source.type} source for ${keyword}.`
          });
        }
      }
    } catch (e) { continue; }
  }
  return results;
}

function findTextSnippet(text, keyword) {
  const keywordLower = keyword.toLowerCase();
  const textLower = text.toLowerCase();
  const index = textLower.indexOf(keywordLower);
  
  if (index === -1) {
    const words = keywordLower.split(' ');
    for (const word of words) {
      if (word.length > 3) {
        const wordIndex = textLower.indexOf(word);
        if (wordIndex !== -1) {
          const start = Math.max(0, wordIndex - 60);
          const end = Math.min(text.length, wordIndex + 140);
          let snippet = text.substring(start, end);
          if (start > 0) snippet = '...' + snippet;
          if (end < text.length) snippet = snippet + '...';
          return snippet;
        }
      }
    }
    return null;
  }
  
  const start = Math.max(0, index - 60);
  const end = Math.min(text.length, index + keywordLower.length + 100);
  let snippet = text.substring(start, end);
  if (start > 0) snippet = '...' + snippet;
  if (end < text.length) snippet = snippet + '...';
  return snippet;
}

function generateSmartCitations(keyword) {
  const words = keyword.split(' ');
  const mainTopic = words.slice(0, 3).join(' ');
  
  return [
    {
      title: `${mainTopic}: Clinical Overview and Guidelines`,
      url: `https://www.ncbi.nlm.nih.gov/books/`,
      domain: 'ncbi.nlm.nih.gov',
      type: 'gov',
      sourceName: 'NCBI Bookshelf',
      relevance: 0.85,
      snippet: `Comprehensive clinical information on ${mainTopic} from the National Center for Biotechnology Information.`
    },
    {
      title: `${mainTopic} - Patient Education Resources`,
      url: `https://medlineplus.gov/`,
      domain: 'medlineplus.gov',
      type: 'gov',
      sourceName: 'MedlinePlus',
      relevance: 0.75,
      snippet: `Patient-friendly information about ${mainTopic} from the National Library of Medicine.`
    },
    {
      title: `Understanding ${mainTopic}: A Comprehensive Guide`,
      url: `https://www.mayoclinic.org/`,
      domain: 'mayoclinic.org',
      type: 'health',
      sourceName: 'Mayo Clinic',
      relevance: 0.70,
      snippet: `Expert-reviewed information on ${mainTopic} including symptoms, causes, and treatment options.`
    }
  ];
}

function renderCitations(sources) {
  const list = document.getElementById('citationList');
  const filtered = citationFilter === 'all' ? sources : sources.filter(s => s.type === citationFilter);
  
  if (filtered.length === 0) {
    list.innerHTML = `<div class="citation-empty"><span class="icon">📭</span><p>No ${citationFilter !== 'all' ? citationFilter : ''} sources found.</p></div>`;
    return;
  }
  
  let html = '';
  filtered.forEach((source, index) => {
    const typeLabel = { 'gov': '🏛️ Government', 'edu': '🎓 Educational', 'health': '🏥 Health' }[source.type] || '📄 Other';
    const relevanceClass = source.relevance > 0.6 ? 'high' : (source.relevance > 0.3 ? 'medium' : 'low');
    const relevanceLabel = source.relevance > 0.6 ? 'High' : (source.relevance > 0.3 ? 'Medium' : 'Low');
    
    html += `
      <div class="citation-item" data-type="${source.type}">
        <div class="citation-item-header">
          <span class="citation-title"><a href="${source.url}" target="_blank" rel="noopener">${source.title}</a></span>
          <span class="citation-source-type ${source.type}">${source.type}</span>
        </div>
        <div class="citation-details">
          <span class="source">${source.sourceName}</span>
          <span style="margin:0 6px;color:#ddd;">|</span>
          <span>${source.domain}</span>
          <span style="margin:0 6px;color:#ddd;">|</span>
          <span class="citation-relevance ${relevanceClass}">${relevanceLabel} relevance</span>
        </div>
        <div class="citation-details" style="font-size:13px;color:#555;margin-top:4px;">"${source.snippet}"</div>
        <div class="citation-item-actions">
          <button class="copy-citation-btn" onclick="copyCitation(${index})">📋 Copy Citation</button>
          <button onclick="openCitation(${index})">🔗 Open Source</button>
        </div>
      </div>
    `;
  });
  list.innerHTML = html;
}

function copyCitation(index) {
  const source = currentCitations[index];
  if (!source) return;
  const citation = `${source.title}. ${source.sourceName}. ${source.url}. Accessed ${new Date().toLocaleDateString()}.`;
  navigator.clipboard.writeText(citation);
  showToast('✅ Citation copied!');
}

function openCitation(index) {
  const source = currentCitations[index];
  if (source?.url) chrome.tabs.create({ url: source.url });
}

function copyAllCitations() {
  if (currentCitations.length === 0) { showToast('No citations to copy', 'error'); return; }
  let text = '📚 Citations for SEO AI Inserter\n' + '='.repeat(50) + '\n\n';
  currentCitations.forEach((s, i) => {
    text += `${i+1}. ${s.title}\n   Source: ${s.sourceName} (${s.type.toUpperCase()})\n   URL: ${s.url}\n   Relevance: ${Math.round(s.relevance * 100)}%\n   Snippet: "${s.snippet}"\n\n`;
  });
  navigator.clipboard.writeText(text);
  showToast(`✅ ${currentCitations.length} citations copied!`);
}

function exportCitations() {
  if (currentCitations.length === 0) { showToast('No citations to export', 'error'); return; }
  let text = '📚 Citation Export - SEO AI Inserter\n' + '='.repeat(60) + `\nGenerated: ${new Date().toLocaleString()}\nTotal: ${currentCitations.length}\n` + '='.repeat(60) + '\n\n';
  currentCitations.forEach((s, i) => {
    text += `[${i+1}] ${s.title}\n    Source: ${s.sourceName}\n    Type: ${s.type.toUpperCase()}\n    URL: ${s.url}\n    Relevance: ${Math.round(s.relevance * 100)}%\n    Snippet: "${s.snippet}"\n\n`;
  });
  navigator.clipboard.writeText(text);
  showToast(`✅ ${currentCitations.length} citations exported!`);
}

function showToast(message, type = 'success') {
  let toast = document.getElementById('customToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'customToast';
    toast.style.cssText = `position:fixed;bottom:20px;left:50%;transform:translateX(-50%);padding:12px 24px;border-radius:8px;color:white;font-size:14px;font-weight:500;z-index:10000;display:none;animation:slideUp 0.3s ease;box-shadow:0 4px 12px rgba(0,0,0,0.15);max-width:90%;text-align:center;`;
    document.body.appendChild(toast);
    const style = document.createElement('style');
    style.textContent = `@keyframes slideUp{from{opacity:0;transform:translateX(-50%) translateY(20px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}`;
    document.head.appendChild(style);
  }
  
  toast.textContent = message;
  if (type === 'success') {
    toast.style.background = '#34a853';
  } else if (type === 'error') {
    toast.style.background = '#dc2626';
  } else {
    toast.style.background = '#4f8cf7';
  }
  toast.style.display = 'block';
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => { toast.style.display = 'none'; }, 3000);
}

// ============================================================
// CITATION EVENT LISTENERS
// ============================================================

document.getElementById('findCitationsBtn').addEventListener('click', () => {
  if (!currentKeyword) { showToast('Please analyze an article first', 'error'); return; }
  searchCredibleSources(currentKeyword);
});

document.getElementById('refreshCitationsBtn').addEventListener('click', () => {
  if (currentKeyword) searchCredibleSources(currentKeyword);
});

document.getElementById('copyCitationsBtn').addEventListener('click', copyAllCitations);
document.getElementById('exportCitationsBtn').addEventListener('click', exportCitations);

document.querySelectorAll('.filter-chip').forEach(chip => {
  chip.addEventListener('click', function() {
    document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
    this.classList.add('active');
    citationFilter = this.dataset.type;
    if (currentCitations.length > 0) renderCitations(currentCitations);
  });
});

// Make functions globally accessible
window.copyCitation = copyCitation;
window.openCitation = openCitation;
window.searchCredibleSources = searchCredibleSources;
window.showToast = showToast;

console.log('✅ Citation Generator loaded!');

// ============================================================
// NICHE PERSISTENCE
// ============================================================

// Load saved niche preference
function loadNichePreference() {
  chrome.storage.local.get(['selectedNiche'], (result) => {
    if (result.selectedNiche) {
      const select = document.getElementById('nicheSelect');
      if (select) {
        select.value = result.selectedNiche;
        console.log(`📂 Loaded niche preference: ${result.selectedNiche}`);
      }
    }
  });
}

// Save niche preference
function saveNichePreference(niche) {
  chrome.storage.local.set({ selectedNiche: niche }, () => {
    console.log(`💾 Saved niche preference: ${niche}`);
  });
}

// Add event listener to niche select
document.getElementById('nicheSelect').addEventListener('change', function() {
  saveNichePreference(this.value);
});

// ============================================================
// INITIALIZATION
// ============================================================
console.log('SEO AI Inserter popup loaded - Auto-save & Persistence enabled!');

// Load saved niche preference
loadNichePreference();

// Load saved state when popup opens
loadState();

// Make functions globally accessible for debugging
window.__SEO_AI = {
  debugInfo: () => debugInfo,
  currentSuggestions: () => currentSuggestions,
  currentBestMatch: () => currentBestMatch,
  autoSaveLocalHistory: autoSaveLocalHistory,
  autoSaveCentralHistory: autoSaveCentralHistory,
  saveState: saveState,
  loadState: loadState,
  restoreResults: restoreResults,
  getCurrentNiche: getCurrentNiche,
  NICHE_CONFIG: NICHE_CONFIG
};

// ============================================================
// TAB SWITCHING
// ============================================================

// Get all tab buttons and content
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = {
  insertion: document.getElementById('tab-insertion'),
  titles: document.getElementById('tab-titles'),
  email: document.getElementById('tab-email')
};

// Tab switching function
function switchTab(tabName) {
  // Update button states
  tabButtons.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });
  
  // Update content visibility
  Object.keys(tabContents).forEach(key => {
    tabContents[key].classList.toggle('active', key === tabName);
  });
  
  // Save active tab preference
  chrome.storage.local.set({ activeTab: tabName });
}

// Add click listeners to tab buttons
tabButtons.forEach(btn => {
  btn.addEventListener('click', function() {
    const tabName = this.dataset.tab;
    switchTab(tabName);
  });
});

// Load saved tab preference
chrome.storage.local.get(['activeTab'], (result) => {
  const savedTab = result.activeTab || 'insertion';
  switchTab(savedTab);
});


document.getElementById('clearTitlesBtn').addEventListener('click', function() {
  document.getElementById('titleResults').classList.add('hidden');
  document.getElementById('titleTopic').value = '';
  document.getElementById('titleTopic').focus();
  currentTitles = { standard: [], questions: [] };
  document.getElementById('titleCount').textContent = '0 titles';
});