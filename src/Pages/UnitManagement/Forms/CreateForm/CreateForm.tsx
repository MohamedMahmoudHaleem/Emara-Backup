import Loader from "@/Components/Loader";
import { Box, Stack, Typography } from "@mui/material";

import SectionTitle from "@/Components/SectionTitle";
import StatusChip from "@/Components/StatusChip";
import { useNavigate } from "react-router-dom";
import { FormFormHeader } from "./components/FormHeader";
import { InputsBuilder } from "./components/InputsBuilder";
import { InputElementsPanel } from "./components/InputsElementsPanel";
import { InputSettingsPanel } from "./components/InputSettingsPanel";
import MainInformation from "./components/MainInformation";
import { useFormForm } from "./use-form";
import { formatLocalDate } from "@/utils/helpers/formatLocalDate";

/** Width of the inputs column in the design (1144 - two 270px panels - gaps). */
const MIDDLE_COLUMN_WIDTH = 564;

type CreateFormProps = {
  mode?: "create" | "edit" | "view";
  formId?: number;
};

export default function CreateForm({
  mode = "create",
  formId,
}: CreateFormProps = {}) {
  const nav = useNavigate();

  const {
    control,
    inputs,
    setValue,
    selectedInputIndex,
    handleSelectInput,
    handleAddInput,
    handleDuplicateInput,
    handleRemoveInput,
    handleFormSubmit,
    pageTitle,
    workspaceTitle,
    submitLabel,
    isDetailsLoading,
    isDetailsMissing,
    isSubmitting,
    isEditMode,
    isReadOnly,
    data,
  } = useFormForm({ mode, formId });

  return (
    <Box>
      <SectionTitle title={workspaceTitle} />

      {isEditMode || isReadOnly ? (
        <Stack
          gap={1}
          mb={4}
          sx={
            isReadOnly
              ? { maxWidth: MIDDLE_COLUMN_WIDTH, mx: "auto" }
              : undefined
          }
        >
          {data?.data ? (
            <StatusChip
              status={"custom"}
              text={data?.data?.is_published ? "تم النشر" : "مسودة"}
              color={data?.data?.is_published ? "#085D3A" : "#4D5761"}
              backgroundColor={data?.data?.is_published ? "#ECFDF3" : "#F9FAFB"}
            />
          ) : null}

          <Typography
            sx={{ fontSize: 14 }}
            component="span"
            color="text.secondary"
          >
            رقم الطلب: #{data?.data?.id ?? "--"}
          </Typography>
          <Typography
            sx={{ fontSize: 14 }}
            component="span"
            color="text.secondary"
          >
            تاريخ الطلب: {formatLocalDate(data?.data?.published_at) ?? "--"}
          </Typography>
        </Stack>
      ) : null}

      {isDetailsLoading ? (
        <Loader sx={{ mt: 6 }} />
      ) : isDetailsMissing ? (
        <Typography sx={{ mt: 4, textAlign: "center" }}>
          لم يتم العثور على بيانات النموذج.
        </Typography>
      ) : (
        <form onSubmit={isReadOnly ? undefined : handleFormSubmit}>
          <Stack
            direction={{ xs: "column", md: "row" }}
            gap="20px"
            alignItems="flex-start"
          >
            {isReadOnly ? null : (
              <Box
                sx={{
                  width: { xs: "100%", md: 270 },
                  flexShrink: 0,
                  position: { md: "sticky" },
                  top: 24,
                }}
              >
                <InputElementsPanel onSelectType={handleAddInput} />
              </Box>
            )}

            <Stack
              sx={{
                flex: 1,
                minWidth: 0,
                width: "100%",
                // With both side panels hidden there is nothing to constrain
                // the column, so keep it at the middle column's width.
                ...(isReadOnly
                  ? { maxWidth: MIDDLE_COLUMN_WIDTH, mx: "auto" }
                  : null),
              }}
              gap="20px"
            >
              <FormFormHeader
                title={pageTitle}
                submitLabel={submitLabel}
                isSubmitting={isSubmitting}
                readOnly={isReadOnly}
                onCancel={() => nav(-1)}
                onEdit={() => nav("edit")}
                onSubmit={() => setValue("is_published", true)}
                saveAsDraft={
                  isReadOnly
                    ? undefined
                    : () => {
                        setValue("is_published", false);
                        handleFormSubmit();
                      }
                }
              />

              <MainInformation control={control} readOnly={isReadOnly} />

              <InputsBuilder
                control={control}
                inputs={inputs}
                selectedInputIndex={selectedInputIndex}
                onSelectInput={handleSelectInput}
                onDuplicateInput={handleDuplicateInput}
                onRemoveInput={handleRemoveInput}
                readOnly={isReadOnly}
              />
            </Stack>

            {isReadOnly || !inputs.length ? null : (
              <Box
                sx={{
                  width: { xs: "100%", md: 270 },
                  flexShrink: 0,
                  position: { md: "sticky" },
                  top: 24,
                }}
              >
                <InputSettingsPanel
                  key={inputs[selectedInputIndex]?.id}
                  control={control}
                  index={selectedInputIndex}
                />
              </Box>
            )}
          </Stack>
        </form>
      )}
    </Box>
  );
}
