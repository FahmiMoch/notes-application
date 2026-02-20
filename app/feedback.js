export function showError(message) {
  console.warn('Menggunakan alert biasa:', message);
  alert(message);
}

export function showErrorWithSwal(message) {
  if (window.Swal && typeof Swal.fire === 'function') {
    Swal.fire({
      icon: 'error',
      title: 'Terjadi Kesalahan',
      text: message,
      confirmButtonText: 'Oke',
      footer: `<a href="https://example.com/help?error=${encodeURIComponent(message)}" target="_blank" rel="noopener noreferrer">Kenapa saya mendapatkan error ini?</a>`,
    });
  } else {
    showError(message);
  }
}
