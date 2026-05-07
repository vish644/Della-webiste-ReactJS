import * as yup from "yup";

export const weddingFormSchema = yup.object({
  name: yup
    .string()
    .required("Name is required")
    .min(3, "Name must be at least 3 characters"),

  email: yup
    .string()
    .required("Email is required")
    .email("Enter a valid email"),

  phone: yup
    .string()
    .required("Phone is required")
    .matches(/^[0-9]{10}$/, "Phone must be 10 digits"),

  budget: yup.string().required("Budget is required"),

  weddingDate: yup
    .date()
    .required("Wedding date is required")
    .typeError("Select a valid date"),

  guests: yup.string().required("Guests selection is required"),

  message: yup
    .string()
    .required("Message is required")
    .min(10, "Message should be at least 10 characters"),
});
