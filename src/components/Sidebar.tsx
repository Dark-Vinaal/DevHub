import { NavLink, Link } from 'react-router-dom';
import { Terminal, Shield, Globe, Cpu, Wrench, Image as ImageIcon, Box, HardDrive, Bug, Component, Download, BookOpen, Gamepad2, Presentation, Clock, Cloud, Layers, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  tools: any[];
}

export const categoryMeta: Record<string, { icon: React.ReactNode; label: string; order: number }> = {
  'ai-hub': { icon: <Sparkles size={18} />, label: 'AI Hub', order: 1 },
  'ai-ml': { icon: <Cpu size={18} />, label: 'AI & ML', order: 2 },
  'code-editors': { icon: <Layers size={18} />, label: 'Code Editors', order: 3 },
  'programming-languages': { icon: <Download size={18} />, label: 'Programming Languages', order: 4 },
  'dev': { icon: <Terminal size={18} />, label: 'Development', order: 5 },
  'devops-cloud': { icon: <Cloud size={18} />, label: 'DevOps & Cloud', order: 6 },
  'os': { icon: <HardDrive size={18} />, label: 'Operating Systems', order: 7 },
  'cli-tools': { icon: <Terminal size={18} />, label: 'Terminal & CLI', order: 8 },
  'microsoft': { icon: <Box size={18} />, label: 'Microsoft', order: 9 },
  'google': { icon: <Sparkles size={18} />, label: 'Google', order: 10 },
  'cybersecurity': { icon: <Bug size={18} />, label: 'Security & Ethical Hacking', order: 11 },
  'editing': { icon: <ImageIcon size={18} />, label: 'Design & Content Creation', order: 12 },
  'learning': { icon: <BookOpen size={18} />, label: 'Learning', order: 13 },
  'assets-components': { icon: <Component size={18} />, label: 'Assets & Components', order: 14 },
  'productivity': { icon: <Clock size={18} />, label: 'Productivity', order: 15 },
  'games': { icon: <Gamepad2 size={18} />, label: 'Gaming', order: 16 },
  'misc': { icon: <Box size={18} />, label: 'Utilities & Misc', order: 17 },
  'presentation': { icon: <Presentation size={18} />, label: 'Presentation', order: 18 },
  'security': { icon: <Shield size={18} />, label: 'Security', order: 19 },
  'open-source-discovery': { icon: <Globe size={18} />, label: 'Open Source', order: 20 },
};

export default function Sidebar({ isOpen, setIsOpen, tools }: SidebarProps) {
  const categories = Array.from(new Set(tools.map(t => t.category))).filter(Boolean);
  
  // Sort categories by defined order, then alphabetically for unknown
  const sortedCategories = [...categories].sort((a, b) => {
    const orderA = categoryMeta[a]?.order ?? 100;
    const orderB = categoryMeta[b]?.order ?? 100;
    if (orderA !== orderB) return orderA - orderB;
    return a.localeCompare(b);
  });

  return (
    <motion.aside 
      className="sidebar-container"
      initial={false}
      animate={{ 
        width: isOpen ? 280 : 0, 
        opacity: isOpen ? 1 : 0 
      }}
      style={{ 
        borderRight: '1px solid var(--border-color)', 
        background: 'var(--bg-secondary)', 
        height: '100vh',
        position: 'sticky',
        top: 0,
        overflowY: 'auto',
        overflowX: 'hidden',
        flexShrink: 0
      }}
    >
      <div style={{ padding: '1.5rem', width: 280 }}>
        <Link to="/" onClick={() => { if (typeof window !== 'undefined' && window.innerWidth <= 768) setIsOpen(false); }} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
          <div style={{ background: 'var(--accent-secondary)', padding: '0.5rem', borderRadius: '0.5rem', display: 'flex' }}>
            <Wrench size={20} color="white" />
          </div>
          <h1 className="glow-text" style={{ fontSize: '1.25rem', margin: 0, letterSpacing: '1px' }}>DEVHUB</h1>
        </Link>
        
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          <h3 style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-tertiary)', letterSpacing: '1px', marginBottom: '0.5rem', marginTop: '1rem' }}>Categories</h3>
          
          {sortedCategories.map((cat, i) => {
            const count = tools.filter(t => t.category === cat).length;
            const meta = categoryMeta[cat];
            return (
              <NavLink 
                key={i} 
                to={`/category/${cat}`}
                onClick={() => { if (typeof window !== 'undefined' && window.innerWidth <= 768) setIsOpen(false); }}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.6rem 0.75rem',
                  borderRadius: '0.5rem',
                  color: isActive ? 'var(--accent-tertiary)' : 'var(--text-secondary)',
                  background: isActive ? 'var(--bg-card)' : 'transparent',
                  border: isActive ? '1px solid var(--border-color)' : '1px solid transparent',
                  transition: 'all 0.2s ease',
                  textDecoration: 'none',
                  fontSize: '0.85rem',
                })}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  {meta?.icon || <Box size={18} />}
                  <span style={{ fontWeight: 500 }}>
                    {meta?.label || cat.replace(/-/g, ' ').replace(/\b\w/g, (c: string) => c.toUpperCase())}
                  </span>
                </div>
                <span style={{ 
                  background: 'var(--bg-tertiary)', 
                  padding: '0.1rem 0.45rem', 
                  borderRadius: '1rem', 
                  fontSize: '0.7rem',
                  color: 'var(--text-tertiary)'
                }}>
                  {count}
                </span>
              </NavLink>
            );
          })}
        </nav>
      </div>
    </motion.aside>
  );
}

