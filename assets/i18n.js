'use strict';

const preference = 'zerotar-lang';
const languages = document.querySelector('#languages');
const buttons = languages.querySelectorAll('button');
const translations = document.querySelectorAll('span[lang]');

// Keep the original English metadata and localized attributes for switching back.
const title = document.querySelector('title');
const englishTitle = title.textContent;
const labels = [];
for (const name of ['aria-label', 'alt', 'content', 'src', 'href']) {
  for (const element of document.querySelectorAll(`[data-zh-${name}]`)) {
    labels.push({ element, name, english: element.getAttribute(name) });
  }
}

function preferredLanguage() {
  try {
    if (localStorage.getItem(preference) === 'zh-CN') return 'zh-CN';
  } catch {
    // Storage may be disabled.
  }
  return 'en';
}

function showLanguage(lang) {
  document.documentElement.lang = lang;
  for (const text of translations) text.hidden = text.lang !== lang;
  title.textContent = lang === 'en' ? englishTitle : title.dataset.zh;
  for (const { element, name, english } of labels) {
    element.setAttribute(name, lang === 'en' ? english : element.getAttribute(`data-zh-${name}`));
  }
  for (const button of buttons) button.setAttribute('aria-pressed', button.lang === lang);
}

for (const button of buttons) {
  button.addEventListener('click', () => {
    showLanguage(button.lang);
    try {
      localStorage.setItem(preference, button.lang);
    } catch {
      // The selection still applies to the current page.
    }
  });
}
showLanguage(preferredLanguage());
languages.hidden = false;
