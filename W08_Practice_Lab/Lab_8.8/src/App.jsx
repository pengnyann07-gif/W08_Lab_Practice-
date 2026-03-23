import { useState } from 'react';

function OrderCard({ name, price, quantity, onIncrease, onDecrease }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '12px 0',
      borderBottom: '1px solid #e5e7eb'
    }}>
      <div>
        <p style={{ margin: 0, fontWeight: '600', color: '#1f2937' }}>{name}</p>
        <p style={{ margin: 0, fontSize: '13px', color: '#6b7280' }}>$ {(price * quantity).toFixed(1)}</p>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <button
          onClick={onDecrease}
          disabled={quantity === 0}
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            border: 'none',
            backgroundColor: quantity === 0 ? '#d1d5db' : '#4ade80',
            color: 'white',
            fontWeight: 'bold',
            fontSize: '16px',
            cursor: quantity === 0 ? 'not-allowed' : 'pointer'
          }}
        >
          -
        </button>
        <span style={{ fontWeight: '600', minWidth: '16px', textAlign: 'center' }}>{quantity}</span>
        <button
          onClick={onIncrease}
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            border: 'none',
            backgroundColor: '#4ade80',
            color: 'white',
            fontWeight: 'bold',
            fontSize: '16px',
            cursor: 'pointer'
          }}
        >
          +
        </button>
      </div>
    </div>
  );
}

function CheckoutButton({ total }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: '#4ade80',
      borderRadius: '8px',
      padding: '14px 20px',
      marginTop: '16px',
      cursor: 'pointer'
    }}>
      <span style={{ color: 'white', fontWeight: '700', fontSize: '18px' }}>Checkout</span>
      <span style={{ color: 'white', fontWeight: '700', fontSize: '18px' }}>$ {total.toFixed(1)}</span>
    </div>
  );
}

function App() {
  const [items, setItems] = useState([
    { name: 'Banana', price: 14.5, quantity: 0},
    { name: 'Computer', price: 100.5, quantity: 0 },
    { name: 'Table', price: 107.0, quantity: 0 },
  ]);

  const handleIncrease = (index) => {
    const updated = [...items];
    updated[index] = { ...updated[index], quantity: updated[index].quantity + 1 };
    setItems(updated);
  };

  const handleDecrease = (index) => {
    const updated = [...items];
    if (updated[index].quantity === 0) return;
    updated[index] = { ...updated[index], quantity: updated[index].quantity - 1 };
    setItems(updated);
  };

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-start',
      minHeight: '100vh',
      backgroundColor: '#f3f4f6',
      paddingTop: '64px'
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        padding: '24px',
        width: '380px'
      }}>
        <h1 style={{ textAlign: 'center', color: '#4ade80', fontSize: '28px', marginBottom: '20px' }}>
          Your orders
        </h1>

        {items.map((item, index) => (
          <OrderCard
            key={index}
            name={item.name}
            price={item.price}
            quantity={item.quantity}
            onIncrease={() => handleIncrease(index)}
            onDecrease={() => handleDecrease(index)}
          />
        ))}

        <CheckoutButton total={total} />
      </div>
    </div>
  );
}

export default App;