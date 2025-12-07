class AppFooter extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.innerHTML = `
            <style>
                .app-footer {
                    padding: 1.5rem;
                    background: var(--card-bg);
                    border-top: 1px solid var(--border-color);
                    margin-top: auto;
                }
                .footer-links a {
                    color: var(--text-muted);
                    text-decoration: none;
                    margin-left: 1rem;
                    font-size: 0.875rem;
                    transition: color 0.2s;
                }
                .footer-links a:hover {
                    color: var(--primary-color);
                }
            </style>
            <footer class="app-footer">
                <div class="container-fluid">
                    <div class="row align-items-center">
                        <div class="col-md-6 text-center text-md-start mb-2 mb-md-0">
                            <p class="mb-0 text-muted small">
                                &copy; ${new Date().getFullYear()} Web Components Admin. All rights reserved.
                            </p>
                        </div>
                        <div class="col-md-6 text-center text-md-end">
                            <div class="footer-links">
                                <a href="#">Privacy Policy</a>
                                <a href="#">Terms of Service</a>
                                <a href="#">Support</a>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        `;
    }
}

customElements.define('app-footer', AppFooter);
