import { customValidationJudulHandler, customValidationIsiHandler } from './form-custom-validation.js';
import './note-form.js';
import './loading-indicator.js';
import './header-component.js';
import './footer-component.js';

if (!document.querySelector('loading-indicator')) {
  const loadingIndicator = document.createElement('loading-indicator');
  document.body.appendChild(loadingIndicator);
}

customElements.whenDefined('loading-indicator').then(() => {
  const loadingIndicator = document.querySelector('loading-indicator');
  if (loadingIndicator instanceof HTMLElement) {
    loadingIndicator.show();
  } else {
    console.error('ERROR: <loading-indicator> tidak ditemukan atau tidak valid!');
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const noteFormEl = document.querySelector('note-form');

  if (!noteFormEl) {
    console.error('ERROR: <note-form> tidak ditemukan di DOM!');
    return;
  }

  setTimeout(() => {
    const form = noteFormEl.querySelector('#noteForm');

    if (!form) {
      console.error('ERROR: Elemen <form> tidak ditemukan di dalam <note-form>!');
      return;
    }

    const judulInput = form.elements['judul'];
    const isiInput = form.elements['isi'];

    if (!judulInput || !isiInput) {
      console.error("⚠️ ERROR: Input 'judul' atau 'isi' tidak ditemukan!");
      return;
    }

    judulInput.addEventListener('change', customValidationJudulHandler);
    judulInput.addEventListener('invalid', customValidationJudulHandler);
    judulInput.addEventListener('blur', handleValidationMessage);

    isiInput.addEventListener('change', customValidationIsiHandler);
    isiInput.addEventListener('invalid', customValidationIsiHandler);
    isiInput.addEventListener('blur', handleValidationMessage);

    const loadingIndicator = document.querySelector('loading-indicator');
    if (loadingIndicator instanceof HTMLElement) {
      loadingIndicator.hide();
    }
  }, 500);
});

function handleValidationMessage(event) {
  const isValid = event.target.validity.valid;
  const errorMessage = event.target.validationMessage;

  const connectedValidationId = event.target.getAttribute('aria-describedby');
  const connectedValidationEl = connectedValidationId ? document.getElementById(connectedValidationId) : null;

  if (connectedValidationEl) {
    connectedValidationEl.innerText = isValid ? '' : errorMessage;
  }
}
