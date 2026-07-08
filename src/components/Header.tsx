import { useEffect, useState } from 'react'

const notes = ['♪', '♫', '♬', '♩']

interface FloatingNote {
  id: number
  note: string
  x: number
  delay: number
  duration: number
  size: number
}

export default function Header() {
  const [floatingNotes, setFloatingNotes] = useState<FloatingNote[]>([])

  useEffect(() => {
    const newNotes: FloatingNote[] = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      note: notes[i % notes.length]!,
      x: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 6 + Math.random() * 8,
      size: 14 + Math.random() * 24,
    }))
    setFloatingNotes(newNotes)
  }, [])

  return (
    <header className="header">
      <div className="floating-notes" aria-hidden="true">
        {floatingNotes.map((n) => (
          <span
            key={n.id}
            className="floating-note"
            style={{
              left: `${n.x}%`,
              fontSize: `${n.size}px`,
              animationDelay: `${n.delay}s`,
              animationDuration: `${n.duration}s`,
            }}
          >
            {n.note}
          </span>
        ))}
      </div>
      <div className="header-content">
        <div className="header-badge">✦ 精选导航</div>
        <h1 className="header-title">
          <span className="gradient-text">中国 AI 音乐</span>
          <span className="header-title-sub">创作者平台</span>
        </h1>
        <p className="header-desc">
          汇集国内前沿 AI 音乐创作工具 · 点击卡片直达各平台网页版
        </p>
        <div className="header-count">
          <span className="count-number">{floatingNotes.length > 0 ? '7' : '7'}</span>
          <span className="count-label">款精选</span>
        </div>
      </div>
    </header>
  )
}
