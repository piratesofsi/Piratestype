import { useEffect, useState } from 'react'

const TEXTS = [
  "the quick brown fox jumps over the lazy dog and runs across the open field before disappearing into the woods",
  "programming is the art of telling another human what one wants the computer to do and making it work flawlessly",
  "consistency is more important than perfection when learning a new skill because small daily progress adds up over time",
  "the best way to predict the future is to create it one line of code one idea and one decision at a time",
  "every great developer you know got there by solving problems they were unqualified to solve until they actually did it",
  "clean code always looks like it was written by someone who cares about the craft and respects the next developer",
  "the difference between a good programmer and a great one is knowing when to write code and when to delete it",
  "software is eating the world and those who understand how to build it will shape the direction of civilization",
  "debugging is twice as hard as writing the code in the first place so if you write clever code you will struggle",
  "always code as if the person who ends up maintaining your work is a violent psychopath who knows where you live",
]

const getRandomText = () => TEXTS[Math.floor(Math.random() * TEXTS.length)]

const useTyping = () => {
  const [text, setText] = useState(() => getRandomText())
  const [input, setInput] = useState("")
  const [time, setTime] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [isFinished, setIsFinished] = useState(false)

  // Timer
  useEffect(() => {
    if (!isRunning) return
    const interval = setInterval(() => setTime((prev) => prev + 1), 1000)
    return () => clearInterval(interval)
  }, [isRunning])

  // Finish check
  useEffect(() => {
    if (input.length >= text.length && input.length > 0) {
      setIsRunning(false)
      setIsFinished(true)
    }
  }, [input, text])

  const handleRestart = () => {
    setText(getRandomText())
    setInput("")
    setTime(0)
    setIsRunning(false)
    setIsFinished(false)
  }

  const handleKeyDown = (e) => {
    if (isFinished) return
    if (e.key === 'Backspace') {
      setInput((prev) => prev.slice(0, -1))
      return
    }
    if (e.key.length === 1) {
      if (!isRunning) setIsRunning(true)
      setInput((prev) => prev + e.key)
    }
  }

  const calculateWpm = () => {
    if (time === 0) return 0
    return Math.round((input.length / 5) / (time / 60))
  }

  const calculateAccuracy = () => {
    let correct = 0
    const n = input.length
    for (let i = 0; i < n; i++) {
      if (input[i] === text[i]) correct++
    }
    return Math.round((correct / n) * 100) || 0
  }

  return {
    text,
    input,
    time,
    isRunning,
    isFinished,
    wpm: calculateWpm(),
    accuracy: calculateAccuracy(),
    handleKeyDown,
    handleRestart,
  }
}

export default useTyping