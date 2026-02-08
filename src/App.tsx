import { useState, useEffect } from 'react';
import { Container, Typography, CircularProgress, Alert } from '@mui/material';
import UserForm from './components/UserForm';
import UserList from './components/UserList';
import { getUsers, createUser, updateUser, deleteUser } from './api/userApi';
// FIX: Added 'type' keyword here
import type { User } from './types';

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Read
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const data = await getUsers();
      setUsers(data);
      setError(null);
    } catch (err) {
      setError("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Create or Update
  const handleFormSubmit = async (user: User) => {
    setLoading(true);
    try {
      if (editingUser && editingUser.id) {
        await updateUser(editingUser.id, user);
      } else {
        await createUser(user);
      }
      fetchUsers(); // Refresh list
      setEditingUser(null);
    } catch (err) {
      setError("Operation failed");
    } finally {
      setLoading(false);
    }
  };

  // Delete
  const handleDelete = async (id: string) => {
    if(!window.confirm("Are you sure?")) return;
    setLoading(true);
    try {
      await deleteUser(id);
      fetchUsers();
    } catch (err) {
      setError("Failed to delete user");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom align="center">
        User Management
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      
      <UserForm 
        onSubmit={handleFormSubmit} 
        initialData={editingUser} 
        onCancel={() => setEditingUser(null)} 
      />

      {loading ? (
        <CircularProgress sx={{ display: 'block', margin: '20px auto' }} />
      ) : (
        <UserList 
          users={users} 
          onEdit={setEditingUser} 
          onDelete={handleDelete} 
        />
      )}
    </Container>
  );
}

export default App;