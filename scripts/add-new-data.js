import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const outputFile = path.join(__dirname, '..', 'src', 'data', 'tools.json');

const newTools = [
  // AI Hub
  { name: 'ChatGPT', url: 'https://chat.openai.com', category: 'ai-chat', subcategory: 'AI Chat' },
  { name: 'Claude', url: 'https://claude.ai', category: 'ai-chat', subcategory: 'AI Chat' },
  { name: 'Gemini', url: 'https://gemini.google.com', category: 'ai-chat', subcategory: 'AI Chat' },
  { name: 'Grok', url: 'https://grok.x.ai', category: 'ai-chat', subcategory: 'AI Chat' },
  { name: 'Perplexity', url: 'https://www.perplexity.ai', category: 'ai-chat', subcategory: 'AI Chat' },
  { name: 'Le Chat', url: 'https://chat.mistral.ai', category: 'ai-chat', subcategory: 'AI Chat' },
  
  { name: 'Claude Code', url: 'https://claude.ai/code', category: 'ai-coding', subcategory: 'AI Coding' },
  { name: 'Codex', url: 'https://openai.com/blog/openai-codex', category: 'ai-coding', subcategory: 'AI Coding' },
  { name: 'Cursor', url: 'https://cursor.sh', category: 'ai-coding', subcategory: 'AI Coding' },
  { name: 'Windsurf', url: 'https://codeium.com/windsurf', category: 'ai-coding', subcategory: 'AI Coding' },
  { name: 'Jules', url: 'https://jules.ai', category: 'ai-coding', subcategory: 'AI Coding' },
  
  { name: 'Higgsfield AI', url: 'https://higgsfield.ai/', category: 'ai-design', subcategory: 'AI Design' },
  { name: 'Canva AI', url: 'https://www.canva.com/ai-image-generator/', category: 'ai-design', subcategory: 'AI Design' },
  { name: 'Figma AI', url: 'https://www.figma.com/ai/', category: 'ai-design', subcategory: 'AI Design' },
  { name: 'Whisk', url: 'https://labs.google/whisk', category: 'ai-design', subcategory: 'AI Design' },
  { name: 'Adobe Firefly', url: 'https://firefly.adobe.com/', category: 'ai-design', subcategory: 'AI Design' },
  
  { name: 'Runway', url: 'https://runwayml.com/', category: 'ai-video', subcategory: 'AI Video' },
  { name: 'Pika', url: 'https://pika.art/', category: 'ai-video', subcategory: 'AI Video' },
  { name: 'Luma AI', url: 'https://lumalabs.ai/', category: 'ai-video', subcategory: 'AI Video' },
  { name: 'Kling AI', url: 'https://kling.ai/', category: 'ai-video', subcategory: 'AI Video' },
  { name: 'Hailuo AI', url: 'https://hailuo.ai/', category: 'ai-video', subcategory: 'AI Video' },
  
  { name: 'NotebookLM', url: 'https://notebooklm.google.com/', category: 'ai-research', subcategory: 'AI Research' },
  { name: 'Perplexity Deep Research', url: 'https://www.perplexity.ai/', category: 'ai-research', subcategory: 'AI Research' },
  { name: 'Elicit', url: 'https://elicit.com/', category: 'ai-research', subcategory: 'AI Research' },
  
  { name: 'OpenHands', url: 'https://github.com/All-Hands-AI/OpenHands', category: 'ai-agents', subcategory: 'AI Agents' },
  { name: 'Roo Code', url: 'https://roocode.com', category: 'ai-agents', subcategory: 'AI Agents' },
  { name: 'Cline', url: 'https://cline.bot', category: 'ai-agents', subcategory: 'AI Agents' },
  { name: 'Replit Agent', url: 'https://replit.com', category: 'ai-agents', subcategory: 'AI Agents' },
  { name: 'Devin', url: 'https://devin.ai', category: 'ai-agents', subcategory: 'AI Agents' },
  { name: 'Manus', url: 'https://manus.ai', category: 'ai-agents', subcategory: 'AI Agents' },
  
  // Google Labs Hub
  { name: 'NotebookLM', url: 'https://notebooklm.google.com/', category: 'google-labs', subcategory: 'Google Labs Hub' },
  { name: 'Jules', url: 'https://jules.ai', category: 'google-labs', subcategory: 'Google Labs Hub' },
  { name: 'Whisk', url: 'https://labs.google/whisk', category: 'google-labs', subcategory: 'Google Labs Hub' },
  { name: 'Opal', url: 'https://labs.google/opal', category: 'google-labs', subcategory: 'Google Labs Hub' },
  { name: 'Flow', url: 'https://labs.google/flow', category: 'google-labs', subcategory: 'Google Labs Hub' },
  { name: 'AI Studio', url: 'https://aistudio.google.com', category: 'google-labs', subcategory: 'Google Labs Hub' },
  { name: 'Learn About', url: 'https://labs.google/learnabout', category: 'google-labs', subcategory: 'Google Labs Hub' },
  { name: 'Illuminate', url: 'https://illuminate.google.com', category: 'google-labs', subcategory: 'Google Labs Hub' },
  { name: 'ImageFX', url: 'https://labs.google/imagefx', category: 'google-labs', subcategory: 'Google Labs Hub' },
  { name: 'MusicFX', url: 'https://labs.google/musicfx', category: 'google-labs', subcategory: 'Google Labs Hub' },
  { name: 'Veo', url: 'https://labs.google/veo', category: 'google-labs', subcategory: 'Google Labs Hub' },
];

function run() {
  let existing = [];
  try {
    const data = fs.readFileSync(outputFile, 'utf8');
    existing = JSON.parse(data);
  } catch (e) {
    console.log("No existing tools.json found");
  }

  let maxId = existing.reduce((max, t) => Math.max(max, t.id), 0);

  const finalTools = [...existing];
  
  newTools.forEach(tool => {
    // Check if it already exists
    if (!existing.find(t => t.name === tool.name && t.category === tool.category)) {
      finalTools.push({ ...tool, id: ++maxId });
    }
  });

  fs.writeFileSync(outputFile, JSON.stringify(finalTools, null, 2));
  console.log(`Added ${finalTools.length - existing.length} new tools to ${outputFile}`);
}

run();
