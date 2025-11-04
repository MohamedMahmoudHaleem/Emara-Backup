export const appendFormData = (formData: FormData, key: string, value: any) => {
  if (
    value &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    !(value instanceof File)
  ) {
    // Handle nested objects
    Object.entries(value).forEach(([nestedKey, nestedValue]) => {
      appendFormData(formData, `${key}[${nestedKey}]`, nestedValue);
    });
  } else if (Array.isArray(value)) {
    // Handle arrays
    value.forEach((arrayValue, index) => {
      appendFormData(formData, `${key}[${index}]`, arrayValue);
    });
  } else if (typeof value === "boolean") {
    formData.append(key, value ? "1" : "0"); // Convert null/undefined to empty string
  } else {
    // Handle primitive values
    if (value) formData.append(key, value ?? ""); // Convert null/undefined to empty string
  }
};
