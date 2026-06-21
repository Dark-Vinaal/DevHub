import { useState, useEffect } from 'react';
import { ExternalLink, Bookmark, Check, Github, LayoutGrid } from 'lucide-react';

interface ToolCardProps {
  tool: {
    id: number;
    name: string;
    url: string;
    category: string;
    subcategory?: string;
    githubUrl?: string;
    description?: string;
    tags?: string[];
    logoUrl?: string;
  };
}

export default function ToolCard({ tool }: ToolCardProps) {
  const [isBookmarked, setIsBookmarked] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('devhub-bookmarks');
    if (saved) {
      const bookmarks = JSON.parse(saved);
      setIsBookmarked(bookmarks.some((b: any) => b.id === tool.id));
    }
  }, [tool.id]);

  const toggleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const saved = localStorage.getItem('devhub-bookmarks');
    let bookmarks = saved ? JSON.parse(saved) : [];
    
    if (isBookmarked) {
      bookmarks = bookmarks.filter((b: any) => b.id !== tool.id);
    } else {
      bookmarks.push(tool);
    }
    
    localStorage.setItem('devhub-bookmarks', JSON.stringify(bookmarks));
    setIsBookmarked(!isBookmarked);
    
    window.dispatchEvent(new Event('bookmarks-updated'));
  };

  const handleGithubClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    window.open(tool.githubUrl, '_blank', 'noopener,noreferrer');
  };

  const renderBadges = () => {
    if (!tool.tags || tool.tags.length === 0) return null;
    return (
      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
        {tool.tags.includes('open-source') && (
          <span className="badge" style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', padding: '0.15rem 0.4rem', fontSize: '0.65rem', borderRadius: '4px', border: '1px solid rgba(16, 185, 129, 0.2)' }}>Open Source</span>
        )}
        {tool.tags.includes('linux') && (
          <span className="badge" style={{ background: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b', padding: '0.15rem 0.4rem', fontSize: '0.65rem', borderRadius: '4px', border: '1px solid rgba(245, 158, 11, 0.2)' }}>Linux</span>
        )}
        {tool.tags.includes('ai') && (
          <span className="badge" style={{ background: 'rgba(139, 92, 246, 0.1)', color: '#8b5cf6', padding: '0.15rem 0.4rem', fontSize: '0.65rem', borderRadius: '4px', border: '1px solid rgba(139, 92, 246, 0.2)' }}>AI Powered</span>
        )}
        {tool.tags.includes('downloads') && (
          <span className="badge" style={{ background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6', padding: '0.15rem 0.4rem', fontSize: '0.65rem', borderRadius: '4px', border: '1px solid rgba(59, 130, 246, 0.2)' }}>Official Download</span>
        )}
      </div>
    );
  };

  return (
    <a 
      href={tool.url} 
      target="_blank" 
      rel="noopener noreferrer"
      className="glass-panel"
      style={{
        display: 'flex',
        flexDirection: 'column',
        padding: '1.25rem',
        borderRadius: '0.75rem',
        textDecoration: 'none',
        transition: 'all 0.3s ease',
        position: 'relative',
        overflow: 'hidden',
        height: '100%',
        color: 'var(--text-primary)'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.5), 0 0 15px var(--glow-primary)';
        e.currentTarget.style.borderColor = 'var(--border-highlight)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
        e.currentTarget.style.borderColor = 'var(--border-color)';
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {tool.logoUrl ? (
            <img src={tool.logoUrl} alt={`${tool.name} logo`} style={{ width: '24px', height: '24px', borderRadius: '4px' }} />
          ) : (
            <div style={{ width: '24px', height: '24px', borderRadius: '4px', background: 'var(--bg-tertiary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
              <LayoutGrid size={14} />
            </div>
          )}
          <h3 style={{ fontSize: '1.125rem', fontWeight: 600, margin: 0 }}>{tool.name}</h3>
        </div>
        <button 
          onClick={toggleBookmark}
          style={{ 
            background: 'transparent', 
            border: 'none', 
            cursor: 'pointer',
            color: isBookmarked ? 'var(--accent-primary)' : 'var(--text-tertiary)',
            padding: '0.25rem',
            transition: 'color 0.2s'
          }}
          title={isBookmarked ? "Remove Bookmark" : "Add Bookmark"}
        >
          {isBookmarked ? <Check size={18} /> : <Bookmark size={18} />}
        </button>
      </div>

      {renderBadges()}

      {tool.description && (
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem', lineHeight: '1.4', flexGrow: 1 }}>
          {tool.description}
        </p>
      )}
      
      <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ 
          fontSize: '0.75rem', 
          color: 'var(--accent-tertiary)',
          background: 'rgba(59, 130, 246, 0.1)',
          padding: '0.2rem 0.5rem',
          borderRadius: '4px',
          textTransform: 'capitalize'
        }}>
          {tool.subcategory || tool.category.replace('-', ' ')}
        </span>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          {tool.githubUrl && (
            <button
              onClick={handleGithubClick}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                padding: '0.2rem'
              }}
              title="View GitHub Repository"
            >
              <Github size={16} />
            </button>
          )}
          <ExternalLink size={16} color="var(--text-tertiary)" />
        </div>
      </div>
    </a>
  );
}
