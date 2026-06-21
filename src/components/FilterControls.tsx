import { Search, ArrowUpDown, X } from 'lucide-react';

export type SortMode = 'alpha' | 'recent' | 'open-source';
export type FilterTag = 'ai' | 'linux' | 'development' | 'security' | 'hosting' | 'learning' | 'downloads' | 'open-source';

interface FilterControlsProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  sortMode: SortMode;
  setSortMode: (s: SortMode) => void;
  activeFilters: FilterTag[];
  setActiveFilters: (f: FilterTag[]) => void;
  totalCount: number;
  filteredCount: number;
}

const filterOptions: { label: string; value: FilterTag; color: string }[] = [
  { label: '🤖 AI', value: 'ai', color: '#8b5cf6' },
  { label: '🐧 Linux', value: 'linux', color: '#f59e0b' },
  { label: '💻 Development', value: 'development', color: '#3b82f6' },
  { label: '🛡️ Security', value: 'security', color: '#ef4444' },
  { label: '☁️ Hosting', value: 'hosting', color: '#06b6d4' },
  { label: '📚 Learning', value: 'learning', color: '#10b981' },
  { label: '📥 Downloads', value: 'downloads', color: '#f97316' },
  { label: '🌐 Open Source', value: 'open-source', color: '#22c55e' },
];

const sortOptions: { label: string; value: SortMode }[] = [
  { label: 'A–Z', value: 'alpha' },
  { label: 'Recently Added', value: 'recent' },
  { label: 'Open Source First', value: 'open-source' },
];

export default function FilterControls({
  searchQuery,
  setSearchQuery,
  sortMode,
  setSortMode,
  activeFilters,
  setActiveFilters,
  totalCount,
  filteredCount,
}: FilterControlsProps) {

  const toggleFilter = (tag: FilterTag) => {
    if (activeFilters.includes(tag)) {
      setActiveFilters(activeFilters.filter(f => f !== tag));
    } else {
      setActiveFilters([...activeFilters, tag]);
    }
  };

  const clearAll = () => {
    setSearchQuery('');
    setActiveFilters([]);
    setSortMode('recent');
  };

  const hasActiveControls = searchQuery.trim() !== '' || activeFilters.length > 0 || sortMode !== 'recent';

  return (
    <div style={{ marginBottom: '2rem' }}>
      {/* Search + Sort Row */}
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: '1 1 300px', minWidth: '200px' }}>
          <Search size={16} color="var(--text-tertiary)" style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            placeholder="Search by name, category, or tag..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
            style={{ paddingLeft: '2.5rem' }}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <ArrowUpDown size={14} color="var(--text-tertiary)" />
          <select
            value={sortMode}
            onChange={(e) => setSortMode(e.target.value as SortMode)}
            style={{
              background: 'var(--bg-tertiary)',
              border: '1px solid var(--border-color)',
              color: 'var(--text-primary)',
              padding: '0.5rem 0.75rem',
              borderRadius: '0.5rem',
              fontSize: '0.85rem',
              cursor: 'pointer',
              outline: 'none',
            }}
          >
            {sortOptions.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        {hasActiveControls && (
          <button
            onClick={clearAll}
            style={{
              background: 'transparent',
              border: '1px solid var(--border-color)',
              color: 'var(--text-tertiary)',
              padding: '0.4rem 0.75rem',
              borderRadius: '0.5rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontSize: '0.8rem',
              transition: 'all 0.2s',
            }}
          >
            <X size={12} />
            Clear
          </button>
        )}
      </div>

      {/* Filter Chips */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
        {filterOptions.map(opt => {
          const isActive = activeFilters.includes(opt.value);
          return (
            <button
              key={opt.value}
              onClick={() => toggleFilter(opt.value)}
              style={{
                background: isActive ? `${opt.color}20` : 'var(--bg-tertiary)',
                border: `1px solid ${isActive ? `${opt.color}60` : 'var(--border-color)'}`,
                color: isActive ? opt.color : 'var(--text-secondary)',
                padding: '0.35rem 0.75rem',
                borderRadius: '1rem',
                cursor: 'pointer',
                fontSize: '0.8rem',
                fontWeight: isActive ? 600 : 400,
                transition: 'all 0.2s ease',
                whiteSpace: 'nowrap',
              }}
            >
              {opt.label}
            </button>
          );
        })}
        <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginLeft: '0.5rem' }}>
          Showing {filteredCount} of {totalCount}
        </span>
      </div>
    </div>
  );
}

// Helper: apply search, sort, filter to tools array
export function applyFilters(
  tools: any[],
  searchQuery: string,
  sortMode: SortMode,
  activeFilters: FilterTag[]
): any[] {
  let result = [...tools];

  // Search
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    result = result.filter(t =>
      t.name.toLowerCase().includes(q) ||
      (t.category || '').toLowerCase().includes(q) ||
      (t.subcategory || '').toLowerCase().includes(q) ||
      (t.description || '').toLowerCase().includes(q) ||
      (t.tags || []).some((tag: string) => tag.toLowerCase().includes(q))
    );
  }

  // Filters (OR logic: show tool if it matches ANY active filter)
  if (activeFilters.length > 0) {
    result = result.filter(t =>
      activeFilters.some(f => (t.tags || []).includes(f))
    );
  }

  // Sort
  switch (sortMode) {
    case 'alpha':
      result.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'recent':
      result.sort((a, b) => b.id - a.id);
      break;
    case 'open-source':
      result.sort((a, b) => {
        const aOS = (a.tags || []).includes('open-source') ? 1 : 0;
        const bOS = (b.tags || []).includes('open-source') ? 1 : 0;
        return bOS - aOS || a.name.localeCompare(b.name);
      });
      break;
  }

  return result;
}
