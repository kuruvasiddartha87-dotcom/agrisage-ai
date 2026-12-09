import { useEffect, useState } from 'react'
import './App.css'

const readSaved = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

function App() {
  const [activePage, setActivePage] = useState('Dashboard')
  const [crops, setCrops] = useState(() =>
    readSaved('agrisage-crops', ['Tomato', 'Rice', 'Wheat'])
  )
  const [history, setHistory] = useState(() =>
    readSaved('agrisage-history', [])
  )
  const [image, setImage] = useState('')
  const [fileName, setFileName] = useState('')
  const [analysis, setAnalysis] = useState('')
  const [cropName, setCropName] = useState('')
  const [question, setQuestion] = useState('')
  const [messages, setMessages] = useState([
    {
      from: 'assistant',
      text: 'Welcome to AgriSage AI! Ask me about crop care, soil health, irrigation or common plant diseases.'
    }
  ])

  useEffect(() => {
    localStorage.setItem('agrisage-crops', JSON.stringify(crops))
  }, [crops])

  useEffect(() => {
    localStorage.setItem('agrisage-history', JSON.stringify(history))
  }, [history])

  const navigate = (page) => {
    setActivePage(page)
  }

  const handleImage = (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      alert('Please select an image file.')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('Please choose an image smaller than 5 MB.')
      return
    }

    const reader = new FileReader()

    reader.onload = () => {
      setImage(reader.result)
      setFileName(file.name)
      setAnalysis('')
    }

    reader.readAsDataURL(file)
  }

  // Demonstration only: this is not an AI disease diagnosis.
  const runDemoAnalysis = () => {
    if (!image) {
      alert('Please upload a leaf photograph first.')
      return
    }

    const result = {
      id: Date.now(),
      name: fileName,
      date: new Date().toLocaleString(),
      status: 'Demo analysis',
      details: 'Image uploaded successfully. Connect a validated AI model to identify crop diseases.'
    }

    setAnalysis(result.details)
    setHistory(previous => [result, ...previous])
  }

  const addCrop = (event) => {
    event.preventDefault()

    const name = cropName.trim()

    if (!name) return

    if (crops.some(crop => crop.toLowerCase() === name.toLowerCase())) {
      alert('This crop is already in your list.')
      return
    }

    setCrops(previous => [...previous, name])
    setCropName('')
  }

  const removeCrop = (name) => {
    setCrops(previous => previous.filter(crop => crop !== name))
  }

  const askAssistant = (event) => {
    event.preventDefault()

    const text = question.trim()
    if (!text) return

    const lower = text.toLowerCase()
    let reply

    if (lower.includes('tomato')) {
      reply = 'For tomatoes, monitor soil moisture, provide adequate sunlight and inspect leaves regularly. Avoid applying treatments without confirming the problem.'
    } else if (lower.includes('water') || lower.includes('irrigation')) {
      reply = 'Water requirements depend on crop type, soil and weather. Check soil moisture before irrigating and avoid waterlogging.'
    } else if (lower.includes('soil')) {
      reply = 'Healthy soil benefits from organic matter, suitable drainage and balanced nutrients. A soil test can help guide fertilizer decisions.'
    } else if (lower.includes('disease') || lower.includes('leaf')) {
      reply = 'Look for changes in leaf colour, spots, wilting and unusual growth. Take clear photographs and consult a local agricultural expert before choosing a treatment.'
    } else {
      reply = 'I can help with general crop care, irrigation, soil health and plant monitoring. Please mention your crop and describe the issue for more relevant guidance.'
    }

    setMessages(previous => [
      ...previous,
      { from: 'user', text },
      { from: 'assistant', text: reply }
    ])

    setQuestion('')
  }

  const navItems = [
    ['Dashboard', '⌂'],
    ['Scan Leaf', '◎'],
    ['My Crops', '♧'],
    ['Scan History', '◷'],
    ['AI Assistant', '✦']
  ]

  return (
    <div className="app">

      <aside className="sidebar">
        <h2>🌱 AgriSage <span>AI</span></h2>
        <p className="side-label">MAIN MENU</p>

        {navItems.map(([item, icon]) => (
          <button
            key={item}
            className={activePage === item ? 'nav-item active' : 'nav-item'}
            onClick={() => navigate(item)}
          >
            {icon}
            <span>{item}</span>
          </button>
        ))}

        <div className="sidebar-bottom">
          <p>GROW HEALTHIER CROPS</p>
          <small>Smart farming starts with knowledge.</small>
        </div>
      </aside>

      <main className="main-content">

        <header className="topbar">
          <div>
            <p className="eyebrow">SMART FARMING PLATFORM</p>
            <h2>{activePage}</h2>
          </div>
          <span className="language">🌐 English</span>
        </header>

        {activePage === 'Dashboard' && (
          <>
            <section className="welcome">
              <div>
                <p className="eyebrow">WELCOME TO AGRISAGE AI</p>
                <h1>Grow healthier crops.<br />Make smarter decisions.</h1>
                <p className="welcome-text">
                  Monitor your crops, explore farming guidance
                  and build a smarter agricultural future.
                </p>
                <button
                  className="primary-button"
                  onClick={() => navigate('Scan Leaf')}
                >
                  ◎ Scan a Leaf
                </button>
              </div>
              <div className="plant-art">🌿</div>
            </section>

            <section className="section-heading">
              <h2>Your farming overview</h2>
              <p>Stay informed about your farming workspace.</p>
            </section>

            <section className="feature-grid">
              <article className="feature-card">
                <div className="feature-icon">🌾</div>
                <h3>My Crops</h3>
                <h2>{crops.length}</h2>
                <p>Crop varieties in your workspace.</p>
                <button onClick={() => navigate('My Crops')}>
                  Manage crops →
                </button>
              </article>

              <article className="feature-card">
                <div className="feature-icon">📷</div>
                <h3>Scan Records</h3>
                <h2>{history.length}</h2>
                <p>Saved image demonstration records.</p>
                <button onClick={() => navigate('Scan History')}>
                  View history →
                </button>
              </article>

              <article className="feature-card">
                <div className="feature-icon">🤖</div>
                <h3>Farming Assistant</h3>
                <h2>24/7</h2>
                <p>Explore general farming guidance.</p>
                <button onClick={() => navigate('AI Assistant')}>
                  Ask assistant →
                </button>
              </article>
            </section>

            <section className="notice">
              <span>🛡️</span>
              <div>
                <h3>Responsible crop protection</h3>
                <p>Use verified agricultural advice before taking action on your crops.</p>
              </div>
            </section>
          </>
        )}

        {activePage === 'Scan Leaf' && (
          <section className="workspace-card">
            <h2>🌿 AI Leaf Scanner</h2>
            <p>Upload a clear photograph of a crop leaf.</p>

            <div className="upload-area">
              <div className="upload-icon">📷</div>
              <h3>Upload a leaf photograph</h3>
              <p>Supported formats: JPG, PNG and WEBP. Maximum 5 MB.</p>

              <input
                type="file"
                accept="image/*"
                onChange={handleImage}
              />

              {image && (
                <div className="image-preview">
                  <img src={image} alt="Uploaded crop leaf" />
                  <p>{fileName}</p>
                </div>
              )}

              <button
                className="primary-button"
                onClick={runDemoAnalysis}
                disabled={!image}
              >
                Run demonstration
              </button>
            </div>

            {analysis && (
              <div className="notice">
                <div>
                  <h3>Image received successfully</h3>
                  <p>{analysis}</p>
                  <p><strong>Demo only — no disease diagnosis was performed.</strong></p>
                </div>
              </div>
            )}

            <p className="safety-note">
              Real disease detection requires integration and validation
              of a trained AI model.
            </p>
          </section>
        )}

        {activePage === 'My Crops' && (
          <section className="workspace-card">
            <h2>🌾 My Crop Management</h2>
            <p>Maintain your personal crop list.</p>

            <form className="crop-form" onSubmit={addCrop}>
              <input
                type="text"
                placeholder="Enter crop name..."
                value={cropName}
                onChange={event => setCropName(event.target.value)}
              />
              <button className="primary-button" type="submit">
                + Add Crop
              </button>
            </form>

            <div className="crop-list">
              {crops.length === 0 ? (
                <p>No crops added yet. Add your first crop above.</p>
              ) : (
                crops.map(crop => (
                  <div className="crop-item" key={crop}>
                    <span>🌱 {crop}</span>
                    <button onClick={() => removeCrop(crop)}>
                      Remove
                    </button>
                  </div>
                ))
              )}
            </div>
          </section>
        )}

        {activePage === 'Scan History' && (
          <section className="workspace-card">
            <h2>◷ Scan History</h2>
            <p>Your saved demonstration image records.</p>

            {history.length === 0 ? (
              <div className="empty-state">
                <span>📂</span>
                <h3>No scan records yet</h3>
                <p>Upload an image in Scan Leaf to create your first record.</p>
                <button
                  className="primary-button"
                  onClick={() => navigate('Scan Leaf')}
                >
                  Start scanning
                </button>
              </div>
            ) : (
              <>
                {history.map(record => (
                  <div className="history-item" key={record.id}>
                    <div>
                      <h3>📷 {record.name}</h3>
                      <p>{record.date}</p>
                      <small>{record.status}</small>
                    </div>
                  </div>
                ))}

                <button
                  className="clear-button"
                  onClick={() => {
                    if (window.confirm('Clear all scan records?')) {
                      setHistory([])
                    }
                  }}
                >
                  Clear history
                </button>
              </>
            )}
          </section>
        )}

        {activePage === 'AI Assistant' && (
          <section className="workspace-card">
            <h2>🤖 AgriSage Farming Assistant</h2>
            <p>Ask questions about general crop care and farming.</p>

            <div className="chat-box">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`chat-message ${message.from}`}
                >
                  <strong>
                    {message.from === 'assistant' ? '🌱 AgriSage' : 'You'}
                  </strong>
                  <p>{message.text}</p>
                </div>
              ))}
            </div>

            <form className="chat-form" onSubmit={askAssistant}>
              <input
                type="text"
                placeholder="Ask about crops, soil, irrigation..."
                value={question}
                onChange={event => setQuestion(event.target.value)}
              />
              <button className="primary-button" type="submit">
                Send
              </button>
            </form>

            <p className="safety-note">
              This is a basic demonstration assistant, not a live AI service.
              Verify important farming decisions with an agricultural expert.
            </p>
          </section>
        )}

        <footer>
          AgriSage AI · Detect. Understand. Protect. Grow.
        </footer>

      </main>
    </div>
  )
}

export default App