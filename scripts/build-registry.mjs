import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const registryMetaPath = path.join(rootDir, 'src', 'registry', 'registry.json');
const componentsDir = path.join(rootDir, 'src', 'registry', 'components', 'ui');
const outputCliRegistryPath = path.join(rootDir, 'bin', 'registry.json');

try {
  if (!fs.existsSync(registryMetaPath)) {
    console.error(`Error: ${registryMetaPath} does not exist.`);
    process.exit(1);
  }

  const rawMeta = fs.readFileSync(registryMetaPath, 'utf8');
  const metadata = JSON.parse(rawMeta);

  const compiledCliRegistry = {};

  for (const [key, item] of Object.entries(metadata)) {
    const sourceFilePath = path.join(componentsDir, item.sourceFile);
    let content = '';

    if (fs.existsSync(sourceFilePath)) {
      content = fs.readFileSync(sourceFilePath, 'utf8');
    } else {
      console.warn(`Warning: Source file ${item.sourceFile} not found for component "${key}".`);
    }

    compiledCliRegistry[key] = {
      name: item.name,
      dependencies: item.dependencies || [],
      sourceFile: item.sourceFile,
      content: content
    };
  }

  const binDir = path.dirname(outputCliRegistryPath);
  if (!fs.existsSync(binDir)) {
    fs.mkdirSync(binDir, { recursive: true });
  }

  fs.writeFileSync(outputCliRegistryPath, JSON.stringify(compiledCliRegistry, null, 2), 'utf8');
  console.log(`\x1b[32m✔ Registry built successfully!\x1b[0m Compiled ${Object.keys(compiledCliRegistry).length} components to bin/registry.json`);
} catch (error) {
  console.error('\x1b[31mError building registry:\x1b[0m', error);
  process.exit(1);
}
