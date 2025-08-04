import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function AddRental() {
  const [form, setForm] = useState({
    name: '',
    description: '',
    pricePerDay: '',
    isAvailable: true,
    imageUrl: ''
  });

  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');

    if (!token || role !== 'Admin') {
      setMessage('⛔ Access denied: Only admins can add items.');
      return;
    }

    try {
      const response = await axios.post('https://localhost:7259/api/RentalItem', form, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.status === 201 || response.status === 200) {
        setMessage('✅ Rental item added!');
        setTimeout(() => navigate('/'), 1000);
      }
    } catch (err) {
      console.error('❌ Error:', err.response?.data || err.message);
      setMessage('❌ Failed to add item. Please try again.');
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '500px', margin: '0 auto' }}>
      <h2>Add Rental Item</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label><br />
          <input name="name" value={form.name} onChange={handleChange} required />
        </div>
        <div>
          <label>Description:</label><br />
          <textarea name="description" value={form.description} onChange={handleChange} required />
        </div>
        <div>
          <label>Price Per Day:</label><br />
          <input name="pricePerDay" type="number" value={form.pricePerDay} onChange={handleChange} required />
        </div>
        <div>
          <label>Image URL:</label><br />
          <input name="imageUrl" value={form.imageUrl} onChange={handleChange} required />
        </div>
        <div style={{ marginTop: '0.5rem' }}>
          <label>
            <input
              type="checkbox"
              name="isAvailable"
              checked={form.isAvailable}
              onChange={handleChange}
            /> Available
          </label>
        </div>
        <button type="submit" style={{ marginTop: '1rem' }}>Add Item</button>
      </form>
      <p>{message}</p>
    </div>
  );
}

export default AddRental;
