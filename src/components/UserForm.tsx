import React, { useEffect } from 'react';
// FIX 1: Import 'Path' type
import { useForm, type SubmitHandler, type Path } from 'react-hook-form';
import { TextField, Button, Box, Stack } from '@mui/material';
import type { User } from '../types'; 
import { userFormFields } from '../config/formConfig';

interface Props {
  onSubmit: (data: User) => void;
  initialData?: User | null;
  onCancel: () => void;
}

const UserForm: React.FC<Props> = ({ onSubmit, initialData, onCancel }) => {
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<User>();

  useEffect(() => {
    if (initialData) {
      userFormFields.forEach(field => {
        // FIX 2: Cast field.name to Path<User>
        // This fixes "Argument of type keyof User is not assignable"
        setValue(field.name as Path<User>, initialData[field.name]);
      });
    } else {
      reset();
    }
  }, [initialData, setValue, reset]);

  const submitHandler: SubmitHandler<User> = (data) => {
    onSubmit(data);
    reset();
  };

  return (
    <Box component="form" onSubmit={handleSubmit(submitHandler)} sx={{ mt: 2 }}>
      <Stack spacing={2}>
        {userFormFields.map((field) => (
          <TextField
            key={field.name}
            label={field.label}
            type={field.type}
            fullWidth
            // FIX 3: Cast field.name here as well
            {...register(field.name as Path<User>, { 
              required: field.required ? `${field.label} is required` : false,
              pattern: field.pattern ? { value: field.pattern, message: "Invalid format" } : undefined
            })}
            // FIX 4: Use type assertion for errors to avoid index issues
            error={!!errors[field.name as Path<User>]}
            helperText={errors[field.name as Path<User>]?.message as string}
          />
        ))}

        <Stack direction="row" spacing={2}>
          <Button variant="contained" type="submit" color="primary">
            {initialData ? "Update User" : "Create User"}
          </Button>
          <Button variant="outlined" onClick={onCancel} color="secondary">
            Cancel
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default UserForm;