// 中英雙語：t('中文', 'English') 依目前語言回傳；換語言會存檔並重新載入
let l = null; try { l = localStorage.getItem('mzsd-lang'); } catch {}
if (l !== 'zh' && l !== 'en') l = /^zh/i.test(navigator.language || 'zh') ? 'zh' : 'en';
export const LANG = l, EN = l === 'en', t = (zh, en) => EN ? en : zh;
export function setLang(v) { try { localStorage.setItem('mzsd-lang', v); } catch {} location.reload(); }
// 固定文字寫在 index.html：內文是中文，data-en 是英文，data-en-label 是英文的 aria-label
document.documentElement.lang = EN ? 'en' : 'zh-Hant';
if (EN) { document.title = 'Taipei Zoo Power Savers'; for (const e of document.querySelectorAll('[data-en]')) e.textContent = e.dataset.en; for (const e of document.querySelectorAll('[data-en-label]')) e.setAttribute('aria-label', e.dataset.enLabel); }
