import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const toolsFile = path.join(__dirname, '..', 'src', 'data', 'tools.json');
const appsFile = path.join(__dirname, '..', 'apps.md');

// Category metadata for ordering and pretty names
const categoryMeta = {
  'ai': { label: 'AI Hub', order: 1 },
  'ai-chat': { label: 'AI Chat', order: 2 },
  'ai-coding': { label: 'AI Coding', order: 3 },
  'ai-design': { label: 'AI Design', order: 4 },
  'ai-video': { label: 'AI Video', order: 5 },
  'ai-research': { label: 'AI Research', order: 6 },
  'ai-agents': { label: 'AI Agents', order: 7 },
  'agentic-ides': { label: 'Agentic IDEs', order: 8 },
  'google-labs': { label: 'Google Labs', order: 9 },
  'dev': { label: 'Development', order: 10 },
  'developer-toolkit': { label: 'Dev Toolkit', order: 11 },
  'component-libs': { label: 'Components', order: 12 },
  'hosting': { label: 'Hosting & Backend', order: 13 },
  'cloud': { label: 'Cloud', order: 14 },
  'databases': { label: 'Databases', order: 15 },
  'os': { label: 'Operating Systems', order: 16 },
  'cli-tools': { label: 'Terminal & CLI', order: 17 },
  'downloads': { label: 'Download Center', order: 18 },
  'assets': { label: 'Assets', order: 19 },
  'editing': { label: 'Editing', order: 20 },
  'learning': { label: 'Learning', order: 21 },
  'open-source-discovery': { label: 'Open Source', order: 22 },
  'cybersecurity': { label: 'Ethical Hacking', order: 23 },
  'security': { label: 'Security', order: 24 },
  'productivity': { label: 'Productivity', order: 25 },
  'presentation': { label: 'Presentation', order: 26 },
  'games': { label: 'Games', order: 27 },
  'onlinegame': { label: 'Online Games', order: 28 },
  'misc': { label: 'Miscellaneous', order: 29 },
};

function run() {
  // 1. Read and clean tools data
  const rawData = fs.readFileSync(toolsFile, 'utf8');
  let tools = JSON.parse(rawData);

  tools = tools.map(t => {
    // Clean up name by replacing newlines and excess spaces with a single space
    const cleanName = t.name.replace(/\s+/g, ' ').trim();
    return {
      ...t,
      name: cleanName
    };
  });

  // Save cleaned tools back to tools.json
  fs.writeFileSync(toolsFile, JSON.stringify(tools, null, 2));
  console.log(`Cleaned up tool names in ${toolsFile}`);

  // 2. Generate apps.md content
  let md = `# ToolZone - Complete Applications Directory\n\n`;
  md += `> **Total Tools:** ${tools.length} | **Categories:** ${Object.keys(categoryMeta).length}\n\n`;

  // Sort categories by predefined order
  const categories = Array.from(new Set(tools.map(t => t.category))).filter(Boolean);
  const sortedCategories = [...categories].sort((a, b) => {
    const orderA = categoryMeta[a]?.order ?? 100;
    const orderB = categoryMeta[b]?.order ?? 100;
    if (orderA !== orderB) return orderA - orderB;
    return a.localeCompare(b);
  });

  for (const cat of sortedCategories) {
    const catLabel = categoryMeta[cat]?.label || cat;
    const catTools = tools.filter(t => t.category === cat);
    
    md += `## ${catLabel} (${catTools.length})\n\n`;

    // Group by subcategory
    const subcategories = Array.from(new Set(catTools.map(t => t.subcategory))).filter(Boolean).sort();
    
    for (const sub of subcategories) {
      md += `### ${sub}\n`;
      const subTools = catTools.filter(t => t.subcategory === sub).sort((a, b) => a.name.localeCompare(b.name));
      
      for (const tool of subTools) {
        const githubPart = tool.githubUrl ? ` · [GitHub](${tool.githubUrl})` : '';
        const descPart = tool.description ? ` — ${tool.description}` : '';
        
        // Distinguish recently added (those with description or id > 311) vs original (legacy, i.e., "unadded" to description list)
        const isRecent = tool.description || tool.id > 311;
        const tagPart = isRecent ? ' `[Recently Added]`' : ' `[Original]`';

        md += `- [${tool.name}](${tool.url})${githubPart}${descPart}${tagPart}\n`;
      }
      md += `\n`;
    }
  }

  fs.writeFileSync(appsFile, md);
  console.log(`Regenerated ${appsFile} successfully.`);
}

run();
