import { AsyncAutoComplete } from "@/Components/AsyncAutoComplete";
import CustomSelect from "@/Components/CustomSelect";
import { SvgColor } from "@/Components/SvgColor";
import { getDepartmentsOptionsService } from "@/services/department";
import { getFolderParticipantsService } from "@/services/folders";
import { Box, Button, IconButton, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import {
  Controller,
  useFieldArray,
  useFormContext,
  useWatch,
} from "react-hook-form";
import { FOLDER_PERMISSIONS, IFolderParticipant } from "../folder.type";
import { departmentParticipantsQuery } from "./participants.utils";

type TParticipantsForm = {
  department_id?: number;
  department_permission?: string;
  participants?: { user_id?: number; permission?: string }[];
};

type TSelectOption = { label: string; value: number };

type Props = {
  /** folders and files have different permission options */
  permissions?: { value: string; label: string }[];
  departmentLabel?: string;
  departmentRequired?: boolean;
  /** the participants endpoint requires a department, used when none is picked */
  fallbackDepartmentId?: number | null;
};

// all the users (the endpoint returns everyone), searched by name
const fetchUsers = async ({
  departmentId,
  search,
}: {
  departmentId?: number;
  search?: string;
}) => {
  if (!departmentId)
    return { data: [], meta: { current_page: 1, next_page: null } };

  const users: IFolderParticipant[] = await getFolderParticipantsService({
    departmentId,
    search: search || undefined,
  });

  return {
    data: users.map((user) => ({
      id: user.id,
      label: user.job_title ? `${user.name} - ${user.job_title}` : user.name,
    })),
    meta: { current_page: 1, next_page: null },
  };
};

export default function FolderParticipants({
  permissions = FOLDER_PERMISSIONS,
  departmentLabel = "الإدارة التابعة",
  departmentRequired,
  fallbackDepartmentId,
}: Props) {
  const {
    control,
    formState: { errors, disabled },
  } = useFormContext<TParticipantsForm>();

  const { fields, append, remove } = useFieldArray({
    control,
    name: "participants",
    keyName: "key",
  });

  const departmentId = useWatch({ control, name: "department_id" });
  // the users search needs a department
  const searchDepartmentId = departmentId || fallbackDepartmentId || undefined;
  const participants = useWatch({ control, name: "participants" });

  const { data: departmentsOptions } = useQuery<TSelectOption[]>({
    queryKey: ["get-departments-select-options"],
    queryFn: () => getDepartmentsOptionsService(),
  });

  const { data: departmentUsers } = useQuery({
    ...departmentParticipantsQuery(departmentId),
    enabled: !!departmentId,
  });

  const membersCount = departmentUsers?.filter((user) => user.selected).length;

  return (
    <Box sx={{ mt: 2 }}>
      <Box sx={{ display: "flex", gap: 2, alignItems: "flex-start" }}>
        <Box sx={{ flex: 2 }}>
          <Controller
            name="department_id"
            control={control}
            render={({ field }) => (
              <CustomSelect
                {...field}
                label={departmentLabel}
                required={departmentRequired}
                // lets an optional department be cleared once picked
                allowNone={!departmentRequired && !!field.value}
                options={departmentsOptions ?? []}
                placeholder="حدّد الإدارة"
                error={!!errors?.department_id}
                helperText={errors?.department_id?.message}
              />
            )}
          />
        </Box>

        <Box sx={{ flex: 1 }}>
          <Controller
            name="department_permission"
            control={control}
            render={({ field }) => (
              <CustomSelect
                {...field}
                label="صلاحية الإدارة"
                required={!!departmentId}
                isDisabled={!departmentId}
                options={permissions}
                placeholder="الصلاحية"
                error={!!errors?.department_permission}
                helperText={errors?.department_permission?.message}
              />
            )}
          />
        </Box>
      </Box>

      {!!departmentId && membersCount !== undefined && (
        <Typography variant="body2" color="#6C737F" sx={{ mt: 1 }}>
          سيتم منح موظفي الإدارة ({membersCount}) هذه الصلاحية، ويمكنك تخصيص
          صلاحية أي موظف بإضافته في المشاركين
        </Typography>
      )}

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mt: 3,
          mb: 2,
        }}
      >
        <Typography fontWeight={700}>المشاركون</Typography>

        {!disabled && (
          <Button
            startIcon={
              <SvgColor
                src="/assets/images/icons/plus-circle.svg"
                color="#000"
                width={20}
              />
            }
            sx={{ backgroundColor: "#F3F4F6", color: "#000" }}
            onClick={() => append({ user_id: undefined, permission: "view" })}
            disabled={!searchDepartmentId}
          >
            إضافة مشارك
          </Button>
        )}
      </Box>

      {!searchDepartmentId && (
        <Typography variant="body2" color="#6C737F" sx={{ mb: 2 }}>
          حدّد الإدارة أولاً لإضافة المشاركين
        </Typography>
      )}

      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {fields.map((field, index) => {
          // users already picked in the other rows
          const pickedIds = participants
            ?.filter((_, i) => i !== index)
            .map((participant) => participant?.user_id);

          const rowErrors = errors?.participants?.[index];

          return (
            <Box
              key={field.key}
              sx={{ display: "flex", gap: 2, alignItems: "flex-start" }}
            >
              <Box sx={{ flex: 2 }}>
                <Controller
                  name={`participants.${index}.user_id`}
                  control={control}
                  render={({ field }) => (
                    <AsyncAutoComplete
                      name={`folder-participants-${searchDepartmentId}`}
                      value={field.value ?? ""}
                      onChange={(value) =>
                        field.onChange(value === "" ? undefined : value)
                      }
                      isDisabled={!searchDepartmentId}
                      fetchItems={({ search }) =>
                        fetchUsers({ departmentId: searchDepartmentId, search })
                      }
                      placeholder="ابحث عن موظف"
                      getOptionKey={(option) => option?.id}
                      getOptionDisabled={(option) =>
                        !!pickedIds?.includes(option.id as number)
                      }
                      error={!!rowErrors?.user_id}
                      helperText={rowErrors?.user_id?.message}
                    />
                  )}
                />
              </Box>

              <Box sx={{ flex: 1 }}>
                <Controller
                  name={`participants.${index}.permission`}
                  control={control}
                  render={({ field }) => (
                    <CustomSelect
                      {...field}
                      options={permissions}
                      placeholder="الصلاحية"
                      error={!!rowErrors?.permission}
                      helperText={rowErrors?.permission?.message}
                    />
                  )}
                />
              </Box>

              {!disabled && (
                <IconButton
                  onClick={() => remove(index)}
                  sx={{ width: "40px", height: "40px" }}
                >
                  <SvgColor
                    src="/assets/images/icons/delete.svg"
                    color="#B42318"
                    width={20}
                  />
                </IconButton>
              )}
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
