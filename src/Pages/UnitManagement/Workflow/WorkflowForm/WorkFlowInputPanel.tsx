import DynamicForm from "@/Components/DynamicForm/DynamicForm";
import { SvgColor } from "@/Components/SvgColor";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import { getUsersService } from "@/services/users";
import {
  closestCenter,
  DndContext,
  DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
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

type SortableStepProps = {
  id: string;
  disabled?: boolean;
  children: (
    dragHandle: React.ComponentProps<typeof IconButton>,
  ) => React.ReactNode;
};

function SortableStep({ id, disabled, children }: SortableStepProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id, disabled });

  return (
    <Box
      ref={setNodeRef}
      sx={{
        transform: CSS.Translate.toString(transform),
        transition,
        position: "relative",
        zIndex: isDragging ? 1 : "auto",
        opacity: isDragging ? 0.8 : 1,
      }}
    >
      {children({
        ref: setActivatorNodeRef,
        ...attributes,
        ...listeners,
        onClick: (e) => e.stopPropagation(),
        sx: {
          width: "32px",
          height: "32px",
          ml: 1,
          cursor: isDragging ? "grabbing" : "grab",
          touchAction: "none",
        },
      })}
    </Box>
  );
}

type Props = {
  isEdit?: boolean;
};

export default function WorkFlowInputPanel({ isEdit }: Props) {
  const { enums } = useEnums();
  const {
    control,
    watch,
    formState: { errors },
  } = useFormContext();
  const { fields, append, remove, move } = useFieldArray({
    control,
    name: "steps",
    keyName: "key",
  });

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return;
    const from = fields.findIndex((field) => field.key === active.id);
    const to = fields.findIndex((field) => field.key === over.id);
    if (from !== -1 && to !== -1) move(from, to);
  };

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

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={fields.map((field) => field.key)}
          strategy={verticalListSortingStrategy}
        >
          {fields?.map((field: any, i) => {
            const hasError = Boolean((errors as any)?.steps?.[i]);
            return (
              <SortableStep key={field?.key} id={field?.key} disabled={!isEdit}>
                {(dragHandle) => (
                  <Accordion
                    sx={{
                      backgroundColor: "#F3F4F6",
                      boxShadow: "none",
                      borderRadius: "16px !important ",
                      border: hasError
                        ? "1px solid #d32f2f"
                        : "1px solid transparent",
                      "&:before": { display: "none", backgroundColor: "red" },
                      mb: "1rem !important",
                    }}
                  >
                    <AccordionSummary
                      expandIcon={
                        <img src="/assets/images/icons/arrow-down.svg" />
                      }
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          width: "100%",
                        }}
                      >
                        <Box sx={{ display: "flex", alignItems: "center" }}>
                          {isEdit && (
                            <IconButton {...dragHandle}>
                              <SvgColor
                                src="/assets/images/icons/task/drag-drop.svg"
                                width={20}
                                color="#161616"
                              />
                            </IconButton>
                          )}
                          <Typography>
                            {watch(`steps.${i}.title`) || "عنوان المرحلة"}
                          </Typography>
                        </Box>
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

                    <AccordionDetails sx={{ mb: 1.5 }}>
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
                            required: true,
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
                )}
              </SortableStep>
            );
          })}
        </SortableContext>
      </DndContext>

      <Button
        sx={{ color: "#161616" }}
        startIcon={
          <SvgColor
            width={20}
            src="/assets/images/icons/questionnaire/add.svg"
          />
        }
        onClick={() => append({ title: "" })}
      >
        إضافة مرحلة جديدة
      </Button>
    </Box>
  );
}
