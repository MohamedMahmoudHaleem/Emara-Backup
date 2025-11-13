import BreadCrumbs from "@/Components/BreadCrumbs";
import SectionTitle from "@/Components/SectionTitle";
import { Box, Button, Stack } from "@mui/material";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useFieldArray, useForm } from "react-hook-form";

import MainInformation from "./components/MainInformation";
import { QuestionsBuilder } from "./components/QuestionsBuilder";

const DEFAULT_DESCRIPTION = "<p >الوصف العام للإستبيان</p>";

const schema = yup.object().shape({
  questionnaire_name: yup.string().required("اسم الاستبيان مطلوب"),
  description: yup.string(),
  questions: yup.array().of(
    yup.object().shape({
      type: yup.string().required("نوع السؤال مطلوب"),
      question_name: yup.string().required("نص السؤال مطلوب"),
      is_required: yup.boolean(),
      options: yup.array().when("type", {
        is: (val: string) =>
          ["multiple_choice", "select", "checkboxes"].includes(val),
        then: () =>
          yup
            .array()
            .of(
              yup.object().shape({
                value: yup.string().trim().required("نص الخيار مطلوب"),
              })
            )
            .min(2, "يجب إضافة خيارين على الأقل"),
        otherwise: () =>
          yup
            .array()
            .of(
              yup.object().shape({
                value: yup.string().trim().nullable(),
              })
            )
            .max(0),
      }),
    })
  ),
});

const createDefaultQuestion = () => ({
  type: "text",
  question_name: "",
  is_required: false,
  options: [],
});

const formDefaultValues = {
  questionnaire_name: "",
  description: DEFAULT_DESCRIPTION,
  questions: [createDefaultQuestion()],
};

const questionTypes = [
  { value: "text", label: "فقرة" },
  { value: "multiple_choice", label: "إختيارات متعددة" },
  { value: "checkboxes", label: "مربعات الإختيار" },
  { value: "select", label: "قائمة منسدلة" },
  { value: "date", label: "تاريخ" },
  { value: "time", label: "وقت" },
  { value: "file", label: "ملف" },
  { value: "linear_scale", label: "مقياس خطي" },
];

export default function CreateQuestionnaire() {
  const {
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: formDefaultValues,
  });
  console.log("🚀 ~ errors ===>>", errors);

  const {
    fields: questions,
    append,
    remove,
    insert,
  } = useFieldArray({
    control,
    name: "questions",
  });

  const handleAddQuestion = () => {
    append(createDefaultQuestion());
  };

  const handleDuplicateQuestion = (index: number) => {
    const values = watch("questions") ?? [];
    const question = values[index];

    if (!question) {
      return;
    }

    insert(index + 1, {
      ...question,
      options: question.options
        ? question.options.map((option: { value?: string }) => ({
            value: option?.value ?? "",
          }))
        : [],
    });
  };

  const handleRemoveQuestion = (index: number) => {
    if (questions.length === 1) {
      return;
    }

    remove(index);
  };

  const onSubmit = (data: any) => {
    console.log(data);
  };

  const handleReset = () => {
    reset(formDefaultValues);
  };

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <BreadCrumbs
          crumbs={[
            { name: "الرئيسية", path: "/" },
            { name: "الخدمات", path: "/services" },
            { name: "خدمات أخرى", path: "/services/other-services" },
            {
              name: "الإستبيانات",
              path: "/services/other-services/questionnaires",
            },
            { name: "طلب إستبيان جديد" },
          ]}
        />
      </Box>

      <SectionTitle
        title="طلب إستبيان جديد"
        description="أنشىء الإستبيان الخاصة بك"
      />

      <form onSubmit={handleSubmit(onSubmit)}>
        <MainInformation control={control} />

        <QuestionsBuilder
          control={control}
          questions={questions}
          questionTypes={questionTypes}
          onAddQuestion={handleAddQuestion}
          onDuplicateQuestion={handleDuplicateQuestion}
          onRemoveQuestion={handleRemoveQuestion}
        />

        <Stack direction="row" spacing={2} gap={2} sx={{ mt: 4 }}>
          <Button variant="contained" type="submit">
            إرسال
          </Button>
          <Button variant="outlined" type="button" onClick={handleReset}>
            إلغاء
          </Button>
        </Stack>
      </form>
    </Box>
  );
}
