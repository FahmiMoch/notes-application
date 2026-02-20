import '../styles/styles.css';
import './form-custom-validation.js';
import './note-form.js';
import { renderNotes } from './note-data.js';

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('notesContainer');

  if (container) {
    renderNotes(container);
  } else {
    console.error('Elemen #notesContainer tidak ditemukan. Periksa apakah sudah ada di HTML.');
  }
});
