import type { ThumbnailConfig } from '../App'
import './ControlsPanel.css'

const LANGUAGES = ['go', 'typescript', 'javascript', 'rust', 'python', 'bash', 'sql']

const HEADER_COLORS = [
  { name: 'rosewater', hex: '#f5e0dc' },
  { name: 'flamingo', hex: '#f2cdcd' },
  { name: 'pink', hex: '#f5c2e7' },
  { name: 'mauve', hex: '#cba6f7' },
  { name: 'red', hex: '#f38ba8' },
  { name: 'maroon', hex: '#eba0ac' },
  { name: 'peach', hex: '#fab387' },
  { name: 'yellow', hex: '#f9e2af' },
  { name: 'green', hex: '#a6e3a1' },
  { name: 'teal', hex: '#94e2d5' },
  { name: 'sky', hex: '#89dceb' },
  { name: 'sapphire', hex: '#74c7ec' },
  { name: 'blue', hex: '#89b4fa' },
  { name: 'lavender', hex: '#b4befe' },
]

interface ControlsPanelProps {
  config: ThumbnailConfig
  onChange: (updates: Partial<ThumbnailConfig>) => void
  onExport: () => void
}

export function ControlsPanel({ config, onChange, onExport }: ControlsPanelProps) {
  return (
    <div className="controls-panel">
      <h2 className="controls-title">Controls</h2>

      <label className="control-label">
        Header
        <input
          type="text"
          value={config.headerText}
          onChange={(e) => onChange({ headerText: e.target.value })}
        />
      </label>

      <label className="control-label">
        Subtitle
        <input
          type="text"
          value={config.subtitleText}
          onChange={(e) => onChange({ subtitleText: e.target.value })}
        />
      </label>

      <label className="control-label">
        Code
        <textarea
          rows={10}
          value={config.code}
          onChange={(e) => onChange({ code: e.target.value })}
          spellCheck={false}
        />
      </label>

      <label className="control-label">
        Language
        <select
          value={config.codeLang}
          onChange={(e) => onChange({ codeLang: e.target.value })}
        >
          {LANGUAGES.map((lang) => (
            <option key={lang} value={lang}>
              {lang}
            </option>
          ))}
        </select>
      </label>

      <div className="control-row">
        <div className="control-label">
          Header Color
          <div className="color-swatches">
            {HEADER_COLORS.map(({ name, hex }) => (
              <button
                key={name}
                className={`color-swatch${config.headerColor === hex ? ' active' : ''}`}
                style={{ backgroundColor: hex }}
                onClick={() => onChange({ headerColor: hex })}
                title={name}
              />
            ))}
          </div>
          <input
            type="color"
            value={config.headerColor}
            onChange={(e) => onChange({ headerColor: e.target.value })}
          />
        </div>
        <label className="control-label">
          Subtitle Color
          <input
            type="color"
            value={config.subtitleColor}
            onChange={(e) => onChange({ subtitleColor: e.target.value })}
          />
        </label>
      </div>

      <label className="control-label">
        Blur ({config.codeBlur.toFixed(1)}px)
        <input
          type="range"
          min="0"
          max="10"
          step="0.5"
          value={config.codeBlur}
          onChange={(e) => onChange({ codeBlur: parseFloat(e.target.value) })}
        />
      </label>

      <label className="control-label">
        Opacity ({config.codeOpacity.toFixed(2)})
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={config.codeOpacity}
          onChange={(e) => onChange({ codeOpacity: parseFloat(e.target.value) })}
        />
      </label>

      <div className="control-row">
        <label className="control-label">
          Header Size ({config.headerFontSize}px)
          <input
            type="range"
            min="40"
            max="120"
            step="2"
            value={config.headerFontSize}
            onChange={(e) => onChange({ headerFontSize: parseInt(e.target.value) })}
          />
        </label>
        <label className="control-label">
          Subtitle Size ({config.subtitleFontSize}px)
          <input
            type="range"
            min="16"
            max="60"
            step="2"
            value={config.subtitleFontSize}
            onChange={(e) => onChange({ subtitleFontSize: parseInt(e.target.value) })}
          />
        </label>
      </div>

      <label className="control-label">
        Alignment
        <select
          value={config.textAlign}
          onChange={(e) => onChange({ textAlign: e.target.value as 'center' | 'left' })}
        >
          <option value="center">Center</option>
          <option value="left">Left</option>
        </select>
      </label>

      <label className="control-label">
        Watermark
        <input
          type="text"
          value={config.watermark}
          onChange={(e) => onChange({ watermark: e.target.value })}
        />
      </label>

      <button className="export-button" onClick={onExport}>
        Export PNG
      </button>
    </div>
  )
}
