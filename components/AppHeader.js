class AppHeader extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.innerHTML = `
            <style>
                .app-header {
                    height: 70px;
                    background: var(--glass-bg);
                    backdrop-filter: blur(10px);
                    border-bottom: 1px solid var(--border-color);
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 0 1.5rem;
                    position: sticky;
                    top: 0;
                    z-index: 900;
                }

                .header-search {
                    max-width: 300px;
                    width: 100%;
                }

                .search-input {
                    background-color: #f8fafc;
                    border: 1px solid var(--border-color);
                    border-radius: 8px;
                    padding: 0.5rem 1rem 0.5rem 2.5rem;
                    width: 100%;
                    transition: all 0.2s;
                }

                .search-input:focus {
                    background-color: #fff;
                    border-color: var(--primary-color);
                    box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
                    outline: none;
                }

                .search-icon {
                    position: absolute;
                    left: 10px;
                    top: 50%;
                    transform: translateY(-50%);
                    color: var(--text-muted);
                }

                .header-actions {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                }

                .btn-icon {
                    width: 40px;
                    height: 40px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 50%;
                    border: 1px solid transparent;
                    background: transparent;
                    color: var(--text-muted);
                    transition: all 0.2s;
                    position: relative;
                }

                .btn-icon:hover {
                    background-color: #f1f5f9;
                    color: var(--primary-color);
                }

                .notification-badge {
                    position: absolute;
                    top: 8px;
                    right: 8px;
                    width: 8px;
                    height: 8px;
                    background-color: #ef4444;
                    border-radius: 50%;
                    border: 2px solid #fff;
                }

                .sidebar-toggle {
                    display: none;
                    background: none;
                    border: none;
                    font-size: 1.5rem;
                    color: var(--text-main);
                    cursor: pointer;
                    margin-right: 1rem;
                }

                @media (max-width: 992px) {
                    .sidebar-toggle {
                        display: block;
                    }
                    .header-search {
                        display: none;
                    }
                }
            </style>

            <header class="app-header">
                <div class="d-flex align-items-center">
                    <button class="sidebar-toggle" id="sidebarToggle">
                        <i class="bi bi-list"></i>
                    </button>
                    
                    <div class="header-search position-relative d-none d-md-block">
                        <i class="bi bi-search search-icon"></i>
                        <input type="text" class="search-input" placeholder="Search...">
                    </div>
                </div>

                <div class="header-actions">
                    <button class="btn-icon">
                        <i class="bi bi-bell"></i>
                        <span class="notification-badge"></span>
                    </button>
                    <button class="btn-icon">
                        <i class="bi bi-envelope"></i>
                    </button>
                    
                    <div class="dropdown">
                        <button class="btn btn-link text-decoration-none dropdown-toggle d-flex align-items-center gap-2" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                            <img src="https://ui-avatars.com/api/?name=Admin+User&background=random" class="rounded-circle" width="32" height="32" alt="User">
                        </button>
                        <ul class="dropdown-menu dropdown-menu-end border-0 shadow-sm rounded-3 mt-2">
                            <li><h6 class="dropdown-header">Admin User</h6></li>
                            <li><a class="dropdown-item" href="#"><i class="bi bi-person me-2"></i>Profile</a></li>
                            <li><a class="dropdown-item" href="#"><i class="bi bi-gear me-2"></i>Settings</a></li>
                            <li><hr class="dropdown-divider"></li>
                            <li><a class="dropdown-item text-danger" href="#"><i class="bi bi-box-arrow-right me-2"></i>Logout</a></li>
                        </ul>
                    </div>
                </div>
            </header>
        `;

        this.setupEventListeners();
    }

    setupEventListeners() {
        const toggleBtn = this.querySelector('#sidebarToggle');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => {
                const sidebar = document.querySelector('.sidebar');
                const mainContent = document.querySelector('.main-content');
                const overlay = document.querySelector('.sidebar-overlay');

                if (sidebar) {
                    sidebar.classList.toggle('show');
                }

                // Create overlay if it doesn't exist
                if (!overlay && window.innerWidth <= 992) {
                    const newOverlay = document.createElement('div');
                    newOverlay.className = 'sidebar-overlay';
                    newOverlay.style.cssText = `
                        position: fixed;
                        top: 0;
                        left: 0;
                        width: 100vw;
                        height: 100vh;
                        background: rgba(0,0,0,0.5);
                        z-index: 999;
                        opacity: 0;
                        transition: opacity 0.3s;
                    `;
                    document.body.appendChild(newOverlay);

                    // Trigger reflow
                    newOverlay.offsetHeight;
                    newOverlay.style.opacity = '1';

                    newOverlay.addEventListener('click', () => {
                        sidebar.classList.remove('show');
                        newOverlay.style.opacity = '0';
                        setTimeout(() => newOverlay.remove(), 300);
                    });
                }
            });
        }
    }
}

customElements.define('app-header', AppHeader);
