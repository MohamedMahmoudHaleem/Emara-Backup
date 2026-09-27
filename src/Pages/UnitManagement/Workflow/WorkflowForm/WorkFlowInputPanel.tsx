import DynamicForm from "@/Components/DynamicForm/DynamicForm";
import { SvgColor } from "@/Components/SvgColor";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import { getUsersService } from "@/services/users";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  IconButton,
  Typography,
} from "@mui/material";
import { useFieldArray, useFormContext } from "react-hook-form";

export default function WorkFlowInputPanel() {
  const { enums } = useEnums();
  const { control, watch } = useFormContext();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "steps",
    keyName: "key",
  });

  return (
    <Box sx={{ backgroundColor: "#fff", borderRadius: "16px", p: 2 }}>
      <Typography fontWeight={700} fontSize={"20px"} mb={2.5}>
        إعدادات المسار
      </Typography>

      <DynamicForm
        inputs={[
          {
            type: "text",
            label: "عنوان المسار",
            placeholder: "عنوان المسار",
            name: "title",
          },
          {
            type: "text",
            label: "وصف المسار",
            placeholder: "وصف المسار",
            name: "description",
            rows: 3,
          },
          {
            type: "switch",
            label: "تفعيل المسار",
            name: "is_active",
          },
        ]}
      />

      <Typography fontWeight={700} fontSize={"20px"} mt={2.5} mb={1.5}>
        مراحل المسار
      </Typography>

      {fields?.map((field: any, i) => {
        return (
          <Accordion
            key={field?.key}
            sx={{
              backgroundColor: "#F3F4F6",
              boxShadow: "none",
              borderRadius: "16px !important",
              "&:before": { display: "none", backgroundColor: "red" },
              mb: 1.5,
            }}
          >
            <AccordionSummary
              expandIcon={<img src="/assets/images/icons/arrow-down.svg" />}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  width: "100%",
                }}
              >
                <Typography>
                  {watch(`steps.${i}.title`) || "عنوان المرحلة"}
                </Typography>
                {fields?.length > 1 && (
                  <IconButton
                    sx={{ width: "32px", height: "32px", mr: 1 }}
                    onClick={(e) => {
                      e?.stopPropagation();
                      remove(i);
                    }}
                  >
                    <SvgColor
                      src="/assets/images/icons/delete.svg"
                      width={20}
                      color="#161616"
                    />
                  </IconButton>
                )}
              </Box>
            </AccordionSummary>

            <AccordionDetails>
              <DynamicForm
                inputs={[
                  {
                    type: "text",
                    label: "عنوان المرحلة",
                    name: `steps.${i}.title`,
                    placeholder: "عنوان المرحلة",
                    required: true,
                  },
                  {
                    type: "text",
                    label: "عنوان حالة المرحلة",
                    name: `steps.${i}.status.name`,
                    placeholder: "عنوان حالة المرحلة",
                    required: true,
                  },
                  {
                    type: "select",
                    label: "تحديد لون نوع المرحلة",
                    name: `steps.${i}.status.color`,
                    options: enums?.workflows?.steps?.status?.color,
                    required: true,
                  },
                  {
                    type: "select",
                    label: "إسناد إلى",
                    name: `steps.${i}.assigned_to`,
                    options: enums?.workflows?.steps?.assigned_to,
                    multiple: true,
                  },
                  {
                    type: "asyncSelect",
                    name: `steps.${i}.assigned_employee_id`,
                    label: "الموظف المسؤول",
                    placeholder: "الموظف المسؤول",
                    service: getUsersService,
                    renderLabel: (option) => option.name,
                  },
                ]}
              />
            </AccordionDetails>
          </Accordion>
        );
      })}

      <Button
        sx={{ color: "#161616" }}
        startIcon={
          <SvgColor
            width={20}
            src="/assets/images/icons/questionnaire/add.svg"
          />
        }
        onClick={append}
      >
        إضافة مرحلة جديدة
      </Button>
    </Box>
  );
}
