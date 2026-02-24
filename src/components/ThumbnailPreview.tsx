import { forwardRef, useRef, useState, useEffect } from 'react'
import { CodeBackground } from './CodeBackground'
import './ThumbnailPreview.css'

interface ThumbnailPreviewProps {
  headerText: string
  subtitleText: string
  headerColor: string
  subtitleColor: string
  codeHtml: string
  codeBlur: number
  codeOpacity: number
  watermark: string
  headerFontSize: number
  subtitleFontSize: number
  textAlign: 'center' | 'left'
}

export const ThumbnailPreview = forwardRef<HTMLDivElement, ThumbnailPreviewProps>(
  function ThumbnailPreview(
    { headerText, subtitleText, headerColor, subtitleColor, codeHtml, codeBlur, codeOpacity, watermark, headerFontSize, subtitleFontSize, textAlign },
    ref,
  ) {
    const containerRef = useRef<HTMLDivElement>(null)
    const [scale, setScale] = useState(1)

    useEffect(() => {
      const container = containerRef.current
      if (!container) return

      const observer = new ResizeObserver((entries) => {
        const { width } = entries[0].contentRect
        setScale(Math.min(width / 1280, 1))
      })

      observer.observe(container)
      return () => observer.disconnect()
    }, [])

    return (
      <div className="preview-container" ref={containerRef}>
        <div
          className="thumbnail-sizer"
          style={{ width: 1280 * scale, height: 720 * scale }}
        >
          <div
            className="thumbnail"
            ref={ref}
            style={{ transform: `scale(${scale})` }}
          >
          <CodeBackground html={codeHtml} blur={codeBlur} opacity={codeOpacity} />
          <div className="thumbnail-content" style={{ textAlign, alignItems: textAlign === 'center' ? 'center' : 'flex-start' }}>
            <h1 className="thumbnail-header" style={{ color: headerColor, fontSize: headerFontSize }}>
              {headerText}
            </h1>
            <p className="thumbnail-subtitle" style={{ color: subtitleColor, fontSize: subtitleFontSize }}>
              {subtitleText}
            </p>
          </div>
          <span className="thumbnail-watermark">{watermark}</span>
        </div>
        </div>
      </div>
    )
  },
)
