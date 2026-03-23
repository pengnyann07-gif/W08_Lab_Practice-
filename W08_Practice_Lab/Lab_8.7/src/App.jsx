import { useState } from 'react';

function StuffCard({ name, price }) {
  return (
    <div style={{ borderBottom: '1px solid #e5e7eb', padding: '8px 0' }}>
      <p style={{ fontWeight: '600', color: '#1f2937', margin: 0 }}>{name}</p>
      <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>$ {price}</p>
    </div>
  );
}

function StuffForm({ onSubmit }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');

  const handleAdd = () => {
    if (!name || !price) return;
    onSubmit({ name, price: Number(price) });
    setName('');
    setPrice('');
  };

  return (
    <div style={{ marginBottom: '24px' }}>
      <div style={{ marginBottom: '12px' }}>
        <label style={{ display: 'block', fontSize: '14px', color: '#4b5563', marginBottom: '4px' }}>Stuff name</label>
        <input
          type="text"
          placeholder=""
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ width: '100%', border: '1px solid #d1d5db', borderRadius: '4px', padding: '8px 12px', fontSize: '14px', boxSizing: 'border-box' }}
        />
      </div>
      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', fontSize: '14px', color: '#4b5563', marginBottom: '4px' }}>Stuff price</label>
        <input
          type="number"
          placeholder=""
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={{ width: '100%', border: '1px solid #d1d5db', borderRadius: '4px', padding: '8px 12px', fontSize: '14px', boxSizing: 'border-box' }}
        />
      </div>
      <button
        onClick={handleAdd}
        style={{ width: '100%', backgroundColor: '#4ade80', color: 'white', fontWeight: '600', padding: '10px', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '15px' }}
      >
        Add Stuff
      </button>
    </div>
  );
}

function App() {
  const [stuffs, setStuffs] = useState([
    { name: 'Banana', price: 14.5 },
    { name: 'Computer', price: 100.5 },
    { name: 'Table', price: 40 },
  ]);

  const handleSubmit = ({ name, price }) => {
    console.log(`A new object named ${name}, price ${price}$ will be added to the list`);
    setStuffs([...stuffs, { name, price }]);
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start', minHeight: '100vh', backgroundColor: '#f3f4f6', paddingTop: '64px' }}>
      <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', padding: '24px', width: '320px' }}>
        <StuffForm onSubmit={handleSubmit} />
        <div>
          {stuffs.map((stuff, index) => (
            <StuffCard key={index} name={stuff.name} price={stuff.price} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;