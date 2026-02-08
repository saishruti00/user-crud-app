import React from 'react';
import { List, ListItem, ListItemText, IconButton, Paper, Typography } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
// FIX: Added 'type' keyword here
import type { User } from '../types';

interface Props {
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (id: string) => void;
}

const UserList: React.FC<Props> = ({ users, onEdit, onDelete }) => {
  return (
    <Paper elevation={2} sx={{ mt: 3, p: 2 }}>
      <Typography variant="h6">User List</Typography>
      <List>
        {users.map((user) => (
          <ListItem
            key={user.id}
            secondaryAction={
              <>
                <IconButton onClick={() => onEdit(user)} color="primary"><EditIcon /></IconButton>
                <IconButton onClick={() => user.id && onDelete(user.id)} color="error"><DeleteIcon /></IconButton>
              </>
            }
          >
            <ListItemText 
              primary={`${user.firstName} ${user.lastName}`} 
              secondary={`${user.email} | ${user.phone}`} 
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default UserList;