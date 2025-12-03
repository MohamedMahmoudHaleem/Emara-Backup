import { FieldValues, UseFormSetError } from "react-hook-form";

export const handleFormErrors = <T extends FieldValues>(
  err: any,
  setError: UseFormSetError<T>
) => {
  if (err?.response?.data?.errors) {
    Object.entries(err.response.data.errors).forEach(([key, value]: any) => {
      setError(key as any, { message: value });
    });
  }
};
