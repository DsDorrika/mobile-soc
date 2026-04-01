// ===== SQUARE COLOR PALETTE THEMES =====
// Квадрат на цветовом круге: 4 цвета по 90° друг от друга
// Каждая тема — один из углов квадрата как базовый

const THEMES = {
  violet: {
    name: 'Фиолетовый',
    emoji: '🟣',
    '--clr-primary':  '#6B21A8',
    '--clr-accent1':  '#A855F7',
    '--clr-accent2':  '#22D3EE',
    '--clr-accent3':  '#F59E0B',
    '--clr-accent4':  '#10B981',
    '--clr-bg':       '#0F0A1E',
    '--clr-surface':  '#1A1030',
    '--clr-surface2': '#251840',
    '--clr-text':     '#EDE9FE',
    '--clr-muted':    '#9D8EC7',
    '--clr-border':   'rgba(168, 85, 247, 0.2)',
  },
  cyan: {
    name: 'Цян',
    emoji: '🔵',
    '--clr-primary':  '#0e7490',
    '--clr-accent1':  '#22D3EE',
    '--clr-accent2':  '#A855F7',
    '--clr-accent3':  '#F59E0B',
    '--clr-accent4':  '#10B981',
    '--clr-bg':       '#060F14',
    '--clr-surface':  '#0a1a22',
    '--clr-surface2': '#0f2430',
    '--clr-text':     '#E0F7FA',
    '--clr-muted':    '#7EC8D8',
    '--clr-border':   'rgba(34, 211, 238, 0.2)',
  },
  amber: {
    name: 'Янтарный',
    emoji: '🟡',
    '--clr-primary':  '#92400e',
    '--clr-accent1':  '#F59E0B',
    '--clr-accent2':  '#22D3EE',
    '--clr-accent3':  '#A855F7',
    '--clr-accent4':  '#10B981',
    '--clr-bg':       '#14100A',
    '--clr-surface':  '#211A0E',
    '--clr-surface2': '#2E2312',
    '--clr-text':     '#FEF3C7',
    '--clr-muted':    '#C49A3C',
    '--clr-border':   'rgba(245, 158, 11, 0.2)',
  },
  emerald: {
    name: 'Изумрудный',
    emoji: '🟢',
    '--clr-primary':  '#065f46',
    '--clr-accent1':  '#10B981',
    '--clr-accent2':  '#A855F7',
    '--clr-accent3':  '#F59E0B',
    '--clr-accent4':  '#22D3EE',
    '--clr-bg':       '#060F0C',
    '--clr-surface':  '#0a1e17',
    '--clr-surface2': '#0f2b20',
    '--clr-text':     '#D1FAE5',
    '--clr-muted':    '#52A882',
    '--clr-border':   'rgba(16, 185, 129, 0.2)',
  },
};

const STORAGE_KEY = 'mobileSOC-theme';

function applyTheme(key) {
  const theme = THEMES[key];
  if (!theme) return;
  const root = document.documentElement;
  Object.entries(theme).forEach(([prop, val]) => {
    if (prop.startsWith('--')) root.style.setProperty(prop, val);
  });
  localStorage.setItem(STORAGE_KEY, key);
  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.theme === key);
  });
}

function buildSwitcher() {
  const saved = localStorage.getItem(STORAGE_KEY) || 'violet';

  const wrap = document.createElement('div');
  wrap.className = 'theme-switcher';
  wrap.innerHTML = `
    <div class="theme-switcher-label">Тема</div>
    <div class="theme-btns">
      ${Object.entries(THEMES).map(([key, t]) => `
        <button class="theme-btn ${key === saved ? 'active' : ''}"
                data-theme="${key}"
                title="${t.name}">
          <span class="theme-dot" style="background:${t['--clr-accent1']}"></span>
          <span class="theme-name">${t.name}</span>
        </button>
      `).join('')}
    </div>
  `;

  wrap.querySelectorAll('.theme-btn').forEach(btn => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.theme));
  });

  document.querySelector('.header').appendChild(wrap);
  applyTheme(saved);
}

document.addEventListener('DOMContentLoaded', buildSwitcher);
