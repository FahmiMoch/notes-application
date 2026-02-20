import { renderArchivedNotes, fetchArchivedNotes, archiveNote } from './note-data.js';

export function showArchivedNotes() {
  const archiveContainer = document.querySelector('#archiveContainer');
  if (!archiveContainer) {
    console.error('ERROR: Tidak ada elemen dengan ID #archiveContainer.');
    return;
  }

  fetchArchivedNotes()
    .then((archivedNotes) => {
      renderArchivedNotes(archiveContainer, archivedNotes);
    })
    .catch((error) => {
      console.error('ERROR: Gagal mengambil catatan arsip', error);
    });
}

export async function handleArchive(noteId) {
  if (!noteId) {
    console.error('ERROR: Data tidak lengkap untuk mengarsipkan catatan.');
    return;
  }

  const isConfirmed = confirm('Apakah Anda yakin ingin mengarsipkan catatan ini?');
  if (!isConfirmed) return;

  try {
    await archiveNote(noteId);
    alert('Selamat, Note berhasil diarsipkan!');
    showArchivedNotes();
  } catch (error) {
    console.error('ERROR: Gagal mengarsipkan catatan', error);
    alert('Gagal mengarsipkan catatan, coba lagi!');
  }
}
