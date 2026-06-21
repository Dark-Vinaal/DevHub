import { motion } from 'framer-motion';
import { Download as DownloadIcon } from 'lucide-react';



export default function Downloads() {
  // A dedicated page for Downloads

  // Define the downloads requested by user if they don't exist in the JSON
  const customDownloads = [
    { title: 'Python', items: [{ name: 'Python 3.14', url: 'https://www.python.org/downloads/' }, { name: 'Python 3.13', url: 'https://www.python.org/downloads/' }, { name: 'PIP', url: 'https://pypi.org/project/pip/' }] },
    { title: 'Java', items: [{ name: 'JDK 21', url: 'https://jdk.java.net/21/' }, { name: 'JDK 24', url: 'https://jdk.java.net/24/' }] },
    { title: 'JavaScript Runtime', items: [{ name: 'Node.js LTS', url: 'https://nodejs.org/' }, { name: 'Bun', url: 'https://bun.sh/' }, { name: 'Deno', url: 'https://deno.com/' }] },
    { title: 'C/C++', items: [{ name: 'GCC', url: 'https://gcc.gnu.org/' }, { name: 'LLVM', url: 'https://llvm.org/' }, { name: 'Clang', url: 'https://clang.llvm.org/' }, { name: 'MinGW', url: 'https://www.mingw-w64.org/' }] },
    { title: 'C#', items: [{ name: '.NET SDK', url: 'https://dotnet.microsoft.com/download' }] },
    { title: 'Dart', items: [{ name: 'Dart SDK', url: 'https://dart.dev/get-dart' }, { name: 'Flutter SDK', url: 'https://docs.flutter.dev/get-started/install' }] },
    { title: 'Rust', items: [{ name: 'Rustup', url: 'https://rustup.rs/' }] },
    { title: 'Go', items: [{ name: 'Golang', url: 'https://go.dev/dl/' }] },
  ];

  return (
    <div className="animate-fade-in">
      <header style={{ marginBottom: '3rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
        <h1 className="glow-text" style={{ fontSize: '2.5rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <DownloadIcon size={32} color="var(--accent-primary)" />
          Downloads Center
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem' }}>
          Essential SDKs, runtimes, and toolchains for developers.
        </p>
      </header>

      {customDownloads.map((section, idx) => (
        <section key={idx} style={{ marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
            {section.title}
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {section.items.map((item, i) => (
              <motion.a 
                key={i}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '1.25rem',
                  borderRadius: '0.75rem',
                  textDecoration: 'none',
                  color: 'var(--text-primary)',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.borderColor = 'var(--accent-primary)';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.5), 0 0 15px var(--glow-primary)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'var(--border-color)';
                  e.currentTarget.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
                }}
              >
                <span style={{ fontSize: '1.125rem', fontWeight: 600 }}>{item.name}</span>
                <DownloadIcon size={20} color="var(--accent-tertiary)" />
              </motion.a>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
