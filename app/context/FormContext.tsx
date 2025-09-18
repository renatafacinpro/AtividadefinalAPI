
import React, { createContext, useState, useContext } from 'react';

// Define the shape of your form data
interface FormState {
  image: string | null;
  name: string;
  email: string;
  phone: string;
  address: {
    cep: string;
    street: string;
    city: string;
    state: string;
  };
}

// Define the context type
interface FormContextType {
  formData: FormState | null;
  setFormData: (data: FormState) => void;
}

// Create the context
const FormContext = createContext<FormContextType | undefined>(undefined);

// Create a provider component
export const FormProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [formData, setFormData] = useState<FormState | null>(null);

  return (
    <FormContext.Provider value={{ formData, setFormData }}>
      {children}
    </FormContext.Provider>
  );
};

// Create a custom hook to use the form context
export const useForm = () => {
  const context = useContext(FormContext);
  if (context === undefined) {
    throw new Error('useForm must be used within a FormProvider');
  }
  return context;
};
