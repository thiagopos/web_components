class UserCard extends HTMLElement {
    constructor() {
        super();
    }

    // Observe attributes for changes
    static get observedAttributes() {
        return ['name', 'email', 'company', 'website', 'avatar'];
    }

    connectedCallback() {
        this.render();
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (oldValue !== newValue) {
            this.render();
        }
    }

    render() {
        const name = this.getAttribute('name') || 'Unknown User';
        const email = this.getAttribute('email') || 'No Email';
        const company = this.getAttribute('company') || 'No Company';
        const website = this.getAttribute('website') || '#';
        const avatar = this.getAttribute('avatar') || `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`;

        this.innerHTML = `
            <div class="card h-100">
                <div class="card-body text-center p-4">
                    <img src="${avatar}" class="rounded-circle mb-3 shadow-sm" width="80" height="80" alt="${name}">
                    <h5 class="card-title fw-bold mb-1">${name}</h5>
                    <p class="text-muted small mb-3">${email}</p>
                    
                    <div class="d-flex justify-content-center gap-2 mb-4">
                        <span class="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill fw-normal">
                            <i class="bi bi-building me-1"></i> ${company}
                        </span>
                    </div>

                    <div class="d-grid gap-2">
                        <a href="http://${website}" target="_blank" class="btn btn-outline-primary btn-sm">
                            <i class="bi bi-globe me-1"></i> Website
                        </a>
                        <button class="btn btn-light btn-sm text-muted">
                            <i class="bi bi-envelope me-1"></i> Message
                        </button>
                    </div>
                </div>
            </div>
        `;
    }
}

customElements.define('user-card', UserCard);
