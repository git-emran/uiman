import * as React from "react"
import { Check, Copy, FileCode2, Terminal } from "lucide-react"
import { cn } from "@/lib/utils"

interface CodeBlockContextValue {
  code: string
  language?: string
}

const CodeBlockContext = React.createContext<CodeBlockContextValue>({
  code: "",
})

const KEYWORDS = new Set([
  "import",
  "from",
  "export",
  "default",
  "const",
  "let",
  "var",
  "function",
  "return",
  "if",
  "else",
  "for",
  "while",
  "type",
  "interface",
  "extends",
  "implements",
  "async",
  "await",
  "new",
  "true",
  "false",
  "null",
  "undefined",
  "npx",
  "npm",
  "pnpm",
  "yarn",
])

const TOKEN_REGEX =
  /(\/\/.*$|#.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_-]*\b|<\/?[A-Za-z][A-Za-z0-9.]*)/gm

function highlightLine(line: string, language?: string): React.ReactNode {
  if (!line) return " "
  const isShell =
    language === "bash" || language === "sh" || language === "shell"
  const tokens: React.ReactNode[] = []
  let lastIndex = 0

  for (const match of line.matchAll(TOKEN_REGEX)) {
    const idx = match.index ?? 0
    if (idx > lastIndex) {
      tokens.push(line.slice(lastIndex, idx))
    }

    const token = match[0]
    let className: string | undefined

    if (token.startsWith("//") || (isShell && token.startsWith("#"))) {
      className = "text-muted-foreground italic"
    } else if (
      token.startsWith('"') ||
      token.startsWith("'") ||
      token.startsWith("`")
    ) {
      className = "text-emerald-600 dark:text-emerald-400"
    } else if (/^\d/.test(token)) {
      className = "text-amber-600 dark:text-amber-400"
    } else if (token.startsWith("<")) {
      className = "text-sky-600 dark:text-sky-400"
    } else if (KEYWORDS.has(token)) {
      className = "text-violet-600 dark:text-violet-400 font-medium"
    }

    tokens.push(
      className ? (
        <span key={`${idx}-${token}`} className={className}>
          {token}
        </span>
      ) : (
        token
      )
    )
    lastIndex = idx + token.length
  }

  if (lastIndex < line.length) {
    tokens.push(line.slice(lastIndex))
  }

  return tokens
}

export interface CodeBlockCopyButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value?: string
}

const CodeBlockCopyButton = React.forwardRef<
  HTMLButtonElement,
  CodeBlockCopyButtonProps
>(({ value, className, onClick, ...props }, ref) => {
  const { code } = React.useContext(CodeBlockContext)
  const [copied, setCopied] = React.useState(false)
  const textToCopy = value ?? code

  const handleCopy = async (event: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(event)
    if (event.defaultPrevented) return

    try {
      await navigator.clipboard.writeText(textToCopy)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  }

  return (
    <button
      ref={ref}
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Copied" : "Copy code"}
      className={cn(
        "inline-flex h-7 w-7 items-center justify-center rounded-md border border-border/60 bg-background/80 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring cursor-pointer",
        className
      )}
      {...props}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-emerald-500" />
      ) : (
        <Copy className="h-3.5 w-3.5" />
      )}
    </button>
  )
})
CodeBlockCopyButton.displayName = "CodeBlockCopyButton"

export interface CodeBlockHeaderProps
  extends React.HTMLAttributes<HTMLDivElement> {
  filename?: string
  language?: string
  copyable?: boolean
}

const CodeBlockHeader = React.forwardRef<HTMLDivElement, CodeBlockHeaderProps>(
  ({ filename, language, copyable = true, className, children, ...props }, ref) => {
    const ctx = React.useContext(CodeBlockContext)
    const lang = language ?? ctx.language
    const isShell = lang === "bash" || lang === "sh" || lang === "shell"

    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center justify-between border-b border-border bg-muted/40 px-3.5 py-2 text-xs text-muted-foreground",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-2 min-w-0">
          {isShell ? (
            <Terminal className="h-3.5 w-3.5 shrink-0" />
          ) : (
            <FileCode2 className="h-3.5 w-3.5 shrink-0" />
          )}
          {filename && (
            <span className="truncate font-mono font-medium text-foreground">
              {filename}
            </span>
          )}
          {lang && (
            <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              {lang}
            </span>
          )}
          {children}
        </div>
        {copyable && <CodeBlockCopyButton />}
      </div>
    )
  }
)
CodeBlockHeader.displayName = "CodeBlockHeader"

export interface CodeBlockContentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  code?: string
  language?: string
  showLineNumbers?: boolean
  highlightLines?: number[]
  maxHeight?: number | string
}

const CodeBlockContent = React.forwardRef<HTMLDivElement, CodeBlockContentProps>(
  (
    {
      code: propCode,
      language: propLanguage,
      showLineNumbers = false,
      highlightLines = [],
      maxHeight,
      className,
      style,
      ...props
    },
    ref
  ) => {
    const ctx = React.useContext(CodeBlockContext)
    const code = propCode ?? ctx.code
    const language = propLanguage ?? ctx.language
    const lines = React.useMemo(
      () => code.replace(/\n$/, "").split("\n"),
      [code]
    )
    const highlightSet = React.useMemo(
      () => new Set(highlightLines),
      [highlightLines]
    )

    return (
      <div
        ref={ref}
        style={{ maxHeight, ...style }}
        className={cn("overflow-auto text-[13px] leading-relaxed", className)}
        {...props}
      >
        <pre className="p-3.5 font-mono">
          <code>
            {lines.map((line, idx) => {
              const lineNumber = idx + 1
              const isHighlighted = highlightSet.has(lineNumber)
              return (
                <div
                  key={lineNumber}
                  className={cn(
                    "flex px-2 -mx-2 rounded-xs",
                    isHighlighted &&
                      "bg-primary/10 border-l-2 border-primary pl-1.5"
                  )}
                >
                  {showLineNumbers && (
                    <span
                      aria-hidden="true"
                      className="mr-4 inline-block w-6 shrink-0 select-none text-right text-muted-foreground/50"
                    >
                      {lineNumber}
                    </span>
                  )}
                  <span className="flex-1 whitespace-pre">
                    {highlightLine(line, language)}
                  </span>
                </div>
              )
            })}
          </code>
        </pre>
      </div>
    )
  }
)
CodeBlockContent.displayName = "CodeBlockContent"

export interface CodeBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  code: string
  language?: string
  filename?: string
  showLineNumbers?: boolean
  highlightLines?: number[]
  copyable?: boolean
  maxHeight?: number | string
}

const CodeBlock = React.forwardRef<HTMLDivElement, CodeBlockProps>(
  (
    {
      code,
      language = "tsx",
      filename,
      showLineNumbers = false,
      highlightLines,
      copyable = true,
      maxHeight,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const showDefaultHeader = Boolean(filename || language)

    return (
      <CodeBlockContext.Provider value={{ code, language }}>
        <div
          ref={ref}
          className={cn(
            "relative overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-xs",
            className
          )}
          {...props}
        >
          {children ? (
            children
          ) : (
            <>
              {showDefaultHeader && (
                <CodeBlockHeader
                  filename={filename}
                  language={language}
                  copyable={copyable}
                />
              )}
              {!showDefaultHeader && copyable && (
                <div className="absolute right-2.5 top-2.5 z-10">
                  <CodeBlockCopyButton />
                </div>
              )}
              <CodeBlockContent
                showLineNumbers={showLineNumbers}
                highlightLines={highlightLines}
                maxHeight={maxHeight}
              />
            </>
          )}
        </div>
      </CodeBlockContext.Provider>
    )
  }
)
CodeBlock.displayName = "CodeBlock"

export {
  CodeBlock,
  CodeBlockHeader,
  CodeBlockContent,
  CodeBlockCopyButton,
}
