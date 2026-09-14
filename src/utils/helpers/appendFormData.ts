import { format } from "date-fns";

export const appendFormData = (formData: FormData, key: string, value: any) => {
   if ((key === "attachment") && value?.id) {
     return;
   }
   if (key === "attachments" && Array.isArray(value)) {
     value = value?.filter((v: any) => !v?.id);
   }
   if (value instanceof Date) {
     formData.append(key, format(value, "yyyy-MM-dd HH:mm:ss")); // Handle Date
   } else if (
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
     formData.append(key, value ? "1" : "0");
   } else {
     // Handle primitive values
     formData.append(key, value ?? "");
   }
};
