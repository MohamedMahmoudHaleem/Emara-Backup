import { useEffect, useMemo } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useFieldArray, useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'

import {
  createQuestionnaireService,
  getQuestionnaireDetailsService,
  updateQuestionnaireService,
} from '@/services/questionnaires'
import useToaster from '@/utils/hooks/useSnackbar'

import {
  QuestionFormValue,
  type CreateQuestionnaireFormValues,
  type CreateQuestionnairePayload,
  type QuestionnaireDetailsApiResponse,
} from '../questionnaires.type'
import {
  QUESTION_TYPES,
  createDefaultQuestion,
  MAX_FILE_SIZE_DEFAULT,
  getFormDefaultValues,
  mapQuestionnaireDetailsToFormValues,
  mapQuestionsToPayload,
} from './questionnaire-form.constants'
import { questionnaireFormSchema } from './questionnaire-form.schema'

type UseQuestionnaireFormArgs = {
  mode?: 'create' | 'edit'
  questionnaireId?: number
}

export function useQuestionnaireForm({
  mode = 'create',
  questionnaireId,
}: UseQuestionnaireFormArgs) {
  const isEditMode = mode === 'edit'
  const navigate = useNavigate()
  const toast = useToaster()
  const queryClient = useQueryClient()

  const {
    data: questionnaireDetailsResponse,
    isLoading: isLoadingDetails,
    isFetching: isFetchingDetails,
    isError: isDetailsError,
  } = useQuery<QuestionnaireDetailsApiResponse>({
    queryKey: ['questionnaire-details', questionnaireId],
    queryFn: () =>
      getQuestionnaireDetailsService({ id: questionnaireId as number }),
    enabled: isEditMode && Boolean(questionnaireId),
  })

  const questionnaireDetails = questionnaireDetailsResponse?.data

  useEffect(() => {
    if (!isDetailsError) {
      return
    }

    toast.error({
      title: 'حدث خطأ ما',
      msg: 'تعذر تحميل بيانات الإستبيان.',
    })
  }, [isDetailsError, toast])

  const editInitialValues = useMemo(() => {
    if (!isEditMode || !questionnaireDetails) {
      return undefined
    }

    return mapQuestionnaireDetailsToFormValues(questionnaireDetails)
  }, [isEditMode, questionnaireDetails])

  const createModeDefaults = useMemo(getFormDefaultValues, [])
  const formDefaultValues = useMemo(
    () => (isEditMode && editInitialValues ? editInitialValues : createModeDefaults),
    [createModeDefaults, editInitialValues, isEditMode],
  )

  const {
    control,
    handleSubmit,
    reset,
    watch,
    setValue,
  } = useForm<CreateQuestionnaireFormValues>({
    // @ts-expect-error - TODO: fix this
    resolver: questionnaireFormSchema,
    defaultValues: formDefaultValues,
  })

  useEffect(() => {
    if (isEditMode && editInitialValues) {
      reset(editInitialValues)
    }
  }, [editInitialValues, isEditMode, reset])

  const {
    fields: questions,
    append,
    remove,
    insert,
  } = useFieldArray<CreateQuestionnaireFormValues, 'questions'>({
    // @ts-expect-error - TODO: fix this
    control,
    name: 'questions',
  })

  const questionnaireMutation = useMutation({
    mutationFn: (payload: CreateQuestionnairePayload) => {
      if (isEditMode && questionnaireId) {
        return updateQuestionnaireService({ id: questionnaireId, payload })
      }

      return createQuestionnaireService({ payload })
    },
    onSuccess: () => {
      toast.success({
        title: isEditMode ? 'تم تحديث الإستبيان' : 'تم إنشاء الإستبيان',
        msg: isEditMode
          ? 'تم تحديث الإستبيان بنجاح.'
          : 'تم إرسال الإستبيان بنجاح.',
      })
      queryClient.invalidateQueries({ queryKey: ['get-questionnaires'] })

      if (isEditMode && questionnaireId) {
        queryClient.invalidateQueries({
          queryKey: ['questionnaire-details', questionnaireId],
        })
      }

      if (!isEditMode) {
        reset(getFormDefaultValues())
      }

      navigate('/services/other-services/questionnaires')
    },
    onError: () => {
      toast.error({
        title: 'حدث خطأ ما',
        msg: isEditMode
          ? 'تعذر تحديث الإستبيان. حاول مرة أخرى.'
          : 'تعذر إنشاء الإستبيان. حاول مرة أخرى.',
      })
    },
  })

  const handleAddQuestion = () => {
    append(createDefaultQuestion())
  }

  const handleDuplicateQuestion = (index: number) => {
    const values = watch('questions') ?? []
    const question = values[index]

    if (!question) {
      return
    }

    insert(index + 1, {
      ...question,
      id: undefined,
      options: question.options
        ? question.options.map((option) => ({
          value: option?.value ?? '',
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
    })
  }

  const handleRemoveQuestion = (index: number) => {
    if (questions.length === 1) {
      return
    }

    remove(index)
  }

  const handleFormSubmit = handleSubmit((formValues) => {
    const originalQuestionIds =
      questionnaireDetails?.questions
        ?.map((item) => item.id)
        .filter((id): id is number => typeof id === 'number') ?? []

    const currentQuestionIds = formValues.questions
      .map((question: QuestionFormValue) => question.id)
      .filter((id: number): id is number => typeof id === 'number')

    const removedQuestionIds = isEditMode
      ? originalQuestionIds.filter(
        (originalId) => !currentQuestionIds.includes(originalId),
      )
      : []

    const payload: CreateQuestionnairePayload = {
      title: formValues.questionnaire_name.trim(),
      description: formValues.description,
      questions: mapQuestionsToPayload(formValues.questions),
    }

    if (isEditMode) {
      payload.deleted_question_ids =
        removedQuestionIds.length > 0 ? removedQuestionIds : null
    }

    questionnaireMutation.mutate(payload)
  })

  const handleReset = () => {
    if (isEditMode) {
      if (editInitialValues) {
        reset(editInitialValues)
      }
    } else {
      reset(getFormDefaultValues())
    }

    questionnaireMutation.reset()
  }

  const pageTitle = isEditMode ? 'تعديل الإستبيان' : 'طلب إستبيان جديد'
  const pageDescription = isEditMode
    ? 'قم بتعديل تفاصيل الإستبيان الخاصة بك'
    : 'أنشىء الإستبيان الخاصة بك'
  const submitLabel = isEditMode ? 'تعديل' : 'إرسال'
  const crumbs = [
    { name: 'الرئيسية', path: '/' },
    { name: 'الخدمات', path: '/services' },
    { name: 'خدمات أخرى', path: '/services/other-services' },
    {
      name: 'الإستبيانات',
      path: '/services/other-services/questionnaires',
    },
    { name: pageTitle },
  ]

  const isDetailsLoading =
    isEditMode && (isLoadingDetails || isFetchingDetails)
  const isDetailsMissing =
    isEditMode &&
    !isDetailsLoading &&
    !isDetailsError &&
    (!questionnaireId || !questionnaireDetails)

  return {
    isEditMode,
    control,
    questions,
    setValue,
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
    isSubmitting: questionnaireMutation.isPending,
    questionTypes: QUESTION_TYPES,
  }
}

