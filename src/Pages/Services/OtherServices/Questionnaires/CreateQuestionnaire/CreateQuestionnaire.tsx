import BreadCrumbs from "@/Components/BreadCrumbs";
import Loader from "@/Components/Loader";
import SectionTitle from "@/Components/SectionTitle";
import { Box, Button, Stack, Typography } from "@mui/material";

import StatusChip, { StatusType } from "@/Components/StatusChip";
import { useNavigate } from "react-router-dom";
import MainInformation from "./components/MainInformation";
import { QuestionsBuilder } from "./components/QuestionsBuilder";
import { useQuestionnaireForm } from "./use-questionnaire-form";

type CreateQuestionnaireProps = {
  mode?: "create" | "edit" | "view";
  questionnaireId?: number;
};

export default function CreateQuestionnaire({
  mode = "create",
  questionnaireId,
}: CreateQuestionnaireProps = {}) {
  const nav = useNavigate();

  const {
    control,
    questions,
    setValue,
    questionTypes,
    handleAddQuestion,
    handleDuplicateQuestion,
    handleRemoveQuestion,
    handleFormSubmit,
    crumbs,
    pageTitle,
    pageDescription,
    submitLabel,
    isDetailsLoading,
    isDetailsMissing,
    isSubmitting,
    isEditMode,
    isReadOnly,
    data,
  } = useQuestionnaireForm({ mode, questionnaireId });

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <BreadCrumbs crumbs={crumbs} />
      </Box>

      <Stack gap={1} mb={4}>
        <SectionTitle
          title={pageTitle}
          description={isReadOnly ? undefined : pageDescription}
          sx={{ mb: 0 }}
        />

        {(isEditMode || isReadOnly) && (
          <>
            {data?.data?.status?.value ? (
              <StatusChip status={data?.data?.status?.value as StatusType} />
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
              تاريخ الطلب: {data?.data?.created_at?.human ?? "--"}
            </Typography>
          </>
        )}
      </Stack>

      {isDetailsLoading ? (
        <Loader sx={{ mt: 6 }} />
      ) : isDetailsMissing ? (
        <Typography sx={{ mt: 4, textAlign: "center" }}>
          لم يتم العثور على بيانات الإستبيان.
        </Typography>
      ) : (
        <form onSubmit={isReadOnly ? undefined : handleFormSubmit}>
          <MainInformation control={control} readOnly={isReadOnly} />

          <QuestionsBuilder
            control={control}
            questions={questions}
            questionTypes={questionTypes}
            onAddQuestion={handleAddQuestion}
            onDuplicateQuestion={handleDuplicateQuestion}
            onRemoveQuestion={handleRemoveQuestion}
            setValue={setValue}
            readOnly={isReadOnly}
          />

          {isReadOnly ? (
            <Button
              variant="contained"
              onClick={() => nav("edit")}
              sx={{ mt: 4, maxWidth: "150px" }}
              fullWidth
            >
              تعديل
            </Button>
          ) : (
            <Stack direction="row" spacing={2} gap={2} sx={{ mt: 4 }}>
              <Button
                variant="contained"
                type="submit"
                disabled={isSubmitting}
                sx={{ maxWidth: "150px" }}
                fullWidth
              >
                {submitLabel}
              </Button>
              <Button
                variant="outlined"
                type="button"
                onClick={() => nav(-1)}
                disabled={isSubmitting}
                sx={{ maxWidth: "150px" }}
                fullWidth
              >
                إلغاء
              </Button>
            </Stack>
          )}
        </form>
      )}
    </Box>
  );
}
