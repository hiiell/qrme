
import { useState } from 'react'
import QRCode from 'qrcode'
import './App.css'

function App() {
  const [error, setError] = useState('')
  const [url, setUrl] = useState('')
  const [qrCode, setQrCode] = useState('')

  const generateQr = async () => {
    setError('')
    setQrCode('')

    if (!url.trim()) {
      setError('Please enter a URL.')
      return
    }

    try {
      const parsedURL = new URL(url)

      if (!['http:', 'https:'].includes(parsedURL.protocol)) {
        setError('Only HTTP and HTTPS URLs are allowed.')
        return
      }

      const result = await QRCode.toDataURL(url)
      setQrCode(result)

    } catch {
      setError('Please enter a valid URL.')
    }
  }

  const downloadQR = () => {
    if (!qrCode) return

    const link = document.createElement('a')
    link.href = qrCode
    link.download = 'my-qrcode.png'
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
            onChange={(e) => {
              setUrl(e.target.value)
              setError('')
              setQrCode('')
            }}
          />

          {error && <p className="error">{error}</p>}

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
