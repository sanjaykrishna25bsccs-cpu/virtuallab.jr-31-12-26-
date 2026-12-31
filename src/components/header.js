/**
 * Creates a reusable application header element.
 * @param {string} title
 * @param {string} tagline
 * @returns {HTMLElement}
 */
export function createHeader(title, tagline) {
  const header = document.createElement('header');
  header.className = 'app-header';

  const h1 = document.createElement('h1');
  h1.textContent = title;

  const p = document.createElement('p');
  p.className = 'tagline';
  p.textContent = tagline;

  header.append(h1, p);
  return header;
}
