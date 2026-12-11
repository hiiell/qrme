import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import QRCode from 'qrcode'

import './App.css'

function App() {

  const [url, setUrl] = useState('')
  const [qrCode, setQrCode] = useState('')

  const generateQr = async () => {
    if (!url.trim()) return

    try {
      const result = await QRCode.toDataURL(url)
      setQrCode(result)
    } catch (error) {
      console.error(error)
    }
  }

  const downloadQR = () => {
    if (!qrCode) return

    const link = document.createElement('a')
    link.href = qrCode
    link.download = '1.png'
    link.click()
  }
  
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
          <button onClick={generateQr}>
            Generate
          </button>
        </div>

        <div className="qr-preview">
          {qrCode ? (
            <div className="qr-result">
              <img src={qrCode} alt="Generated QR Code" />

              <button onClick={downloadQR}>
                Download
              </button>
            </div>
          ) : (
          <p>Your QR code will appear here</p>
          )}
        </div>
      </section>
    </main>
  )
}

export default App
