function UserProfile() {
  const username = localStorage.getItem('username');
  const role = localStorage.getItem('role');

  return (
    <div style={{ padding: '2rem' }}>
      <h2>User Profile</h2>
      <p><strong>Username:</strong> {username}</p>
      <p><strong>Role:</strong> {role}</p>
    </div>
  );
}

export default UserProfile;
