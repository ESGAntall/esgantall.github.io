import { DEFAULT_THEME, THEME_STORAGE_KEY } from '@esgantall/types';

/**
 * Synchronous inline script rendered in <head> to prevent FOUC.
 * Always defaults to LIGHT mode when no explicit preference is saved.
 */
export function ThemeScript() {
  const code = `(function(){try{var k='${THEME_STORAGE_KEY}';var t=window.localStorage.getItem(k);var r=t==='dark'?'dark':'${DEFAULT_THEME}';document.documentElement.dataset.theme=r;}catch(e){document.documentElement.dataset.theme='${DEFAULT_THEME}';}})();`;

  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
