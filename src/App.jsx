
import React, { useState } from 'react';
import './App.css';
import UserDetailsModal from './UserDetailsModal';

function App() {
  const [modalOpen, setModalOpen] = useState(false);

  const handleOpen = () => setModalOpen(true);
  const handleClose = () => setModalOpen(false);
  const handleSuccess = () => setModalOpen(false);

  return (
    <div style={{ minHeight: '100vh', background: '#232b32', padding: 0, margin: 0 }}>
      <div style={{ maxWidth: 900, margin: '0 auto', paddingTop: 40, background: '#fff', borderRadius: 8, minHeight: '90vh' }}>
        <h1 style={{ textAlign: 'center', fontWeight: 700, fontSize: 48, marginBottom: 32, color: 'black' }}>User Details Modal</h1>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <button onClick={handleOpen} style={{ background: '#007bff', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 32px', fontSize: 20, fontWeight: 500, cursor: 'pointer' }}>
            Open Form
          </button>
        </div>
        <UserDetailsModal isOpen={modalOpen} onClose={handleClose} onSuccess={handleSuccess} />
      </div>
    </div>
  );
}

export default App;
