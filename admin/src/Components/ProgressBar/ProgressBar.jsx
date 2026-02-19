import React from 'react'

const ProgressBar = ({ value }) => {
  const getBarColor = () => {
    if (value > 80) return 'bg-green-600'
    if (value > 50) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  return (
    <div className="w-[100px] overflow-hidden rounded-md bg-[#f1f1f1]">
      <span
        className={`block h-[8px] ${getBarColor()} transition-all duration-300`}
        style={{ width: `${value}%` }}
      />
    </div>
  )
}

export default ProgressBar
