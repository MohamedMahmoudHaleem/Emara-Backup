import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import { invalidateChartQueries } from "@/utils/helpers/invalidateChartQueries";
import useToaster from "@utils/hooks/useSnackbar";

import {
  createFormService,
  editFormService,
  showFormService,
} from "@/services/form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  InputFormValue,
  type CreateFormFormValues,
  type CreateFormPayload,
  type FormDetailsApiResponse,
  type InputTypeValue,
} from "../types/forms.type";
import {
  createDefaultInput,
  getFormDefaultValues,
  mapFormDetailsToFormValues,
  mapInputsToPayload,
  MAX_FILE_SIZE_DEFAULT,
} from "./form.constants";
import { formFormSchema } from "./form.schema";

type UseFormFormArgs = {
  mode?: "create" | "edit" | "view";
  formId?: number;
};

export function useFormForm({ mode = "create", formId }: UseFormFormArgs) {
  const isEditMode = mode === "edit";
  const isViewMode = mode === "view";
  const isReadOnly = mode === "view";

  const navigate = useNavigate();
  const toast = useToaster();
  const queryClient = useQueryClient();

  const {
    data: formDetailsResponse,
    isLoading: isLoadingDetails,
    isFetching: isFetchingDetails,
    isError: isDetailsError,
  } = useQuery<FormDetailsApiResponse>({
    queryKey: ["form-details", formId],
    queryFn: () => showFormService({ id: formId as number }),
    enabled: (isEditMode || isViewMode) && Boolean(formId),
  });

  const formDetails = formDetailsResponse?.data;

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
    if ((!isEditMode && !isViewMode) || !formDetails) {
      return undefined;
    }

    return mapFormDetailsToFormValues(formDetails);
  }, [isEditMode, isViewMode, formDetails]);

  const createModeDefaults = useMemo(getFormDefaultValues, []);
  const formDefaultValues = useMemo(
    () =>
      (isEditMode || isViewMode) && editInitialValues
        ? editInitialValues
        : createModeDefaults,
    [createModeDefaults, editInitialValues, isEditMode, isViewMode],
  );

  const { control, handleSubmit, reset, watch, setValue, setError } =
    useForm<CreateFormFormValues>({
      resolver: yupResolver(formFormSchema),
      defaultValues: formDefaultValues,
    });

  useEffect(() => {
    if ((isEditMode || isViewMode) && editInitialValues) {
      reset(editInitialValues);
    }
  }, [editInitialValues, isEditMode, isViewMode, reset]);

  const {
    fields: inputs,
    append,
    remove,
    insert,
  } = useFieldArray<CreateFormFormValues, "inputs">({
    control,
    name: "inputs",
  });

  const formMutation = useMutation({
    mutationFn: (payload: CreateFormPayload) => {
      if (isEditMode && formId) {
        return editFormService({ id: formId, sendData: payload });
      }

      return createFormService({ sendData: payload });
    },
    onSuccess: () => {
      toast.success({
        title: isEditMode ? "تم تحديث الإستبيان" : "تم إنشاء الإستبيان",
        msg: isEditMode
          ? "تم تحديث الإستبيان بنجاح."
          : "تم إرسال الإستبيان بنجاح.",
      });
      queryClient.invalidateQueries({ queryKey: ["get-forms"] });
      invalidateChartQueries(queryClient, "forms");

      if (isEditMode && formId) {
        queryClient.invalidateQueries({
          queryKey: ["form-details", formId],
        });
      }

      if (!isEditMode) {
        reset(getFormDefaultValues());
      }

      navigate("/services/other-services/forms");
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

  const [selectedInputIndex, setSelectedInputIndex] = useState(0);

  // Keep the selection inside the array as inputs are added or removed.
  useEffect(() => {
    if (inputs.length === 0) {
      return;
    }

    if (selectedInputIndex > inputs.length - 1) {
      setSelectedInputIndex(inputs.length - 1);
    }
  }, [inputs.length, selectedInputIndex]);

  const handleSelectInput = (index: number) => {
    if (isReadOnly) {
      return;
    }

    setSelectedInputIndex(index);
  };

  const handleAddInput = (type: InputTypeValue = "text") => {
    if (isReadOnly || !append) {
      return;
    }

    append(createDefaultInput(type));
    setSelectedInputIndex(inputs.length);
  };

  const handleDuplicateInput = (index: number) => {
    if (isReadOnly) {
      return;
    }

    const values = watch("inputs") ?? [];
    const input = values[index];

    if (!input) {
      return;
    }

    insert(index + 1, {
      ...input,
      id: undefined,
      placeholder: input.placeholder ?? "",
      options: input.options
        ? input.options.map((option) => ({
            value: option?.value ?? "",
          }))
        : [],
      file_settings: {
        allowSpecificTypes: Boolean(input.file_settings?.allowSpecificTypes),
        allowedTypes: input.file_settings?.allowedTypes
          ? [...input.file_settings.allowedTypes]
          : [],
        maxFiles:
          input.file_settings?.maxFiles !== undefined
            ? input.file_settings.maxFiles
            : 1,
        maxFileSize:
          input.file_settings?.maxFileSize !== undefined
            ? input.file_settings.maxFileSize
            : MAX_FILE_SIZE_DEFAULT,
      },
    });

    setSelectedInputIndex(index + 1);
  };

  const handleRemoveInput = (index: number) => {
    if (isReadOnly) {
      return;
    }

    if (inputs.length === 1) {
      return;
    }

    remove(index);

    setSelectedInputIndex((current) => {
      if (index < current) {
        return current - 1;
      }

      // The removed input was selected: fall back to the previous one.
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

    const originalInputIds =
      formDetails?.inputs
        ?.map((item) => item.id)
        .filter((id): id is number => typeof id === "number") ?? [];

    const currentInputIds = formValues.inputs
      .map((input: InputFormValue) => input.id)
      .filter((id): id is number => typeof id === "number");

    const removedInputIds = isEditMode
      ? originalInputIds.filter(
          (originalId) => !currentInputIds.includes(originalId),
        )
      : [];

    const payload: CreateFormPayload = {
      title: formValues.title.trim(),
      description: formValues.description,
      inputs: mapInputsToPayload(formValues.inputs),
      is_published: formValues.is_published,
    };

    if (isEditMode) {
      payload.deleted_input_ids =
        removedInputIds.length > 0 ? removedInputIds : null;
    }

    formMutation.mutate(payload);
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

    formMutation.reset();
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

  const isDetailsLoading =
    (isEditMode || isViewMode) && (isLoadingDetails || isFetchingDetails);
  const isDetailsMissing =
    (isEditMode || isViewMode) &&
    !isDetailsLoading &&
    !isDetailsError &&
    (!formId || !formDetails);

  return {
    isEditMode,
    isViewMode,
    isReadOnly,
    control,
    inputs,
    setValue,
    selectedInputIndex,
    handleSelectInput,
    handleAddInput,
    handleDuplicateInput,
    handleRemoveInput,
    handleFormSubmit,
    handleReset,
    pageTitle,
    pageDescription,
    workspaceTitle,
    submitLabel,
    isDetailsLoading,
    isDetailsMissing,
    isSubmitting: isReadOnly ? false : formMutation.isPending,
    data: formDetailsResponse,
  };
}
