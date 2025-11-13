import React, { useState, useRef, useEffect } from 'react'

export default function Timer() {
  const [seconds, setSeconds] = useState(300)
  const intervalRef = useRef<number | null>(null)

  function start() {
    if (intervalRef.current) return
    intervalRef.current = window.setInterval(() => {
      setSeconds(s => Math.max(0, s - 1))
    }, 1000)
  }
  function stop() {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }
  function reset() {
    stop()
    setSeconds(300)
  }

  useEffect(() => {
    return () => {
      stop()
    }
  }, [])

  return (
    <div className="timer tool">
      <div className="time-display">{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}</div>
      <div className="timer-actions">
        <button className="btn" onClick={start}>Start</button>
        <button className="btn outline" onClick={stop}>Stop</button>
        <button className="btn ghost" onClick={reset}>Reset</button>
      </div>
    </div>
  )
}
