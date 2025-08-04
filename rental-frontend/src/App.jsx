import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import RentalList from './pages/RentalList';
import AddRental from './pages/AddRental';
import EditRental from './pages/EditRental';
import AdminDashboard from './pages/AdminDashboard';
import UserProfile from './pages/UserProfile';
import Layout from './components/Layout';
import RequireAuth from './components/RequireAuth';

function App() {
  return (
    <Router>
      <Routes>
       
        <Route path="/" element={<Layout />}>
          <Route index element={<RentalList />} />
          <Route
            path="add"
            element={
              <RequireAuth requiredRole="Admin">
                <AddRental />
              </RequireAuth>
            }
          />
          <Route
            path="admin"
            element={
              <RequireAuth requiredRole="Admin">
                <AdminDashboard />
              </RequireAuth>
            }
          />
          <Route
            path="edit/:id"
            element={
              <RequireAuth>
                <EditRental />
              </RequireAuth>
            }
          />
          <Route
            path="profile"
            element={
              <RequireAuth>
                <UserProfile />
              </RequireAuth>
            }
          />
        </Route>

      
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </Router>
  );
}

export default App;
