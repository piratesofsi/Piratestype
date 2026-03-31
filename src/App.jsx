import useTyping from './hooks/useTyping'
import StatsBar from './components/StatsBar'
import TextDisplay from './components/TextDisplay'
import RestartButton from './components/RestartButton'
import Popup from './components/Popup'

function App() {
  const {
    text, input, time, isRunning, isFinished,
    wpm, accuracy, handleKeyDown, handleRestart,
  } = useTyping()

  return (
    <div className="min-h-screen bg-[#323437] text-[#d1d0c5] flex flex-col items-center justify-center px-6 font-mono">

      {/* Logo */}
      <div className="text-2xl font-medium mb-12 tracking-tight">
        <span className="text-[#e2b714] text-4xl font-bold">Pirates</span>
        <span className="text-[#646669] text-4xl font-bold" >type</span>
      </div>

      <div className="w-full max-w-3xl">

        <StatsBar
          time={time}
          wpm={wpm}
          accuracy={accuracy}
          isRunning={isRunning}
          isFinished={isFinished}
        />

        <TextDisplay
          text={text}
          input={input}
          onKeyDown={handleKeyDown}
        />

        <p className="text-center text-xs text-[#646669] mt-8 tracking-wide mb-8">
          click here and start typing · tab to restart
        </p>

      </div>

      <RestartButton onRestart={handleRestart} />

      {isFinished && (
        <Popup
          time={time}
          wpm={wpm}
          accuracy={accuracy}
          onRestart={handleRestart}
        />
      )}

    </div>
  )
}

export default App