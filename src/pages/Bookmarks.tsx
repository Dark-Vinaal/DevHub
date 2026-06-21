import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ToolCard from '../components/ToolCard';
import { BookmarkX } from 'lucide-react';

export default function Bookmarks() {
  const [bookmarks, setBookmarks] = useState<any[]>([]);

  const loadBookmarks = () => {
    const saved = localStorage.getItem('devhub-bookmarks');
    if (saved) {
      setBookmarks(JSON.parse(saved));
    } else {
      setBookmarks([]);
    }
  };

  useEffect(() => {
    loadBookmarks();
    
    // Listen for bookmark updates from ToolCard
    window.addEventListener('bookmarks-updated', loadBookmarks);
    return () => window.removeEventListener('bookmarks-updated', loadBookmarks);
  }, []);

  return (
    <div className="animate-fade-in">
      <header style={{ marginBottom: '3rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
        <h1 className="glow-text" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
          Your Bookmarks
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem' }}>
          You have {bookmarks.length} saved resources.
        </p>
      </header>

      {bookmarks.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '6rem 2rem', background: 'var(--bg-card)', borderRadius: '1rem', border: '1px solid var(--border-color)' }}>
          <BookmarkX size={48} color="var(--text-tertiary)" style={{ margin: '0 auto 1rem' }} />
          <h2 style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>No Bookmarks Yet</h2>
          <p style={{ color: 'var(--text-tertiary)' }}>
            Browse categories and click the bookmark icon on any tool to save it here for quick access.
          </p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {bookmarks.map((tool, i) => (
            <motion.div 
              key={tool.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <ToolCard tool={tool} />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
