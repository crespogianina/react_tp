import { useState } from "react";

export function useForm<T>(initialValues: T) {
  const [form, setForm] = useState<T>(initialValues);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const target = event.target;
    const { name, value, type } = target;

    setForm((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? (target as HTMLInputElement).checked
          : type === "number"
            ? Number(value)
            : value,
    }));
  };

  const resetForm = () => {
    setForm(initialValues);
  };

  return {
    form,
    setForm,
    handleChange,
    resetForm,
  };
}
