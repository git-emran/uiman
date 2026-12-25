import * as React from "react"

type TokenType =
  | "comment"
  | "string"
  | "keyword"
  | "type"
  | "tag"
  | "number"
  | "punctuation"
  | "plain"

interface Token {
  type: TokenType
  value: string
}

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
  "switch",
  "case",
  "break",
  "continue",
  "interface",
  "type",
  "extends",
  "implements",
  "as",
  "new",
  "typeof",
  "keyof",
  "in",
  "of",
  "true",
  "false",
  "null",
  "undefined",
  "void",
  "async",
  "await",
])

const TOKEN_CLASSES: Record<TokenType, string> = {
  comment: "text-zinc-500 italic",
  string: "text-emerald-400",
  keyword: "text-violet-400",
  type: "text-amber-300",
  tag: "text-sky-400",
  number: "text-orange-400",
  punctuation: "text-zinc-400",
  plain: "text-zinc-100",
}

function tokenizeLine(line: string, inBlockComment: boolean): {
  tokens: Token[]
  inBlockComment: boolean
} {
  const tokens: Token[] = []
  let i = 0
  let blockComment = inBlockComment

  while (i < line.length) {
    if (blockComment) {
      const endIdx = line.indexOf("*/", i)
      if (endIdx === -1) {
        tokens.push({ type: "comment", value: line.slice(i) })
        return { tokens, inBlockComment: true }
      }
      tokens.push({ type: "comment", value: line.slice(i, endIdx + 2) })
      i = endIdx + 2
      blockComment = false
      continue
    }

    // Line comment
    if (line[i] === "/" && line[i + 1] === "/") {
      tokens.push({ type: "comment", value: line.slice(i) })
      break
    }

    // Block comment start
    if (line[i] === "/" && line[i + 1] === "*") {
      const endIdx = line.indexOf("*/", i + 2)
      if (endIdx === -1) {
        tokens.push({ type: "comment", value: line.slice(i) })
        return { tokens, inBlockComment: true }
      }
      tokens.push({ type: "comment", value: line.slice(i, endIdx + 2) })
      i = endIdx + 2
      continue
    }

    // Strings ('...', "...", `...`)
    if (line[i] === '"' || line[i] === "'" || line[i] === "`") {
      const quote = line[i]
      let j = i + 1
      while (j < line.length) {
        if (line[j] === "\\") {
          j += 2
          continue
        }
        if (line[j] === quote) {
          j += 1
          break
        }
        j += 1
      }
      tokens.push({ type: "string", value: line.slice(i, j) })
      i = j
      continue
    }

    // JSX opening/closing tag names (<Card, </Card, <div)
    if (line[i] === "<" && (line[i + 1] === "/" || /[A-Za-z]/.test(line[i + 1] ?? ""))) {
      const isClosing = line[i + 1] === "/"
      tokens.push({ type: "punctuation", value: isClosing ? "</" : "<" })
      i += isClosing ? 2 : 1
      let j = i
      while (j < line.length && /[A-Za-z0-9_.]/.test(line[j])) {
        j += 1
      }
      if (j > i) {
        tokens.push({ type: "tag", value: line.slice(i, j) })
        i = j
      }
      continue
    }

    // Numbers
    if (/[0-9]/.test(line[i]) && (i === 0 || !/[A-Za-z0-9_$]/.test(line[i - 1]))) {
      let j = i
      while (j < line.length && /[0-9._]/.test(line[j])) {
        j += 1
      }
      tokens.push({ type: "number", value: line.slice(i, j) })
      i = j
      continue
    }

    // Identifiers, keywords, PascalCase types
    if (/[A-Za-z_$]/.test(line[i])) {
      let j = i + 1
      while (j < line.length && /[A-Za-z0-9_$]/.test(line[j])) {
        j += 1
      }
      const word = line.slice(i, j)
      if (KEYWORDS.has(word)) {
        tokens.push({ type: "keyword", value: word })
      } else if (/^[A-Z][A-Za-z0-9_]*$/.test(word)) {
        tokens.push({ type: "type", value: word })
      } else {
        tokens.push({ type: "plain", value: word })
      }
      i = j
      continue
    }

    // Punctuation & operators
    if (/[{}()[\].,:;?+-=*<>!&|^~/%]/.test(line[i])) {
      tokens.push({ type: "punctuation", value: line[i] })
      i += 1
      continue
    }

    // Whitespace or other characters
    let j = i + 1
    while (j < line.length && /\s/.test(line[j])) {
      j += 1
    }
    tokens.push({ type: "plain", value: line.slice(i, j) })
    i = j
  }

  return { tokens, inBlockComment: blockComment }
}

function tokenizeCode(code: string): Token[][] {
  const rawLines = code.replace(/\r\n/g, "\n").split("\n")
  const lines: Token[][] = []
  let inBlockComment = false
  for (const line of rawLines) {
    const result = tokenizeLine(line, inBlockComment)
    inBlockComment = result.inBlockComment
    lines.push(result.tokens)
  }
  return lines
}

interface CodeBlockProps {
  code: string
}

export function CodeBlock({ code }: CodeBlockProps) {
  const highlightedLines = React.useMemo(() => tokenizeCode(code), [code])

  return (
    <div className="relative max-h-[500px] overflow-auto bg-zinc-950 p-4 font-mono text-xs leading-relaxed text-zinc-100">
      <pre className="min-w-max">
        <code>
          {highlightedLines.map((tokens, lineIdx) => (
            <div key={lineIdx} className="table-row">
              <span className="table-cell select-none pr-4 text-right text-zinc-600">
                {lineIdx + 1}
              </span>
              <span className="table-cell whitespace-pre">
                {tokens.length === 0 ? "\n" : null}
                {tokens.map((token, tokenIdx) => (
                  <span key={tokenIdx} className={TOKEN_CLASSES[token.type]}>
                    {token.value}
                  </span>
                ))}
              </span>
            </div>
          ))}
        </code>
      </pre>
    </div>
  )
}
