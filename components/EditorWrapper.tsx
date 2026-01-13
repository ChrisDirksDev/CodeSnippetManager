"use client"

import dynamic from "next/dynamic"
import { useMemo } from "react"

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
})

interface EditorWrapperProps {
  value: string
  language: string
  onChange: (value: string | undefined) => void
  height?: string
}

export function EditorWrapper({
  value,
  language,
  onChange,
  height = "400px",
}: EditorWrapperProps) {
  const editorLanguage = useMemo(() => {
    // Map some common language names to Monaco language IDs
    const languageMap: Record<string, string> = {
      javascript: "javascript",
      typescript: "typescript",
      python: "python",
      java: "java",
      cpp: "cpp",
      c: "c",
      csharp: "csharp",
      go: "go",
      rust: "rust",
      php: "php",
      ruby: "ruby",
      swift: "swift",
      kotlin: "kotlin",
      html: "html",
      css: "css",
      scss: "scss",
      json: "json",
      yaml: "yaml",
      markdown: "markdown",
      sql: "sql",
      bash: "bash",
      shell: "shell",
      dockerfile: "dockerfile",
      plaintext: "plaintext",
    }
    return languageMap[language] || "plaintext"
  }, [language])

  return (
    <MonacoEditor
      height={height}
      language={editorLanguage}
      value={value}
      onChange={onChange}
      theme="vs-dark"
      options={{
        minimap: { enabled: false },
        fontSize: 14,
        lineNumbers: "on",
        roundedSelection: false,
        scrollBeyondLastLine: false,
        readOnly: false,
        automaticLayout: true,
        tabSize: 2,
        wordWrap: "on",
      }}
    />
  )
}

