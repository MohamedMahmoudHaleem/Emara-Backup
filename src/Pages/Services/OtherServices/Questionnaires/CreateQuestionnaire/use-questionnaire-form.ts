import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import {
  createQuestionnaireService,
  getQuestionnaireDetailsService,
  updateQuestionnaireService,
} from "@/services/questionnaires";
import { invalidateChartQueries } from "@/utils/helpers/invalidateChartQueries";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import useToaster from "@utils/hooks/useSnackbar";

import { yupResolver } from "@hookform/resolvers/yup";
import {
  QuestionFormValue,
  type CreateQuestionnaireFormValues,
  type CreateQuestionnairePayload,
  type QuestionnaireDetailsApiResponse,
  type QuestionTypeValue,
} from "../types/questionnaires.type";
import {
  MAX_FILE_SIZE_DEFAULT,
  createDefaultQuestion,
  getFormDefaultValues,
  mapQuestionnaireDetailsToFormValues,
  mapQuestionsToPayload,
} from "./questionnaire-form.constants";
import { questionnaireFormSchema } from "./questionnaire-form.schema";

type UseQuestionnaireFormArgs = {
  mode?: "create" | "edit" | "view";
  questionnaireId?: number;
};

export function useQuestionnaireForm({
  mode = "create",
  questionnaireId,
}: UseQuestionnaireFormArgs) {
  const isEditMode = mode === "edit";
  const isViewMode = mode === "view";
  const isReadOnly = mode === "view";

  const navigate = useNavigate();
  const toast = useToaster();
  const queryClient = useQueryClient();

  const {
    data: questionnaireDetailsResponse,
    isLoading: isLoadingDetails,
    isFetching: isFetchingDetails,
    isError: isDetailsError,
  } = useQuery<QuestionnaireDetailsApiResponse>({
    queryKey: ["questionnaire-details", questionnaireId],
    queryFn: () =>
      getQuestionnaireDetailsService({ id: questionnaireId as number }),
    enabled: (isEditMode || isViewMode) && Boolean(questionnaireId),
  });

  const questionnaireDetails = questionnaireDetailsResponse?.data;

  useEffect(() => {
    if (!isDetailsError) {
      return;
    }

    toast.error({
      title: "حدث خطأ غير متوقع",
      msg: "تعذر تحميل بيانات الإستبيان.",
    });
  }, [isDetailsError, toast]);

  const editInitialValues = useMemo(() => {
    if ((!isEditMode && !isViewMode) || !questionnaireDetails) {
      return undefined;
    }

    return mapQuestionnaireDetailsToFormValues(questionnaireDetails);
  }, [isEditMode, isViewMode, questionnaireDetails]);

  const createModeDefaults = useMemo(getFormDefaultValues, []);
  const formDefaultValues = useMemo(
    () =>
      (isEditMode || isViewMode) && editInitialValues
        ? editInitialValues
        : createModeDefaults,
    [createModeDefaults, editInitialValues, isEditMode, isViewMode]
  );

  const { control, handleSubmit, reset, watch, setValue, setError } =
    useForm<CreateQuestionnaireFormValues>({
      resolver: yupResolver(questionnaireFormSchema),
      defaultValues: formDefaultValues,
    });

  useEffect(() => {
    if ((isEditMode || isViewMode) && editInitialValues) {
      reset(editInitialValues);
    }
  }, [editInitialValues, isEditMode, isViewMode, reset]);

  const {
    fields: questions,
    append,
    remove,
    insert,
  } = useFieldArray<CreateQuestionnaireFormValues, "questions">({
    control,
    name: "questions",
  });

  const questionnaireMutation = useMutation({
    mutationFn: (payload: CreateQuestionnairePayload) => {
      if (isEditMode && questionnaireId) {
        return updateQuestionnaireService({ id: questionnaireId, payload });
      }

      return createQuestionnaireService({ payload });
    },
    onSuccess: () => {
      toast.success({
        title: isEditMode ? "تم تحديث الإستبيان" : "تم إنشاء الإستبيان",
        msg: isEditMode
          ? "تم تحديث الإستبيان بنجاح."
          : "تم إرسال الإستبيان بنجاح.",
      });
      queryClient.invalidateQueries({ queryKey: ["get-questionnaires"] });
      invalidateChartQueries(queryClient, "questionnaires");

      if (isEditMode && questionnaireId) {
        queryClient.invalidateQueries({
          queryKey: ["questionnaire-details", questionnaireId],
        });
      }

      if (!isEditMode) {
        reset(getFormDefaultValues());
      }

      navigate("/services/other-services/questionnaires");
    },
    onError: (err: any) => {
      handleFormErrors(err, setError);
      toast.error({
        title: "حدث خطأ غير متوقع",
        msg: isEditMode
          ? "تعذر تحديث الإستبيان. حاول مرة أخرى."
          : "تعذر إنشاء الإستبيان. حاول مرة أخرى.",
      });
    },
  });

  const [selectedQuestionIndex, setSelectedQuestionIndex] = useState(0);

  // Keep the selection inside the array as questions are added or removed.
  useEffect(() => {
    if (questions.length === 0) {
      return;
    }

    if (selectedQuestionIndex > questions.length - 1) {
      setSelectedQuestionIndex(questions.length - 1);
    }
  }, [questions.length, selectedQuestionIndex]);

  const handleSelectQuestion = (index: number) => {
    if (isReadOnly) {
      return;
    }

    setSelectedQuestionIndex(index);
  };

  const handleAddQuestion = (type: QuestionTypeValue = "paragraph") => {
    if (isReadOnly || !append) {
      return;
    }

    append(createDefaultQuestion(type));
    setSelectedQuestionIndex(questions.length);
  };

  const handleDuplicateQuestion = (index: number) => {
    if (isReadOnly) {
      return;
    }

    const values = watch("questions") ?? [];
    const question = values[index];

    if (!question) {
      return;
    }

    insert(index + 1, {
      ...question,
      id: undefined,
      placeholder: question.placeholder ?? "",
      options: question.options
        ? question.options.map((option) => ({
          value: option?.value ?? "",
        }))
        : [],
      file_settings: {
        allowSpecificTypes: Boolean(question.file_settings?.allowSpecificTypes),
        allowedTypes: question.file_settings?.allowedTypes
          ? [...question.file_settings.allowedTypes]
          : [],
        maxFiles:
          question.file_settings?.maxFiles !== undefined
            ? question.file_settings.maxFiles
            : 1,
        maxFileSize:
          question.file_settings?.maxFileSize !== undefined
            ? question.file_settings.maxFileSize
            : MAX_FILE_SIZE_DEFAULT,
      },
      scale_settings: {
        from:
          question.scale_settings?.from !== undefined
            ? question.scale_settings.from
            : 1,
        to:
          question.scale_settings?.to !== undefined
            ? question.scale_settings.to
            : 5,
      },
    });

    setSelectedQuestionIndex(index + 1);
  };

  const handleRemoveQuestion = (index: number) => {
    if (isReadOnly) {
      return;
    }

    if (questions.length === 1) {
      return;
    }

    remove(index);

    setSelectedQuestionIndex((current) => {
      if (index < current) {
        return current - 1;
      }

      // The removed question was selected: fall back to the previous one.
      if (index === current) {
        return Math.max(0, current - 1);
      }

      return current;
    });
  };

  const handleFormSubmit = handleSubmit((formValues) => {
    if (isReadOnly) {
      return;
    }

    const originalQuestionIds =
      questionnaireDetails?.questions
        ?.map((item) => item.id)
        .filter((id): id is number => typeof id === "number") ?? [];

    const currentQuestionIds = formValues.questions
      .map((question: QuestionFormValue) => question.id)
      .filter((id): id is number => typeof id === "number");

    const removedQuestionIds = isEditMode
      ? originalQuestionIds.filter(
        (originalId) => !currentQuestionIds.includes(originalId)
      )
      : [];

    const payload: CreateQuestionnairePayload = {
      title: formValues.questionnaire_name.trim(),
      description: formValues.description,
      questions: mapQuestionsToPayload(formValues.questions),
    };

    if (isEditMode) {
      payload.deleted_question_ids =
        removedQuestionIds.length > 0 ? removedQuestionIds : null;
    }

    questionnaireMutation.mutate(payload);
  });

  const handleReset = () => {
    if (isReadOnly) {
      return;
    }

    if (isEditMode) {
      if (editInitialValues) {
        reset(editInitialValues);
      }
    } else {
      reset(getFormDefaultValues());
    }

    questionnaireMutation.reset();
  };

  const pageTitle = isViewMode
    ? "عرض طلب الإستبيان"
    : isEditMode
      ? " تعديل طلب الاستبيان"
      : "إضافة طلب جديد";
  const pageDescription = isViewMode
    ? "عرض تفاصيل الإستبيان الخاصة بك"
    : isEditMode
      ? "قم بتعديل تفاصيل الإستبيان الخاصة بك"
      : "أنشىء الإستبيان الخاصة بك";
  const workspaceTitle = isViewMode
    ? "معاينة طلب الاستبيان الخاص بك"
    : isEditMode
    ? "تعديل طلب الاستبيان الخاص بك"
    : "مساحة إنشاء الاستبيان الخاص بك";
  const submitLabel = isEditMode ? "حفظ التغييرات" : "إرسال";
  const crumbs = [
    { name: "الرئيسية", path: "/" },
    { name: "الخدمات", path: "/services" },
    { name: "خدمات أخرى", path: "/services/other-services" },
    {
      name: "الإستبيانات",
      path: "/services/other-services/questionnaires",
    },
    { name: pageTitle },
  ];

  const isDetailsLoading =
    (isEditMode || isViewMode) && (isLoadingDetails || isFetchingDetails);
  const isDetailsMissing =
    (isEditMode || isViewMode) &&
    !isDetailsLoading &&
    !isDetailsError &&
    (!questionnaireId || !questionnaireDetails);

  return {
    isEditMode,
    isViewMode,
    isReadOnly,
    control,
    questions,
    setValue,
    selectedQuestionIndex,
    handleSelectQuestion,
    handleAddQuestion,
    handleDuplicateQuestion,
    handleRemoveQuestion,
    handleFormSubmit,
    handleReset,
    crumbs,
    pageTitle,
    pageDescription,
    workspaceTitle,
    submitLabel,
    isDetailsLoading,
    isDetailsMissing,
    isSubmitting: isReadOnly ? false : questionnaireMutation.isPending,
    data: questionnaireDetailsResponse,
  };
}
