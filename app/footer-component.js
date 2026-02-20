if (!customElements.get('footer-component')) {
  class FooterComponent extends HTMLElement {
    constructor() {
      super();
      this.innerHTML = `
        <footer>
          <div class="footer-notes">
            <p>&copy; 2024 Fachm Notes App</p>
          </div>
        </footer>
      `;
    }
  }
  customElements.define('footer-component', FooterComponent);
}
