import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useMemo, useState } from 'react';

const navItems = [
  { label: 'Dashboard', to: '/dashboard', icon: 'dashboard' },
  { label: 'Uploads', to: '/upload', icon: 'cloud_upload' },
  { label: 'Audit Workflow', to: '/workflow', icon: 'biotech' },
  { label: 'Analytics', to: '/analytics', icon: 'monitoring' },
  { label: 'Image Explorer', to: '/explorer', icon: 'gallery_thumbnail' },
  { label: 'Augmentation', to: '/augmentation', icon: 'auto_fix_high' },
  { label: 'Report Cards', to: '/report', icon: 'description' },
  { label: 'Settings', to: '/settings', icon: 'settings' },
];

const titleMap = {
  '/dashboard': 'Dashboard',
  '/upload': 'Upload Dataset',
  '/workflow': 'Audit Workflow',
  '/analytics': 'Analytics Dashboard',
  '/explorer': 'Dataset Explorer',
  '/augmentation': 'Augmentation Results',
  '/report': 'Fairness Report Card',
  '/settings': 'System Settings',
};

export default function AppShell() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const pageTitle = useMemo(() => titleMap[location.pathname] ?? 'DermEquity', [location.pathname]);

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
        <div className="brand">
          <h1>DermEquity</h1>
          <p>Clinical AI Fairness</p>
        </div>

        <nav className="nav-list">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/dashboard'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="nav-bottom">
          <button className="button-primary">New Audit</button>
          <a className="side-link" href="#">
            <span className="material-symbols-outlined">menu_book</span>
            Documentation
          </a>
          <a className="side-link" href="#">
            <span className="material-symbols-outlined">help_outline</span>
            Support
          </a>
        </div>
      </aside>

      <section className="main-region">
        <header className="topbar">
          <div className="topbar-left">
            <button className="mobile-nav-toggle" onClick={() => setMobileOpen((v) => !v)} aria-label="Toggle navigation">
              <span className="material-symbols-outlined">menu</span>
            </button>
            <h2>{pageTitle}</h2>
            <nav className="topbar-nav">
              <a className="top-link" href="#">
                Research
              </a>
              <a className="top-link" href="#">
                Methodology
              </a>
              <a className="top-link active" href="#">
                Fairness Scale
              </a>
            </nav>
          </div>

          <div className="topbar-right">
            <div className="top-search">
              <span className="material-symbols-outlined">search</span>
              <input type="text" placeholder="Search Audit ID..." />
            </div>
            <button className="icon-btn" aria-label="Notifications">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <button className="icon-btn" aria-label="Profile">
              <span className="material-symbols-outlined">account_circle</span>
            </button>
            <button className="button-ghost">Export Report</button>
            <button className="button-primary">Download</button>
          </div>
        </header>

        {mobileOpen && <div className="mobile-backdrop" onClick={() => setMobileOpen(false)} aria-hidden="true" />}
        <Outlet />
      </section>
    </div>
  );
}
