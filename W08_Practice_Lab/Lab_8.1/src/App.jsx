import { useState } from 'react'
import './App.css'


export default function ToggleBox() {
  const [isSelected, setIsSelected] = useState(false);

  const handleToggle = () => {
    setIsSelected(!isSelected);
  };

  return (
    <div className="p-4">
      <p className={`p-2 rounded mb-2 ${isSelected ? 'bg-blue-500 text-white' : 'bg-gray-100 text-black'}`}>
        Style me!
      </p>
      <button
        onClick={handleToggle}
        className={`border px-3 py-1 rounded cursor-pointer font-medium transition-colors ${
          isSelected
            ? 'bg-red-500 text-white border-red-500 hover:bg-red-600'
            : 'bg-white text-black border-gray-400 hover:bg-gray-100'
        }`}
      >
        {isSelected ? 'Deactivate' : 'Activate'}
      </button>
    </div>
  );
}