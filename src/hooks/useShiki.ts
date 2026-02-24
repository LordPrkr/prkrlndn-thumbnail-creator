import { useState, useEffect, useRef } from 'react'
import { codeToHtml } from 'shiki'

export function useShiki(code: string, lang: string) {
  const [html, setHtml] = useState('')
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => {
    clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(async () => {
      if (!code.trim()) {
        setHtml('')
        return
      }
      try {
        const result = await codeToHtml(code, {
          lang,
          theme: 'catppuccin-mocha',
        })
        setHtml(result)
      } catch {
        // lang not supported — fall back to plaintext
        const result = await codeToHtml(code, {
          lang: 'text',
          theme: 'catppuccin-mocha',
        })
        setHtml(result)
      }
    }, 300)

    return () => clearTimeout(timeoutRef.current)
  }, [code, lang])

  return html
}
