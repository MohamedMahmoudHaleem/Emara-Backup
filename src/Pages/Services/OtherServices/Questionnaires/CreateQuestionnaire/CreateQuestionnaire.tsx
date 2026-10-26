import Loader from "@/Components/Loader";
import { Box, Stack, Typography } from "@mui/material";

import StatusChip, { StatusType } from "@/Components/StatusChip";
import { useNavigate } from "react-router-dom";
import SectionTitle from "../../../../../Components/SectionTitle";
import MainInformation from "./components/MainInformation";
import { QuestionElementsPanel } from "./components/QuestionElementsPanel";
import { QuestionnaireFormHeader } from "./components/QuestionnaireFormHeader";
import { QuestionsBuilder } from "./components/QuestionsBuilder";
import { QuestionSettingsPanel } from "./components/QuestionSettingsPanel";
import { useQuestionnaireForm } from "./use-questionnaire-form";
import { formatLocalDate } from "@/utils/helpers/formatLocalDate";

/** Width of the questions column in the design (1144 - two 270px panels - gaps). */
const MIDDLE_COLUMN_WIDTH = 564;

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
    selectedQuestionIndex,
    handleSelectQuestion,
    handleAddQuestion,
    handleDuplicateQuestion,
    handleRemoveQuestion,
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
  } = useQuestionnaireForm({ mode, questionnaireId });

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
            تاريخ الطلب: {formatLocalDate(data?.data?.created_at) ?? "--"}
          </Typography>
        </Stack>
      ) : null}

      {isDetailsLoading ? (
        <Loader sx={{ mt: 6 }} />
      ) : isDetailsMissing ? (
        <Typography sx={{ mt: 4, textAlign: "center" }}>
          لم يتم العثور على بيانات الإستبيان.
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
                <QuestionElementsPanel onSelectType={handleAddQuestion} />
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
              <QuestionnaireFormHeader
                title={pageTitle}
                submitLabel={submitLabel}
                isSubmitting={isSubmitting}
                readOnly={isReadOnly}
                onCancel={() => nav(-1)}
                onEdit={() => nav("edit")}
              />

              <MainInformation control={control} readOnly={isReadOnly} />

              <QuestionsBuilder
                control={control}
                questions={questions}
                selectedQuestionIndex={selectedQuestionIndex}
                onSelectQuestion={handleSelectQuestion}
                onDuplicateQuestion={handleDuplicateQuestion}
                onRemoveQuestion={handleRemoveQuestion}
                readOnly={isReadOnly}
              />
            </Stack>

            {isReadOnly || !questions.length ? null : (
              <Box
                sx={{
                  width: { xs: "100%", md: 270 },
                  flexShrink: 0,
                  position: { md: "sticky" },
                  top: 24,
                }}
              >
                <QuestionSettingsPanel
                  key={questions[selectedQuestionIndex]?.id}
                  control={control}
                  index={selectedQuestionIndex}
                  setValue={setValue}
                />
              </Box>
            )}
          </Stack>
        </form>
      )}
    </Box>
  );
}
