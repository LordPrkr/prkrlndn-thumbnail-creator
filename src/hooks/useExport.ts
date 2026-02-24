import { useCallback, type RefObject } from 'react'
import { toPng } from 'html-to-image'

export function useExport(ref: RefObject<HTMLDivElement | null>) {
  const exportPng = useCallback(async () => {
    if (!ref.current) return

    const dataUrl = await toPng(ref.current, {
      width: 1280,
      height: 720,
      pixelRatio: 1,
      style: {
        transform: 'none',
        transformOrigin: 'top left',
      },
    })

    const link = document.createElement('a')
    link.download = 'thumbnail.png'
    link.href = dataUrl
    link.click()
  }, [ref])

  return exportPng
}
