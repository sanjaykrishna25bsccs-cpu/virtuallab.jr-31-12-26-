import { createHeader } from '../components/header.js';

document.addEventListener('DOMContentLoaded', () => {
  const app = document.getElementById('app');
  if (app && !app.querySelector('.app-header')) {
    app.prepend(createHeader('VirtualLab Jr', 'Explore Science. Learn by Doing.'));
  }
  console.log('VirtualLab Jr initialized.');
});
