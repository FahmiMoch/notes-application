class LoadingIndicator extends HTMLElement {
  constructor() {
    super();

    this.innerHTML = `
        <style>
          .loading-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
          }
  
          .spinner {
            width: 50px;
            height: 50px;
            border: 5px solid #fff;
            border-top: 5px solid #007bff;
            border-radius: 50%;
            animation: spin 1s linear infinite;
          }
  
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        </style>
        <div class="loading-overlay" role="status">
          <div class="spinner"></div>
        </div>
      `;

    this.style.display = 'none';
  }

  show() {
    this.style.display = 'flex';
  }

  hide() {
    this.style.display = 'none';
  }
}

if (!customElements.get('loading-indicator')) {
  customElements.define('loading-indicator', LoadingIndicator);
}
