
import './App.css'
import { useState } from 'react';

function App() {
  const [score, setScore] = useState(0);

  const getColor = (score) => {
    if (score <= 3) return 'bg-orange-400';
    if (score <= 6) return 'bg-yellow-400';
    if (score <= 8) return 'bg-lime-400';
    return 'bg-green-500';
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-green-100">
      <div className="border-4 border-green-400 rounded-xl p-8 w-56 bg-white text-center shadow-md">
        <h2 className="text-green-500 font-bold text-xl bg-green-500 text-white p-2 rounded">My Score in React</h2>

        <label className="text-xs text-gray-500">Enter a score (0 to 10):</label>
        <input
          type="number"
          min="0"
          max="10"
          value={score}
          onChange={(e) => {
            const val = Math.min(10, Math.max(0, Number(e.target.value)));
            setScore(val);
          }}
          className="w-full mt-1 mb-4 px-2 py-1 border border-gray-300 rounded text-center"
        />

        {/* Progress Bar */}
        <div className="border-2 border-green-400 rounded h-6 w-full bg-white">
          <div
            className={`h-full rounded transition-all duration-300 ${getColor(score)}`}
            style={{ width: `${(score / 10) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export default App;