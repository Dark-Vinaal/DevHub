import { useState, useEffect, useRef } from 'react';
import { Search, X, ExternalLink } from 'lucide-react';

interface CommandPaletteProps {
  tools: any[];
  onClose: () => void;
}

export default function CommandPalette({ tools, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredTools = query.trim() === '' 
    ? [] 
    : tools.filter(t => 
        t.name.toLowerCase().includes(query.toLowerCase()) || 
        t.category.toLowerCase().includes(query.toLowerCase()) ||
        (t.subcategory || '').toLowerCase().includes(query.toLowerCase()) ||
        (t.description || '').toLowerCase().includes(query.toLowerCase()) ||
        (t.tags || []).some((tag: string) => tag.toLowerCase().includes(query.toLowerCase()))
      ).slice(0, 12);

  useEffect(() => {
    inputRef.current?.focus();
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev < filteredTools.length - 1 ? prev + 1 : prev));
      }
      
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev > 0 ? prev - 1 : prev));
      }
      
      if (e.key === 'Enter' && filteredTools.length > 0) {
        e.preventDefault();
        window.open(filteredTools[selectedIndex].url, '_blank');
        onClose();
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, filteredTools, selectedIndex]);

  // Reset selection when query changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  return (
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        background: 'rgba(0, 0, 0, 0.6)',
        backdropFilter: 'blur(8px)',
        zIndex: 100,
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        paddingTop: '10vh'
      }}
      onClick={onClose}
    >
      <div 
        className="glass-panel"
        style={{
          width: '100%',
          maxWidth: '600px',
          borderRadius: '0.75rem',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column'
        }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{ display: 'flex', alignItems: 'center', padding: '1rem', borderBottom: '1px solid var(--border-color)' }}>
          <Search size={20} color="var(--text-tertiary)" style={{ marginRight: '1rem' }} />
          <input 
            ref={inputRef}
            type="text" 
            placeholder="Search tools, categories, downloads..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              color: 'var(--text-primary)',
              fontSize: '1.125rem',
              outline: 'none'
            }}
          />
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-tertiary)' }}>
            <X size={20} />
          </button>
        </div>
        
        {filteredTools.length > 0 && (
          <div style={{ padding: '0.5rem', maxHeight: '400px', overflowY: 'auto' }}>
            {filteredTools.map((tool, i) => (
              <a
                key={tool.id}
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.75rem 1rem',
                  borderRadius: '0.5rem',
                  textDecoration: 'none',
                  color: 'var(--text-primary)',
                  background: i === selectedIndex ? 'var(--bg-card-hover)' : 'transparent',
                  transition: 'background 0.2s'
                }}
                onMouseEnter={() => setSelectedIndex(i)}
              >
                <div>
                  <h4 style={{ margin: 0, fontSize: '0.875rem' }}>{tool.name}</h4>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', textTransform: 'capitalize' }}>
                    {tool.subcategory || tool.category}
                  </span>
                </div>
                <ExternalLink size={14} color="var(--text-tertiary)" />
              </a>
            ))}
          </div>
        )}
        
        {query.trim() !== '' && filteredTools.length === 0 && (
          <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-tertiary)' }}>
            No results found for "{query}"
          </div>
        )}
      </div>
    </div>
  );
}
