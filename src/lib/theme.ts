export type ThemeMode = 'light' | 'dark' | 'system';

export function getStoredTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const stored = localStorage.getItem('app_theme');
    if (stored === 'light' || stored === 'dark' || stored === 'system') {
      return stored;
    }
    return 'light';
  } catch {
    return 'light';
  }
}

export function applyTheme(theme: ThemeMode) {
  if (typeof window === 'undefined') return;
  const normalizedTheme: ThemeMode =
    theme === 'dark' || theme === 'system' || theme === 'light' ? theme : 'light';

  try {
    localStorage.setItem('app_theme', normalizedTheme);
  } catch {}
  
  let effectiveTheme: 'light' | 'dark' = 'light';
  if (normalizedTheme === 'system') {
    effectiveTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } else {
    effectiveTheme = normalizedTheme;
  }
  
  document.documentElement.setAttribute('data-theme', effectiveTheme);
  document.documentElement.style.colorScheme = effectiveTheme;
  if (effectiveTheme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
  
  window.dispatchEvent(new CustomEvent('app-theme-changed', { detail: { theme: normalizedTheme, effectiveTheme } }));
}

export function initTheme() {
  if (typeof window === 'undefined') return;
  const theme = getStoredTheme();
  applyTheme(theme);
}
