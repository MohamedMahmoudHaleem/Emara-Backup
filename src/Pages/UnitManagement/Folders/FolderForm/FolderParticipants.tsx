import CustomSelect from "@/Components/CustomSelect";
import { SvgColor } from "@/Components/SvgColor";
import { getFolderParticipantsService } from "@/services/folders";
import { Box, Button, IconButton, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import {
  Controller,
  useFieldArray,
  useFormContext,
  useWatch,
} from "react-hook-form";
import {
  FOLDER_PERMISSIONS,
  IFolderParticipant,
  TFolderPermission,
} from "../folder.type";

type TParticipantsForm = {
  department_id?: number;
  participants?: { user_id?: number; permission?: TFolderPermission }[];
};

export default function FolderParticipants() {
  const {
    control,
    formState: { errors, disabled },
  } = useFormContext<TParticipantsForm>();

  const { fields, append, remove, replace } = useFieldArray({
    control,
    name: "participants",
    keyName: "key",
  });

  const departmentId = useWatch({ control, name: "department_id" });
  const participants = useWatch({ control, name: "participants" });

  const { data: participantsOptions, isFetching } = useQuery<
    IFolderParticipant[]
  >({
    queryKey: ["get-folder-participants", departmentId],
    queryFn: () =>
      getFolderParticipantsService({ departmentId: departmentId as number }),
    enabled: !!departmentId,
  });

  // the participants depend on the department, so once a department's participants load,
  // replace the rows with its pre-selected ones (with full permission)
  const prefilledDepartmentId = useRef<number | undefined>(undefined);
  useEffect(() => {
    if (!departmentId) {
      prefilledDepartmentId.current = undefined;
      if (fields.length) replace([]);
      return;
    }

    if (!participantsOptions || prefilledDepartmentId.current === departmentId)
      return;

    prefilledDepartmentId.current = departmentId;
    replace(
      participantsOptions
        .filter((user) => user.selected)
        .map((user) => ({ user_id: user.id, permission: "all" as const })),
    );
  }, [departmentId, participantsOptions, fields.length, replace]);

  return (
    <Box sx={{ mt: 3 }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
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
            disabled={!departmentId}
          >
            إضافة مشارك
          </Button>
        )}
      </Box>

      {!departmentId && (
        <Typography variant="body2" color="#6C737F">
          حدّد الإدارة التابعة أولاً لإضافة المشاركين
        </Typography>
      )}

      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {fields.map((field, index) => {
          // users already picked in the other rows
          const pickedIds = participants
            ?.filter((_, i) => i !== index)
            .map((participant) => participant?.user_id);

          const userOptions = (participantsOptions ?? [])
            .filter((user) => !pickedIds?.includes(user.id))
            .map((user) => ({
              value: user.id,
              label: user.job_title
                ? `${user.name} - ${user.job_title}`
                : user.name,
            }));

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
                    <CustomSelect
                      {...field}
                      options={userOptions}
                      placeholder="اختر المشارك"
                      loading={isFetching}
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
                      options={FOLDER_PERMISSIONS}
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
