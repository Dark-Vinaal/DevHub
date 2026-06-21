import { NavLink, Link } from 'react-router-dom';
import { Terminal, Shield, Globe, Cpu, Wrench, Image as ImageIcon, Box, Monitor, HardDrive, Bug, Component, Database, Download, Rocket, BookOpen, Gamepad2, Presentation, Clock, Cloud, Server, Layers, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  tools: any[];
}

const categoryMeta: Record<string, { icon: React.ReactNode; label: string; order: number }> = {
  'ai': { icon: <Cpu size={18} />, label: 'AI Hub', order: 1 },
  'ai-chat': { icon: <Sparkles size={18} />, label: 'AI Chat', order: 2 },
  'ai-coding': { icon: <Terminal size={18} />, label: 'AI Coding', order: 3 },
  'ai-design': { icon: <ImageIcon size={18} />, label: 'AI Design', order: 4 },
  'ai-video': { icon: <Monitor size={18} />, label: 'AI Video', order: 5 },
  'ai-research': { icon: <BookOpen size={18} />, label: 'AI Research', order: 6 },
  'ai-agents': { icon: <Rocket size={18} />, label: 'AI Agents', order: 7 },
  'agentic-ides': { icon: <Layers size={18} />, label: 'Agentic IDEs', order: 8 },
  'google-labs': { icon: <Sparkles size={18} />, label: 'Google Labs', order: 9 },
  'dev': { icon: <Terminal size={18} />, label: 'Development', order: 10 },
  'developer-toolkit': { icon: <Wrench size={18} />, label: 'Dev Toolkit', order: 11 },
  'component-libs': { icon: <Component size={18} />, label: 'Components', order: 12 },
  'hosting': { icon: <Server size={18} />, label: 'Hosting & Backend', order: 13 },
  'cloud': { icon: <Cloud size={18} />, label: 'Cloud', order: 14 },
  'databases': { icon: <Database size={18} />, label: 'Databases', order: 15 },
  'os': { icon: <HardDrive size={18} />, label: 'Operating Systems', order: 16 },
  'cli-tools': { icon: <Terminal size={18} />, label: 'Terminal & CLI', order: 17 },
  'downloads': { icon: <Download size={18} />, label: 'Download Center', order: 18 },
  'assets': { icon: <ImageIcon size={18} />, label: 'Assets', order: 19 },
  'editing': { icon: <ImageIcon size={18} />, label: 'Editing', order: 20 },
  'learning': { icon: <BookOpen size={18} />, label: 'Learning', order: 21 },
  'open-source-discovery': { icon: <Globe size={18} />, label: 'Open Source', order: 22 },
  'cybersecurity': { icon: <Bug size={18} />, label: 'Ethical Hacking', order: 23 },
  'security': { icon: <Shield size={18} />, label: 'Security', order: 24 },
  'productivity': { icon: <Clock size={18} />, label: 'Productivity', order: 25 },
  'presentation': { icon: <Presentation size={18} />, label: 'Presentation', order: 26 },
  'games': { icon: <Gamepad2 size={18} />, label: 'Games', order: 27 },
  'onlinegame': { icon: <Gamepad2 size={18} />, label: 'Online Games', order: 28 },
  'misc': { icon: <Box size={18} />, label: 'Miscellaneous', order: 29 },
};

export default function Sidebar({ isOpen, tools }: SidebarProps) {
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
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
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

