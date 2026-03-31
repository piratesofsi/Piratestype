const StatsBar = ({ time, wpm, accuracy, isRunning, isFinished }) => {
  return (
    <div className="flex gap-8 mb-6">
      <div className="flex flex-col">
        <span className="text-xs text-[#646669] lowercase tracking-widest">wpm</span>
        <span className="text-2xl text-[#e2b714]">
          {isRunning || isFinished ? wpm : '-'}
        </span>
      </div>
      <div className="flex flex-col">
        <span className="text-xs text-[#646669] lowercase tracking-widest">acc</span>
        <span className="text-2xl text-[#e2b714]">
          {isRunning || isFinished ? accuracy + '%' : '-'}
        </span>
      </div>
      <div className="flex flex-col">
        <span className="text-xs text-[#646669] lowercase tracking-widest">time</span>
        <span className="text-2xl text-[#e2b714]">{time}s</span>
      </div>
    </div>
  )
}

export default StatsBar