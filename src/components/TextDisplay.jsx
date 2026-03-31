const TextDisplay = ({ text, input, onKeyDown }) => {

  const renderWords = () => {
    const words = text.split(" ")
    let globalIndex = 0

    return words.map((word, wordIndex) => {
      const chars = word.split("").map((char, charIndex) => {
        const absIndex = globalIndex + charIndex
        let colorClass = "text-[#646669]"
        if (absIndex < input.length) {
          colorClass = char === input[absIndex] ? "text-[#d1d0c5]" : "text-[#ca4754]"
        }
        const isCursor = absIndex === input.length

        return (
          <span
            key={charIndex}
            className={`text-3xl ${colorClass} ${isCursor ? "border-l-2 border-[#e2b714] animate-pulse" : ""}`}
          >
            {char}
          </span>
        )
      })

      const spaceIndex = globalIndex + word.length
      const isCursorOnSpace = spaceIndex === input.length
      let spaceColor = "text-[#646669]"
      if (spaceIndex < input.length) {
        spaceColor = input[spaceIndex] === " " ? "text-[#d1d0c5]" : "text-[#ca4754]"
      }

      globalIndex += word.length + 1

      return (
        <span key={wordIndex} className="whitespace-nowrap">
          {chars}
          {wordIndex < words.length - 1 && (
            <span className={`text-3xl ${spaceColor} ${isCursorOnSpace ? "border-l-2 border-[#e2b714] animate-pulse" : ""}`}>
              {"\u00A0"}
            </span>
          )}
        </span>
      )
    })
  }

  return (
    <div
      tabIndex={0}
      onKeyDown={onKeyDown}
      className="outline-none cursor-text"
    >
      <div className="flex flex-wrap gap-x-[0.6em] leading-loose tracking-wide select-none">
        {renderWords()}
      </div>
    </div>
  )
}

export default TextDisplay