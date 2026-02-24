interface CodeBackgroundProps {
  html: string
  blur: number
  opacity: number
}

export function CodeBackground({ html, blur, opacity }: CodeBackgroundProps) {
  return (
    <div
      className="code-background"
      style={{
        position: 'absolute',
        inset: '-20px',
        filter: `blur(${blur}px)`,
        opacity,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
