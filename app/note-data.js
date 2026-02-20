const API_BASE_URL = 'https://notes-api.dicoding.dev/v2';

export async function fetchNotes() {
  try {
    const response = await fetch(`${API_BASE_URL}/notes`);
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Gagal mengambil data catatan');
    }

    return result.data;
  } catch (error) {
    console.error('Error:', error);
    return [];
  }
}

export async function fetchArchivedNotes() {
  try {
    const response = await fetch(`${API_BASE_URL}/notes/archived`);
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Gagal mengambil catatan arsip');
    }

    return result.data;
  } catch (error) {
    console.error('Error:', error);
    return [];
  }
}

export async function addNote(title, body) {
  try {
    const response = await fetch(`${API_BASE_URL}/notes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, body }),
    });

    const result = await response.json();
    if (!response.ok) throw new Error(result.message || 'Gagal menambahkan catatan');

    return result.data;
  } catch (error) {
    console.error('Error:', error);
  }
}

export async function archiveNote(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/notes/${id}/archive`, {
      method: 'POST',
    });

    if (!response.ok) {
      const result = await response.json();
      throw new Error(result.message || 'Gagal mengarsipkan catatan');
    }

    console.log(`✅ Catatan dengan ID ${id} berhasil diarsipkan.`);
  } catch (error) {
    console.error('Error:', error);
  }
}

export async function deleteNote(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/notes/${id}`, { method: 'DELETE' });

    if (!response.ok) {
      const result = await response.json();
      throw new Error(result.message || 'Gagal menghapus catatan');
    }

    console.log(`✅ Catatan dengan ID ${id} berhasil dihapus.`);
  } catch (error) {
    console.error('Error:', error);
  }
}

export async function renderNotes(container) {
  container.innerHTML = 'Memuat catatan...';

  const notes = await fetchNotes();
  if (!notes.length) {
    container.innerHTML = '<p>Tidak ada catatan.</p>';
    return;
  }

  container.innerHTML = '';
  notes.forEach((note) => {
    const noteElement = document.createElement('div');
    noteElement.classList.add('note');
    noteElement.innerHTML = `
      <h3>${note.title}</h3>
      <p>${note.body}</p>
      <small>${new Date(note.createdAt).toLocaleString()}</small>
      <button class="archive-btn" data-id="${note.id}">Arsipkan</button>
      <button class="delete-btn" data-id="${note.id}">Hapus</button>
    `;
    container.appendChild(noteElement);
  });

  container.querySelectorAll('.archive-btn').forEach((button) => {
    button.addEventListener('click', async () => {
      await archiveNote(button.dataset.id);
      await renderNotes(container); // Render ulang setelah arsipkan
    });
  });

  container.querySelectorAll('.delete-btn').forEach((button) => {
    button.addEventListener('click', async () => {
      if (confirm('Apakah Anda yakin ingin menghapus catatan ini?')) {
        await deleteNote(button.dataset.id);
        await renderNotes(container);
      }
    });
  });
}

export async function renderArchivedNotes(container) {
  container.innerHTML = 'Memuat arsip...';

  const notes = await fetchArchivedNotes();
  if (!notes.length) {
    container.innerHTML = '<p>Tidak ada catatan yang diarsipkan.</p>';
    return;
  }

  container.innerHTML = '';
  notes.forEach((note) => {
    const noteElement = document.createElement('div');
    noteElement.classList.add('note');
    noteElement.innerHTML = `
      <h3>${note.title}</h3>
      <p>${note.body}</p>
      <small>${new Date(note.createdAt).toLocaleString()}</small>
    `;
    container.appendChild(noteElement);
  });
}
