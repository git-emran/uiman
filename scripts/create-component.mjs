import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const nameArg = process.argv[2];
const categoryArg = process.argv[3] || 'Data Display';
const descriptionArg = process.argv[4] || `Displays a ${nameArg} component.`;

if (!nameArg) {
  console.log('\x1b[33mUsage:\x1b[0m npm run create:component <component-name> [category] [description]');
  console.log('Example: npm run create:component badge "Data Display" "A small badge element."');
  process.exit(1);
}

const componentName = nameArg.toLowerCase().replace(/[^a-z0-0-]/g, '');
const pascalName = componentName
  .split('-')
  .map(s => s.charAt(0).toUpperCase() + s.slice(1))
  .join('');

const uiDir = path.join(rootDir, 'src', 'registry', 'components', 'ui');
const examplesDir = path.join(rootDir, 'src', 'registry', 'examples');
const registryJsonPath = path.join(rootDir, 'src', 'registry', 'registry.json');

const componentFilePath = path.join(uiDir, `${componentName}.tsx`);
const demoFilePath = path.join(examplesDir, `${componentName}-demo.tsx`);

if (fs.existsSync(componentFilePath)) {
  console.error(`\x1b[31mError:\x1b[0m Component file already exists at ${componentFilePath}`);
  process.exit(1);
}

// 1. Create Component File Scaffold
const componentScaffold = `import * as React from "react"
import { cn } from "@/lib/utils"

export interface ${pascalName}Props extends React.HTMLAttributes<HTMLDivElement> {}

const ${pascalName} = React.forwardRef<HTMLDivElement, ${pascalName}Props>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors border-transparent bg-primary text-primary-foreground", className)}
        {...props}
      />
    )
  }
)
${pascalName}.displayName = "${pascalName}"

export { ${pascalName} }
`;

fs.writeFileSync(componentFilePath, componentScaffold, 'utf8');
console.log(`\x1b[32m✔ Created Component:\x1b[0m ${componentFilePath}`);

// 2. Create Demo File Scaffold
const demoScaffold = `import { ${pascalName} } from "@/registry/components/ui/${componentName}"

export function ${pascalName}Demo() {
  return (
    <div className="flex items-center gap-2 p-4">
      <${pascalName}>${pascalName} Demo</${pascalName}>
    </div>
  )
}
`;

fs.writeFileSync(demoFilePath, demoScaffold, 'utf8');
console.log(`\x1b[32m✔ Created Demo Showcase:\x1b[0m ${demoFilePath}`);

// 3. Update registry.json
const rawRegistry = fs.readFileSync(registryJsonPath, 'utf8');
const registryObj = JSON.parse(rawRegistry);

registryObj[componentName] = {
  name: componentName,
  title: pascalName.replace(/([A-Z])/g, ' $1').trim(),
  description: descriptionArg,
  category: categoryArg,
  dependencies: ["clsx", "tailwind-merge"],
  cliCommand: `npx uiman add ${componentName}`,
  demoName: `${pascalName}Demo`,
  sourceFile: `${componentName}.tsx`,
  demoFile: `${componentName}-demo.tsx`,
  usageFile: `${componentName}-demo.tsx`
};

fs.writeFileSync(registryJsonPath, JSON.stringify(registryObj, null, 2), 'utf8');
console.log(`\x1b[32m✔ Updated Registry JSON:\x1b[0m ${registryJsonPath}`);

// 4. Trigger build:registry
console.log('\nRunning build-registry script...');
execSync('node scripts/build-registry.mjs', { stdio: 'inherit', cwd: rootDir });
