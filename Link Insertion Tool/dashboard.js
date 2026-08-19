// Dashboard - History Viewer
let historyData = [];

document.addEventListener('DOMContentLoaded', () => {
  loadHistory();
  
  document.getElementById('refreshBtn').addEventListener('click', loadHistory);
  document.getElementById('backBtn').addEventListener('click', () => window.close());
  document.getElementById('searchInput').addEventListener('input', filterHistory);
  document.getElementById('sortSelect').addEventListener('change', filterHistory);
  document.getElementById('clearFiltersBtn').addEventListener('click', clearFilters);
  document.getElementById('exportAllBtn').addEventListener('click', exportAll);
  document.getElementById('clearAllBtn').addEventListener('click', clearAll);
});

function loadHistory() {
  chrome.storage.local.get(['seoHistory'], (result) => {
    historyData = result.seoHistory || [];
    updateStats();
    renderHistory();
  });
}

function updateStats() {
  document.getElementById('totalEntries').textContent = historyData.length;
  
  // Count title entries
  const titleEntries = historyData.filter(e => e.type === 'titles');
  const insertionEntries = historyData.filter(e => e.type !== 'titles');
  
  const uniqueKeywords = new Set(historyData.map(e => e.keyword));
  document.getElementById('uniqueKeywords').textContent = uniqueKeywords.size;
  
  if (historyData.length > 0) {
    const avgScore = historyData.reduce((sum, e) => sum + (e.score || 0), 0) / historyData.length;
    document.getElementById('avgScore').textContent = `${Math.round(avgScore)}%`;
    
    const lastEntry = historyData[0];
    const lastDate = new Date(lastEntry.timestamp);
    document.getElementById('lastAnalysis').textContent = formatDate(lastDate);
  } else {
    document.getElementById('avgScore').textContent = '0%';
    document.getElementById('lastAnalysis').textContent = 'Never';
  }
}

function renderHistory() {
  const container = document.getElementById('historyContainer');
  const search = document.getElementById('searchInput').value.toLowerCase().trim();
  const sort = document.getElementById('sortSelect').value;
  
  let filtered = [...historyData];
  
  // Apply search
  if (search) {
    filtered = filtered.filter(entry => 
      entry.keyword.toLowerCase().includes(search) ||
      (entry.heading && entry.heading.toLowerCase().includes(search)) ||
      (entry.original && entry.original.toLowerCase().includes(search))
    );
  }
  
  // Sort
  switch(sort) {
    case 'newest':
      filtered.sort((a, b) => b.timestamp - a.timestamp);
      break;
    case 'oldest':
      filtered.sort((a, b) => a.timestamp - b.timestamp);
      break;
    case 'score':
      filtered.sort((a, b) => (b.score || 0) - (a.score || 0));
      break;
    case 'keyword':
      filtered.sort((a, b) => a.keyword.localeCompare(b.keyword));
      break;
  }
  
  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon">📭</span>
        <h3>${historyData.length === 0 ? 'No History Yet' : 'No Matches Found'}</h3>
        <p>${historyData.length === 0 ? 'Run your first analysis and click "Save to History" to start tracking your SEO work.' : 'Try adjusting your search or filters.'}</p>
      </div>
    `;
    return;
  }
  
  let html = '';
  
  filtered.forEach((entry) => {
    const date = new Date(entry.timestamp);
    const dateStr = formatDate(date);
    const timeStr = date.toLocaleTimeString();
    
    // ============================================================
    // TITLE GENERATOR HISTORY
    // ============================================================
    if (entry.type === 'titles') {
      html += `
        <div class="history-entry">
          <div class="history-entry-header">
            <div class="entry-keyword">
              📝 Title Generation
            </div>
            <div class="entry-meta">
              <span>📅 ${dateStr}</span>
              <span>🕐 ${timeStr}</span>
              <span>📊 ${entry.total || 0} titles</span>
            </div>
          </div>
          <div class="entry-heading">📍 Topic: ${escapeHtml(entry.keyword)}</div>
          <div class="entry-content" style="grid-template-columns:1fr;">
            <div class="entry-suggestions">
              <strong>📋 Standard Titles (${entry.titles?.standard?.length || 0})</strong>
              ${entry.titles?.standard?.map((title, i) => `
                <div class="suggestion-item">
                  <span class="suggestion-label">${i+1}.</span>
                  <div>${highlightKeyword(escapeHtml(title), entry.keyword)}</div>
                </div>
              `).join('') || ''}
            </div>
            <div class="entry-suggestions" style="margin-top:8px;">
              <strong>❓ Question Titles (${entry.titles?.questions?.length || 0})</strong>
              ${entry.titles?.questions?.map((title, i) => `
                <div class="suggestion-item">
                  <span class="suggestion-label">${i+1}.</span>
                  <div>${highlightKeyword(escapeHtml(title), entry.keyword)}</div>
                </div>
              `).join('') || ''}
            </div>
          </div>
          <div class="entry-actions">
            <button class="copy-entry-btn" data-id="${entry.id || entry.timestamp}">📋 Copy All</button>
            <button class="delete-entry-btn" data-id="${entry.id || entry.timestamp}">🗑️ Delete</button>
          </div>
        </div>
      `;
      return;
    }
    
    // ============================================================
    // EMAIL IMPROVEMENT HISTORY - In renderHistory function
    // ============================================================
    if (entry.type === 'email') {
      html += `
        <div class="history-entry">
          <div class="history-entry-header">
            <div class="entry-keyword">
              ✉️ Email Improvement
            </div>
            <div class="entry-meta">
              <span>📅 ${dateStr}</span>
              <span>🕐 ${timeStr}</span>
              <span>📊 ${entry.suggestions?.length || 0} suggestions</span>
              ${entry.usedThread ? '<span style="background:#e8f0fe;padding:2px 10px;border-radius:12px;font-size:10px;color:#4f8cf7;">🧵 Thread Analyzed</span>' : ''}
            </div>
          </div>
          <div class="entry-heading">📍 Original Email</div>
          <div class="entry-content" style="grid-template-columns:1fr;">
            <div class="entry-original">
              <strong>📄 Original</strong>
              <p>${escapeHtml(entry.original || 'N/A')}</p>
            </div>
            <div class="entry-suggestions" style="margin-top:8px;">
              <strong>✨ Improved Suggestions</strong>
              ${entry.suggestions?.map((s, i) => `
                <div class="suggestion-item">
                  <span class="suggestion-label">${s.label || `Option ${i+1}`}</span>
                  <div>${escapeHtml(s.text || '')}</div>
                </div>
              `).join('') || ''}
            </div>
            ${entry.threadContext ? `
              <div class="entry-original" style="margin-top:8px;">
                <strong>🧵 Thread Context</strong>
                <p>${escapeHtml(entry.threadContext)}</p>
              </div>
            ` : ''}
          </div>
          <div class="entry-actions">
            <button class="copy-entry-btn" data-id="${entry.id || entry.timestamp}">📋 Copy All</button>
            <button class="delete-entry-btn" data-id="${entry.id || entry.timestamp}">🗑️ Delete</button>
          </div>
        </div>
      `;
      return;
    }

    // ============================================================
// ANALYZE THREAD BUTTON - FIXED
// ============================================================

// Get the analyze thread button
const analyzeThreadBtn = document.getElementById('analyzeThreadBtn');
const threadSection = document.getElementById('threadInputSection');
const threadInput = document.getElementById('threadInput');
const emailInput = document.getElementById('emailInput');

// Toggle thread input visibility AND generate suggestions when clicked
analyzeThreadBtn.addEventListener('click', function() {
  const isHidden = threadSection.classList.contains('hidden');
  
  if (isHidden) {
    // Show thread input
    threadSection.classList.remove('hidden');
    this.textContent = '📊 Generating with Thread...';
    this.classList.add('active-thread');
    threadInput.focus();
    
    // Check if email has content, then generate with thread
    if (emailInput.value.trim()) {
      // Small delay to let the UI update
      setTimeout(() => {
        generateEmailSuggestions(true);
      }, 300);
    } else {
      showToast('Please enter an email message first', 'error');
      emailInput.focus();
    }
  } else {
    // Hide thread input
    threadSection.classList.add('hidden');
    this.textContent = '📊 Analyze Thread & Suggest';
    this.classList.remove('active-thread');
  }
});

// Also generate when user presses Shift+Enter in thread input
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

// Also add a "Generate with Thread" button inside the thread section
// Add this after the thread textarea in popup.html or dynamically
    
    // ============================================================
    // INSERTION TOOL HISTORY (Existing code)
    // ============================================================
    
    // Build suggestions HTML
    let suggestionsHtml = '';
    const suggestionLabels = ['🌿 Most Natural', '🏥 Clinical Context', '💙 Patient Care', '🔄 Treatment Referral'];
    
    if (entry.suggestions) {
      suggestionLabels.forEach((label, i) => {
        const key = `option${i+1}`;
        const text = entry.suggestions[key] || '';
        if (text) {
          suggestionsHtml += `
            <div class="suggestion-item">
              <span class="suggestion-label">${label}</span>
              <div>${highlightKeyword(text, entry.keyword)}</div>
            </div>
          `;
        }
      });
    }
    
    // Factors
    let factorsHtml = '';
    if (entry.factors && entry.factors.length > 0) {
      factorsHtml = `<div class="entry-factors">📌 ${entry.factors.join(' • ')}</div>`;
    }
    
    html += `
      <div class="history-entry">
        <div class="history-entry-header">
          <div class="entry-keyword">
            ${highlightKeyword(entry.keyword, entry.keyword)}
          </div>
          <div class="entry-meta">
            <span>📅 ${dateStr}</span>
            <span>🕐 ${timeStr}</span>
            <span>📊 Score: <span class="entry-score">${entry.score || 0}%</span></span>
          </div>
        </div>
        <div class="entry-heading">📍 ${escapeHtml(entry.heading || 'No heading')}</div>
        ${factorsHtml}
        <div class="entry-content">
          <div class="entry-original">
            <strong>📄 Original</strong>
            <p>${highlightKeyword(escapeHtml(entry.original || ''), entry.keyword)}</p>
          </div>
          <div class="entry-suggestions">
            <strong>✨ Suggestions</strong>
            ${suggestionsHtml}
          </div>
        </div>
        <div class="entry-actions">
          <button class="copy-entry-btn" data-id="${entry.id || entry.timestamp}">📋 Copy All</button>
          <button class="delete-entry-btn" data-id="${entry.id || entry.timestamp}">🗑️ Delete</button>
        </div>
      </div>
    `;
  });
  
  container.innerHTML = html;
  
  // Add event listeners for copy and delete buttons
  document.querySelectorAll('.copy-entry-btn').forEach(btn => {
    btn.addEventListener('click', copyEntry);
  });
  
  document.querySelectorAll('.delete-entry-btn').forEach(btn => {
    btn.addEventListener('click', deleteEntry);
  });
}

function highlightKeyword(text, keyword) {
  if (!keyword || !text) return text;
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  return text.replace(regex, '<span class="keyword-highlight">$1</span>');
}

function escapeHtml(text) {
  if (!text) return '';
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function formatDate(date) {
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return date.toLocaleDateString('en-SG', options);
}

function filterHistory() {
  renderHistory();
}

function clearFilters() {
  document.getElementById('searchInput').value = '';
  document.getElementById('sortSelect').value = 'newest';
  renderHistory();
}

function copyEntry(e) {
  const id = parseInt(e.target.dataset.id);
  const entry = historyData.find(e => (e.id || e.timestamp) === id);
  if (!entry) return;
  
  let text = '';
  
  if (entry.type === 'titles') {
    text = `
═══════════════════════════════════════
  SEO AI Inserter - Title Export
═══════════════════════════════════════

📌 TOPIC: ${entry.keyword}
📅 DATE: ${new Date(entry.timestamp).toLocaleString()}

─────────────────────────────────────
📋 STANDARD TITLES (${entry.titles?.standard?.length || 0}):
${entry.titles?.standard?.map((title, i) => `  ${i+1}. ${title}`).join('\n') || '  None'}

─────────────────────────────────────
❓ QUESTION TITLES (${entry.titles?.questions?.length || 0}):
${entry.titles?.questions?.map((title, i) => `  ${i+1}. ${title}`).join('\n') || '  None'}

═══════════════════════════════════════
  v1.0.0 • Medical SEO Assistant by J.E.Jr.
═══════════════════════════════════════
`;
  } else if (entry.type === 'email') {
    text = `
═══════════════════════════════════════
  SEO AI Inserter - Email Export
═══════════════════════════════════════

📌 TYPE: Email Improvement
📅 DATE: ${new Date(entry.timestamp).toLocaleString()}

─────────────────────────────────────
📄 ORIGINAL EMAIL:
${entry.original || 'N/A'}

─────────────────────────────────────
✨ IMPROVED SUGGESTIONS:
${entry.suggestions?.map((s, i) => `
${i+1}. ${s.label || `Option ${i+1}`}:
${s.text || 'N/A'}`).join('\n') || '  None'}

${entry.threadContext ? `
─────────────────────────────────────
🧵 THREAD CONTEXT:
${entry.threadContext}` : ''}

═══════════════════════════════════════
  v1.0.0 • Medical SEO Assistant by J.E.Jr.
═══════════════════════════════════════
`;
  } else {
    // Insertion Tool
    text = `
═══════════════════════════════════════
  SEO: AI Keyword Insertion Tool
═══════════════════════════════════════

📌 KEYWORD: ${entry.keyword}
📍 HEADING: ${entry.heading || 'No heading'}
📊 SCORE: ${entry.score || 0}%
📅 DATE: ${new Date(entry.timestamp).toLocaleString()}

─────────────────────────────────────
📄 ORIGINAL:
${entry.original || 'N/A'}

─────────────────────────────────────
✨ SUGGESTIONS:
`;
    
    const suggestionLabels = ['Most Natural', 'Clinical Context', 'Patient Care', 'Treatment Referral'];
    
    if (entry.suggestions) {
      suggestionLabels.forEach((label, i) => {
        const key = `option${i+1}`;
        const text = entry.suggestions[key] || '';
        if (text) {
          text += `\n${label}:\n${text}\n`;
        }
      });
    }
    
    if (entry.factors && entry.factors.length > 0) {
      text += `\n📌 Factors: ${entry.factors.join(' • ')}`;
    }
    
    text += `
═══════════════════════════════════════
  v1.0.0 • Medical SEO Assistant by J.E.Jr.
═══════════════════════════════════════
`;
  }
  
  navigator.clipboard.writeText(text.trim()).then(() => {
    e.target.textContent = '✅ Copied!';
    setTimeout(() => {
      e.target.textContent = '📋 Copy All';
    }, 2000);
  });
}

function deleteEntry(e) {
  const id = parseInt(e.target.dataset.id);
  if (!confirm('Delete this entry from history?')) return;
  
  historyData = historyData.filter(entry => (entry.id || entry.timestamp) !== id);
  
  chrome.storage.local.set({ seoHistory: historyData }, () => {
    updateStats();
    renderHistory();
  });
}

function exportAll() {
  if (historyData.length === 0) {
    alert('No history to export');
    return;
  }
  
  let text = `
═══════════════════════════════════════
  SEO AI Inserter - Full Export
  Generated: ${new Date().toLocaleString()}
═══════════════════════════════════════

Total Entries: ${historyData.length}

`;
  
  historyData.forEach((entry, i) => {
    if (entry.type === 'titles') {
      text += `
─────────────────────────────────────
Title Entry #${i + 1}
─────────────────────────────────────
📌 TOPIC: ${entry.keyword}
📅 DATE: ${new Date(entry.timestamp).toLocaleString()}
📋 STANDARD TITLES (${entry.titles?.standard?.length || 0}):
${entry.titles?.standard?.map((title, j) => `  ${j+1}. ${title}`).join('\n') || '  None'}
❓ QUESTION TITLES (${entry.titles?.questions?.length || 0}):
${entry.titles?.questions?.map((title, j) => `  ${j+1}. ${title}`).join('\n') || '  None'}
`;
    } else {
      text += `
─────────────────────────────────────
Entry #${i + 1}
─────────────────────────────────────
📌 KEYWORD: ${entry.keyword}
📍 HEADING: ${entry.heading || 'No heading'}
📊 SCORE: ${entry.score || 0}%
📅 DATE: ${new Date(entry.timestamp).toLocaleString()}
📄 ORIGINAL:
${entry.original || 'N/A'}

✨ SUGGESTIONS:
`;
      
      const suggestionLabels = ['Most Natural', 'Clinical Context', 'Patient Care', 'Treatment Referral'];
      if (entry.suggestions) {
        suggestionLabels.forEach((label, j) => {
          const key = `option${j+1}`;
          const text = entry.suggestions[key] || '';
          if (text) {
            text += `${label}:\n${text}\n`;
          }
        });
      }
      
      if (entry.factors && entry.factors.length > 0) {
        text += `\n📌 Factors: ${entry.factors.join(' • ')}`;
      }
    }
  });
  
  text += `
═══════════════════════════════════════
  End of Export
═══════════════════════════════════════
`;
  
  navigator.clipboard.writeText(text.trim()).then(() => {
    alert(`✅ Exported ${historyData.length} entries to clipboard!`);
  });
}

function clearAll() {
  if (historyData.length === 0) return;
  if (!confirm('⚠️ Delete ALL history entries? This cannot be undone!')) return;
  
  historyData = [];
  
  chrome.storage.local.set({ seoHistory: [] }, () => {
    updateStats();
    renderHistory();
  });
}

console.log('SEO AI Inserter Dashboard loaded');