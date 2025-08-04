import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function EditRental() {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  const [form, setForm] = useState({
    name: '',
    description: '',
    pricePerDay: '',
    isAvailable: true,
    imageUrl: ''
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!token || role !== 'Admin') {
      setMessage("⛔ Access denied");
      return;
    }

    axios.get(`https://localhost:7259/api/RentalItem/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => setForm(res.data))
      .catch(err => {
        console.error("❌ Error loading item:", err);
        setMessage("❌ Failed to load item.");
      });
  }, [id, token, role]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.put(`https://localhost:7259/api/RentalItem/${id}`, form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessage("✅ Item updated!");
      setTimeout(() => navigate('/'), 1000);
    } catch (err) {
      console.error("❌ Update error:", err);
      setMessage("❌ Failed to update item.");
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '500px', margin: '0 auto' }}>
      <h2>Edit Rental Item</h2>
      {message && <p>{message}</p>}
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
        <div>
          <label>
            <input
              type="checkbox"
              name="isAvailable"
              checked={form.isAvailable}
              onChange={handleChange}
            /> Available
          </label>
        </div>
        <button type="submit" style={{ marginTop: '1rem' }}>Update Item</button>
      </form>
    </div>
  );
}

export default EditRental;
