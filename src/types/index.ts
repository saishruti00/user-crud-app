export interface User {
  id?: string; // Optional because new users don't have an ID yet
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  [key: string]: any; // Allows for dynamic fields in the future
}

export interface FormField {
  name: keyof User; // Ensures field name matches User type
  label: string;
  type: 'text' | 'email' | 'tel' | 'number';
  required: boolean;
  pattern?: RegExp;
}