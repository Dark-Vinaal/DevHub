import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import ToolCard from '../components/ToolCard';
import FilterControls, { applyFilters, SortMode, FilterTag } from '../components/FilterControls';

interface CategoryPageProps {
  tools: any[];
}

export default function CategoryPage({ tools }: CategoryPageProps) {
  const { category } = useParams<{ category: string }>();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortMode, setSortMode] = useState<SortMode>('recent');
  const [activeFilters, setActiveFilters] = useState<FilterTag[]>([]);
  
  const categoryTools = tools.filter(t => t.category === category);
  const filteredTools = applyFilters(categoryTools, searchQuery, sortMode, activeFilters);
  
  // Group by subcategory
  const groupedTools = filteredTools.reduce((acc, tool) => {
    const sub = tool.subcategory || 'General';
    if (!acc[sub]) acc[sub] = [];
    acc[sub].push(tool);
    return acc;
  }, {} as Record<string, any[]>);

  if (categoryTools.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-secondary)' }}>
        <h2>Category "{category}" not found or has no tools.</h2>
      </div>
    );
  }

  const displayName = category?.replace(/-/g, ' ') || '';

  return (
    <div className="animate-fade-in">
      <header style={{ marginBottom: '2rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
        <h1 className="glow-text" style={{ fontSize: '2.5rem', textTransform: 'capitalize', marginBottom: '0.5rem' }}>
          {displayName}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem' }}>
          Explore {categoryTools.length} resources in this category.
        </p>
      </header>

      <FilterControls
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        sortMode={sortMode}
        setSortMode={setSortMode}
        activeFilters={activeFilters}
        setActiveFilters={setActiveFilters}
        totalCount={categoryTools.length}
        filteredCount={filteredTools.length}
      />

      {filteredTools.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 2rem', color: 'var(--text-tertiary)' }}>
          No tools match your current filters.
        </div>
      ) : (
        Object.entries(groupedTools).map(([subcategory, subTools]) => (
          <section key={subcategory} style={{ marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
              {subcategory}
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {(subTools as any[]).map((tool: any, i: number) => (
                <motion.div 
                  key={tool.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                >
                  <ToolCard tool={tool} />
                </motion.div>
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  );
}

