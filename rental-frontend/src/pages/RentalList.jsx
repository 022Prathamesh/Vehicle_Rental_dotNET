import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function RentalList() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const res = await axios.get('https://localhost:7259/api/RentalItem');
      setItems(res.data);
    } catch (err) {
      console.log("Error fetching items:", err);
      setError('Failed to fetch rental items.');
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this item?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`https://localhost:7259/api/RentalItem/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setMessage('✅ Item deleted!');
      fetchItems();
    } catch (err) {
      console.error("Delete error:", err.response?.data || err.message);
      setMessage('❌ Failed to delete item.');
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Available Rental Items</h2>
      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {items.length === 0 ? (
        <p>No items found.</p>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.5rem',
          marginTop: '1rem'
        }}>
          {items.map((item) => (
            <div
              key={item.id}
              style={{
                border: '1px solid #ddd',
                borderRadius: '10px',
                padding: '1rem',
                boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                backgroundColor: 'white'
              }}
            >
              <img
                src={item.imageUrl}
                alt={item.name}
                style={{
                  width: '100%',
                  height: '180px',
                  objectFit: 'contain',
                  backgroundColor: '#fff',
                  padding: '0.5rem',
                  borderRadius: '8px',
                  marginBottom: '0.5rem',
                  display: 'block',
                  marginLeft: 'auto',
                  marginRight: 'auto'
                }}
              />
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <p><strong>₹{item.pricePerDay}/day</strong></p>
              <p>{item.isAvailable ? "✅ Available" : "❌ Not available"}</p>

              {role === 'Admin' && (
                <>
                  <button
                    onClick={() => handleDelete(item.id)}
                    style={{
                      marginTop: '0.5rem',
                      backgroundColor: '#e74c3c',
                      color: 'white',
                      border: 'none',
                      padding: '0.4rem 0.8rem',
                      borderRadius: '5px',
                      cursor: 'pointer',
                      marginRight: '0.5rem'
                    }}
                  >
                    Delete
                  </button>

                  <button
                    onClick={() => navigate(`/edit/${item.id}`)}
                    style={{
                      marginTop: '0.5rem',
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
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default RentalList;
