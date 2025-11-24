import { useState } from "react";
import { FormData } from "@/types";
import { DEFAULT_FORM_DATA } from "@/constants";

export const useFormData = () => {
  const [formData, setFormData] = useState<FormData>(DEFAULT_FORM_DATA);

  const updateField = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const resetForm = () => {
    setFormData(DEFAULT_FORM_DATA);
  };

  return {
    formData,
    updateField,
    resetForm,
  };
};
