import { addNote, fetchNotes, deleteNote } from './note-data.js';
import { handleArchive } from './archive.js';
import { showErrorWithSwal } from './feedback.js';

class NoteForm extends HTMLElement {
  constructor() {
    super();
    this.submitHandler = this.handleSubmit.bind(this);
  }

  async connectedCallback() {
    this.innerHTML = `
      <div class="container" style="opacity: 0; transform: translateX(-100vw);">
        <form id="noteForm" autocomplete="off">
            <label for="judul">Judul:</label>
            <input type="text" id="judul" name="judul" placeholder="Masukkan Judul" required minlength="5" 
              pattern="^(?![_.])(?!.*[_.]{2})[a-zA-Z0-9._]+(?<![_.])$" aria-describedby="judulValidation" />
            <p id="judulValidation" class="validation-message" aria-live="polite"></p>
   
            <label for="isi">Isi:</label>
            <textarea id="isi" name="isi" placeholder="Masukkan Isi" required minlength="5" 
              pattern="^(?![_.])[\s\S]+$" aria-describedby="isiValidation"></textarea>
            <p id="isiValidation" class="validation-message" aria-live="polite"></p>
   
            <button type="submit" id="submitBtn">Tampilkan</button>
          </form>


        <div id="notesContainer"></div>
      </div>

      <loading-indicator></loading-indicator>
    `;

    this.loadingIndicator = this.querySelector('loading-indicator');
    this.setupForm();
    this.addAnimations();
    await this.loadNotes();
  }

  setupForm() {
    const form = this.querySelector('#noteForm');
    form.removeEventListener('submit', this.submitHandler);
    form.addEventListener('submit', this.submitHandler);
  }

  async handleSubmit(event) {
    event.preventDefault();

    const titleInput = this.querySelector('#judul');
    const bodyInput = this.querySelector('#isi');
    const submitBtn = this.querySelector('#submitBtn');

    const title = titleInput.value.trim();
    const body = bodyInput.value.trim();

    if (title.length < 5 || body.length < 5) {
      return;
    }

    this.loadingIndicator.show();
    submitBtn.disabled = true;

    try {
      await addNote(title, body);
      await this.loadNotes();
      this.querySelector('#noteForm').reset();
    } catch (error) {
      console.error('Gagal menambahkan catatan:', error);
      showErrorWithSwal('Gagal menambahkan catatan, coba lagi!');
    } finally {
      // Sembunyikan loading
      this.loadingIndicator.hide();
      submitBtn.disabled = false;
    }
  }

  async loadNotes() {
    const notesContainer = this.querySelector('#notesContainer');
    notesContainer.innerHTML = '';

    try {
      const notes = await fetchNotes();
      notes.forEach((note) => {
        const noteElement = document.createElement('div');
        noteElement.classList.add('note');
        noteElement.setAttribute('data-id', note.id);
        noteElement.innerHTML = `
          <h3>${note.title}</h3>
          <p>${note.body}</p>
          <button class="archiveBtn">Arsipkan</button>
          <button class="deleteBtn">Hapus</button>
        `;

        noteElement.querySelector('.archiveBtn').addEventListener('click', async () => {
          Swal.fire({
            title: 'Arsipkan Catatan?',
            text: 'Apakah Anda yakin ingin mengarsipkan catatan ini?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Ya, arsipkan!',
            cancelButtonText: 'Batal',
          }).then(async (result) => {
            if (result.isConfirmed) {
              this.loadingIndicator.show();
              await handleArchive(note.id);
              await this.loadNotes();
              this.loadingIndicator.hide();
              Swal.fire('Diarsipkan!', 'Catatan berhasil diarsipkan.', 'success');
            }
          });
        });

        noteElement.querySelector('.deleteBtn').addEventListener('click', async () => {
          Swal.fire({
            title: 'Hapus Catatan?',
            text: 'Apakah Anda yakin ingin menghapus catatan ini?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Ya, hapus!',
            cancelButtonText: 'Batal',
            confirmButtonColor: '#d33',
          }).then(async (result) => {
            if (result.isConfirmed) {
              this.loadingIndicator.show();
              await deleteNote(note.id);
              await this.loadNotes();
              this.loadingIndicator.hide();
              Swal.fire('Dihapus!', 'Catatan berhasil dihapus.', 'success');
            }
          });
        });

        notesContainer.appendChild(noteElement);
      });
    } catch (error) {
      console.error('Gagal mengambil catatan:', error);
      showErrorWithSwal('Gagal mengambil catatan dari server!');
    }
  }

  addAnimations() {
    const container = this.querySelector('.container');
    if (container && getComputedStyle(container).opacity === '0') {
      gsap.to(container, { opacity: 1, x: 0, duration: 1, ease: 'power2.out' });
    }
  }
}

if (!customElements.get('note-form')) {
  customElements.define('note-form', NoteForm);
}
