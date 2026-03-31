import { RotateCw } from 'lucide-react'

const RestartButton = ({ onRestart }) => {
  return (
    <div className="flex justify-center mt-8">
      <button
        onClick={onRestart}
        className="text-[#646669] hover:text-[#d1d0c5] transition-colors duration-150 cursor-pointer"
        title="Restart (Tab)"
      >
        <RotateCw size={30} strokeWidth={2.3} />
      </button>
    </div>
  )
}

export default RestartButton