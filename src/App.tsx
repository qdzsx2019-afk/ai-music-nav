import { softwareList } from './data/software'
import Header from './components/Header'
import SoftwareCard from './components/SoftwareCard'
import './App.css'

export default function App() {
  return (
    <div className="app">
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-gradient" aria-hidden="true" />
      <Header />
      <main className="main">
        <div className="card-grid">
          {softwareList.map((sw, i) => (
            <SoftwareCard key={sw.id} software={sw} index={i} />
          ))}
        </div>
      </main>
      <footer className="footer">
        <p>汇集整理自公开信息 · 点击卡片即可前往各平台网页版</p>
      </footer>
    </div>
  )
}
