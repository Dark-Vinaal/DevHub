import { Search, Menu, Bookmark, Download, Github } from 'lucide-react';
import { Link } from 'react-router-dom';

interface NavbarProps {
  toggleSidebar: () => void;
  openCommandPalette: () => void;
}

export default function Navbar({ toggleSidebar, openCommandPalette }: NavbarProps) {
  return (
    <header className="glass navbar-container" style={{ position: 'sticky', top: 0, zIndex: 40, borderBottom: '1px solid var(--border-color)' }}>
      <div className="navbar-inner" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button onClick={toggleSidebar} className="btn-outline" style={{ padding: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Menu size={20} />
          </button>
          
          <div 
            className="navbar-search"
            onClick={openCommandPalette}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem',
              background: 'var(--bg-tertiary)',
              padding: '0.5rem 1rem',
              borderRadius: '0.5rem',
              border: '1px solid var(--border-color)',
              cursor: 'text',
              width: '300px'
            }}
          >
            <Search size={16} color="var(--text-tertiary)" />
            <span style={{ color: 'var(--text-tertiary)', fontSize: '0.875rem' }}>Search tools...</span>
            <div style={{ marginLeft: 'auto', display: 'flex', gap: '0.25rem' }}>
              <kbd style={{ background: 'var(--bg-card)', padding: '0.1rem 0.4rem', borderRadius: '4px', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Ctrl</kbd>
              <kbd style={{ background: 'var(--bg-card)', padding: '0.1rem 0.4rem', borderRadius: '4px', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>K</kbd>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link to="/downloads" className="btn-outline nav-btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem' }}>
            <Download size={16} />
            <span className="nav-text">Downloads</span>
          </Link>
          <Link to="/bookmarks" className="btn-outline nav-btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem' }}>
            <Bookmark size={16} />
            <span className="nav-text">Bookmarks</span>
          </Link>
          <a 
            href="https://github.com/Dark-Vinaal/DevHub" 
            target="_blank" 
            rel="noreferrer" 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              padding: '0.5rem', 
              borderRadius: '0.5rem',
              color: 'var(--text-primary)',
              background: 'var(--bg-tertiary)',
              border: '1px solid var(--border-color)',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--border-color)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'var(--bg-tertiary)';
            }}
          >
            <Github size={20} />
          </a>
        </div>
      </div>
    </header>
  );
}
