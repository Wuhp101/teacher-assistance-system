import React from 'react'
import Timer from './Timer'

export default function ClassToolsHub() {
  return (
    <div className="class-tools">
      <p className="muted">Tap a tool to launch it instantly. Everything runs offline for reliable classroom use.</p>
      <Timer />
      <div className="tool-grid">
        <button className="btn">Random Picker</button>
        <button className="btn">Reward Wheel</button>
        <button className="btn">Noise Meter</button>
        <button className="btn">Pop Quiz</button>
      </div>
    </div>
  )
}
