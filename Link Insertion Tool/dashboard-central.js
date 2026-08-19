// ============================================================
// Central Dashboard - Fetches data from Google Sheets
// ============================================================

// REPLACE THIS URL WITH YOUR GOOGLE APPS SCRIPT WEB APP URL
const CENTRAL_HISTORY_URL = 'https://script.google.com/macros/s/AKfycby9NtH7eiO3s9Jb9tHacyaFQaZ6BHsTxzdBV0B-Jnl8F-7Mf9UTriW_8FrZNqp80Yktbg/exec';

let allData = [];
let filteredData = [];
let allUsers = [];

// Show toast notification
function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  if (!toast) {
    // Create toast if it doesn't exist
    const newToast = document.createElement('div');
    newToast.id = 'toast';
    newToast.className = 'toast';
    document.body.appendChild(newToast);
  }
  const toastEl = document.getElementById('toast');
  toastEl.textContent = message;
  toastEl.className = 'toast' + (type === 'error' ? ' error' : '');
  toastEl.style.display = 'block';
  setTimeout(() => {
    toastEl.style.display = 'none';
  }, 3000);
}

// Load data
async function loadData() {
  const container = document.getElementById('historyContainer');
  container.innerHTML = `
    <div class="loading-spinner">
      <span style="font-size: 48px;">⏳</span>
      <p>Connecting to Google Sheets...</p>
    </div>
  `;
  
  try {
    console.log('Fetching from:', CENTRAL_HISTORY_URL);
    
    const response = await fetch(`${CENTRAL_HISTORY_URL}?action=all&limit=500`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json'
      }
    });
    
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status} - ${response.statusText}`);
    }
    
    const result = await response.json();
    console.log('Response:', result);
    
    if (result.success) {
      allData = result.data || [];
      allUsers = [...new Set(allData.map(item => item['User ID'] || 'Unknown'))];
      
      updateUserFilter();
      updateStats(result.stats);
      renderHistory();
      showToast(`✅ Loaded ${allData.length} entries`);
    } else {
      throw new Error(result.error || 'Unknown error from server');
    }
  } catch (error) {
    console.error('Load error:', error);
    container.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon">❌</span>
        <h3>Connection Error</h3>
        <p style="color: #dc2626; margin-bottom: 8px;">${error.message}</p>
        <div style="background: #f8fafc; padding: 12px; border-radius: 8px; text-align: left; font-size: 13px; max-width: 500px; margin: 0 auto;">
          <p><strong>Troubleshooting:</strong></p>
          <ul style="padding-left: 20px; margin-top: 4px;">
            <li>Make sure the URL in the code is correct</li>
            <li>Check that your Google Apps Script is deployed</li>
            <li>Ensure "Anyone" has access to the web app</li>
            <li>Try opening the URL in your browser</li>
          </ul>
          <p style="margin-top: 8px; font-size: 12px; color: #666; word-break: break-all;">
            Current URL: ${CENTRAL_HISTORY_URL}
          </p>
        </div>
        <p style="margin-top: 12px;">
          <button class="header-btn" onclick="loadData()">🔄 Retry</button>
          <button class="header-btn" onclick="testConnection()">🔍 Test Connection</button>
        </p>
      </div>
    `;
  }
}

// Test connection function
async function testConnection() {
  showToast('🔍 Testing connection...', '');
  try {
    const response = await fetch(CENTRAL_HISTORY_URL, {
      method: 'GET',
      headers: { 'Accept': 'application/json' }
    });
    
    if (response.ok) {
      const text = await response.text();
      showToast(`✅ Connected! Response: ${text.substring(0, 50)}...`);
    } else {
      showToast(`❌ Failed: ${response.status} - ${response.statusText}`, 'error');
    }
  } catch (error) {
    showToast(`❌ Error: ${error.message}`, 'error');
  }
}

// Update user filter dropdown
function updateUserFilter() {
  const select = document.getElementById('filterUser');
  if (!select) return;
  const currentValue = select.value;
  select.innerHTML = '<option value="all">All Users</option>';
  
  allUsers.forEach(user => {
    const option = document.createElement('option');
    option.value = user;
    option.textContent = user;
    select.appendChild(option);
  });
  
  if (allUsers.includes(currentValue)) {
    select.value = currentValue;
  }
}

// Update stats
function updateStats(stats) {
  if (!stats) return;
  document.getElementById('totalRequests').textContent = stats.totalRequests || 0;
  document.getElementById('todayRequests').textContent = stats.todayRequests || 0;
  document.getElementById('uniqueUsers').textContent = stats.uniqueUsers || 0;
  document.getElementById('uniqueKeywords').textContent = stats.uniqueKeywords || 0;
  document.getElementById('avgScore').textContent = stats.avgScore ? `${stats.avgScore}%` : '-';
  document.getElementById('failedRequests').textContent = stats.failedRequests || 0;
}

// Render history
function renderHistory() {
  const container = document.getElementById('historyContainer');
  const search = document.getElementById('searchInput')?.value?.toLowerCase().trim() || '';
  const userFilter = document.getElementById('filterUser')?.value || 'all';
  const sort = document.getElementById('sortSelect')?.value || 'newest';
  
  // Filter
  filteredData = [...allData];
  
  if (search) {
    filteredData = filteredData.filter(item => 
      (item.Keyword || '').toLowerCase().includes(search) ||
      (item.Heading || '').toLowerCase().includes(search) ||
      (item['User ID'] || '').toLowerCase().includes(search)
    );
  }
  
  if (userFilter !== 'all') {
    filteredData = filteredData.filter(item => (item['User ID'] || '') === userFilter);
  }
  
  // Sort
  switch(sort) {
    case 'newest':
      filteredData.sort((a, b) => new Date(b.Timestamp || 0) - new Date(a.Timestamp || 0));
      break;
    case 'oldest':
      filteredData.sort((a, b) => new Date(a.Timestamp || 0) - new Date(b.Timestamp || 0));
      break;
    case 'score':
      filteredData.sort((a, b) => (b.Score || 0) - (a.Score || 0));
      break;
    case 'keyword':
      filteredData.sort((a, b) => (a.Keyword || '').localeCompare(b.Keyword || ''));
      break;
  }
  
  if (filteredData.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon">${allData.length === 0 ? '📭' : '🔍'}</span>
        <h3>${allData.length === 0 ? 'No History Yet' : 'No Matches Found'}</h3>
        <p>${allData.length === 0 ? 'Start using the SEO AI Inserter to build your central history.' : 'Try adjusting your search or filters.'}</p>
      </div>
    `;
    return;
  }
  
  let html = '';
  
  filteredData.forEach((item, index) => {
    const date = item.Timestamp ? new Date(item.Timestamp) : new Date();
    const dateStr = date.toLocaleDateString('en-SG', { year: 'numeric', month: 'short', day: 'numeric' });
    const timeStr = date.toLocaleTimeString();
    
    const keyword = item.Keyword || '';
    const heading = item.Heading || 'No heading';
    const score = item.Score || 0;
    const user = item['User ID'] || 'Unknown';
    const original = item.Original || '';
    const suggestions = [
      item['Suggestion 1'] || '',
      item['Suggestion 2'] || '',
      item['Suggestion 3'] || '',
      item['Suggestion 4'] || ''
    ];
    
    const suggestionLabels = ['🌿 Seamless Integration', '🏥 Clinical Context', '💙 Patient Benefit', '🛡️ Prevention Focus'];
    
    let suggestionsHtml = '';
    suggestions.forEach((text, i) => {
      if (text) {
        suggestionsHtml += `
          <div class="suggestion-item">
            <span class="suggestion-label">${suggestionLabels[i]}</span>
            <div>${highlightKeyword(text, keyword)}</div>
          </div>
        `;
      }
    });
    
    html += `
      <div class="history-entry">
        <div class="entry-header">
          <div class="entry-keyword">${highlightKeyword(keyword, keyword)}</div>
          <div class="entry-meta">
            <span>📅 ${dateStr}</span>
            <span>🕐 ${timeStr}</span>
            <span>📊 Score: <span class="entry-score">${score}%</span></span>
            <span class="entry-user">👤 ${user}</span>
          </div>
        </div>
        <div class="entry-heading">📍 ${escapeHtml(heading)}</div>
        <div class="entry-content">
          <div class="entry-original">
            <strong>📄 Original</strong>
            <p>${highlightKeyword(escapeHtml(original), keyword)}</p>
          </div>
          <div class="entry-suggestions">
            <strong>✨ Suggestions</strong>
            ${suggestionsHtml}
          </div>
        </div>
        <div class="entry-footer">
          <span style="font-size:11px;color:#888;">Model: ${item.Model || 'Unknown'}</span>
          <div class="entry-actions">
            <button class="copy-btn" onclick="copyEntry(${index})">📋 Copy</button>
          </div>
        </div>
      </div>
    `;
  });
  
  container.innerHTML = html;
}

// Highlight keyword
function highlightKeyword(text, keyword) {
  if (!keyword || !text) return text;
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  return text.replace(regex, '<span class="keyword-highlight">$1</span>');
}

// Escape HTML
function escapeHtml(text) {
  if (!text) return '';
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Copy entry
function copyEntry(index) {
  const item = filteredData[index];
  if (!item) return;
  
  let text = `
═══════════════════════════════════════
  SEO AI Inserter - Central History
═══════════════════════════════════════

📌 KEYWORD: ${item.Keyword || 'N/A'}
👤 USER: ${item['User ID'] || 'Unknown'}
📅 DATE: ${item.Timestamp || 'N/A'}
📍 HEADING: ${item.Heading || 'No heading'}
📊 SCORE: ${item.Score || 0}%
🤖 MODEL: ${item.Model || 'Unknown'}

─────────────────────────────────────
📄 ORIGINAL:
${item.Original || 'N/A'}

─────────────────────────────────────
✨ SUGGESTIONS:
${item['Suggestion 1'] ? `\n🌿 Seamless Integration:\n${item['Suggestion 1']}` : ''}
${item['Suggestion 2'] ? `\n\n🏥 Clinical Context:\n${item['Suggestion 2']}` : ''}
${item['Suggestion 3'] ? `\n\n💙 Patient Benefit:\n${item['Suggestion 3']}` : ''}
${item['Suggestion 4'] ? `\n\n🛡️ Prevention Focus:\n${item['Suggestion 4']}` : ''}

═══════════════════════════════════════
  v1.0.0 • Medical SEO Assistant by J.E.Jr.
═══════════════════════════════════════
`;
  
  navigator.clipboard.writeText(text).then(() => {
    showToast('✅ Copied to clipboard!');
  });
}

// Filters
function applyFilters() {
  renderHistory();
}

function clearFilters() {
  document.getElementById('searchInput').value = '';
  document.getElementById('filterUser').value = 'all';
  document.getElementById('sortSelect').value = 'newest';
  renderHistory();
}

function refreshData() {
  loadData();
}

// Export all
function exportAll() {
  if (filteredData.length === 0) {
    showToast('No data to export', 'error');
    return;
  }
  
  let text = `
═══════════════════════════════════════
  SEO AI Inserter - Full Central Export
  Generated: ${new Date().toLocaleString()}
═══════════════════════════════════════

Total Entries: ${filteredData.length}

`;
  
  filteredData.forEach((item, i) => {
    text += `
─────────────────────────────────────
Entry #${i + 1}
─────────────────────────────────────
📌 KEYWORD: ${item.Keyword || 'N/A'}
👤 USER: ${item['User ID'] || 'Unknown'}
📅 DATE: ${item.Timestamp || 'N/A'}
📍 HEADING: ${item.Heading || 'No heading'}
📊 SCORE: ${item.Score || 0}%
🤖 MODEL: ${item.Model || 'Unknown'}

📄 ORIGINAL:
${item.Original || 'N/A'}

✨ SUGGESTIONS:
${item['Suggestion 1'] ? `\n🌿 Seamless Integration:\n${item['Suggestion 1']}` : ''}
${item['Suggestion 2'] ? `\n\n🏥 Clinical Context:\n${item['Suggestion 2']}` : ''}
${item['Suggestion 3'] ? `\n\n💙 Patient Benefit:\n${item['Suggestion 3']}` : ''}
${item['Suggestion 4'] ? `\n\n🛡️ Prevention Focus:\n${item['Suggestion 4']}` : ''}

${'─'.repeat(50)}
`;
  });
  
  text += `
═══════════════════════════════════════
  End of Export
═══════════════════════════════════════
`;
  
  navigator.clipboard.writeText(text).then(() => {
    showToast(`✅ Exported ${filteredData.length} entries!`);
  });
}

// Clear all data
function clearAll() {
  if (!confirm('⚠️ Are you sure you want to DELETE ALL central history data? This cannot be undone!')) return;
  if (!confirm('🔴 SERIOUS: This will delete ALL entries from ALL users. Type "DELETE" to confirm.')) return;
  
  const confirmation = prompt('Type "DELETE" to confirm:');
  if (confirmation !== 'DELETE') {
    showToast('Cancelled', 'error');
    return;
  }
  
  showToast('Please contact admin to clear data', 'error');
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  // Add toast element if it doesn't exist
  if (!document.getElementById('toast')) {
    const toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  
  loadData();
});

console.log('Central Dashboard loaded');

// Make functions globally accessible
window.loadData = loadData;
window.testConnection = testConnection;
window.refreshData = refreshData;
window.exportAll = exportAll;
window.clearAll = clearAll;
window.applyFilters = applyFilters;
window.clearFilters = clearFilters;
window.copyEntry = copyEntry;
window.showToast = showToast;