import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import CommandPalette from './components/CommandPalette';
import Home from './pages/Home';
import Bookmarks from './pages/Bookmarks';
import Downloads from './pages/Downloads';
import CategoryPage from './pages/CategoryPage';
import toolsData from './data/tools.json';

function App() {
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(typeof window !== 'undefined' ? window.innerWidth > 768 : true);

  // Ctrl+K to open Command Palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <Router>
      <div className="app-layout">
        <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} tools={toolsData} />
        
        <div className="main-content">
          <Navbar 
            toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
            openCommandPalette={() => setIsCommandPaletteOpen(true)}
          />
          
          <main className="container" style={{ padding: '2rem 1.5rem', width: '100%' }}>
            <Routes>
              <Route path="/" element={<Home tools={toolsData} />} />
              <Route path="/bookmarks" element={<Bookmarks />} />
              <Route path="/downloads" element={<Downloads />} />
              <Route path="/category/:category" element={<CategoryPage tools={toolsData} />} />
            </Routes>
          </main>
        </div>
        
        {isCommandPaletteOpen && (
          <CommandPalette 
            tools={toolsData} 
            onClose={() => setIsCommandPaletteOpen(false)} 
          />
        )}
      </div>
    </Router>
  );
}

export default App;
