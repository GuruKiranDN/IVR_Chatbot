import { useState, useEffect } from 'react'
import './App.css'
import logo from '/logo.svg'

function App() {
  const [currentScreen, setCurrentScreen] = useState('alarm-list')
  const [timer, setTimer] = useState({ hours: 0, minutes: 20, seconds: 0 })
  const [isTimerRunning, setIsTimerRunning] = useState(false)
  const [alarmTime, setAlarmTime] = useState({ hours: 10, minutes: 0, period: 'PM' })
  const [selectedDays, setSelectedDays] = useState([])
  const [voiceInput, setVoiceInput] = useState('')
  const [isMicActive, setIsMicActive] = useState(false)

  const formatTime = (hours, minutes, seconds = 0) => {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
  }

  const formatAlarmTime = (hours, minutes, period) => {
    return `${hours}:${minutes.toString().padStart(2, '0')} ${period}`
  }

  const handleMicClick = () => {
    setIsMicActive(!isMicActive)
    // Placeholder for voice recognition
    console.log('Microphone clicked')
  }

  const handleEnterClick = () => {
    console.log('Enter clicked with input:', voiceInput)
    setVoiceInput('')
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleEnterClick()
    }
  }

  const handleTimerStart = () => {
    setIsTimerRunning(true)
    // Placeholder for timer functionality
  }

  const handleTimerStop = () => {
    setIsTimerRunning(false)
  }

  const handleDaySelect = (day) => {
    setSelectedDays(prev => 
      prev.includes(day) 
        ? prev.filter(d => d !== day)
        : [...prev, day]
    )
  }

  const handleRepeatDaySelect = (day) => {
    setSelectedDays(prev => 
      prev.includes(day) 
        ? prev.filter(d => d !== day)
        : [...prev, day]
    )
  }

  const navigateToScreen = (screen) => {
    setCurrentScreen(screen)
  }

  // Timer countdown effect
  useEffect(() => {
    let interval = null
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimer(prev => {
          let { hours, minutes, seconds } = prev
          if (seconds > 0) {
            seconds -= 1
          } else if (minutes > 0) {
            minutes -= 1
            seconds = 59
          } else if (hours > 0) {
            hours -= 1
            minutes = 59
            seconds = 59
          } else {
            setIsTimerRunning(false)
            return prev
          }
          return { hours, minutes, seconds }
        })
      }, 1000)
    } else if (!isTimerRunning && interval) {
      clearInterval(interval)
    }
    return () => clearInterval(interval)
  }, [isTimerRunning])

  return (
    <div className="app-container">
      {/* Screen 1: Alarm List */}
      <div className={`screen ${currentScreen === 'alarm-list' ? 'active' : 'hidden'}`} id="alarm-list-screen">
        <header>
          <img src={logo} alt="Voice-Wake" className="logo" />
        </header>
        <div className="alarm-list">
          <div className="alarm-item placeholder">
            <div className="placeholder-line"></div>
            <div className="placeholder-line short"></div>
          </div>
          <div className="alarm-item placeholder">
            <div className="placeholder-line"></div>
            <div className="placeholder-line short"></div>
          </div>
          <div className="alarm-item placeholder">
            <div className="placeholder-line"></div>
            <div className="placeholder-line short"></div>
          </div>
          <div className="alarm-item placeholder">
            <div className="placeholder-line"></div>
            <div className="placeholder-line short"></div>
          </div>
        </div>
        <div className="bottom-controls">
          <button className={`mic-btn ${isMicActive ? 'active' : ''}`} onClick={handleMicClick}>
            🎤
          </button>
          <input 
            type="text" 
            placeholder="Speak or type" 
            className="voice-input"
            value={voiceInput}
            onChange={(e) => setVoiceInput(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button className="enter-btn" onClick={handleEnterClick}>➤</button>
        </div>
      </div>

      {/* Screen 2: Timer */}
      <div className={`screen ${currentScreen === 'timer' ? 'active' : 'hidden'}`} id="timer-screen">
        <header>
          <img src={logo} alt="Voice-Wake" className="logo" />
        </header>
        <div className="timer-display">
          <div className="time">{formatTime(timer.hours, timer.minutes, timer.seconds)}</div>
          <div className="time-label">mins</div>
        </div>
        <div className="timer-controls">
          <button className={`control-btn start ${isTimerRunning ? 'running' : ''}`} onClick={handleTimerStart}>
            Start
          </button>
          <button className="control-btn stop" onClick={handleTimerStop}>
            Stop
          </button>
        </div>
        <div className="voice-command">
          <button className={`mic-btn ${isMicActive ? 'active' : ''}`} onClick={handleMicClick}>
            🎤
          </button>
          <span>Set a timer for 20 mins</span>
        </div>
      </div>

      {/* Screen 3: Set Alarm */}
      <div className={`screen ${currentScreen === 'set-alarm' ? 'active' : 'hidden'}`} id="set-alarm-screen">
        <header>
          <img src={logo} alt="Voice-Wake" className="logo" />
        </header>
        <div className="time-picker">
          <div className="time-display">{formatAlarmTime(alarmTime.hours, alarmTime.minutes, alarmTime.period)}</div>
          <div className="day-selector">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
              <button 
                key={index}
                className={`day-btn ${selectedDays.includes(day) ? 'selected' : ''}`}
                onClick={() => handleDaySelect(day)}
              >
                {day}
              </button>
            ))}
          </div>
          <div className="repeat-days">
            {[1, 2, 3, 14].map((day) => (
              <button 
                key={day}
                className={`repeat-btn ${selectedDays.includes(day.toString()) ? 'selected' : ''}`}
                onClick={() => handleRepeatDaySelect(day.toString())}
              >
                {day}
              </button>
            ))}
          </div>
          <div className="date-display">Sept 15 2025</div>
        </div>
        <div className="bottom-controls">
          <button className={`mic-btn ${isMicActive ? 'active' : ''}`} onClick={handleMicClick}>
            🎤
          </button>
          <span className="command-text">Set an alarm at 10:00pm</span>
          <button className="enter-btn" onClick={handleEnterClick}>➤</button>
        </div>
      </div>

      {/* Navigation for testing */}
      <div className="nav-buttons">
        <button onClick={() => navigateToScreen('alarm-list')}>List</button>
        <button onClick={() => navigateToScreen('timer')}>Timer</button>
        <button onClick={() => navigateToScreen('set-alarm')}>Alarm</button>
      </div>
    </div>
  )
}

export default App
