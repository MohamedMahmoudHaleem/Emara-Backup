import { IFormInput } from "@/Components/DynamicForm/formInput.type";
import { getRolesService } from "@/services/authorization";
import { getUsersService } from "@/services/users";

export const departmentInputs: IFormInput[] = [
  {
    type: "text",
    name: "name",
    label: "اسم الإدارة",
    placeholder: "اسم الإدارة",
    required: true,
  },
  {
    type: "asyncSelect",
    name: "manager_id",
    label: "مدير الإدارة",
    placeholder: "مدير الإدارة",
    service: getUsersService,
    renderLabel: (option) => option.name,
    required: true,
  },
  {
    type: "asyncSelect",
    name: "manager_role_id",
    label: "الدور",
    placeholder: "مدير الإدارة",
    service: getRolesService,
    renderLabel: (option) => option.name,
    required: true,
  },
  {
    type: "asyncSelect",
    name: "general_manager_id",
    label: "مدير عام الإدارة",
    placeholder: "مدير عام الإدارة",
    service: getUsersService,
    renderLabel: (option) => option.name,
    required: true,
  },
  {
    type: "asyncSelect",
    name: "general_manager_role_id",
    label: "الدور",
    placeholder: "مدير عام الإدارة",
    service: getRolesService,
    renderLabel: (option) => option.name,
    required: true,
  },
  {
    type: "users",
    name: "employee_ids",
    label: "الموظفون",
    placeholder: "الموظفون",
    required: true,
    multiple: true,
  },
  {
    type: "number",
    name: "storage",
    label: "المساحة التخزينية المخصصة",
    placeholder: "المساحة التخزينية المخصصة",
    required: true,
    min: 5,
  },
  {
    type: "text",
    name: "description",
    label: "وصف الإدارة",
    placeholder: "وصف الإدارة",
    required: true,
    rows: 3,
  },
  {
    type: "file",
    name: "attachment",
    label: "إرفاق صورة",
  },
];
