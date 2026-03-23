import './App.css'
import { useState } from 'react';

const JokeItem = ({ joke, onSelect, isSelected }) => (
  <div
    onClick={() => onSelect(joke.id)}
    className={`p-4 border cursor-pointer mb-2 rounded ${
      isSelected ? "bg-blue-100 border-blue-500" : "bg-white border-gray-300"
    }`}
  >
    {joke.text}
  </div>
);

// JOKES DATA
const JOKES = [
  { id: 1, text: "Why don't scientists trust atoms? Because they make up everything!" },
  { id: 2, text: "Why did the scarecrow win an award? Because he was outstanding in his field!" },
  { id: 3, text: "Why don't eggs tell jokes? They'd crack each other up!" },
];

export default function App() {
  const [selectedId, setSelectedId] = useState(null);

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">Pick the Best Joke!</h1>

      {JOKES.map(j => (
        <JokeItem
          key={j.id}
          joke={j}
          isSelected={selectedId === j.id}
          onSelect={setSelectedId}
        />
      ))}

      {selectedId && (
        <p className="mt-4 text-green-600 font-bold">
          ✅ You selected Joke #{selectedId} as the best!
        </p>
      )}
    </div>
  );
}
