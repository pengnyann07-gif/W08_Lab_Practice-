import { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function ToggleBox() {
  const [on, setOn] = useState(false);

  return (
    <div style={{ textAlign: 'center', marginTop: '100px' }}>
      <div style={{
        width: '150px',
        height: '150px',
        margin: '0 auto',
        backgroundColor: on ? 'green' : 'red',
        borderRadius: '10px'
      }} />
      <button onClick={() => setOn(!on)} style={{ marginTop: '20px', padding: '10px 20px' }}>
        {on ? 'Turn Off' : 'Turn On'}
      </button>
    </div>
  );
}

function AsyncCounter() {
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleIncrement = () => {
    setLoading(true);
    setTimeout(() => {
      setCount(count + 1);
      setLoading(false);
    }, 1000);
  };

  const handleDecrement = () => {
    setLoading(true);
    setTimeout(() => {
      setCount(count - 1);
      setLoading(false);
    }, 1000);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '100px' }}>
      <h2>{loading ? 'Loading...' : count}</h2>
      <button onClick={handleDecrement} disabled={loading} style={{ marginRight: '10px', padding: '10px 20px' }}>-</button>
      <button onClick={handleIncrement} disabled={loading} style={{ padding: '10px 20px' }}>+</button>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <nav className="p-4 flex gap-4 bg-gray-800 text-white">
        <Link to="/">Toggle</Link>
        <Link to="/counter">Counter</Link>
      </nav>

      <Routes>
        <Route path="/" element={<ToggleBox />} />
        <Route path="/counter" element={<AsyncCounter />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;