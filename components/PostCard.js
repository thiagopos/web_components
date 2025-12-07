class PostCard extends HTMLElement {
    constructor() {
        super();
    }

    static get observedAttributes() {
        return ['title', 'body', 'author'];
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
        const title = this.getAttribute('title') || 'No Title';
        const body = this.getAttribute('body') || 'No Content';
        const author = this.getAttribute('author') || 'Unknown Author';

        this.innerHTML = `
            <div class="card h-100">
                <div class="card-body">
                    <div class="d-flex align-items-center mb-3">
                        <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(author)}&background=random&size=32" class="rounded-circle me-2" width="32" height="32" alt="${author}">
                        <small class="text-muted fw-bold">${author}</small>
                    </div>
                    <h5 class="card-title fw-bold mb-3 text-truncate" title="${title}">${title}</h5>
                    <p class="card-text text-muted small">${body}</p>
                </div>
                <div class="card-footer bg-transparent border-top-0 pt-0">
                    <div class="d-flex justify-content-between align-items-center">
                        <button class="btn btn-link btn-sm text-decoration-none p-0">Read More</button>
                        <div class="text-muted small">
                            <i class="bi bi-heart me-1"></i> 12
                            <i class="bi bi-chat ms-2 me-1"></i> 4
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
}

customElements.define('post-card', PostCard);
