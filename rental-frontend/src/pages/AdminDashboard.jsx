import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function AdminDashboard() {
  const [items, setItems] = useState([]);
  const [message, setMessage] = useState('');
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');
  const navigate = useNavigate();

  useEffect(() => {
    if (!token || role !== 'Admin') {
      setMessage('⛔ Access Denied. Admins only.');
      return;
    }
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const res = await axios.get('https://localhost:7259/api/RentalItem');
      setItems(res.data);
    } catch (err) {
      console.error("Fetch error:", err);
      setMessage('❌ Failed to load items.');
    }
  };

  const handleDelete = async (id) => {
    const confirm = window.confirm("Are you sure you want to delete this item?");
    if (!confirm) return;

    try {
      await axios.delete(`https://localhost:7259/api/RentalItem/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessage("✅ Item deleted.");
      fetchItems(); // Refresh list
    } catch (err) {
      console.error("Delete error:", err);
      setMessage("❌ Failed to delete item.");
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Admin Dashboard</h2>
      {message && <p>{message}</p>}

      <button
        onClick={() => navigate('/add')}
        style={{
          backgroundColor: '#27ae60',
          color: 'white',
          padding: '0.6rem 1.2rem',
          border: 'none',
          borderRadius: '5px',
          marginBottom: '1rem',
          cursor: 'pointer'
        }}
      >
        ➕ Add New Item
      </button>

      {items.length === 0 ? (
        <p>No rental items found.</p>
      ) : (
        <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', listStyle: 'none', padding: 0 }}>
          {items.map((item) => (
            <li key={item.id} style={{ border: '1px solid #ccc', borderRadius: '10px', padding: '1rem', width: '250px' }}>
              <img src={item.imageUrl} alt={item.name} style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '6px' }} />
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <p><strong>₹{item.pricePerDay}/day</strong></p>
              <p>{item.isAvailable ? "✅ Available" : "❌ Not available"}</p>

              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  onClick={() => navigate(`/edit/${item.id}`)}
                  style={{
                    backgroundColor: '#3498db',
                    color: 'white',
                    border: 'none',
                    padding: '0.4rem 0.8rem',
                    borderRadius: '5px',
                    cursor: 'pointer'
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  style={{
                    backgroundColor: '#e74c3c',
                    color: 'white',
                    border: 'none',
                    padding: '0.4rem 0.8rem',
                    borderRadius: '5px',
                    cursor: 'pointer'
                  }}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default AdminDashboard;
