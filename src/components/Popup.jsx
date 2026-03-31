import React from 'react'

const Popup = ({ time, wpm, accuracy }) => {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center px-4">

      <div className="bg-[#2c2e31] rounded-2xl p-10 w-full max-w-md text-center font-mono shadow-2xl">

        {/* WPM — the hero number */}
        <p className="text-xs text-[#646669] uppercase tracking-widest mb-1">wpm</p>
        <p className="text-8xl font-light text-[#e2b714] leading-none mb-1">{wpm}</p>
        <p className="text-xs text-[#646669] mb-8">words per minute</p>

        {/* Divider */}
        <div className="w-full h-px bg-[#3c3f42] mb-8" />

        {/* Secondary stats */}
        <div className="flex justify-center gap-12 mb-10">
          <div className="flex flex-col items-center gap-1">
            <span className="text-xs text-[#646669] uppercase tracking-widest">acc</span>
            <span className="text-3xl text-[#d1d0c5] font-light">{accuracy}%</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-xs text-[#646669] uppercase tracking-widest">time</span>
            <span className="text-3xl text-[#d1d0c5] font-light">{time}s</span>
          </div>
        </div>

        {/* Restart button */}
        <button
          onClick={() => window.location.reload()}
          className="w-full py-3 rounded-lg bg-[#e2b714] hover:bg-[#cda412] text-[#323437] font-medium text-sm tracking-widest uppercase transition-colors duration-150"
        >
          restart
        </button>

      </div>
    </div>
  )
}

export default Popup