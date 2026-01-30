import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [selectedEmoji, setSelectedEmoji] = useState('😊')
  
  const smileyEmojis = ['😊', '😀', '😃', '😄', '😁', '😍', '🤗', '😎', '🥳', '🤔']

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        
        <div className="emoji-section">
          <h3>Choose your mood: {selectedEmoji}</h3>
          <div className="emoji-selector">
            {smileyEmojis.map((emoji) => (
              <button
                key={emoji}
                className={`emoji-btn ${selectedEmoji === emoji ? 'selected' : ''}`}
                onClick={() => setSelectedEmoji(emoji)}
                aria-label={`Select ${emoji} emoji`}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>
        
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
