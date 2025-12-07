class AppSidebar extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.innerHTML = `
            <style>
                .sidebar {
                    width: 260px;
                    height: 100vh;
                    position: fixed;
                    top: 0;
                    left: 0;
                    background-color: var(--sidebar-bg);
                    color: #fff;
                    z-index: 1000;
                    transition: transform 0.3s ease;
                    display: flex;
                    flex-direction: column;
                }
                
                .sidebar-brand {
                    padding: 1.5rem;
                    font-size: 1.5rem;
                    font-weight: 700;
                    color: #fff;
                    text-decoration: none;
                    display: flex;
                    align-items: center;
                    border-bottom: 1px solid rgba(255,255,255,0.1);
                }

                .sidebar-brand i {
                    color: var(--primary-color);
                    margin-right: 0.5rem;
                }

                .sidebar-menu {
                    padding: 1rem 0;
                    flex: 1;
                    overflow-y: auto;
                    list-style: none;
                    margin: 0;
                }

                .nav-item {
                    margin-bottom: 0.25rem;
                }

                .nav-link {
                    display: flex;
                    align-items: center;
                    padding: 0.75rem 1.5rem;
                    color: #94a3b8;
                    text-decoration: none;
                    transition: all 0.2s;
                    border-left: 3px solid transparent;
                }

                .nav-link:hover, .nav-link.active {
                    color: #fff;
                    background-color: rgba(255,255,255,0.05);
                    border-left-color: var(--primary-color);
                }

                .nav-link i {
                    margin-right: 1rem;
                    font-size: 1.1rem;
                    width: 20px;
                    text-align: center;
                }

                .sidebar-footer {
                    padding: 1rem;
                    border-top: 1px solid rgba(255,255,255,0.1);
                }

                @media (max-width: 992px) {
                    .sidebar {
                        transform: translateX(-100%);
                    }
                    .sidebar.show {
                        transform: translateX(0);
                    }
                }
            </style>

            <aside class="sidebar" id="sidebar">
                <a href="index.html" class="sidebar-brand">
                    <i class="bi bi-grid-1x2-fill"></i>
                    <span>AdminPanel</span>
                </a>

                <ul class="sidebar-menu">
                    <li class="nav-item">
                        <a href="index.html" class="nav-link ${this.isActive('index.html')}">
                            <i class="bi bi-speedometer2"></i>
                            <span>Dashboard</span>
                        </a>
                    </li>
                    <li class="nav-item">
                        <a href="users.html" class="nav-link ${this.isActive('users.html')}">
                            <i class="bi bi-people"></i>
                            <span>Users</span>
                        </a>
                    </li>
                    <li class="nav-item">
                        <a href="posts.html" class="nav-link ${this.isActive('posts.html')}">
                            <i class="bi bi-file-text"></i>
                            <span>Posts</span>
                        </a>
                    </li>
                    <li class="nav-item mt-4">
                        <div class="px-4 text-uppercase text-muted small fw-bold mb-2">Settings</div>
                    </li>
                    <li class="nav-item">
                        <a href="#" class="nav-link">
                            <i class="bi bi-gear"></i>
                            <span>Preferences</span>
                        </a>
                    </li>
                    <li class="nav-item">
                        <a href="#" class="nav-link">
                            <i class="bi bi-shield-lock"></i>
                            <span>Security</span>
                        </a>
                    </li>
                </ul>

                <div class="sidebar-footer">
                    <div class="d-flex align-items-center p-2 rounded bg-white bg-opacity-10">
                        <div class="flex-shrink-0">
                            <img src="https://ui-avatars.com/api/?name=Admin+User&background=random" class="rounded-circle" width="32" height="32" alt="User">
                        </div>
                        <div class="flex-grow-1 ms-2 overflow-hidden">
                            <div class="small fw-bold text-white text-truncate">Admin User</div>
                            <div class="small text-muted text-truncate" style="font-size: 0.75rem;">admin@example.com</div>
                        </div>
                    </div>
                </div>
            </aside>
        `;
    }

    isActive(path) {
        return window.location.pathname.endsWith(path) ? 'active' : '';
    }
}

customElements.define('app-sidebar', AppSidebar);
