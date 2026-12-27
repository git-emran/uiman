import { CodeBlock } from "@/registry/components/ui/code-block"

const sampleTsx = `import { Button } from "@/components/ui/button"

export function SaveAction() {
  const handleSave = () => {
    console.log("Changes saved!")
  }

  return (
    <Button onClick={handleSave}>
      Save Changes
    </Button>
  )
}`

const cliCommand = `npx uiman add code-block`

export function CodeBlockDemo() {
  return (
    <div className="flex flex-col gap-5 p-4 w-full max-w-2xl mx-auto">
      <CodeBlock
        code={cliCommand}
        language="bash"
        filename="Terminal"
      />

      <CodeBlock
        code={sampleTsx}
        language="tsx"
        filename="src/components/save-action.tsx"
        showLineNumbers
        highlightLines={[4, 5, 9]}
      />
    </div>
  )
}
