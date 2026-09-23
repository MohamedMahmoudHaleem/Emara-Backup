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
  type CreateFormFormValues,
  type CreateFormPayload,
  type FormDetailsApiResponse,
  type InputTypeValue,
} from "../types/forms.type";
import {
  getFormDefaultValues,
  mapFormDetailsToFormValues,
  mapInputsToPayload,
} from "./form.constants";
import { cloneInput, createDefaultInput } from "./input-types";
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
      msg: "تعذر تحميل بيانات النموذج.",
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
        title: isEditMode ? "تم تحديث النموذج" : "تم إنشاء النموذج",
        msg: isEditMode ? "تم تحديث النموذج بنجاح." : "تم إرسال النموذج بنجاح.",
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
          ? "تعذر تحديث النموذج. حاول مرة أخرى."
          : "تعذر إنشاء النموذج. حاول مرة أخرى.",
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

    const input = (watch("inputs") ?? [])[index];

    if (!input) {
      return;
    }

    insert(index + 1, cloneInput(input));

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

    const payload: CreateFormPayload = {
      title: formValues.title.trim(),
      description: formValues.description,
      inputs: mapInputsToPayload(formValues.inputs),
      is_published: formValues.is_published,
    };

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
    ? "عرض النموذج"
    : isEditMode
      ? " تعديل النموذج"
      : "إضافة نموذج جديد";

  const pageDescription = isViewMode
    ? "عرض تفاصيل النموذج الخاصة بك"
    : isEditMode
      ? "قم بتعديل تفاصيل النموذج الخاصة بك"
      : "أنشىء النموذج الخاصة بك";

  const workspaceTitle = isViewMode
    ? "معاينة النموذج الخاص بك"
    : isEditMode
      ? "تعديل النموذج الخاص بك"
      : "مساحة إنشاء النموذج الخاص بك";

  const submitLabel = isEditMode ? "حفظ التغييرات" : "إرسال";

  const isDetailsLoading =
    (isEditMode || isViewMode) && (isLoadingDetails || isFetchingDetails);
  const isDetailsMissing =
    (isEditMode || isViewMode) &&
    !isDetailsLoading &&
    !isDetailsError &&
    (!formId || !formDetails);

    console.log("====================================");
    console.log(formId, formDetails);
    console.log("====================================");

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
