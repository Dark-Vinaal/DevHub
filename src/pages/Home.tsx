import { useState } from 'react';
import { motion } from 'framer-motion';
import ToolCard from '../components/ToolCard';
import FilterControls, { applyFilters, SortMode, FilterTag } from '../components/FilterControls';

interface HomeProps {
  tools: any[];
}

export default function Home({ tools }: HomeProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortMode, setSortMode] = useState<SortMode>('recent');
  const [activeFilters, setActiveFilters] = useState<FilterTag[]>([]);

  const isFiltering = searchQuery.trim() !== '' || activeFilters.length > 0;
  const filteredTools = applyFilters(tools, searchQuery, sortMode, activeFilters);

  // Featured and recent for default view
  const featured = tools.slice(0, 8);
  const recent = [...tools].reverse().slice(0, 8);

  return (
    <div className="animate-fade-in">
      <section 
        style={{
          padding: '4rem 2rem',
          textAlign: 'center',
          background: 'linear-gradient(180deg, var(--bg-card) 0%, transparent 100%)',
          borderRadius: '1rem',
          marginBottom: '3rem',
          border: '1px solid var(--border-color)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div 
          className="animate-pulse-glow"
          style={{
            position: 'absolute',
            top: '-50%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '600px',
            height: '600px',
            background: 'radial-gradient(circle, var(--glow-primary) 0%, transparent 70%)',
            opacity: 0.5,
            pointerEvents: 'none'
          }}
        />
        
        <h1 className="glow-text home-title" style={{ fontSize: '3rem', marginBottom: '1rem', position: 'relative' }}>
          Everything Developers Need In One Place
        </h1>
        <p className="home-subtitle" style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '800px', margin: '0 auto 2rem', position: 'relative' }}>
          Discover AI tools, development resources, downloads, Linux tools, design platforms, hosting providers, learning resources, and more.
        </p>
        
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', position: 'relative', flexWrap: 'wrap' }}>
          <button className="btn btn-primary" style={{ padding: '0.75rem 1.5rem', fontSize: '1rem' }} onClick={() => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true }))}>
            Search Resources (Ctrl+K)
          </button>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <span style={{ background: 'var(--bg-tertiary)', padding: '0.4rem 0.8rem', borderRadius: '1rem', fontSize: '0.85rem', color: 'var(--text-secondary)', border: '1px solid var(--border-color)' }}>
              {tools.length} Tools
            </span>
            <span style={{ background: 'var(--bg-tertiary)', padding: '0.4rem 0.8rem', borderRadius: '1rem', fontSize: '0.85rem', color: 'var(--text-secondary)', border: '1px solid var(--border-color)' }}>
              {new Set(tools.map(t => t.category)).size} Categories
            </span>
          </div>
        </div>
      </section>

      <FilterControls
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        sortMode={sortMode}
        setSortMode={setSortMode}
        activeFilters={activeFilters}
        setActiveFilters={setActiveFilters}
        totalCount={tools.length}
        filteredCount={filteredTools.length}
      />

      {isFiltering ? (
        /* Filtered Results View */
        <section style={{ marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            🔍 Search Results
          </h2>
          {filteredTools.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 2rem', color: 'var(--text-tertiary)' }}>
              No tools match your current filters.
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {filteredTools.map((tool, i) => (
                <motion.div 
                  key={tool.id} 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(i * 0.02, 0.5) }}
                >
                  <ToolCard tool={tool} />
                </motion.div>
              ))}
            </div>
          )}
        </section>
      ) : (
        /* Default Home View */
        <>
          <section style={{ marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              🔥 Trending & Featured
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {featured.map((tool, i) => (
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
          </section>

          <section style={{ marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              ✨ Recently Added
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {recent.map((tool, i) => (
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
          </section>
        </>
      )}
    </div>
  );
}

