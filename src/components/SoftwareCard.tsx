import { useRef } from 'react'
import type { Software } from '../data/software'

interface Props {
  software: Software
  index: number
}

const tagColors: Record<string, string> = {
  '免费': '#4ade80',
  '文生音乐': '#818cf8',
  'AI作曲': '#f472b6',
  '网页版': '#38bdf8',
  '歌声合成': '#a78bfa',
  '专业级': '#fb923c',
  '极速生成': '#34d399',
  '大厂': '#facc15',
  '一站式': '#67e8f9',
  '歌词生成': '#f59e0b',
  '文生歌曲': '#10b981',
  '虚拟歌手': '#a78bfa',
  'AI演唱': '#ec4899',
  '语音合成': '#6366f1',
  '变声': '#8b5cf6',
  'AI配音': '#06b6d4',
  'AI写歌': '#f472b6',
  '多风格': '#84cc16',
}

export default function SoftwareCard({ software, index }: Props) {
  const cardRef = useRef<HTMLAnchorElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    card.style.setProperty('--mx', `${x}%`)
    card.style.setProperty('--my', `${y}%`)
  }

  return (
    <a
      ref={cardRef}
      href={software.url}
      target="_blank"
      rel="noopener noreferrer"
      className="software-card"
      onMouseMove={handleMouseMove}
      style={{ animationDelay: `${0.05 * index}s` }}
    >
      <div className="card-glow" aria-hidden="true" />
      <div className="card-content">
        <div className="card-header-row">
          <span className="card-index">{(index + 1).toString().padStart(2, '0')}</span>
          <span className="card-vendor">{software.vendor}</span>
        </div>
        <h3 className="card-name">{software.name}</h3>
        <p className="card-desc">{software.description}</p>
        <div className="card-tags">
          {software.tags.map((tag) => (
            <span
              key={tag}
              className="card-tag"
              style={{
                backgroundColor: tagColors[tag] ? `${tagColors[tag]}22` : 'rgba(255,255,255,0.08)',
                color: tagColors[tag] ?? '#aaa',
                borderColor: tagColors[tag] ? `${tagColors[tag]}44` : 'rgba(255,255,255,0.1)',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className="card-arrow" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="7" y1="17" x2="17" y2="7" />
          <polyline points="7 7 17 7 17 17" />
        </svg>
      </div>
    </a>
  )
}
