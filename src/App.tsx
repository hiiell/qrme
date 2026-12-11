import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'

import './App.css'

function App() {

  const [url, setUrl] = useState('')
  
  return (
    <main className="container">
      <header className="header">
        <h1>QR Generator</h1>
        <p>Convert your URL into a QR code.</p>
      </header>

      <section className="generator">
        <div className="input-group">
          <label htmlFor="url">Enter your URL</label>
          <input
            id="url"
            type="url"
            placeholder="https://example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <button>Generate QR</button>
        </div>

        <div className="qr-preview">
          <p>Your QR code will appear here</p>
        </div>
      </section>
    </main>
  )
}

export default App
