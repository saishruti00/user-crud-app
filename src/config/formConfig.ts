// FIX: Added 'type' keyword here
import type { FormField } from "../types";

export const userFormFields: FormField[] = [
  {
    name: "firstName",
    label: "First Name",
    type: "text",
    required: true,
  },
  {
    name: "lastName",
    label: "Last Name",
    type: "text",
    required: true,
  },
  {
    name: "email",
    label: "Email Address",
    type: "email",
    required: true,
    pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/ // Simple regex
  },
  {
    name: "phone",
    label: "Phone Number",
    type: "tel",
    required: true,
  },
  // To add "Date of Birth" later, you would simply add:
  // { name: "dob", label: "Date of Birth", type: "text", required: false }
];