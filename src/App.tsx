import { useRef, useState } from 'react'
import { ThumbnailPreview } from './components/ThumbnailPreview'
import { ControlsPanel } from './components/ControlsPanel'
import { useShiki } from './hooks/useShiki'
import { useExport } from './hooks/useExport'
import './App.css'

export interface ThumbnailConfig {
  headerText: string
  subtitleText: string
  code: string
  codeLang: string
  headerColor: string
  subtitleColor: string
  codeBlur: number
  codeOpacity: number
  watermark: string
  headerFontSize: number
  subtitleFontSize: number
  textAlign: 'center' | 'left'
}

const DEFAULT_CODE = `func main() {
  db, err := sql.Open("postgres", os.Getenv("DATABASE_URL"))
  if err != nil {
    log.Fatal(err)
  }
  defer db.Close()

  queries := sqlc.New(db)
  ctx := context.Background()

  authors, err := queries.ListAuthors(ctx)
  if err != nil {
    log.Fatal(err)
  }

  for _, a := range authors {
    fmt.Printf("%s: %s\\n", a.Name, a.Bio)
  }
}`

const DEFAULT_CONFIG: ThumbnailConfig = {
  headerText: 'DBMATE + SQLC',
  subtitleText: 'EASY QUERIES AND MIGRATIONS IN GO',
  code: DEFAULT_CODE,
  codeLang: 'go',
  headerColor: '#fab387',
  subtitleColor: '#cdd6f4',
  codeBlur: 2.5,
  codeOpacity: 0.4,
  watermark: 'prkrlndn',
  headerFontSize: 80,
  subtitleFontSize: 28,
  textAlign: 'center',
}

function App() {
  const [config, setConfig] = useState<ThumbnailConfig>(DEFAULT_CONFIG)
  const thumbnailRef = useRef<HTMLDivElement>(null)
  const codeHtml = useShiki(config.code, config.codeLang)
  const exportPng = useExport(thumbnailRef)

  const updateConfig = (updates: Partial<ThumbnailConfig>) => {
    setConfig((prev) => ({ ...prev, ...updates }))
  }

  return (
    <div className="app">
      <ThumbnailPreview
        ref={thumbnailRef}
        headerText={config.headerText}
        subtitleText={config.subtitleText}
        headerColor={config.headerColor}
        subtitleColor={config.subtitleColor}
        codeHtml={codeHtml}
        codeBlur={config.codeBlur}
        codeOpacity={config.codeOpacity}
        watermark={config.watermark}
        headerFontSize={config.headerFontSize}
        subtitleFontSize={config.subtitleFontSize}
        textAlign={config.textAlign}
      />
      <ControlsPanel config={config} onChange={updateConfig} onExport={exportPng} />
    </div>
  )
}

export default App
