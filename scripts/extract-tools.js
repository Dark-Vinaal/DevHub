import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const legacyDir = path.join(__dirname, '..', 'legacy');
const outputFile = path.join(__dirname, '..', 'src', 'data', 'tools.json');

const tools = [];
let idCounter = 1;

function parseCategoryFile(filePath, defaultCategoryName) {
    const content = fs.readFileSync(filePath, 'utf-8');
    
    // Simple regex to extract <a href="..." class="tool-box">Name</a>
    const sectionRegex = /<h2>(.*?)<\/h2>[\s\S]*?<div class="tool-list">([\s\S]*?)<\/div>/g;
    const itemRegex = /<a href="([^"]+)"[^>]*class="tool-box">([^<]+)<\/a>/g;

    let sectionMatch;
    while ((sectionMatch = sectionRegex.exec(content)) !== null) {
        const subcategory = sectionMatch[1].trim();
        const itemsHtml = sectionMatch[2];

        let itemMatch;
        while ((itemMatch = itemRegex.exec(itemsHtml)) !== null) {
            const url = itemMatch[1].trim();
            const name = itemMatch[2].trim();
            
            tools.push({
                id: idCounter++,
                name,
                url,
                category: defaultCategoryName,
                subcategory
            });
        }
    }

    // Also look for h3 for libraries
    const libSectionRegex = /<h3 class="lib">(.*?)<\/h3>[\s\S]*?<div class="tool-list">([\s\S]*?)<\/div>/g;
    let libSectionMatch;
    while ((libSectionMatch = libSectionRegex.exec(content)) !== null) {
        const subcategory = libSectionMatch[1].trim();
        const itemsHtml = libSectionMatch[2];

        let itemMatch;
        while ((itemMatch = itemRegex.exec(itemsHtml)) !== null) {
            const url = itemMatch[1].trim();
            const name = itemMatch[2].trim();
            
            tools.push({
                id: idCounter++,
                name,
                url,
                category: defaultCategoryName,
                subcategory: `Libraries & Frameworks - ${subcategory}`
            });
        }
    }
}

function run() {
    const files = fs.readdirSync(legacyDir);
    for (const file of files) {
        if (file.startsWith('category-') && file.endsWith('.html')) {
            const categoryName = file.replace('category-', '').replace('.html', '');
            parseCategoryFile(path.join(legacyDir, file), categoryName);
        }
    }
    
    fs.mkdirSync(path.dirname(outputFile), { recursive: true });
    fs.writeFileSync(outputFile, JSON.stringify(tools, null, 2));
    console.log(`Extracted ${tools.length} tools to ${outputFile}`);
}

run();
