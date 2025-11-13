import BreadCrumbs from "@/Components/BreadCrumbs";
import Loader from "@/Components/Loader";
import SectionTitle from "@/Components/SectionTitle";
import { Box, Button, Stack, Typography } from "@mui/material";

import MainInformation from "./components/MainInformation";
import { QuestionsBuilder } from "./components/QuestionsBuilder";
import { useQuestionnaireForm } from "./use-questionnaire-form";

type CreateQuestionnaireProps = {
  mode?: "create" | "edit";
  questionnaireId?: number;
};

export default function CreateQuestionnaire({
  mode = "create",
  questionnaireId,
}: CreateQuestionnaireProps = {}) {
  const {
    control,
    questions,
    setValue,
    questionTypes,
    handleAddQuestion,
    handleDuplicateQuestion,
    handleRemoveQuestion,
    handleFormSubmit,
    handleReset,
    crumbs,
    pageTitle,
    pageDescription,
    submitLabel,
    isDetailsLoading,
    isDetailsMissing,
    isSubmitting,
  } = useQuestionnaireForm({ mode, questionnaireId });

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <BreadCrumbs crumbs={crumbs} />
      </Box>

      <SectionTitle title={pageTitle} description={pageDescription} />

      {isDetailsLoading ? (
        <Loader sx={{ mt: 6 }} />
      ) : isDetailsMissing ? (
        <Typography sx={{ mt: 4, textAlign: "center" }}>
          لم يتم العثور على بيانات الإستبيان.
        </Typography>
      ) : (
        <form onSubmit={handleFormSubmit}>
          <MainInformation control={control} />

          <QuestionsBuilder
            control={control}
            questions={questions}
            questionTypes={questionTypes}
            onAddQuestion={handleAddQuestion}
            onDuplicateQuestion={handleDuplicateQuestion}
            onRemoveQuestion={handleRemoveQuestion}
            setValue={setValue}
          />

          <Stack direction="row" spacing={2} gap={2} sx={{ mt: 4 }}>
            <Button variant="contained" type="submit" disabled={isSubmitting}>
              {submitLabel}
            </Button>
            <Button
              variant="outlined"
              type="button"
              onClick={handleReset}
              disabled={isSubmitting}
            >
              إلغاء
            </Button>
          </Stack>
        </form>
      )}
    </Box>
  );
}
